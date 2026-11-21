// Conjugation section (source: IRCAM "Manuel de conjugaison de l'amazighe"). Server-rendered pages, same frame and cache as the dictionary.
// Routes (catch-all, one file per language under functions/...): <base>/ , <base>/type/<n>/ , <base>/type/<n>/<page>/ , <base>/v/<id>/ , <base>/lesson/<id>/ , <base>/sources/
// Rule: Amazigh (Tifinagh) labels come first on tables and headings; the reader's language is only a help. The Tifinagh data never changes between languages.
// The book's material is shown as printed. The only added text is the source line at the bottom.
import { esc } from './dict.js';
import { frame, cached } from './dict-page.js';
import { DL } from './dict-i18n.js';

export const CBASE = { en: '/conjugation/', fr: '/fr/conjugaison/', ar: '/ar/tasrif/', es: '/es/conjugacion/', zgh: '/zgh/conjugation/' };
const PER_PAGE = 100;
const TENSES = ['aoriste', 'accompli', 'accompli_negatif', 'inaccompli', 'imperatif_simple', 'imperatif_intensif'];

// Labels of the pages themselves. English and Spanish tense labels are our own proposals (the book is French); French and Arabic come from the table conj_term_i18n.
const U = {
  fr: { home: 'Accueil', title: 'Conjugaison de l’amazighe', desc: 'Conjugaison des verbes amazighes : 30 types de verbes, six thèmes, plus de 3 600 verbes avec leur traduction.', tenses: 'Les thèmes verbaux', lessons: 'Leçons', types: 'Types de verbes', type: n => `Type ${n}`, verbs: 'Verbes', model: 'Verbe modèle', search: 'Chercher un verbe (ⵜⵉⴼⵉⵏⴰⵖ, français, عربي)', noRes: 'Aucun verbe trouvé.', source: p => `Source : IRCAM, « Manuel de conjugaison de l’amazighe », p. ${p}.`, sources: 'Source', prev: '‹ Précédent', next: 'Suivant ›', noTable: 'Verbes hétérogènes : pas de table de conjugaison.', rulesIn: 'Oppositions thématiques', variants: 'Variantes', page: n => `page ${n}`, sg: 'Singulier', pl: 'Pluriel', pers: 'Personne', m: 'Masculin', f: 'Féminin', verb: 'Verbe', rule: 'Règle' },
  ar: { home: 'الرئيسية', title: 'تصريف الأفعال الأمازيغية', desc: 'تصريف الأفعال الأمازيغية: 30 نوعا من الأفعال وستة أزمنة وأكثر من 3600 فعل مع ترجمتها.', tenses: 'الأزمنة الفعلية', lessons: 'الدروس', types: 'أنواع الأفعال', type: n => `النوع ${n}`, verbs: 'الأفعال', model: 'الفعل النموذج', search: 'ابحث عن فعل (ⵜⵉⴼⵉⵏⴰⵖ، français، عربي)', noRes: 'لم يوجد أي فعل.', source: p => `المصدر: IRCAM، «Manuel de conjugaison de l’amazighe»، ص ${p}.`, sources: 'المصدر', prev: '‹ السابق', next: 'التالي ›', noTable: 'أفعال غير متجانسة: لا جدول تصريف لها.', rulesIn: 'التقابلات الصيغية', variants: 'صيغ بديلة', page: n => `صفحة ${n}`, sg: 'المفرد', pl: 'الجمع', pers: 'الشخص', m: 'المذكر', f: 'المؤنث', verb: 'الفعل', rule: 'القاعدة' },
  en: { home: 'Home', title: 'Amazigh verb conjugation', desc: 'Conjugation of Amazigh verbs: 30 verb types, six verbal themes and over 3,600 verbs with their translations.', tenses: 'Verbal themes', lessons: 'Lessons', types: 'Verb types', type: n => `Type ${n}`, verbs: 'Verbs', model: 'Model verb', search: 'Search a verb (ⵜⵉⴼⵉⵏⴰⵖ, English, français, عربي)', noRes: 'No verb found.', source: p => `Source: IRCAM, “Manuel de conjugaison de l’amazighe”, p. ${p}.`, sources: 'Source', prev: '‹ Previous', next: 'Next ›', noTable: 'Heterogeneous verbs: no conjugation table.', rulesIn: 'Thematic oppositions', variants: 'Variants', page: n => `page ${n}`, sg: 'Singular', pl: 'Plural', pers: 'Person', m: 'Masculine', f: 'Feminine', verb: 'Verb', rule: 'Rule' },
  es: { home: 'Inicio', title: 'Conjugación del amazige', desc: 'Conjugación de los verbos amazigues: 30 tipos de verbos, seis temas verbales y más de 3 600 verbos con su traducción.', tenses: 'Temas verbales', lessons: 'Lecciones', types: 'Tipos de verbos', type: n => `Tipo ${n}`, verbs: 'Verbos', model: 'Verbo modelo', search: 'Buscar un verbo (ⵜⵉⴼⵉⵏⴰⵖ, español, français, عربي)', noRes: 'No se encontró ningún verbo.', source: p => `Fuente: IRCAM, «Manuel de conjugaison de l’amazighe», p. ${p}.`, sources: 'Fuente', prev: '‹ Anterior', next: 'Siguiente ›', noTable: 'Verbos heterogéneos: sin tabla de conjugación.', rulesIn: 'Oposiciones temáticas', variants: 'Variantes', page: n => `página ${n}`, sg: 'Singular', pl: 'Plural', pers: 'Persona', m: 'Masculino', f: 'Femenino', verb: 'Verbo', rule: 'Regla' },
};
U.zgh = { ...U.fr, home: 'ⴰⵙⵏⵜⵍ' };
// Lessons and lesson tables exist in English, Spanish and Arabic as our translation of the French text of the manual (draft, to be reviewed); other languages show the French.
const TRNOTE = {
  en: 'English translation of the French text of the manual (Azul Amazigh, draft to be reviewed). The Tifinagh forms and examples are as printed.',
  es: 'Traducción al español del texto francés del manual (Azul Amazigh, borrador por revisar). Las formas y los ejemplos en tifinagh son los impresos.',
  ar: 'ترجمة عربية للنص الفرنسي من الدليل (أزول أمازيغ، مسودة قيد المراجعة). صيغ تيفيناغ وأمثلتها كما وردت في الكتاب.',
};
const safeAll = (st, fallback = []) => st.all().then(r => r.results).catch(() => fallback);
// English / Spanish labels of the tables (French, Arabic and Tifinagh ones are in the database).
const TERMS = {
  en: { aoriste: 'Aorist', accompli: 'Perfective', accompli_negatif: 'Negative perfective', inaccompli: 'Imperfective', imperatif_simple: 'Simple imperative', imperatif_intensif: 'Intensive imperative', personne: 'Person', singulier: 'Singular', pluriel: 'Plural', masculin: 'Masculine', feminin: 'Feminine' },
  es: { aoriste: 'Aoristo', accompli: 'Perfectivo', accompli_negatif: 'Perfectivo negativo', inaccompli: 'Imperfectivo', imperatif_simple: 'Imperativo simple', imperatif_intensif: 'Imperativo intensivo', personne: 'Persona', singulier: 'Singular', pluriel: 'Plural', masculin: 'Masculino', feminin: 'Femenino' },
};
const GLOSS_ORDER = lang => [...new Set([lang, 'fr', 'ar', 'en', 'es'])].filter(l => l !== 'zgh');
const TIF = /[ⴰ-⵿]/;
const tif = s => `<span class="tif" lang="zgh">${esc(s)}</span>`;
const isInt = s => /^\d{1,5}$/.test(s);

