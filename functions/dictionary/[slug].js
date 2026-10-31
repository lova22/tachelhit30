// GET /dictionary/<slug>/ -> server-rendered word page. Only 'published' words exist; anything else is a 404.
// The page links to ~30 other pages (neighbours, same meaning, same theme, same beginning, letter, theme) so crawlers
// and readers can keep going, and it carries DefinedTerm + BreadcrumbList data. Entries missing a language or still
// waiting for review stay visible but are sent with noindex and are not in the sitemaps.
import { esc, publicRow } from '../_lib/dict.js';
import { frame, cached, notFound, crumbs, jsonLd, first, hitRow, letterKey, letterLabel, THEME } from '../_lib/dict-page.js';

const POS = { noun: 'noun', verb: 'verb', adj: 'adjective', adv: 'adverb', prep: 'preposition', pron: 'pronoun', num: 'number', other: '' };
const COLS = 'slug, latin, tif, fr, ar, en';

function chips(list) {
  return list.map(r => `<li><a href="/dictionary/${r.slug}/"><span class="tif" lang="zgh">${esc(r.tif)}</span> <b>${esc(r.latin)}</b> <small>${esc(first(r.en, 30) || first(r.fr, 30))}</small></a></li>`).join('');
}
const block = (title, list, cls = '') => (list && list.length ? `<section class="rel ${cls}"><h2>${esc(title)}</h2><ul class="chips">${chips(list)}</ul></section>` : '');
const empty = (title, what) => `<section class="card sec empty"><h3>${esc(title)}</h3><p class="muted">Not added yet. <a href="#report" data-open-report="${esc(what)}">Suggest ${esc(what)}</a></p></section>`;

