// The three server-rendered dictionary page types (word, letter, theme), each in English, French or Arabic.
// The route files under functions/dictionary, functions/fr/dictionnaire and functions/ar/qamus only call these.
import { esc, publicRow, fold, arNorm } from './dict.js';
import { frame, cached, notFound, crumbs, jsonLd, first, hitRow, letterKey, letterLabel, letterDb, THEME, LETTERS, alphabetNav, themeLinks, pager, meaningOrder, PER_PAGE } from './dict-page.js';
import { LANGS, indexed, DL, S, wordPath, letterPath, themePath, themeName, altLinks } from './dict-i18n.js';
import { WL, EDITOR } from './dict-word-i18n.js';
import { shareHtml } from './share.js';
import { gramCard, conjCard } from './dict-gram.js';

const COLS = 'slug, latin, tif, fr, ar, en, es';
const LABEL = { en: 'English', fr: 'Français', ar: 'العربية', es: 'Español', zgh: 'ⵜⴰⵎⴰⵣⵉⵖⵜ' };
const EX = { en: 'EN', fr: 'FR', ar: 'AR', es: 'ES', zgh: 'ZGH' };

function chips(list, lang) {
  const o = meaningOrder(lang);
  return list.map(r => `<li><a href="${wordPath(lang, r.slug)}"><span class="tif" lang="zgh">${esc(r.tif)}</span> <b>${esc(r.latin)}</b> <small>${esc(first(r[o[0]], 30) || first(r[o[1]], 30))}</small></a></li>`).join('');
}
const block = (title, list, lang, cls = '') => (list && list.length ? `<section class="rel ${cls}"><h2>${esc(title)}</h2><ul class="chips">${chips(list, lang)}</ul></section>` : '');
const empty = (T, title, what) => `<section class="card sec empty"><h3>${esc(title)}</h3><p class="muted">${esc(T.notYet)} <a href="#report" data-open-report="${esc(what)}">${esc(T.suggest(what))}</a></p></section>`;

