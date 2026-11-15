// Grammar section. Books are shown as printed (IRCAM permission); the only added text is the source line.
// Routes (one catch-all file per language): <base>/ , <base>/<book>/ , <base>/<book>/<chapter>/ , search: GET /api/grammar/search
import { esc } from './dict.js';
import { frame, cached } from './dict-page.js';
import { DL } from './dict-i18n.js';
import { GLYPHS } from './gram-glyphs.js';

export const GBASE = { en: '/grammar/', fr: '/fr/grammaire/', ar: '/ar/qawaid/', es: '/es/gramatica/', zgh: '/zgh/grammar/' };
const U = {
  fr: { home: 'Accueil', title: 'Grammaire de l’amazighe', desc: 'Grammaire de l’amazighe : phonèmes, orthographe, nom, pronom, verbe, préposition, adverbe et phrase, d’après les ouvrages de l’IRCAM.', books: 'Ouvrages', chapters: 'Chapitres', contents: 'Dans ce chapitre', search: 'Chercher dans la grammaire…', none: 'Aucun résultat.', prev: 'Chapitre précédent', next: 'Chapitre suivant', variety: 'Variété décrite', standard: 'amazighe standard', source: (b, p) => `Source : ${b}, ${p}.`, pp: (a, b) => (a === b ? `p. ${a}` : `pp. ${a}–${b}`), note: 'Texte de l’ouvrage tel qu’il est publié (français).' },
  ar: { home: 'الرئيسية', title: 'نحو الأمازيغية', desc: 'قواعد اللغة الأمازيغية: الأصوات والإملاء والاسم والضمير والفعل والحرف والظرف والجملة، وفق مؤلفات المعهد الملكي للثقافة الأمازيغية.', books: 'المؤلفات', chapters: 'الفصول', contents: 'في هذا الفصل', search: 'ابحث في القواعد…', none: 'لا نتائج.', prev: 'الفصل السابق', next: 'الفصل التالي', variety: 'الصنف الموصوف', standard: 'الأمازيغية المعيارية', source: (b, p) => `المصدر: ${b}، ${p}.`, pp: (a, b) => (a === b ? `ص ${a}` : `ص ${a}–${b}`), note: 'نص المؤلَّف كما نُشر (بالفرنسية).' },
  en: { home: 'Home', title: 'Amazigh grammar', desc: 'Amazigh grammar: phonemes, spelling, noun, pronoun, verb, preposition, adverb and sentence, from the IRCAM reference works.', books: 'Books', chapters: 'Chapters', contents: 'In this chapter', search: 'Search the grammar…', none: 'No results.', prev: 'Previous chapter', next: 'Next chapter', variety: 'Variety described', standard: 'standard Amazigh', source: (b, p) => `Source: ${b}, ${p}.`, pp: (a, b) => (a === b ? `p. ${a}` : `pp. ${a}–${b}`), note: 'Text of the book as published (French).' },
  es: { home: 'Inicio', title: 'Gramática del amazigh', desc: 'Gramática del amazigh: fonemas, ortografía, nombre, pronombre, verbo, preposición, adverbio y oración, según las obras del IRCAM.', books: 'Obras', chapters: 'Capítulos', contents: 'En este capítulo', search: 'Buscar en la gramática…', none: 'Sin resultados.', prev: 'Capítulo anterior', next: 'Capítulo siguiente', variety: 'Variedad descrita', standard: 'amazigh estándar', source: (b, p) => `Fuente: ${b}, ${p}.`, pp: (a, b) => (a === b ? `p. ${a}` : `pp. ${a}–${b}`), note: 'Texto de la obra tal como se publicó (francés).' },
};
U.zgh = { ...U.fr, home: 'ⴰⵙⵏⵜⵍ' };
const TIFRUN = /([ⴰ-⵿ⵯ]+(?:[ \t]+[ⴰ-⵿ⵯ]+)*)/g;
const GL = /⟦g:(\w+)⟧/g;
const rich = s => esc(s).replace(TIFRUN, '<span class="tif" lang="zgh">$1</span>').replace(GL, (m, n) => GLYPHS[n] || '');
const slug = sid => 's' + sid.replace(/\./g, '-');

