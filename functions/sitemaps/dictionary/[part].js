// GET /sitemaps/dictionary/<letter>-<n>.xml (words) and /sitemaps/dictionary/hubs.xml (letter, theme and phrase pages).
import { INDEXABLE_SQL, SITEMAP_CHUNK, LETTERS, PER_PAGE, letterDb, THEME } from '../../_lib/dict-page.js';
const xml = u => `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${u}</urlset>`;
const H = { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=600' };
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
    const out = [`<url><loc>${origin}/dictionary/</loc></url>`];
    const pagesOf = (base, n, u) => { for (let p = 1; p <= Math.max(1, Math.ceil(n / PER_PAGE)); p++) out.push(`<url><loc>${origin}${base}${p === 1 ? '' : p + '/'}</loc><lastmod>${day(u)}</lastmod></url>`); };
    for (const k of LETTERS) { const r = L.find(x => x.letter === letterDb(k)); if (r) pagesOf(`/dictionary/letter/${k}/`, r.n, r.u); }
    for (const r of T) if (THEME[r.theme]) pagesOf(`/dictionary/theme/${r.theme}/`, r.n, r.u);
    for (const r of P) out.push(`<url><loc>${origin}/phrases/${r.cat}/</loc><lastmod>${day(r.u)}</lastmod></url>`);
    return new Response(xml(out.join('')), { headers: H });
  }
  const m = /^([a-z0-9]+)-(\d{1,3})$/.exec(part);
  if (!m) return new Response('not found', { status: 404 });
  const key = m[1], n = parseInt(m[2], 10);
  if (n < 1) return new Response('not found', { status: 404 });
  const cond = key === 'other' ? "letter NOT IN (" + LETTERS.map(k => `'${letterDb(k)}'`).join(',') + ")" : 'letter = ?1';
  let rows = [];
  try {
    const st = env.DB.prepare(`SELECT slug, updated_at FROM dictionary_entries WHERE status = 'published' AND kind = 'word' AND ${INDEXABLE_SQL} AND ${cond} ORDER BY skel_latin, slug LIMIT ${SITEMAP_CHUNK} OFFSET ${(n - 1) * SITEMAP_CHUNK}`);
    rows = (key === 'other' ? await st.all() : await st.bind(letterDb(key)).all()).results;
  } catch {}
  if (!rows.length) return new Response('not found', { status: 404 });
  return new Response(xml(rows.map(r => `<url><loc>${origin}/dictionary/${r.slug}/</loc><lastmod>${day(r.updated_at)}</lastmod></url>`).join('')), { headers: H });
}
