// GET /phrases/<category>/ -> server-rendered list of published phrases (good for search engines).
// Frame comes from the static page /phrases-template/. Only 'published' phrases are shown.
import { esc, publicRow, PHRASE_CATS } from '../_lib/dict.js';

export async function onRequestGet({ params, request, env, next }) {
  const cat = String(params.cat || '').toLowerCase();
  if (!PHRASE_CATS[cat]) return next();
  let rows;
  try { rows = (await env.DB.prepare("SELECT * FROM dictionary_entries WHERE status = 'published' AND kind = 'phrase' AND cat = ?1 ORDER BY id").bind(cat).all()).results; } catch { return new Response('unavailable', { status: 503 }); }
  const origin = new URL(request.url).origin;
  const [name, blurb] = PHRASE_CATS[cat];
  const tpl = await env.ASSETS.fetch(new URL('/phrases-template/', origin));
  let html = await tpl.text();
  const list = rows.map(publicRow).map(e => `<div class="card phrase">
<p class="pl">${esc(e.latin)}</p>${e.tif ? `<p class="tif big2" lang="zgh">${esc(e.tif)}</p>` : ''}
<p><span class="pill blue">EN</span> ${esc(e.en)}</p><p><span class="pill blue">FR</span> ${esc(e.fr)}</p><p dir="rtl" lang="ar"><span class="pill blue">AR</span> ${esc(e.ar)}</p>${e.note ? `<p class="sub">${esc(e.note)}</p>` : ''}</div>`).join('');
  const body = `<h1>${esc(name)}</h1><p class="lead">${esc(blurb)}</p>
${rows.length ? `<div class="grid">${list}</div>` : '<div class="note">The phrases for this topic are being checked. They appear here once they have been reviewed.</div>'}
<div class="hero"><a class="btn btn-primary" href="/phrases/">All phrase topics</a><a class="btn" href="/">Learn with the course</a></div>
<p class="sub" style="margin-top:22px">Every phrase is checked by a person before it is published. No automatic translation is used.</p>`;
  const title = `${name}: Amazigh phrases with English, French and Arabic | Tachelhit 30`;
  const desc = `${blurb} Amazigh phrases with English, French and Arabic meanings. Every phrase is reviewed before it is published.`;
  html = html.replace('%%BODY%%', () => body).replaceAll('%%TITLE%%', esc(title)).replaceAll('%%DESC%%', esc(desc)).replaceAll('/phrases-template/', `/phrases/${cat}/`);
  const headers = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' };
  if (!rows.length) headers['X-Robots-Tag'] = 'noindex';
  return new Response(html, { headers });
}
