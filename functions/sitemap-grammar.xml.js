// GET /sitemap-grammar.xml -> hub, study guide, glossary, book contents and chapter pages of the grammar section,
// in en, fr, ar and es with hreflang pairs. Empty until the env var GRAM_PUBLIC=1 (the pages are noindex until then).
import { GBASE } from './_lib/gram.js';
const LANGS = ['en', 'fr', 'ar', 'es'];
const HTML = { en: 'en', fr: 'fr', ar: 'ar', es: 'es' };
const H = { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' };
const wrap = u => `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${u}</urlset>`;

export async function onRequestGet({ request, env }) {
  if (env.GRAM_PUBLIC !== '1') return new Response(wrap(''), { headers: H });
  const origin = new URL(request.url).origin;
  const rests = ['', 'guide/', 'glossary/'];
  try {
    const books = (await env.DB.prepare('SELECT id FROM grammar_books').all()).results;
    const chapters = (await env.DB.prepare('SELECT book, sid FROM grammar_sections WHERE level = 1 ORDER BY book, position').all()).results;
    for (const b of books) rests.push(b.id + '/');
    for (const c of chapters) rests.push(`${c.book}/${c.sid}/`);
  } catch { return new Response(wrap(''), { headers: H }); }
  const out = rests.map(rest => {
    const alts = LANGS.map(l => `<xhtml:link rel="alternate" hreflang="${HTML[l]}" href="${origin}${GBASE[l]}${rest}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${origin}${GBASE.en}${rest}"/>`;
    return LANGS.map(l => `<url><loc>${origin}${GBASE[l]}${rest}</loc>${alts}</url>`).join('');
  });
  return new Response(wrap(out.join('')), { headers: H });
}
