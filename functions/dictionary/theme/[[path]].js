// GET /dictionary/theme/<key>/ and /dictionary/theme/<key>/<page>/ -> words of one theme (politics, family, food...).
import { esc } from '../../_lib/dict.js';
import { frame, cached, notFound, crumbs, alphabetNav, themeLinks, hitRow, pager, THEME, PER_PAGE } from '../../_lib/dict-page.js';

export async function onRequestGet(ctx) {
  const { params, request, env } = ctx;
  const parts = [].concat(params.path || []);
  const key = String(parts[0] || '').toLowerCase(), page = parts[1] === undefined ? 1 : parseInt(parts[1], 10);
  const th = THEME[key];
  if (!th || parts.length > 2 || !(page >= 1) || String(page) !== String(parts[1] === undefined ? 1 : parts[1])) return notFound(env, request);
  if (parts[1] === '1') return Response.redirect(new URL(`/dictionary/theme/${key}/`, request.url).href, 301);
  return cached(ctx, async () => {
    const origin = new URL(request.url).origin;
    let total = 0, rows = [];
    try {
      total = (await env.DB.prepare("SELECT COUNT(*) n FROM dictionary_entries WHERE status = 'published' AND kind = 'word' AND theme = ?1").bind(key).first()).n;
      rows = (await env.DB.prepare("SELECT slug, latin, tif, fr, ar, en FROM dictionary_entries WHERE status = 'published' AND kind = 'word' AND theme = ?1 ORDER BY skel_latin, slug LIMIT ?2 OFFSET ?3").bind(key, PER_PAGE, (page - 1) * PER_PAGE).all()).results;
    } catch { return new Response('unavailable', { status: 503 }); }
    const pages = Math.max(1, Math.ceil(total / PER_PAGE));
    if (page > pages) return notFound(env, request);
    const base = `/dictionary/theme/${key}/`;
    const bc = crumbs(origin, [{ name: th.en, path: base }].concat(page > 1 ? [{ name: `Page ${page}`, path: `${base}${page}/` }] : []));
    const title = `${th.en} in Amazigh: ${total} words with Tifinagh and meanings${page > 1 ? ` (page ${page})` : ''} | Tachelhit 30`;
    const desc = `Amazigh vocabulary on “${th.en}” (${th.fr}): ${total} words in Tifinagh and Latin letters, with meanings in English, French and Arabic.`;
    const body = `${bc.html}<h1>${esc(th.en)} in Amazigh</h1>
<p class="lead">${total} words on this theme${pages > 1 ? ` · page ${page} of ${pages}` : ''}. In French: <i>${esc(th.fr)}</i>.</p>
<div class="res">${rows.map(hitRow).join('')}</div>
${pager(base, page, pages)}
<section class="rel"><h2>Other themes</h2>${themeLinks()}</section>
<section class="rel"><h2>By letter</h2>${alphabetNav('')}</section>`;
    return frame(env, request, { title, desc, body, head: bc.ld, path: page > 1 ? `${base}${page}/` : base });
  });
}