async function loadTerms(env, lang) {
  const { results } = await env.DB.prepare("SELECT key, lang, term FROM conj_term_i18n WHERE lang IN ('zgh', 'fr', ?)").bind(lang).all();
  const zgh = {}, own = {}, fr = {};
  for (const r of results) (r.lang === 'zgh' ? zgh : r.lang === lang ? own : fr)[r.key] = r.term;
  const help = k => own[k] || (TERMS[lang] && TERMS[lang][k]) || fr[k] || '';
  return { zgh, help };
}

// A label with the Amazigh name first (when the book has one) and the reader's word beneath.
const label = (L, k) => {
  const a = L.zgh[k], h = L.help(k);
  if (a && h && a !== h) return `${tif(a)}<small>${esc(h)}</small>`;
  return a ? tif(a) : esc(h || k);
};

function formsTable(forms, L, u, lang, tense) {
  const imp = tense.startsWith('imperatif');
  const rows = imp ? ['sg', 'pl'] : ['1sg', '2sg', '3sg', '1pl', '2pl', '3pl'];
  const cell = (person, g) => {
    const f = forms.filter(x => x.tense === tense && x.person === person && x.gender === g).map(x => tif(x.form));
    const v = forms.filter(x => x.tense === tense && x.person === person && x.gender === 'f_variant').map(x => tif(x.form));
    return (g === 'f' ? f.concat(v) : f).join(' <span class="muted">/</span> ');
  };
  const head = `<tr><th>${imp ? '' : esc(L.help('personne') || u.pers)}</th><th>${label(L, 'masculin')}</th><th>${label(L, 'feminin')}</th></tr>`;
  const body = rows.map(p => {
    const num = p.endsWith('sg') || p === 'sg' ? 'singulier' : 'pluriel';
    const n = imp ? '' : p[0];
    const pk = n ? 'p' + n : '';
    const top = tif(L.zgh[num] || '') + (pk && L.zgh[pk] ? ' <span class="muted">·</span> ' + tif(L.zgh[pk]) : '');
    const help = [L.help(num), n].filter(Boolean).join(' · ');
    const lab = `<th class="rowh">${L.zgh[num] ? top : esc(help)}${L.zgh[num] ? `<small>${esc(help)}</small>` : ''}</th>`;
    return `<tr>${lab}<td>${cell(p, 'm')}</td><td>${cell(p, 'f')}</td></tr>`;
  }).join('');
  return `<div style="overflow-x:auto"><table class="cj"><caption>${label(L, tense)}</caption><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
}

function typeTables(forms, L, u, lang) {
  const present = TENSES.filter(t => forms.some(f => f.tense === t));
  return `<div class="cjgrid">${present.map(t => formsTable(forms, L, u, lang, t)).join('')}</div>`;
}

const STYLE = `<style>
.cj-wrap h1{margin:.2em 0}.cj-wrap .lead{color:var(--muted,#667)}
.cjgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(310px,100%),1fr));gap:18px;margin:18px 0}.cjgrid>*{min-width:0}
table.cj{border-collapse:collapse;width:100%;background:#fff;border:1px solid #9db7e0;border-radius:8px;overflow:hidden}
table.cj caption{caption-side:top;text-align:start;font-weight:700;padding:8px 10px;background:#1f4fa0;color:#fff;border-radius:8px 8px 0 0}
table.cj caption small{display:block;font-weight:400;color:#dbe7ff}
table.cj th,table.cj td{border:1px solid #c9d8f0;padding:6px 9px;vertical-align:middle}
table.cj thead th{background:#e6eefb;color:#1f3f7a;font-weight:600}
table.cj th.rowh{background:#f1f6fd;white-space:nowrap}@media(max-width:560px){table.cj th,table.cj td{padding:5px 6px;font-size:.92rem}}
table.cj small,.chips small,.vlist small{display:block;color:#5b6b85;font-weight:400;font-size:.78em}
.cj-wrap .tif{font-family:'Noto Sans Tifinagh','Tifinagh',system-ui,sans-serif}
.taglist small{display:inline;margin-inline-start:.5em}.cjtypes{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:10px;list-style:none;padding:0}
.cjtypes a{display:block;border:1px solid #c9d8f0;border-radius:10px;padding:10px;text-align:center;text-decoration:none}
.cjtypes .tif{font-size:1.4em;display:block}
.vlist{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px}
.vlist a{display:flex;justify-content:space-between;gap:8px;border:1px solid #dfe6f3;border-radius:8px;padding:8px 10px;text-decoration:none}
.vlist .tif{font-size:1.25em}
.gl{margin:.4em 0}.gl b{margin-inline-end:.4em}.verb-h{font-size:2.4em}
.lesson h3{margin:1.6em 0 .5em}.lesson-text{line-height:1.8;margin:1em 0}.lesson-text p{white-space:pre-line;margin:.6em 0}.lesson p{line-height:1.8;margin:.6em 0}.lesson .fn{font-size:.9em;color:#445}
.cjsrc{margin-top:28px;padding-top:10px;border-top:1px solid #dfe6f3;font-size:.9em;color:#5b6b85}
.cjsearch input{width:100%;max-width:520px;padding:10px 12px;border:1px solid #9db7e0;border-radius:10px;font-size:1em}
#cjres{margin-top:10px}
</style>`;

const sourceLine = (u, page) => `<p class="cjsrc">${esc(u.source(page))}</p>`;
const crumbHtml = (items) => '<div class="crumbs">' + items.map((b, i) => (i === items.length - 1 || !b.path ? `<span>${esc(b.name)}</span>` : `<a href="${b.path}">${esc(b.name)}</a>`)).join(' / ') + '</div>';

const glossHtml = (rows, lang) => {
  const byLang = {};
  for (const r of rows) ((byLang[r.lang] ||= {})[r.sense] ||= []).push(r.gloss);
  return GLOSS_ORDER(lang).filter(l => byLang[l]).map(l => {
    const senses = Object.keys(byLang[l]).map(Number).sort((a, b) => a - b);
    const txt = senses.length > 1 ? senses.map(n => `${n}. ${byLang[l][n].join('، ')}`).join(' &nbsp; ') : byLang[l][senses[0]].join('، ');
    return `<p class="gl"${l === 'ar' ? ' dir="rtl" lang="ar"' : ''}>${l === lang ? '<b>' : ''}${l === 'ar' ? esc(txt.replace(/&nbsp;/g, ' ')) : (senses.length > 1 ? txt.replace(/[^&;\w\s.,،'’()«»\-:ÀÉÈÊâéèêëîïôûçœ]/g, c => esc(c)) : esc(txt))}${l === lang ? '</b>' : ''}</p>`;
  }).join('');
};
const parseTypes = s => String(s || '').split(/[^\d]+/).filter(Boolean).map(Number);
const typeCond = "(',' || REPLACE(REPLACE(REPLACE(types, ' ', ''), ';', ','), '/', ',') || ',') LIKE ?";

export async function conjRoute(ctx, lang) {
  const { request, env, params, next } = ctx;
  const parts = [].concat(params.path || []).filter(Boolean);
  const origin = new URL(request.url).origin;
  const u = U[lang], base = CBASE[lang];
  const noindex = lang === 'zgh' || env.CONJ_PUBLIC !== '1';
  const altBuilder = rest => l => CBASE[l] + rest;
  const homeCrumb = { name: u.home, path: DL[lang].home };
  const mainCrumb = { name: u.title, path: base };

  return cached(ctx, async () => {
    const L = await loadTerms(env, lang);
    const page = (opts, rest) => frame(env, request, { lang, noindex, path: base + rest, alt: altBuilder(rest), head: STYLE, maxAge: 3600, ...opts });
    const wrap = (inner, crumbs) => `<main class="cj-wrap container">${crumbHtml(crumbs)}${inner}</main>`;

    // ---- home
    if (!parts.length) {
      const [types, lessons, tenses] = await Promise.all([
        env.DB.prepare('SELECT type, model_lemma FROM conj_verb_types WHERE model_lemma != \'\' ORDER BY type').all(),
        env.DB.prepare('SELECT id, title_fr FROM conj_lessons ORDER BY position').all(),
        env.DB.prepare('SELECT code, definition_lesson FROM conj_tenses ORDER BY position').all(),
      ]);
      const tenseList = tenses.results.map(t => `<li><a href="${base}lesson/${t.definition_lesson}/">${label(L, t.code)}</a></li>`).join('');
      const typeList = types.results.map(t => `<li><a href="${base}type/${t.type}/">${tif(t.model_lemma)}<small>${esc(u.type(t.type))}</small></a></li>`).join('');
      const ltr = TRNOTE[lang] ? Object.fromEntries((await safeAll(env.DB.prepare('SELECT lesson_id, title FROM conj_lesson_i18n WHERE lang = ?').bind(lang))).map(x => [x.lesson_id, x.title])) : {};
      const lessonList = lessons.results.map(l => `<li><a href="${base}lesson/${l.id}/">${esc(ltr[l.id] || l.title_fr)}</a></li>`).join('');
      const body = wrap(`<h1>${esc(u.title)}</h1>
<section class="cjsearch"><input id="cjq" type="search" autocomplete="off" placeholder="${esc(u.search)}" aria-label="${esc(u.search)}"><div id="cjres"></div></section>
<h2>${esc(u.tenses)}</h2><ul class="taglist">${tenseList}</ul>
<h2>${esc(u.types)}</h2><ul class="cjtypes">${typeList}</ul>
<h2>${esc(u.lessons)}</h2><ul>${lessonList}</ul>
<script>(function(){var q=document.getElementById('cjq'),r=document.getElementById('cjres'),t;if(!q)return;q.addEventListener('input',function(){clearTimeout(t);var v=q.value.trim();if(!v){r.innerHTML='';return}t=setTimeout(function(){fetch('/api/conjugation/search?lang=${lang}&q='+encodeURIComponent(v)).then(function(x){return x.json()}).then(function(d){r.innerHTML=d.html||${JSON.stringify('<p class="muted">' + u.noRes + '</p>')}})},250)})})();</script>
${sourceLine(u, 1).replace(/p\. 1\.|ص 1\./, m => m)}`, [homeCrumb, { name: u.title }]);
      return page({ title: `${u.title} | Azul Amazigh`, desc: u.desc, body: body.replace(sourceLine(u, 1), `<p class="cjsrc">${esc(u.source('7–23, 26–217').replace('p. 7–23, 26–217', 'pp. 7–217').replace('ص 7–23, 26–217', 'ص 7–217'))}</p>`) }, '');
    }

    // ---- type page
    if (parts[0] === 'type' && isInt(parts[1])) {
      const n = Number(parts[1]), pg = Math.max(1, Number(parts[2]) || 1);
      if (n < 1 || n > 31 || parts.length > 3) return next();
      const [meta, forms, cnt, verbs, gl, opp] = await Promise.all([
        env.DB.prepare('SELECT * FROM conj_verb_types WHERE type = ?').bind(n).first(),
        env.DB.prepare('SELECT tense, person, gender, form FROM conj_forms WHERE type = ? ORDER BY id').bind(n).all(),
        env.DB.prepare(`SELECT COUNT(*) c FROM conj_verbs WHERE ${typeCond}`).bind(`%,${n},%`).first(),
        env.DB.prepare(`SELECT id, lemma, variants FROM conj_verbs WHERE ${typeCond} ORDER BY lemma LIMIT ? OFFSET ?`).bind(`%,${n},%`, PER_PAGE, (pg - 1) * PER_PAGE).all(),
        env.DB.prepare(`SELECT verb_id, lang, sense, gloss FROM conj_verb_gloss WHERE sense = 1 AND lang IN ('fr', 'ar', ?) AND verb_id IN (SELECT id FROM conj_verbs WHERE ${typeCond} ORDER BY lemma LIMIT ? OFFSET ?)`).bind(lang, `%,${n},%`, PER_PAGE, (pg - 1) * PER_PAGE).all(),
        env.DB.prepare("SELECT id, title, data FROM conj_lesson_tables WHERE id LIKE 'opp\\_%' ESCAPE '\\' ORDER BY printed_page, id").all(),
      ]);
      if (!meta) return next();
      const pages = Math.max(1, Math.ceil(cnt.c / PER_PAGE));
      if (pg > pages) return next();
      const byV = {};
      for (const g of gl.results) (byV[g.verb_id] ||= []).push(g);
      const pick = id => { const o = byV[id] || []; for (const l of GLOSS_ORDER(lang)) { const r = o.find(x => x.lang === l); if (r) return { l, t: r.gloss }; } return null; };
      const vlist = verbs.results.map(v => { const g = pick(v.id); return `<li><a href="${base}v/${v.id}/">${tif(v.lemma)}${g ? `<small${g.l === 'ar' ? ' dir="rtl" lang="ar"' : ''}>${esc(g.t)}</small>` : ''}</a></li>`; }).join('');
      const rules = opp.results.filter(r => { try { return JSON.parse(r.data).rows.some(x => x.type === n); } catch { return false; } });
      const ruleHtml = rules.length ? `<h2>${esc(u.rulesIn)}</h2><ul>${rules.map(r => `<li><a href="${base}lesson/6/#${esc(r.id)}">${esc(r.title)}</a></li>`).join('')}</ul>` : '';
      const pagerHtml = pages > 1 ? `<nav class="pager row">${pg > 1 ? `<a class="btn btn-sm" href="${base}type/${n}/${pg - 1 === 1 ? '' : (pg - 1) + '/'}">${esc(u.prev)}</a>` : ''}<span class="muted"> ${pg} / ${pages} </span>${pg < pages ? `<a class="btn btn-sm" href="${base}type/${n}/${pg + 1}/">${esc(u.next)}</a>` : ''}</nav>` : '';
      const table = forms.results.length ? typeTables(forms.results, L, u, lang) : `<p class="muted">${esc(u.noTable)}</p>`;
      const body = wrap(`<h1>${esc(u.type(n))}${meta.model_lemma ? ` · ${tif(meta.model_lemma)}` : ''}</h1>${meta.model_lemma ? `<p class="lead">${esc(u.model)} : ${tif(meta.model_lemma)}</p>` : ''}${table}${ruleHtml}<h2>${esc(u.verbs)} (${cnt.c})</h2><ul class="vlist">${vlist}</ul>${pagerHtml}${sourceLine(u, meta.printed_page || '')}`, [homeCrumb, mainCrumb, { name: u.type(n) }]);
      return page({ title: `${u.type(n)}${meta.model_lemma ? ' (' + meta.model_lemma + ')' : ''} | ${u.title}`, desc: u.desc, body }, `type/${n}/${pg > 1 ? pg + '/' : ''}`);
    }

    // ---- verb page
    if (parts[0] === 'v' && isInt(parts[1]) && parts.length === 2) {
      const id = Number(parts[1]);
      const [v, gl] = await Promise.all([
        env.DB.prepare('SELECT * FROM conj_verbs WHERE id = ?').bind(id).first(),
        env.DB.prepare('SELECT lang, sense, gloss FROM conj_verb_gloss WHERE verb_id = ? ORDER BY lang, sense').bind(id).all(),
      ]);
      if (!v) return next();
      const ts = parseTypes(v.types);
      let tables = '';
      for (const n of ts.slice(0, 3)) {
        const [meta, forms] = await Promise.all([
          env.DB.prepare('SELECT model_lemma FROM conj_verb_types WHERE type = ?').bind(n).first(),
          env.DB.prepare('SELECT tense, person, gender, form FROM conj_forms WHERE type = ? ORDER BY id').bind(n).all(),
        ]);
        if (forms.results.length) tables += `<h2><a href="${base}type/${n}/">${esc(u.type(n))}</a> · ${esc(u.model)} ${meta && meta.model_lemma ? tif(meta.model_lemma) : ''}</h2>${typeTables(forms.results, L, u, lang)}`;
        else tables += `<h2><a href="${base}type/${n}/">${esc(u.type(n))}</a></h2><p class="muted">${esc(u.noTable)}</p>`;
      }
      const typeLinks = ts.map(n => `<a href="${base}type/${n}/">${esc(u.type(n))}</a>`).join(' · ');
      const body = wrap(`<h1 class="verb-h">${tif(v.lemma)}</h1>${v.variants ? `<p class="lead">${esc(u.variants)} : ${tif(v.variants)}</p>` : ''}<div class="glosses">${glossHtml(gl.results, lang)}</div><p>${typeLinks}</p>${tables}${sourceLine(u, v.printed_page || '')}`, [homeCrumb, mainCrumb, { name: v.lemma }]);
      const first = (gl.results.find(g => g.lang === lang) || gl.results.find(g => g.lang === 'fr') || { gloss: '' }).gloss;
      return page({ title: `${v.lemma}${first ? ' · ' + first.slice(0, 40) : ''} | ${u.title}`, desc: `${v.lemma}${first ? ' : ' + first : ''}. ${u.desc}`.slice(0, 200), body }, `v/${id}/`);
    }

    // ---- lesson page
    if (parts[0] === 'lesson' && isInt(parts[1]) && parts.length === 2) {
      const id = Number(parts[1]);
      const les = await env.DB.prepare('SELECT * FROM conj_lessons WHERE id = ?').bind(id).first();
      if (!les) return next();
      const m = /(\d+)(?:\s*[-–]\s*(\d+))?/.exec(les.printed_pages || '') || [];
      const lo = Number(m[1] || 0), hi = Number(m[2] || m[1] || 0);
      const tabs = await env.DB.prepare('SELECT id, printed_page, title, data FROM conj_lesson_tables WHERE printed_page BETWEEN ? AND ? ORDER BY printed_page, rowid').bind(lo, hi).all();
      let tTitle = les.title_fr, tBody = les.body_fr, tabRows = tabs.results, note = '';
      if (TRNOTE[lang]) {
        const li = (await safeAll(env.DB.prepare('SELECT title, body FROM conj_lesson_i18n WHERE lesson_id = ? AND lang = ?').bind(id, lang)))[0];
        if (li) {
          tTitle = li.title; tBody = li.body; note = `<p class="cjsrc">${esc(TRNOTE[lang])}</p>`;
          const tt = Object.fromEntries((await safeAll(env.DB.prepare('SELECT id, data FROM conj_lesson_tables_i18n WHERE lang = ?').bind(lang))).map(x => [x.id, x.data]));
          tabRows = tabs.results.map(t => tt[t.id] ? { ...t, data: tt[t.id], dataFr: t.data } : t);
        }
      }
      const body = wrap(`<article class="lesson"><h1>${esc(tTitle)}</h1>${note}${tabRows.map(t => lessonTable(t, base, u)).join('')}${lessonText(tBody)}</article>${sourceLine(u, les.printed_pages.replace('-', '–'))}`, [homeCrumb, mainCrumb, { name: les.title_fr }]);
      return page({ title: `${tTitle} | ${u.title}`, desc: u.desc, body }, `lesson/${id}/`);
    }
    return next();
  });
}

// Prose of a lesson. In lessons that carry tables, the lines that belong to the tables are left to the tables (kept: long sentences and footnotes).
// The text of a lesson exactly as extracted (nothing dropped), line breaks kept; page markers removed. Verified tables are shown before it.
function lessonText(raw) {
  const wrapTif = x => esc(x).replace(/([ⴰ-⵿ⵯ]+(?:[ \t]+[ⴰ-⵿ⵯ]+)*)/g, '<span class="tif" lang="zgh">$1</span>');
  const lines = String(raw || '').split('\n').map(x => x.trim()).filter(x => x && !/^-\s*\d+\s*-$/.test(x));
  // lessons 4-7 are stored as paragraphs separated by a blank line; the older ones as plain lines
  const paras = String(raw || '').includes('\n\n') ? String(raw).split(/\n{2,}/).map(x => x.trim()).filter(Boolean) : [lines.join('\n')];
  return `<div class="lesson-text">${paras.map(p => `<p${/^\d{1,2}\)\s/.test(p) ? ' class="fn"' : ''}>${wrapTif(p)}</p>`).join('')}</div>`;
}

function lessonTable(t, base, u) {
  let d, d0; try { d = JSON.parse(t.data); d0 = t.dataFr ? JSON.parse(t.dataFr) : d; } catch { return ''; }
  const title = d.heading || d.title_fr || t.title;
  const cellHtml = s => esc(s).replace(/([ⴰ-⵿ⵯ]+(?:\s+[ⴰ-⵿ⵯ]+)*)/g, '<span class="tif" lang="zgh">$1</span>');
  const rows = (d.rows || []).map(r => {
    if (Array.isArray(r)) return `<tr>${r.map((c, i) => (i === 0 ? '<th class="rowh">' : '<td>') + cellHtml(c) + (i === 0 ? '</th>' : '</td>')).join('')}</tr>`;
    const first = r.type ? `<th class="rowh"><a href="${base}type/${r.type}/">${esc(u.type(r.type))}</a></th>` : '';
    return `<tr>${first}${(r.cells || []).map(c => `<td>${cellHtml(c)}</td>`).join('')}</tr>`;
  }).join('');
  const typed = (d.rows || []).some(r => !Array.isArray(r) && r.type);
  const cols = (d.columns || []).map((c, i) => `<th>${cellHtml(c)}</th>`).join('');
  const head = `<tr>${typed && d0.columns && d0.columns[0] !== 'Types de verbes' && !(d0.columns[0] || '').toLowerCase().startsWith('type') ? '<th></th>' : ''}${cols}</tr>`;
  const fn = d.footnote_table ? `<p class="fn">${esc(d.footnote_table.note)}) ${esc(d.footnote_table.text)}</p>` : '';
  return `<h3 id="${esc(t.id)}">${esc(title)}</h3><div style="overflow-x:auto"><table class="cj"><thead>${head}</thead><tbody>${rows}</tbody></table></div>${fn}`;
}

// Search API used by the home page box: Tifinagh -> lemma, otherwise the translation in any language.
export async function conjSearch(ctx) {
  const { request, env } = ctx;
  const url = new URL(request.url);
  const q = (url.searchParams.get('q') || '').trim().slice(0, 60);
  const lang = ['en', 'fr', 'ar', 'es', 'zgh'].includes(url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'en';
  const base = CBASE[lang], u = U[lang];
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300' };
  if (q.length < 2) return new Response(JSON.stringify({ html: '' }), { headers });
  const like = '%' + q.replace(/[\\%_]/g, m => '\\' + m) + '%';
  const st = TIF.test(q)
    ? env.DB.prepare("SELECT id, lemma, types FROM conj_verbs WHERE lemma LIKE ? ESCAPE '\\' ORDER BY length(lemma), lemma LIMIT 30").bind(like)
    : env.DB.prepare("SELECT v.id, v.lemma, v.types, MIN(g.gloss) gloss FROM conj_verb_gloss g JOIN conj_verbs v ON v.id = g.verb_id WHERE g.gloss LIKE ? ESCAPE '\\' GROUP BY v.id ORDER BY length(MIN(g.gloss)), v.lemma LIMIT 30").bind(like);
  const { results } = await st.all();
  let gl = {};
  if (results.length && TIF.test(q)) {
    const { results: g } = await env.DB.prepare(`SELECT verb_id, lang, gloss FROM conj_verb_gloss WHERE sense = 1 AND lang IN ('fr','ar',?) AND verb_id IN (${results.map(() => '?').join(',')})`).bind(lang, ...results.map(r => r.id)).all();
    for (const x of g) (gl[x.verb_id] ||= {})[x.lang] = x.gloss;
  }
  const items = results.map(r => {
    const g = r.gloss || (gl[r.id] && (gl[r.id][lang] || gl[r.id].fr || gl[r.id].ar)) || '';
    return `<li><a href="${base}v/${r.id}/">${tif(r.lemma)}<small>${esc(g)}</small></a></li>`;
  }).join('');
  return new Response(JSON.stringify({ html: items ? `<ul class="vlist">${items}</ul>` : '' }), { headers });
}
