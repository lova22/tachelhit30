// The three server-rendered dictionary page types (word, letter, theme), each in English, French or Arabic.
// The route files under functions/dictionary, functions/fr/dictionnaire and functions/ar/qamus only call these.
import { esc, publicRow, fold, arNorm } from './dict.js';
import { frame, cached, notFound, crumbs, jsonLd, first, hitRow, letterKey, letterLabel, letterDb, THEME, LETTERS, alphabetNav, themeLinks, pager, meaningOrder, PER_PAGE, INDEXABLE_SQL } from './dict-page.js';
import { LANGS, indexed, DL, S, wordPath, letterPath, themePath, themeName, altLinks, dailyPath } from './dict-i18n.js';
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
    const body = `${bc.html}<header class="pagehead"><h1>${esc(T.lH1(L))}</h1>
<p class="lead">${T.lLead(total, page, pages)}</p></header>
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
    const body = `${bc.html}<header class="pagehead"><h1>${esc(T.tH1(tn))}</h1>
<p class="lead">${T.tLead(total, page, pages, th)}</p></header>
<div class="res">${rows.map(r => hitRow(r, lang)).join('')}</div>
${pager(base, page, pages, lang)}
<section class="rel"><h2>${esc(T.otherThemes)}</h2>${themeLinks(lang)}</section>
<section class="rel"><h2>${esc(T.byLetter)}</h2>${alphabetNav('', lang)}</section>`;
    const path = page > 1 ? `${base}${page}/` : base;
    return frame(env, request, { title: T.tTitle(tn, total, page), desc: T.tDesc(th, total), body, head: bc.ld + altLinks(origin, l => (page > 1 ? `${themePath(l, key)}${page}/` : themePath(l, key)), indexed(env)), path, alt: l => (page > 1 ? `${themePath(l, key)}${page}/` : themePath(l, key)), noindex: lang === 'zgh' && env.ZGH_PUBLIC !== '1', lang });
  });
}

// Word of the day: one reviewed, indexable word per UTC day, picked by a fixed formula on the date (no editing, same word for everyone).
// The page keeps a stable title and URL; it shows today's word, the last six words (internal links to word pages) and the theme / letter indexes.
const DAILY = {
  en: { loc: 'en-GB', h1: 'Amazigh word of the day', title: 'Amazigh word of the day | Azul Amazigh', lead: 'A new Amazigh word every day, with its meaning in English, French, Spanish and Arabic.', today: 'Today', full: 'Full dictionary entry', prev: 'Previous words', desc: (e, m) => `Today: ${e.latin} (${e.tif})${m ? ' – ' + m : ''}. A new Amazigh word every day with its meaning in English, French, Spanish and Arabic.` },
  fr: { loc: 'fr-FR', h1: 'Mot amazigh du jour', title: 'Mot amazigh du jour | Azul Amazigh', lead: 'Un nouveau mot amazigh chaque jour, avec son sens en français, anglais, espagnol et arabe.', today: 'Aujourd’hui', full: 'Fiche complète du dictionnaire', prev: 'Mots précédents', desc: (e, m) => `Aujourd’hui : ${e.latin} (${e.tif})${m ? ' – ' + m : ''}. Un nouveau mot amazigh chaque jour, avec son sens en français, anglais, espagnol et arabe.` },
  es: { loc: 'es-ES', h1: 'Palabra amazigh del día', title: 'Palabra amazigh del día | Azul Amazigh', lead: 'Una palabra amazigh nueva cada día, con su significado en español, inglés, francés y árabe.', today: 'Hoy', full: 'Ficha completa del diccionario', prev: 'Palabras anteriores', desc: (e, m) => `Hoy: ${e.latin} (${e.tif})${m ? ' – ' + m : ''}. Una palabra amazigh nueva cada día, con su significado en español, inglés, francés y árabe.` },
  ar: { loc: 'ar-MA-u-nu-latn', h1: 'كلمة اليوم بالأمازيغية', title: 'كلمة اليوم بالأمازيغية | Azul Amazigh', lead: 'كلمة أمازيغية جديدة كل يوم، مع معناها بالعربية والفرنسية والإنجليزية والإسبانية.', today: 'اليوم', full: 'المدخل الكامل في القاموس', prev: 'كلمات سابقة', desc: (e, m) => `كلمة اليوم: ${e.latin} (${e.tif})${m ? ' – ' + m : ''}. كلمة أمازيغية جديدة كل يوم، مع معناها بالعربية والفرنسية والإنجليزية والإسبانية.` },
};
const ELIGIBLE = `status = 'published' AND kind = 'word' AND ${INDEXABLE_SQL}`;
export const dayWordTarget = (day, maxId) => (Math.imul(day ^ 0x9e3779b9, 2654435761) >>> 0) % (maxId + 1);
export async function dailyPage(ctx, lang) {
  const { request, env } = ctx, T = S[lang], D = DAILY[lang];
  if (!D || new URL(request.url).pathname.replace(/\/$/, '') !== dailyPath(lang).replace(/\/$/, '')) return notFound(env, request, lang);
  return cached(ctx, async () => {
    const origin = new URL(request.url).origin, day = Math.floor(Date.now() / 86400000);
    let rows = [];
    try {
      const maxId = (await env.DB.prepare('SELECT MAX(id) m FROM dictionary_entries').first()).m || 0;
      const sel = `SELECT slug, latin, tif, fr, ar, en, es FROM dictionary_entries WHERE ${ELIGIBLE} AND id >= ?1 ORDER BY id LIMIT 1`;
      const r = await env.DB.batch([0, 1, 2, 3, 4, 5, 6].map(i => env.DB.prepare(sel).bind(dayWordTarget(day - i, maxId))));
      rows = r.map(x => x.results[0]);
      if (rows.some(x => !x)) { const f = await env.DB.prepare(`SELECT slug, latin, tif, fr, ar, en, es FROM dictionary_entries WHERE ${ELIGIBLE} ORDER BY id LIMIT 1`).first(); rows = rows.map(x => x || f); }
    } catch { return new Response('unavailable', { status: 503 }); }
    const e = rows[0], seen = new Set([e.slug]), prev = rows.slice(1).filter(x => x && !seen.has(x.slug) && seen.add(x.slug));
    const date = new Date(day * 86400000), iso = date.toISOString().slice(0, 10);
    const label = date.toLocaleDateString(D.loc, { timeZone: 'UTC', dateStyle: 'long' });
    const order = meaningOrder(lang), m0 = first(e[order[0]], 60);
    const boxes = ['en', 'fr', 'es', 'ar'].map(k => meaningBox(lang, k, e[k])).join('');
    const bc = crumbs(origin, [{ name: D.h1, path: dailyPath(lang) }], lang);
    const body = `${bc.html}<header class="pagehead"><h1>${esc(D.h1)}</h1><p class="lead">${esc(D.lead)}</p></header>
<section class="card sec"><p class="muted">${esc(D.today)} · <time datetime="${iso}">${esc(label)}</time></p>
<p class="tif big2" lang="zgh">${esc(e.tif)}</p><h2><a href="${wordPath(lang, e.slug)}">${esc(e.latin)}</a></h2>
<div class="meanings">${boxes}</div>
<p><a class="btn" href="${wordPath(lang, e.slug)}">${esc(D.full)}</a></p></section>
${prev.length ? `<section class="rel"><h2>${esc(D.prev)}</h2><div class="res">${prev.map(r => hitRow(r, lang)).join('')}</div></section>` : ''}
<section class="rel"><h2>${esc(T.otherThemes)}</h2>${themeLinks(lang)}</section>
<section class="rel"><h2>${esc(T.byLetter)}</h2>${alphabetNav('', lang)}</section>`;
    const alt = l => dailyPath(l) || DL[l].dict;
    return frame(env, request, { title: D.title, desc: brief(D.desc(e, m0)), body, head: bc.ld + altLinks(origin, alt, indexed(env).filter(l => dailyPath(l))), path: dailyPath(lang), alt, lang, maxAge: 3600 });
  });
}
