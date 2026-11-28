// GET /sitemap-grammar.xml -> hub, study guide, glossary, book contents and chapter pages of the grammar section,
// in en, fr, ar and es with hreflang pairs. Empty until the env var GRAM_PUBLIC=1 (the pages are noindex until then).
import { GBASE, gramIndexable } from './_lib/gram.js';
const LANGS = ['en', 'fr', 'ar', 'es'];
const HTML = { en: 'en', fr: 'fr', ar: 'ar', es: 'es' };
const H = { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' };
const wrap = u => `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${u}</urlset>`;

export async function onRequestGet({ request, env }) {
  if (env.GRAM_PUBLIC !== '1') return new Response(wrap(''), { headers: H });
  const origin = new URL(request.url).origin;
  const rests = [{ rest: '' }, { rest: 'guide/' }, { rest: 'glossary/' }];
  try {
    const books = (await env.DB.prepare('SELECT id FROM grammar_books').all()).results;
    const chapters = (await env.DB.prepare('SELECT book, sid FROM grammar_sections WHERE level = 1 ORDER BY book, position').all()).results;
    const langs = (await env.DB.prepare("SELECT DISTINCT book, CASE WHEN instr(sid, '.') > 0 THEN substr(sid, 1, instr(sid, '.') - 1) ELSE sid END ch, lang FROM grammar_blocks").all()).results;
    const avail = {}; for (const r of langs) (avail[r.book + '/' + r.ch] ||= new Set()).add(r.lang);
    for (const b of books) rests.push({ rest: b.id + '/' });
    // A chapter is listed in a language only when it has an edition in that language and the page is indexable (our drafts stay out until reviewed).
    for (const c of chapters) rests.push({ rest: `${c.book}/${c.sid}/`, book: c.book, av: avail[c.book + '/' + c.sid] || new Set(['fr']) });
    var list = rests;
  } catch { return new Response(wrap(''), { headers: H }); }
  const out = list.map(({ rest, book, av }) => {
    const ok = av ? LANGS.filter(l => av.has(l) && gramIndexable(env, l, l, book)) : LANGS;
    if (!ok.length) return '';
    const alts = ok.map(l => `<xhtml:link rel="alternate" hreflang="${HTML[l]}" href="${origin}${GBASE[l]}${rest}"/>`).join('') + (ok.includes('en') ? `<xhtml:link rel="alternate" hreflang="x-default" href="${origin}${GBASE.en}${rest}"/>` : '');
    return ok.map(l => `<url><loc>${origin}${GBASE[l]}${rest}</loc>${alts}</url>`).join('');
  });
  return new Response(wrap(out.join('')), { headers: H });
}
