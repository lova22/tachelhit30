// GET /api/dictionary?q=word&limit=24&offset=0  -> { total, rows:[{slug,latin,tif,pos,fr,ar,en}] }
// Public. Only entries with status 'published' can ever be returned.
import { skel, patterns, PHRASE_CATS } from '../../_lib/dict.js';
const like = s => s.replace(/[\\%_]/g, c => '\\' + c);
export async function onRequestGet(ctx) {
  const { request, env } = ctx;
  const u = new URL(request.url);
  // Short edge cache: the same search is not re-read from D1 every time (D1 free tier bills rows read).
  let cache = null; try { cache = caches.default; } catch {}
  const key = new Request(u.origin + u.pathname + u.search, { method: 'GET' });
  if (cache) { const hit = await cache.match(key); if (hit) return hit; }
  const res = await run(u, env);
  if (cache && res.status === 200) { try { ctx.waitUntil(cache.put(key, res.clone())); } catch {} }
  return res;
}
async function run(u, env) {
  const q = (u.searchParams.get('q') || '').trim().slice(0, 80);
  const limit = Math.min(Math.max(parseInt(u.searchParams.get('limit') || '24', 10) || 24, 1), 50);
  const offset = Math.max(parseInt(u.searchParams.get('offset') || '0', 10) || 0, 0);
  if (!env.DB) return Response.json({ total: 0, rows: [], error: 'unavailable' }, { status: 503 });
  try {
    const phrase = u.searchParams.get('kind') === 'phrase', cat = u.searchParams.get('cat') || '';
    let where = "status = 'published' AND kind = '" + (phrase ? 'phrase' : 'word') + "'", args = [], order = 'skel_latin, latin';
    if (phrase && PHRASE_CATS[cat]) where += " AND cat = '" + cat + "'";
    let bindCount = 0;
    if (q) {
      const ps = patterns(q);
      where += ' AND (' + ps.map((_, i) => `search LIKE ?${i + 1} ESCAPE '\\'`).join(' OR ') + ')';
      ps.forEach(p => args.push('%' + like(p) + '%'));
      bindCount = ps.length;
      args.push(skel(q));
      const k = args.length;
      order = `CASE WHEN skel_latin = ?${k} THEN 0 WHEN skel_latin LIKE ?${k} || '%' THEN 1 ELSE 2 END, skel_latin`;
    }
    const cnt = await env.DB.prepare('SELECT COUNT(*) n FROM dictionary_entries WHERE ' + where).bind(...args.slice(0, bindCount)).first();
    const { results } = await env.DB.prepare(`SELECT slug, kind, cat, latin, tif, pos, fr, ar, en, es FROM dictionary_entries WHERE ${where} ORDER BY ${order} LIMIT ${limit} OFFSET ${offset}`).bind(...args).all();
    return Response.json({ total: cnt ? cnt.n : 0, rows: results }, { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=86400' } });
  } catch (e) { return Response.json({ total: 0, rows: [], error: 'unavailable' }, { status: 503 }); }
}