// The meaning fields come from imported dictionaries and carry numbering, brackets, articles and plurals ("pupil / pupils; 1) student 2) apprentice").
// tidy() turns one such text into a short list of clean, distinct meanings: no numbers, no brackets, no articles, no plural twins.
const strip = (lang, t) => (lang === 'ar' ? t.replace(/^ال/, '') : lang === 'fr' ? t.replace(/^(l['’]|(?:les|le|la|un|une|des)\s+)/i, '') : lang === 'es' ? t.replace(/^(?:el|la|los|las|un|una|unos|unas)\s+/i, '') : t.replace(/^(the|a|an)\s+/i, ''));
export function tidy(text, lang, max = 6) {
  const raw = String(text || '').replace(/\([^)]*\)?/g, ' ').replace(/\[[^\]]*\]?/g, ' ').replace(/\d+\s*[).]\s*/g, ';').split(/[;؛,،\/|\n]/);
  const seen = new Map();
  for (let t of raw) {
    t = t.replace(/\s+/g, ' ').trim();
    t = strip(lang, t).trim();
    if (!t) continue;
    const key = lang === 'ar' ? arNorm(t).replace(/[ً-ٰٟ]/g, '') : fold(t);
    if (key && !seen.has(key)) seen.set(key, t);
  }
  const keys = [...seen.keys()];
  const plural = k => keys.some(o => o !== k && (k === o + 's' || k === o + 'x' || k === o + 'es'));
  return keys.filter(k => !(lang !== 'ar' && plural(k))).map(k => seen.get(k)).slice(0, max);
}
const meaningBox = (lang, k, text) => {
  const list = tidy(text, k);
  if (!list.length) return '';
  const ar = k === 'ar' ? ' dir="rtl" lang="ar"' : '';
  return `<div class="mbox"${ar}><small>${LABEL[k]}</small><b>${esc(list[0])}</b>${list.length > 1 ? `<span class="alts">${list.slice(1).map(x => `<span>${esc(x)}</span>`).join('')}</span>` : ''}</div>`;
};

// Meta descriptions stay under about 160 characters and end on a whole sentence, so search results and AI answers never quote half a clause.
// Title length: search results show about 60 characters. The meanings come from the data; we only drop trailing meanings (then cut the first one at a word boundary) until the title fits.
export const TITLE_MAX = 60;
export function fitTitle(T, e, list, max = TITLE_MAX) {
  const mk = (l, brand) => { const t = T.wTitle(e, l.join(' · ')); return brand ? t : t.replace(/ \| [^|]*$/, ''); };
  for (const brand of [true, false]) for (let n = list.length; n >= 1; n--) { const t = mk(list.slice(0, n), brand); if (t.length <= max) return t; }
  if (!list.length) return mk([], false);
  const w = list[0].split(' ');
  while (w.length > 1 && mk([w.join(' ') + '…'], false).length > max) w.pop();
  return mk([w.join(' ') + (w.length < list[0].split(' ').length ? '…' : '')], false);
}

const brief = (d, max = 158) => {
  d = String(d || '').replace(/\s+/g, ' ').trim();
  if (d.length <= max) return d;
  const sentences = d.match(/[^.!?؟]+[.!?؟]+(?:\s|$)/g) || [];
  let out = '';
  for (const x of sentences) { if ((out + x).trim().length > max) break; out += x; }
  return (out.trim() || d.slice(0, max - 1).replace(/\s+\S*$/, '') + '…');
};

export async function wordPage(ctx, lang) {
  const { params, request, env, next } = ctx;
  const slug = String(params.slug || '').toLowerCase();
  if (!slug || !/^[a-z0-9-]{1,70}$/.test(slug)) return next();
  const T = S[lang], D = DL[lang];
  return cached(ctx, async () => {
    let row;
    try { row = await env.DB.prepare("SELECT * FROM dictionary_entries WHERE slug = ?1 AND status = 'published' AND kind = 'word'").bind(slug).first(); } catch { return new Response('unavailable', { status: 503 }); }
    if (!row) return notFound(env, request, lang);
    const origin = new URL(request.url).origin, url = `${origin}${wordPath(lang, slug)}`;
    const sk = row.skel_latin || '', pre = sk.slice(0, 3);
    const OKS = "status = 'published' AND kind = 'word'";
    const stmts = [
      env.DB.prepare(`SELECT ${COLS} FROM dictionary_entries WHERE ${OKS} AND (skel_latin < ?1 OR (skel_latin = ?1 AND slug < ?2)) ORDER BY skel_latin DESC, slug DESC LIMIT 2`).bind(sk, slug),
      env.DB.prepare(`SELECT ${COLS} FROM dictionary_entries WHERE ${OKS} AND (skel_latin > ?1 OR (skel_latin = ?1 AND slug > ?2)) ORDER BY skel_latin, slug LIMIT 2`).bind(sk, slug),
      env.DB.prepare(`SELECT e.slug, e.latin, e.tif, e.fr, e.ar, e.en, e.es FROM dictionary_links l JOIN dictionary_entries e ON e.slug = l.b WHERE l.a = ?1 AND e.status = 'published' LIMIT 8`).bind(slug),
      env.DB.prepare(`SELECT ${COLS} FROM dictionary_entries WHERE ${OKS} AND theme = ?1 AND theme != '' AND slug != ?2 AND id > ?3 ORDER BY id LIMIT 8`).bind(row.theme || '', slug, row.id),
      env.DB.prepare(`SELECT ${COLS} FROM dictionary_entries WHERE ${OKS} AND skel_latin >= ?1 AND skel_latin < ?2 AND slug != ?3 ORDER BY skel_latin, slug LIMIT 8`).bind(pre, pre + '￿', slug),
    ];
    let prev = [], nextW = [], syn = [], sameTheme = [], prefix = [];
    try { const r = await env.DB.batch(stmts); prev = r[0].results.reverse(); nextW = r[1].results; syn = r[2].results; sameTheme = r[3].results; prefix = r[4].results; } catch {}
    const seen = new Set([slug, ...prev.map(x => x.slug), ...nextW.map(x => x.slug), ...syn.map(x => x.slug)]);
    sameTheme = sameTheme.filter(x => !seen.has(x.slug)); sameTheme.forEach(x => seen.add(x.slug));
    prefix = prefix.filter(x => !seen.has(x.slug)).slice(0, 6);

    const e = publicRow(row);
    const lk = letterKey(row.letter || ''), th = THEME[row.theme || ''], tn = th ? themeName(lang, th) : '';
    const pos = T.pos[e.pos] !== undefined ? T.pos[e.pos] : e.pos;
    const ord = meaningOrder(lang);
    const partList = ord.map(k => first(e[k])).filter(Boolean);
    const parts = partList.join(' · ');
    const title = fitTitle(T, e, partList), desc = brief(T.wDesc(e));
    const trail = [];
    if (lk) trail.push({ name: T.letter(letterLabel(lk)), path: letterPath(lang, lk) });
    trail.push({ name: e.latin, path: wordPath(lang, slug) });
    const bc = crumbs(origin, trail, lang);
    const term = jsonLd({
      '@context': 'https://schema.org', '@type': 'DefinedTerm', '@id': url + '#term', url, name: e.latin, alternateName: e.tif, termCode: slug, inLanguage: 'zgh', dateModified: row.updated_at ? new Date(row.updated_at).toISOString() : undefined, isPartOf: { '@type': 'WebSite', '@id': origin + '/#website' }, author: { '@type': 'Person', '@id': origin + '/#editor', name: EDITOR },
      description: [e.en && 'English: ' + e.en, e.fr && 'Français: ' + e.fr, e.ar && 'العربية: ' + e.ar, e.es && 'Español: ' + e.es].filter(Boolean).join(' | '),
      inDefinedTermSet: { '@type': 'DefinedTermSet', '@id': origin + D.dict, name: T.siteName, url: origin + D.dict },
    });
    const W = WL[lang] || WL.en, id = row.id, D2 = DL[lang];
    const cjCard = await conjCard(env, lang, row.tif);
    const ph = txt => `<div class="todo" data-nosnippet><span>${esc(txt)}</span></div>`;
    const clip = (src, label) => `<audio class="mini" controls preload="none" src="${src}" aria-label="${esc(label)}"></audio>`;
    const heroAudio = row.has_audio ? `<audio controls preload="none" src="/api/audio/d${id}_w" aria-label="${esc(W.playWord)}"></audio>` : `<p class="speaker" data-nosnippet>${esc(W.audioWord)}</p>`;
    const tbox = (k, v) => `<div class="mbox"${k === 'ar' ? ' dir="rtl" lang="ar"' : ''}><small>${LABEL[k]}</small><span class="tv">${esc(v)}</span></div>`;
    const exHtml = e.examples.map((x, i) => `<div class="ex"><p class="tif big2" lang="zgh">${esc(x.tif)}</p>${x.latin ? `<p class="exl">${esc(x.latin)}</p>` : ''}${x.audio ? clip(`/api/audio/d${id}_e${i + 1}`, x.latin || x.tif) : `<p class="speaker" data-nosnippet>${esc(W.audioEx)}</p>`}<div class="langs">${ord.filter(k => x[k]).map(k => tbox(k, x[k])).join('')}</div></div>`).join('');
    // Forms: lines written as "label | latin | tifinagh" become table rows; any other text stays as a note under the table.
    const fl = String(e.forms || '').split(/\n+/).map(x => x.trim()).filter(Boolean);
    const fRows = fl.filter(x => x.includes('|')).map(x => x.split('|').map(t => t.trim())), fFree = fl.filter(x => !x.includes('|')).join(' ');
    const dash = '<td class="ph">—</td>';
    const trs = [`<tr><td>${esc(W.singular)}</td><td>${esc(e.latin)}</td><td class="tif" lang="zgh">${esc(e.tif)}</td></tr>`]
      .concat(fRows.length ? fRows.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1] || '')}</td><td class="tif" lang="zgh">${esc(r[2] || '')}</td></tr>`) : [`<tr><td>${esc(W.plural)}</td>${dash}${dash}</tr>`, `<tr><td>${esc(W.construct)}</td>${dash}${dash}</tr>`]);
    const dm = Object.fromEntries(e.dialects.map(d => [d.d, d]));
    const dcard = (k, label, latin, tif, audio) => `<div class="dcard"><small>${esc(label)}</small>${latin || tif ? `<b>${esc(latin)}</b>${tif ? `<span class="tif" lang="zgh">${esc(tif)}</span>` : ''}${audio ? clip(`/api/audio/d${id}_${k}`, label) : ''}` : '<span class="ph" data-nosnippet>—</span>'}</div>`;
    const dials = dcard('shi', W.d_shi, e.latin, e.tif, false) + ['tzm', 'rif', 'kab'].map(k => dcard(k, W['d_' + k], dm[k] && dm[k].latin, dm[k] && dm[k].tif, dm[k] && dm[k].audio)).join('');
    const ABOUT = { en: '/about/', fr: '/fr/a-propos/', es: '/es/acerca-de/', ar: '/ar/man-nahnu/', zgh: '/zgh/ghef-nnagh/' };
    const upd = row.updated_at ? new Date(row.updated_at).toISOString().slice(0, 10) : '';
    const isRev = !!row.reviewed_at && row.needs_review !== 1;
    const body = `${bc.html}<article class="wp">
<header class="hero card">
<p class="eyebrow muted">${esc(T.std)}${pos ? ' · ' + esc(pos) : ''}${th ? ` · <a href="${themePath(lang, th.key)}">${esc(tn)}</a>` : ''}</p>
<h1 class="tif" lang="zgh">${esc(e.tif)}</h1>
<p class="lead latin">${esc(e.latin)}</p>
<div class="audiorow">${heroAudio}</div>
${shareHtml(lang)}
</header>
<section class="card meanings"><h2>${esc(W.meaning)}</h2><div class="langs">${ord.map(k => meaningBox(lang, k, e[k])).join('')}</div></section>
${e.note ? `<div class="note">${esc(e.note)}</div>` : ''}
<section class="card"><h2>${esc(T.examples)}</h2>${exHtml ? `<div class="exs">${exHtml}</div>` : ph(W.exEmpty)}<p class="sub" data-nosnippet>${esc(W.exLimit)}</p></section>
<section class="card"><h2>${esc(W.forms)}</h2><div class="tbl"><table><thead><tr><th>${esc(W.formCol)}</th><th>${esc(W.latinCol)}</th><th>${esc(W.tifCol)}</th></tr></thead><tbody>${trs.join('')}</tbody></table></div>${fFree ? `<p>${esc(fFree)}</p>` : ''}</section>
${gramCard(lang, row.pos)}${cjCard}
${e.etymology ? `<section class="card sec"><h3>${esc(T.origin)}</h3><p>${esc(e.etymology)}</p></section>` : `<section class="card sec empty" data-nosnippet><h3>${esc(T.origin)}</h3><p class="muted">${esc(T.notYet)} <a href="#report" data-open-report="${esc(T.originAsk)}">${esc(T.suggest(T.originAsk))}</a></p></section>`}
<section class="card"><h2>${esc(W.dialects)}</h2><div class="dial">${dials}</div><p class="sub" data-nosnippet>${esc(W.dialNote)}</p></section>
<section class="card"><h2>${esc(W.lessons)}</h2>${ph(W.lessonsEmpty)}<p style="margin-top:12px"><a class="btn btn-sm btn-primary" href="${D2.learn}">${esc(W.openCourse)}</a>${D2.phrases ? ` <a class="btn btn-sm" href="${D2.phrases}">${esc(T.phrases)}</a>` : ''}</p></section>
${block(T.near, [...prev, ...nextW], lang, 'near')}
${block(T.same, syn, lang)}
${th ? block(T.moreTheme(tn), sameTheme, lang) : ''}
${block(T.begin(e.latin.slice(0, 3)), prefix, lang)}
<section class="card trust"><p><span class="${isRev ? 'ok' : 'muted'}">${esc(isRev ? W.reviewed : W.unreviewed)}</span> · ${esc(W.spelling)} · ${esc(W.editor)} <a href="${ABOUT[lang] || ABOUT.en}#editor">${EDITOR}</a>${upd ? ` · ${esc(W.updated)} <time datetime="${upd}">${upd}</time>` : ''}</p>
<p class="cta"><a class="btn btn-sm btn-primary" href="#report" data-open-report="${esc(T.sugAn)}">${esc(T.suggestExample)}</a> <a class="btn btn-sm" href="#report" data-open-report="${esc(T.correction)}">${esc(T.reportLink)}</a></p></section>
<section class="rel"><h2>${esc(T.browse)}</h2><p>${lk ? `<a class="btn btn-sm" href="${letterPath(lang, lk)}">${esc(T.allLetter(letterLabel(lk)))}</a> ` : ''}${th ? `<a class="btn btn-sm" href="${themePath(lang, th.key)}">${esc(T.allTheme(tn))}</a> ` : ''}<a class="btn btn-sm" href="${D.dict}">${esc(T.search)}</a></p></section>
<div id="report" class="fbbox" data-slug="${esc(slug)}" data-word="${esc(e.latin)}"></div>
</article>`;
    const noindex = !(row.fr && row.ar && row.en) || row.needs_review === 1 || (lang === 'es' && !row.es) || (lang === 'zgh' && env.ZGH_PUBLIC !== '1');
    return frame(env, request, { title, desc, body, head: bc.ld + term + altLinks(origin, l => wordPath(l, slug), indexed(env).filter(l => l !== 'es' || row.es)), path: wordPath(lang, slug), alt: l => wordPath(l, slug), noindex, maxAge: 86400, lang });
  });
}

export async function letterPage(ctx, lang) {
  const { params, request, env } = ctx;
  const T = S[lang];
  const parts = [].concat(params.path || []);
  const key = String(parts[0] || '').toLowerCase(), page = parts[1] === undefined ? 1 : parseInt(parts[1], 10);
  if (!LETTERS.includes(key) || parts.length > 2 || !(page >= 1) || String(page) !== String(parts[1] === undefined ? 1 : parts[1])) return notFound(env, request, lang);
  if (parts[1] === '1') return Response.redirect(new URL(letterPath(lang, key), request.url).href, 301);
  return cached(ctx, async () => {
    const L = letterLabelOf(key), db = letterDb(key), origin = new URL(request.url).origin;
    let total = 0, rows = [];
    try {
      total = (await env.DB.prepare("SELECT COUNT(*) n FROM dictionary_entries WHERE status = 'published' AND kind = 'word' AND letter = ?1").bind(db).first()).n;
      rows = (await env.DB.prepare("SELECT slug, latin, tif, fr, ar, en, es FROM dictionary_entries WHERE status = 'published' AND kind = 'word' AND letter = ?1 ORDER BY skel_latin, slug LIMIT ?2 OFFSET ?3").bind(db, PER_PAGE, (page - 1) * PER_PAGE).all()).results;
    } catch { return new Response('unavailable', { status: 503 }); }
    const pages = Math.max(1, Math.ceil(total / PER_PAGE));
    if (page > pages) return notFound(env, request, lang);
    const base = letterPath(lang, key);
    const bc = crumbs(origin, [{ name: T.letter(L), path: base }].concat(page > 1 ? [{ name: T.page(page), path: `${base}${page}/` }] : []), lang);
    const body = `${bc.html}<h1>${esc(T.lH1(L))}</h1>
<p class="lead">${T.lLead(total, page, pages)}</p>
${alphabetNav(key, lang)}
<div class="res">${rows.map(r => hitRow(r, lang)).join('')}</div>
${pager(base, page, pages, lang)}
<section class="rel"><h2>${esc(T.byTheme)}</h2>${themeLinks(lang)}</section>`;
    const path = page > 1 ? `${base}${page}/` : base;
    return frame(env, request, { title: T.lTitle(L, page), desc: T.lDesc(L, total, page, pages), body, head: bc.ld + altLinks(origin, l => (page > 1 ? `${letterPath(l, key)}${page}/` : letterPath(l, key)), indexed(env)), path, alt: l => (page > 1 ? `${letterPath(l, key)}${page}/` : letterPath(l, key)), noindex: lang === 'zgh' && env.ZGH_PUBLIC !== '1', lang });
  });
}
const letterLabelOf = k => letterLabel(k);

export async function themePage(ctx, lang) {
  const { params, request, env } = ctx;
  const T = S[lang];
  const parts = [].concat(params.path || []);
  const key = String(parts[0] || '').toLowerCase(), page = parts[1] === undefined ? 1 : parseInt(parts[1], 10);
  const th = THEME[key];
  if (!th || parts.length > 2 || !(page >= 1) || String(page) !== String(parts[1] === undefined ? 1 : parts[1])) return notFound(env, request, lang);
  if (parts[1] === '1') return Response.redirect(new URL(themePath(lang, key), request.url).href, 301);
  return cached(ctx, async () => {
    const origin = new URL(request.url).origin, tn = themeName(lang, th);
    let total = 0, rows = [];
    try {
      total = (await env.DB.prepare("SELECT COUNT(*) n FROM dictionary_entries WHERE status = 'published' AND kind = 'word' AND theme = ?1").bind(key).first()).n;
      rows = (await env.DB.prepare("SELECT slug, latin, tif, fr, ar, en, es FROM dictionary_entries WHERE status = 'published' AND kind = 'word' AND theme = ?1 ORDER BY skel_latin, slug LIMIT ?2 OFFSET ?3").bind(key, PER_PAGE, (page - 1) * PER_PAGE).all()).results;
    } catch { return new Response('unavailable', { status: 503 }); }
    const pages = Math.max(1, Math.ceil(total / PER_PAGE));
    if (page > pages) return notFound(env, request, lang);
    const base = themePath(lang, key);
    const bc = crumbs(origin, [{ name: tn, path: base }].concat(page > 1 ? [{ name: T.page(page), path: `${base}${page}/` }] : []), lang);
    const body = `${bc.html}<h1>${esc(T.tH1(tn))}</h1>
<p class="lead">${T.tLead(total, page, pages, th)}</p>
<div class="res">${rows.map(r => hitRow(r, lang)).join('')}</div>
${pager(base, page, pages, lang)}
<section class="rel"><h2>${esc(T.otherThemes)}</h2>${themeLinks(lang)}</section>
<section class="rel"><h2>${esc(T.byLetter)}</h2>${alphabetNav('', lang)}</section>`;
    const path = page > 1 ? `${base}${page}/` : base;
    return frame(env, request, { title: T.tTitle(tn, total, page), desc: T.tDesc(th, total), body, head: bc.ld + altLinks(origin, l => (page > 1 ? `${themePath(l, key)}${page}/` : themePath(l, key)), indexed(env)), path, alt: l => (page > 1 ? `${themePath(l, key)}${page}/` : themePath(l, key)), noindex: lang === 'zgh' && env.ZGH_PUBLIC !== '1', lang });
  });
}
