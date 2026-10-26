// GET /dictionary/<slug>/ -> server-rendered entry page (good for search engines).
// Only 'published' entries exist; anything else is a 404. The page frame (header, footer, styles) comes from the
// static template page /dictionary-entry-template/, so the entry looks like the rest of the site.
import { esc, publicRow } from '../_lib/dict.js';

const j = s => JSON.stringify(String(s)).slice(1, -1).replace(/</g, '\\u003c');
const POS = { noun: 'noun', verb: 'verb', adj: 'adjective', adv: 'adverb', prep: 'preposition', pron: 'pronoun', num: 'number', other: '' };

export async function onRequestGet({ params, request, env, next }) {
  const slug = String(params.slug || '').toLowerCase();
  if (!slug || !/^[a-z0-9-]{1,70}$/.test(slug)) return next();
  let row;
  try { row = await env.DB.prepare("SELECT * FROM dictionary_entries WHERE slug = ?1 AND status = 'published' AND kind = 'word'").bind(slug).first(); } catch { return new Response('unavailable', { status: 503 }); }
  const origin = new URL(request.url).origin;
  if (!row) {
    const nf = await env.ASSETS.fetch(new URL('/dictionary/', origin));
    return new Response(nf.body, { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' } });
  }
  const e = publicRow(row);
  const tpl = await env.ASSETS.fetch(new URL('/dictionary-entry-template/', origin));
  let html = await tpl.text();
  const pos = POS[e.pos] !== undefined ? POS[e.pos] : e.pos;
  const title = `${e.latin} (${e.tif}): meaning in English, French and Arabic | Amazigh dictionary`;
  const desc = `${e.latin} ${e.tif}: ${e.en}. ${e.fr}. ${e.ar}. Standard Amazigh in Tifinagh-IRCAM.`;
  const ex = e.examples.map(x => `<div class="card"><p class="tif big2" lang="zgh">${esc(x.tif)}</p>${x.latin ? `<p class="muted">${esc(x.latin)}</p>` : ''}<p><b>EN</b> ${esc(x.en)}</p><p><b>FR</b> ${esc(x.fr)}</p><p dir="rtl" lang="ar"><b>AR</b> ${esc(x.ar)}</p></div>`).join('');
  const body = `<article>
<p class="eyebrow muted">Standard Amazigh${pos ? ' · ' + esc(pos) : ''}</p>
<h1 class="tif" lang="zgh" style="font-size:clamp(2.6rem,9vw,4.4rem)">${esc(e.tif)}</h1>
<p class="lead" style="margin-top:6px">${esc(e.latin)}</p>
<div class="grid">
<div class="card"><span class="pill blue">English</span><p style="font-size:1.2rem;color:var(--ink)">${esc(e.en)}</p></div>
<div class="card"><span class="pill blue">Français</span><p style="font-size:1.2rem;color:var(--ink)">${esc(e.fr)}</p></div>
<div class="card"><span class="pill blue">العربية</span><p dir="rtl" lang="ar" style="font-size:1.3rem;color:var(--ink);font-family:var(--arabic)">${esc(e.ar)}</p></div>
</div>
${e.note ? `<div class="note">${esc(e.note)}</div>` : ''}
${ex ? `<h2>Examples</h2><div class="grid">${ex}</div>` : ''}
<div class="hero"><a class="btn btn-primary" href="/dictionary/">Search the dictionary</a><a class="btn" href="/tools/keyboard/">Tifinagh keyboard</a></div>
<p class="sub" style="margin-top:22px">Spelling follows Tifinagh-IRCAM. Entries are published only after review.</p>
</article>`;
  const jld = j(e.latin), jd = j(`${e.en}; ${e.fr}; ${e.ar}`);
  html = html.replace('%%ENTRY%%', () => body)
    .replaceAll('%%TITLE%%', esc(title)).replaceAll('%%DESC%%', esc(desc))
    .replaceAll('%%JNAME%%', jld + ' ' + j(e.tif)).replaceAll('%%JDESC%%', jd)
    .replaceAll('/dictionary-entry-template/', `/dictionary/${slug}/`);
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}
