// GET /sitemaps/dictionary/<letter>-<n>.xml (words) and /sitemaps/dictionary/hubs.xml (letter, theme and phrase pages).
import { LANGS, indexed, DL, wordPath, letterPath, themePath, termPath, dailyPath } from '../../_lib/dict-i18n.js';
import { INDEXABLE_SQL, SITEMAP_CHUNK, LETTERS, PER_PAGE, letterDb, THEME } from '../../_lib/dict-page.js';
const xml = u => `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${u}</urlset>`;
const H = { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400, s-maxage=86400' };
// One <url> per version of a page, each listing all versions (en, fr, ar + x-default) as hreflang alternates.
const alts = (origin, make, suffix = '', langs = LANGS) => langs.map(l => `<xhtml:link rel="alternate" hreflang="${DL[l].html}" href="${origin}${make(l)}${suffix}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${origin}${make('en')}${suffix}"/>`;
const urls = (origin, make, suffix, lastmod, langs = LANGS) => langs.map(l => `<url><loc>${origin}${make(l)}${suffix}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}${alts(origin, make, suffix, langs)}</url>`).join('');
const day = t => new Date(t).toISOString().slice(0, 10);

export async function onRequestGet({ params, request, env }) {
  const origin = new URL(request.url).origin, part = String(params.part || '').replace(/\.xml$/, '');
  if (part === 'hubs') {
    let L = [], T = [], P = [];
    try {
      L = (await env.DB.prepare("SELECT letter, COUNT(*) n, MAX(updated_at) u FROM dictionary_entries WHERE status = 'published' AND kind = 'word' GROUP BY letter").all()).results;
      T = (await env.DB.prepare("SELECT theme, COUNT(*) n, MAX(updated_at) u FROM dictionary_entries WHERE status = 'published' AND kind = 'word' AND theme != '' GROUP BY theme").all()).results;
      P = (await env.DB.prepare("SELECT cat, MAX(updated_at) u FROM dictionary_entries WHERE status = 'published' AND kind = 'phrase' AND cat != '' GROUP BY cat").all()).results;
    } catch {}
    const PL = indexed(env);
    const out = [urls(origin, l => DL[l].dict, '', '', PL)];
    out.push(urls(origin, l => dailyPath(l), '', day(Date.now()), PL.filter(l => dailyPath(l))));
    const pagesOf = (make, n, u) => { for (let p = 1; p <= Math.max(1, Math.ceil(n / PER_PAGE)); p++) out.push(urls(origin, make, p === 1 ? '' : p + '/', day(u), PL)); };
    for (const k of LETTERS) { const r = L.find(x => x.letter === letterDb(k)); if (r) pagesOf(l => letterPath(l, k), r.n, r.u); }
    for (const r of T) if (THEME[r.theme]) pagesOf(l => themePath(l, r.theme), r.n, r.u);
    for (const r of P) out.push(`<url><loc>${origin}/phrases/${r.cat}/</loc><lastmod>${day(r.u)}</lastmod></url>`);
    return new Response(xml(out.join('')), { headers: H });
  }
  const tm = /^terms-(\d{1,3})$/.exec(part);
  if (tm) {
    // Reverse pages: only when switched on. Each term has its own address per language, so no hreflang pairs here.
    const n = parseInt(tm[1], 10);
    if (env.REVERSE_PAGES !== '1' || n < 1) return new Response('not found', { status: 404 });
    let rows = [];
    try { rows = (await env.DB.prepare(`SELECT lang, term FROM dictionary_terms GROUP BY lang, term ORDER BY lang, term LIMIT ${SITEMAP_CHUNK} OFFSET ${(n - 1) * SITEMAP_CHUNK}`).all()).results; } catch {}
    if (!rows.length) return new Response('not found', { status: 404 });
    return new Response(xml(rows.map(r => `<url><loc>${origin}${termPath(r.lang, r.term.replace(/ /g, '-'))}</loc></url>`).join('')), { headers: H });
  }
  const m = /^([a-z0-9]+)-(\d{1,3})$/.exec(part);
  if (!m) return new Response('not found', { status: 404 });
  const key = m[1], n = parseInt(m[2], 10);
  if (n < 1) return new Response('not found', { status: 404 });
  const cond = key === 'other' ? "letter NOT IN (" + LETTERS.map(k => `'${letterDb(k)}'`).join(',') + ")" : 'letter = ?1';
  let rows = [];
  try {
    const st = env.DB.prepare(`SELECT slug, updated_at, es FROM dictionary_entries WHERE status = 'published' AND kind = 'word' AND ${INDEXABLE_SQL} AND ${cond} ORDER BY skel_latin, slug LIMIT ${SITEMAP_CHUNK} OFFSET ${(n - 1) * SITEMAP_CHUNK}`);
    rows = (key === 'other' ? await st.all() : await st.bind(letterDb(key)).all()).results;
  } catch {}
  if (!rows.length) return new Response('not found', { status: 404 });
  return new Response(xml(rows.map(r => urls(origin, l => wordPath(l, r.slug), '', day(r.updated_at), indexed(env).filter(l => l !== 'es' || r.es))).join('')), { headers: H });
}