const STYLE = `<style>
.gr-wrap{max-width:900px;margin:0 auto;padding:18px 16px 40px;line-height:1.7}
.gr-wrap h1{margin:.2em 0}.gr-wrap h2{margin:1.5em 0 .4em}.gr-wrap h3{margin:1.3em 0 .3em}.gr-wrap h4{margin:1.1em 0 .2em}
.gr-wrap .tif{font-family:'Noto Sans Tifinagh','Tifinagh',system-ui,sans-serif}
.gr-wrap .gl{height:1.05em;width:auto;vertical-align:-.15em;fill:currentColor}
.gr-wrap .lead{color:var(--muted,#667)}.gbody{text-align:left}
.gr-wrap p{margin:.6em 0}.gr-wrap .fn{font-size:.88em;color:#445;border-top:1px solid #e1e7f3;padding-top:4px}
.gr-wrap ul.gli{margin:.4em 0 .8em;padding-inline-start:1.4em}.gr-wrap ul.gli li{margin:.25em 0}
.gr-wrap .gtw{overflow-x:auto;margin:.8em 0}.gr-wrap table.gt{border-collapse:collapse;min-width:60%}
.gr-wrap table.gt td{border:1px solid #d4dff2;padding:5px 10px;vertical-align:top}.gr-wrap table.gt tr:nth-child(odd) td{background:#f6f9fe}
.gbooks{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:16px;margin:16px 0}
.gbooks a{display:block;padding:14px 16px;border:1px solid #c9d8f0;border-radius:12px;text-decoration:none;color:inherit;background:#fff}
.gbooks a small{display:block;color:#5b6b85}
.gtoc{columns:2 280px;column-gap:28px;margin:.6em 0 1.2em;padding-inline-start:1.2em}.gtoc li{break-inside:avoid;margin:.2em 0}
.gtoc ul{margin:.1em 0 .3em;padding-inline-start:1.1em;font-size:.95em}
.gsrc{margin-top:28px;padding-top:10px;border-top:1px solid #dfe6f3;font-size:.9em;color:#5b6b85}
.gpn{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:26px 0 0}
.gsearch input{width:100%;max-width:520px;padding:10px 12px;border:1px solid #9db7e0;border-radius:10px;font-size:1em}
#grres{margin-top:10px}#grres li{margin:.4em 0}#grres small{display:block;color:#5b6b85}
</style>`;

const crumbHtml = items => '<div class="crumbs">' + items.map((b, i) => (i === items.length - 1 || !b.path ? `<span dir="auto">${esc(b.name)}</span>` : `<a dir="auto" href="${b.path}">${esc(b.name)}</a>`)).join(' / ') + '</div>';

