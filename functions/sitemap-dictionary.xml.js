// GET /sitemap-dictionary.xml -> sitemap INDEX. Words are split by first letter into files of at most 5,000 links
// (/sitemaps/dictionary/a-1.xml, a-2.xml ...), plus one file for the hub pages. Only entries that are fully filled in
// and reviewed are listed; the others stay out of Google (they also carry noindex).
import { INDEXABLE_SQL, SITEMAP_CHUNK, letterKey } from './_lib/dict-page.js';
const partKey = d => { const k = letterKey(d); return /^[a-z0-9]$|^gh$/.test(k) ? k : 'other'; };
export async function onRequestGet({ request, env }) {
  const origin = new URL(request.url).origin;
  let rows = [];
  try { rows = (await env.DB.prepare(`SELECT letter, COUNT(*) n, MAX(updated_at) u FROM dictionary_entries WHERE status = 'published' AND kind = 'word' AND ${INDEXABLE_SQL} GROUP BY letter`).all()).results; } catch {}
  const byKey = {};
  for (const r of rows) { const k = partKey(r.letter); byKey[k] = byKey[k] || { n: 0, u: 0 }; byKey[k].n += r.n; byKey[k].u = Math.max(byKey[k].u, r.u); }
  const items = [`<sitemap><loc>${origin}/sitemaps/dictionary/hubs.xml</loc></sitemap>`];
  for (const k of Object.keys(byKey).sort()) for (let i = 1; i <= Math.ceil(byKey[k].n / SITEMAP_CHUNK); i++) items.push(`<sitemap><loc>${origin}/sitemaps/dictionary/${k}-${i}.xml</loc><lastmod>${new Date(byKey[k].u).toISOString().slice(0, 10)}</lastmod></sitemap>`);
  if (env.REVERSE_PAGES === '1') {
    try {
      const c = (await env.DB.prepare('SELECT COUNT(*) n FROM (SELECT 1 FROM dictionary_terms GROUP BY lang, term)').first()).n;
      for (let i = 1; i <= Math.ceil(c / SITEMAP_CHUNK); i++) items.push(`<sitemap><loc>${origin}/sitemaps/dictionary/terms-${i}.xml</loc></sitemap>`);
    } catch {}
  }
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${items.join('')}</sitemapindex>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400, s-maxage=86400' } });
}