export async function onRequestGet(ctx) {
  const { params, request, env, next } = ctx;
  const slug = String(params.slug || '').toLowerCase();
  if (!slug || !/^[a-z0-9-]{1,70}$/.test(slug)) return next();
  return cached(ctx, async () => {
    let row;
    try { row = await env.DB.prepare("SELECT * FROM dictionary_entries WHERE slug = ?1 AND status = 'published' AND kind = 'word'").bind(slug).first(); } catch { return new Response('unavailable', { status: 503 }); }
    if (!row) return notFound(env, request);
    const origin = new URL(request.url).origin, url = `${origin}/dictionary/${slug}/`;
    const sk = row.skel_latin || '', pre = sk.slice(0, 3);
    const OKS = "status = 'published' AND kind = 'word'";
    const stmts = [
      env.DB.prepare(`SELECT ${COLS} FROM dictionary_entries WHERE ${OKS} AND (skel_latin < ?1 OR (skel_latin = ?1 AND slug < ?2)) ORDER BY skel_latin DESC, slug DESC LIMIT 2`).bind(sk, slug),
      env.DB.prepare(`SELECT ${COLS} FROM dictionary_entries WHERE ${OKS} AND (skel_latin > ?1 OR (skel_latin = ?1 AND slug > ?2)) ORDER BY skel_latin, slug LIMIT 2`).bind(sk, slug),
      env.DB.prepare(`SELECT e.slug, e.latin, e.tif, e.fr, e.ar, e.en FROM dictionary_links l JOIN dictionary_entries e ON e.slug = l.b WHERE l.a = ?1 AND e.status = 'published' LIMIT 8`).bind(slug),
      env.DB.prepare(`SELECT ${COLS} FROM dictionary_entries WHERE ${OKS} AND theme = ?1 AND theme != '' AND slug != ?2 ORDER BY ((id * 2654435761 + ?3) % 1000003) LIMIT 8`).bind(row.theme || '', slug, row.id),
      env.DB.prepare(`SELECT ${COLS} FROM dictionary_entries WHERE ${OKS} AND skel_latin >= ?1 AND skel_latin < ?2 AND slug != ?3 ORDER BY q DESC, skel_latin LIMIT 8`).bind(pre, pre + '￿', slug),
    ];
    let prev = [], nextW = [], syn = [], sameTheme = [], prefix = [];
    try { const r = await env.DB.batch(stmts); prev = r[0].results.reverse(); nextW = r[1].results; syn = r[2].results; sameTheme = r[3].results; prefix = r[4].results; } catch {}
    const seen = new Set([slug, ...prev.map(x => x.slug), ...nextW.map(x => x.slug), ...syn.map(x => x.slug)]);
    sameTheme = sameTheme.filter(x => !seen.has(x.slug)); sameTheme.forEach(x => seen.add(x.slug));
    prefix = prefix.filter(x => !seen.has(x.slug)).slice(0, 6);

    const e = publicRow(row);
    const lk = letterKey(row.letter || ''), th = THEME[row.theme || ''];
    const pos = POS[e.pos] !== undefined ? POS[e.pos] : e.pos;
    const en1 = first(e.en), fr1 = first(e.fr), ar1 = first(e.ar);
    const title = `${e.latin} (${e.tif}): ${[en1, fr1, ar1].filter(Boolean).join(' · ')} | Amazigh dictionary`;
    const desc = `${e.latin} (${e.tif}) in Amazigh${e.en ? ' means “' + e.en + '” in English' : ''}${e.fr ? ', “' + e.fr + '” in French' : ''}${e.ar ? ' and “' + e.ar + '” in Arabic' : ''}. Related words and spelling in the Tachelhit 30 dictionary.`.slice(0, 300);
    const trail = [];
    if (lk) trail.push({ name: `Letter ${letterLabel(lk)}`, path: `/dictionary/letter/${lk}/` });
    trail.push({ name: e.latin, path: `/dictionary/${slug}/` });
    const bc = crumbs(origin, trail);
    const term = jsonLd({
      '@context': 'https://schema.org', '@type': 'DefinedTerm', '@id': url + '#term', url, name: e.latin, alternateName: e.tif, termCode: slug, inLanguage: 'zgh',
      description: [e.en && 'English: ' + e.en, e.fr && 'Français: ' + e.fr, e.ar && 'العربية: ' + e.ar].filter(Boolean).join(' | '),
      inDefinedTermSet: { '@type': 'DefinedTermSet', '@id': origin + '/dictionary/', name: 'Tachelhit 30 Amazigh dictionary', url: origin + '/dictionary/' },
    });
    const exHtml = e.examples.map(x => `<div class="card"><p class="tif big2" lang="zgh">${esc(x.tif)}</p>${x.latin ? `<p class="muted">${esc(x.latin)}</p>` : ''}<p><b>EN</b> ${esc(x.en)}</p><p><b>FR</b> ${esc(x.fr)}</p><p dir="rtl" lang="ar"><b>AR</b> ${esc(x.ar)}</p></div>`).join('');
    const body = `${bc.html}<article>
<p class="eyebrow muted">Standard Amazigh${pos ? ' · ' + esc(pos) : ''}${th ? ` · <a href="/dictionary/theme/${th.key}/">${esc(th.en)}</a>` : ''}</p>
<h1 class="tif" lang="zgh" style="font-size:clamp(2.6rem,9vw,4.4rem)">${esc(e.tif)}</h1>
<p class="lead" style="margin-top:6px">${esc(e.latin)}</p>
<div class="grid">
${e.en ? `<div class="card"><span class="pill blue">English</span><p style="font-size:1.2rem;color:var(--ink)">${esc(e.en)}</p></div>` : ''}
${e.fr ? `<div class="card"><span class="pill blue">Français</span><p style="font-size:1.2rem;color:var(--ink)">${esc(e.fr)}</p></div>` : ''}
${e.ar ? `<div class="card"><span class="pill blue">العربية</span><p dir="rtl" lang="ar" style="font-size:1.3rem;color:var(--ink);font-family:var(--arabic)">${esc(e.ar)}</p></div>` : ''}
</div>
${e.note ? `<div class="note">${esc(e.note)}</div>` : ''}
<div class="grid secs">
${e.etymology ? `<section class="card sec"><h3>Origin</h3><p>${esc(e.etymology)}</p></section>` : empty('Origin', 'the origin of this word')}
${e.forms ? `<section class="card sec"><h3>Forms and conjugation</h3><p>${esc(e.forms)}</p></section>` : empty('Forms and conjugation', 'forms of this word')}
</div>
<h2>Examples</h2>
${exHtml ? `<div class="grid">${exHtml}</div>` : `<div class="card sec empty"><p class="muted">No example sentence yet. <a href="#report" data-open-report="an example sentence">Suggest an example</a></p></div>`}
${block('Next to it in the dictionary', [...prev, ...nextW], 'near')}
${block('Same meaning', syn)}
${th ? block(`More words: ${th.en}`, sameTheme) : ''}
${block(`Words that begin like “${e.latin.slice(0, 3)}”`, prefix)}
<section class="rel"><h2>Browse the dictionary</h2><p>${lk ? `<a class="btn btn-sm" href="/dictionary/letter/${lk}/">All words starting with ${esc(letterLabel(lk))}</a> ` : ''}${th ? `<a class="btn btn-sm" href="/dictionary/theme/${th.key}/">All words: ${esc(th.en)}</a> ` : ''}<a class="btn btn-sm" href="/dictionary/">Search the dictionary</a> <a class="btn btn-sm" href="/phrases/">Useful phrases</a> <a class="btn btn-sm" href="/learn/">Learn Tashelhit</a></p></section>
<div id="report" class="fbbox" data-slug="${esc(slug)}" data-word="${esc(e.latin)}"></div>
<p class="sub" style="margin-top:22px">Spelling follows Tifinagh-IRCAM. <a href="#report" data-open-report="a correction">Report a problem</a> with this word.</p>
</article>`;
    const noindex = !(row.fr && row.ar && row.en) || row.needs_review === 1;
    return frame(env, request, { title, desc, body, head: bc.ld + term, path: `/dictionary/${slug}/`, noindex, maxAge: 600 });
  });
}