function renderBlocks(blocks) {
  let out = '', list = [];
  const flush = () => { if (list.length) { out += `<ul class="gli">${list.join('')}</ul>`; list = []; } };
  for (const b of blocks) {
    if (b.kind === 'li') { list.push(`<li>${rich(b.body)}</li>`); continue; }
    flush();
    if (b.kind === 'p') out += `<p>${rich(b.body)}</p>`;
    else if (b.kind === 'fn') out += `<p class="fn">${rich(b.body)}</p>`;
    else if (b.kind === 'tbl') {
      let rows; try { rows = JSON.parse(b.body); } catch { rows = []; }
      const w = Math.max(...rows.map(r => r.length), 1);
      out += `<div class="gtw"><table class="gt"><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i === r.length - 1 && r.length < w ? ` colspan="${w - r.length + 1}"` : ''}>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
  }
  flush();
  return out;
}

export async function gramRoute(ctx, lang) {
  const { request, env, params, next } = ctx;
  const parts = [].concat(params.path || []).filter(Boolean);
  const u = U[lang], base = GBASE[lang];
  const noindex = lang === 'zgh' || env.GRAM_PUBLIC !== '1';
  const homeCrumb = { name: u.home, path: DL[lang].home }, mainCrumb = { name: u.title, path: base };
  const titleOf = s => (lang === 'ar' && s.title_ar) || s.title_fr;

  return cached(ctx, async () => {
    const page = (opts, rest) => frame(env, request, { lang, noindex, path: base + rest, alt: l => GBASE[l] + rest, head: STYLE, maxAge: 3600, ...opts });
    const wrap = (inner, crumbs) => `<main class="gr-wrap container">${crumbHtml(crumbs)}${inner}</main>`;
    const bookRow = id => env.DB.prepare('SELECT * FROM grammar_books WHERE id = ?').bind(id).first();
    const chapterList = async id => (await env.DB.prepare('SELECT sid, title_fr, title_ar, printed_page FROM grammar_sections WHERE book = ? AND level = 1 ORDER BY position').bind(id).all()).results;

    if (!parts.length) {
      const books = (await env.DB.prepare('SELECT * FROM grammar_books ORDER BY position').all()).results;
      if (!books.length) return next();
      const cards = books.map(b => `<a href="${base}${b.id}/">${esc(b.title)}<small>${esc(b.authors)} · ${b.year}</small><small>${esc(u.variety)} : ${esc(b.variety === 'standard' ? u.standard : b.variety)}</small></a>`).join('');
      const body = wrap(`<h1>${esc(u.title)}</h1><p class="lead">${esc(u.desc)}</p>
<section class="gsearch"><input id="grq" type="search" autocomplete="off" placeholder="${esc(u.search)}" aria-label="${esc(u.search)}"><div id="grres"></div></section>
<h2>${esc(u.books)}</h2><div class="gbooks">${cards}</div>
<script>(function(){var q=document.getElementById('grq'),r=document.getElementById('grres'),t;if(!q)return;q.addEventListener('input',function(){clearTimeout(t);var v=q.value.trim();if(!v){r.innerHTML='';return}t=setTimeout(function(){fetch('/api/grammar/search?lang=${lang}&q='+encodeURIComponent(v)).then(function(x){return x.json()}).then(function(d){r.innerHTML=d.html||${JSON.stringify('<p class="muted">' + u.none + '</p>')}})},250)})})();</script>`, [homeCrumb, { name: u.title }]);
      return page({ title: `${u.title} | Azul Amazigh`, desc: u.desc, body }, '');
    }

    const book = await bookRow(parts[0]);
    if (!book) return next();
    const bookPath = base + book.id + '/';
    const srcLine = (a, b) => `<p class="gsrc">${esc(u.source(`${book.authors}, ${book.title}, ${book.year}`, u.pp(a, b)))}<br>${esc(u.note)}</p>`;

    // ---- book contents
    if (parts.length === 1) {
      const secs = (await env.DB.prepare('SELECT sid, level, title_fr, title_ar, printed_page FROM grammar_sections WHERE book = ? AND level <= 2 ORDER BY position').bind(book.id).all()).results;
      let toc = '';
      for (const s of secs) {
        if (s.level === 1) toc += `${toc ? '</ul></li>' : ''}<li><a href="${bookPath}${s.sid}/"><b>${s.sid}.</b> ${esc(titleOf(s))}</a><ul>`;
        else toc += `<li><a href="${bookPath}${s.sid.split('.')[0]}/#${slug(s.sid)}">${s.sid} ${esc(titleOf(s))}</a></li>`;
      }
      toc += '</ul></li>';
      const body = wrap(`<h1>${esc(book.title)}</h1><p class="lead">${esc(book.authors)} · ${esc(book.publisher)} · ${book.year}</p><ol class="gtoc" style="list-style:none;padding:0">${toc}</ol>${srcLine(1, 1).replace(/<p class="gsrc">[^<]*<br>/, '<p class="gsrc">')}`, [homeCrumb, mainCrumb, { name: book.title }]);
      return page({ title: `${book.title} | ${u.title}`, desc: u.desc, body }, book.id + '/');
    }

    // ---- chapter
    if (parts.length === 2 && /^[a-z0-9]{1,12}$/.test(parts[1])) {
      const ch = parts[1];
      const chaps = await chapterList(book.id);
      const idx = chaps.findIndex(c => c.sid === ch);
      if (idx < 0) return next();
      const secs = (await env.DB.prepare("SELECT sid, level, title_fr, title_ar, printed_page FROM grammar_sections WHERE book = ? AND (sid = ? OR sid LIKE ?) ORDER BY position").bind(book.id, ch, ch + '.%').all()).results;
      const blocks = (await env.DB.prepare("SELECT sid, kind, body FROM grammar_blocks WHERE book = ? AND (sid = ? OR sid LIKE ?) AND lang = 'fr' ORDER BY id").bind(book.id, ch, ch + '.%').all()).results;
      const bySid = {};
      for (const b of blocks) (bySid[b.sid] ||= []).push(b);
      let html = '';
      const toc = secs.filter(s => s.level === 2).map(s => `<li><a href="#${slug(s.sid)}">${s.sid} ${esc(titleOf(s))}</a></li>`).join('');
      for (const s of secs) {
        if (s.level > 1) html += `<h${Math.min(s.level + 1, 4)} id="${slug(s.sid)}">${s.sid} ${esc(titleOf(s))}</h${Math.min(s.level + 1, 4)}>`;
        html += `<div class="gbody" dir="ltr" lang="fr">${renderBlocks(bySid[s.sid] || [])}</div>`;
      }
      const last = secs.length ? Math.max(...secs.map(s => s.printed_page || 0)) : 0;
      const prev = chaps[idx - 1], nxt = chaps[idx + 1];
      const pn = `<nav class="gpn">${prev ? `<a href="${bookPath}${prev.sid}/">‹ ${esc(u.prev)} : ${esc(titleOf(prev))}</a>` : '<span></span>'}${nxt ? `<a href="${bookPath}${nxt.sid}/">${esc(u.next)} : ${esc(titleOf(nxt))} ›</a>` : ''}</nav>`;
      const title = titleOf(chaps[idx]);
      const body = wrap(`<h1>${ch}. ${esc(title)}</h1>${toc ? `<h2>${esc(u.contents)}</h2><ul class="gtoc">${toc}</ul>` : ''}${html}${pn}${srcLine(chaps[idx].printed_page, last)}`, [homeCrumb, mainCrumb, { name: book.title, path: bookPath }, { name: title }]);
      return page({ title: `${title} | ${book.title}`, desc: `${title}. ${u.desc}`.slice(0, 200), body }, `${book.id}/${ch}/`);
    }
    return next();
  });
}

export async function gramSearch(ctx) {
  const { request, env } = ctx;
  const url = new URL(request.url);
  const q = (url.searchParams.get('q') || '').trim().slice(0, 60);
  const lang = ['en', 'fr', 'ar', 'es', 'zgh'].includes(url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'en';
  const base = GBASE[lang];
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300' };
  if (q.length < 2) return new Response(JSON.stringify({ html: '' }), { headers });
  const like = '%' + q.replace(/[\\%_]/g, m => '\\' + m) + '%';
  const [t, b] = await Promise.all([
    env.DB.prepare("SELECT book, sid, title_fr, title_ar FROM grammar_sections WHERE title_fr LIKE ? ESCAPE '\\' OR title_ar LIKE ? ESCAPE '\\' ORDER BY position LIMIT 15").bind(like, like).all(),
    env.DB.prepare("SELECT book, sid, body FROM grammar_blocks WHERE kind IN ('p','li') AND body LIKE ? ESCAPE '\\' LIMIT 15").bind(like).all(),
  ]);
  const link = (book, sid) => `${base}${book}/${sid.split('.')[0]}/${sid.includes('.') ? '#' + slug(sid) : ''}`;
  const snip = s => { const i = s.toLowerCase().indexOf(q.toLowerCase()); const a = Math.max(0, i - 40); return (a ? '…' : '') + s.slice(a, a + 120) + '…'; };
  const items = [
    ...t.results.map(r => `<li><a href="${link(r.book, r.sid)}">${esc(r.sid)} ${esc((lang === 'ar' && r.title_ar) || r.title_fr)}</a></li>`),
    ...b.results.map(r => `<li><a href="${link(r.book, r.sid)}">${esc(r.sid)}</a><small>${esc(snip(r.body))}</small></li>`),
  ].join('');
  return new Response(JSON.stringify({ html: items ? `<ul>${items}</ul>` : '' }), { headers });
}
