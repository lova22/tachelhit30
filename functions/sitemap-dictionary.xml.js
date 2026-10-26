// GET /sitemap-dictionary.xml -> published entries only. Drafts and entries in review never appear.
export async function onRequestGet({ request, env }) {
  const origin = new URL(request.url).origin;
  let rows = [];
  try { rows = (await env.DB.prepare("SELECT slug, updated_at FROM dictionary_entries WHERE status = 'published' ORDER BY slug LIMIT 5000").all()).results; } catch {}
  const urls = rows.map(r => `<url><loc>${origin}/dictionary/${r.slug}/</loc><lastmod>${new Date(r.updated_at).toISOString().slice(0, 10)}</lastmod></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=600' } });
}
