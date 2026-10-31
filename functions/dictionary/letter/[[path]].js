// GET /dictionary/letter/<key>/ and /dictionary/letter/<key>/<page>/ -> every word starting with a letter, 100 per page,
// plain links a crawler can follow. This is how every word becomes reachable from the dictionary home page.
import { esc } from '../../_lib/dict.js';
import { frame, cached, notFound, crumbs, alphabetNav, themeLinks, hitRow, pager, LETTERS, letterDb, letterLabel, PER_PAGE } from '../../_lib/dict-page.js';

export async function onRequestGet(ctx) {
  const { params, request, env } = ctx;
  const parts = [].concat(params.path || []);
  const key = String(parts[0] || '').toLowerCase(), page = parts[1] === undefined ? 1 : parseInt(parts[1], 10);
  if (!LETTERS.includes(key) || parts.length > 2 || !(page >= 1) || String(page) !== String(parts[1] === undefined ? 1 : parts[1])) return notFound(env, request);
  if (parts[1] === '1') return Response.redirect(new URL(`/dictionary/letter/${key}/`, request.url).href, 301);
  return cached(ctx, async () => {
    const L = letterLabel(key), db = letterDb(key), origin = new URL(request.url).origin;
    let total = 0, rows = [];
    try {
      total = (await env.DB.prepare("SELECT COUNT(*) n FROM dictionary_entries WHERE status = 'published' AND kind = 'word' AND letter = ?1").bind(db).first()).n;
      rows = (await env.DB.prepare("SELECT slug, latin, tif, fr, ar, en FROM dictionary_entries WHERE status = 'published' AND kind = 'word' AND letter = ?1 ORDER BY skel_latin, slug LIMIT ?2 OFFSET ?3").bind(db, PER_PAGE, (page - 1) * PER_PAGE).all()).results;
    } catch { return new Response('unavailable', { status: 503 }); }
    const pages = Math.max(1, Math.ceil(total / PER_PAGE));
    if (page > pages) return notFound(env, request);
    const base = `/dictionary/letter/${key}/`;
    const bc = crumbs(origin, [{ name: `Letter ${L}`, path: base }].concat(page > 1 ? [{ name: `Page ${page}`, path: `${base}${page}/` }] : []));
    const title = `Amazigh words starting with ${L}${page > 1 ? ` (page ${page})` : ''} | Tachelhit 30 dictionary`;
    const desc = `${total} Amazigh words beginning with ${L}, in Tifinagh and Latin letters, with meanings in English, French and Arabic.${page > 1 ? ` Page ${page} of ${pages}.` : ''}`;
    const body = `${bc.html}<h1>Amazigh words starting with ${esc(L)}</h1>
<p class="lead">${total} words, in alphabetical order${pages > 1 ? ` · page ${page} of ${pages}` : ''}. Click a word for its meanings and related words.</p>
${alphabetNav(key)}
<div class="res">${rows.map(hitRow).join('')}</div>
${pager(base, page, pages)}
<section class="rel"><h2>Browse by theme</h2>${themeLinks()}</section>`;
    return frame(env, request, { title, desc, body, head: bc.ld, path: page > 1 ? `${base}${page}/` : base });
  });
}
