// Conjugation section (source: IRCAM "Manuel de conjugaison de l'amazighe"). Server-rendered pages, same frame and cache as the dictionary.
// Routes (catch-all, one file per language under functions/...): <base>/ , <base>/type/<n>/ , <base>/type/<n>/<page>/ , <base>/v/<id>/ , <base>/lesson/<id>/ , <base>/sources/
// Rule: Amazigh (Tifinagh) labels come first on tables and headings; the reader's language is only a help. The Tifinagh data never changes between languages.
// The book's material is shown as printed. The only added text is the source line at the bottom.
import { esc } from './dict.js';
import { frame, cached, jsonLd } from './dict-page.js';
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

// Strings of the visual layer (labels of buttons, badges and meta). Interface text only: no Amazigh content is written here.
const V = {
  en: { lesson: (n, t) => `Lesson ${n} of ${t}`, pp: p => `pp. ${p}`, min: m => `${m} min read`, toc: 'On this page', notes: 'Notes', quiz: 'Self-test mode', quizOn: 'Translations are hidden. Tap a verb to reveal it.', all: 'All themes', prevL: 'Previous lesson', nextL: 'Next lesson', start: 'Start with the introduction', nv: 'verbs', nt: 'verb types', nth: 'verbal themes', nl: 'lessons', filter: 'Show theme', steps: 'Lessons', typeDesc: (n, m, c) => `Conjugation of Amazigh verb type ${n}${m ? ` (model verb ${m})` : ''}: the verbal themes for every person, and ${c} verbs that follow it.` },
  fr: { lesson: (n, t) => `Leçon ${n} sur ${t}`, pp: p => `p. ${p}`, min: m => `${m} min de lecture`, toc: 'Sur cette page', notes: 'Notes', quiz: 'Mode auto-test', quizOn: 'Traductions masquées. Touchez un verbe pour l’afficher.', all: 'Tous les thèmes', prevL: 'Leçon précédente', nextL: 'Leçon suivante', start: 'Commencer par l’avant-propos', nv: 'verbes', nt: 'types de verbes', nth: 'thèmes verbaux', nl: 'leçons', filter: 'Afficher le thème', steps: 'Leçons', typeDesc: (n, m, c) => `Conjugaison des verbes amazighes du type ${n}${m ? ` (verbe modèle ${m})` : ''} : les thèmes verbaux à toutes les personnes et ${c} verbes qui le suivent.` },
  es: { lesson: (n, t) => `Lección ${n} de ${t}`, pp: p => `p. ${p}`, min: m => `${m} min de lectura`, toc: 'En esta página', notes: 'Notas', quiz: 'Modo autoevaluación', quizOn: 'Traducciones ocultas. Toca un verbo para verla.', all: 'Todos los temas', prevL: 'Lección anterior', nextL: 'Lección siguiente', start: 'Empezar por el prólogo', nv: 'verbos', nt: 'tipos de verbos', nth: 'temas verbales', nl: 'lecciones', filter: 'Mostrar el tema', steps: 'Lecciones', typeDesc: (n, m, c) => `Conjugación de los verbos amazigues del tipo ${n}${m ? ` (verbo modelo ${m})` : ''}: los temas verbales en todas las personas y ${c} verbos que lo siguen.` },
  ar: { lesson: (n, t) => `الدرس ${n} من ${t}`, pp: p => `ص ${p}`, min: m => `قراءة ${m} د`, toc: 'في هذه الصفحة', notes: 'الهوامش', quiz: 'وضع الاختبار الذاتي', quizOn: 'الترجمات مخفية. المس فعلا لإظهار ترجمته.', all: 'كل الأزمنة', prevL: 'الدرس السابق', nextL: 'الدرس التالي', start: 'ابدأ بالتقديم', nv: 'فعل', nt: 'نوعا من الأفعال', nth: 'أزمنة فعلية', nl: 'دروس', filter: 'عرض الزمن', steps: 'الدروس', typeDesc: (n, m, c) => `تصريف الأفعال الأمازيغية من النوع ${n}${m ? ` (الفعل النموذج ${m})` : ''}: الأزمنة الفعلية لكل الأشخاص و${c} فعلا من هذا النوع.` },
};
V.zgh = V.fr;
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
  const head = `<tr><th scope="col">${imp ? '' : esc(L.help('personne') || u.pers)}</th><th scope="col">${label(L, 'masculin')}</th><th scope="col">${label(L, 'feminin')}</th></tr>`;
  const body = rows.map(p => {
    const num = p.endsWith('sg') || p === 'sg' ? 'singulier' : 'pluriel';
    const n = imp ? '' : p[0];
    const pk = n ? 'p' + n : '';
    const top = tif(L.zgh[num] || '') + (pk && L.zgh[pk] ? ' <span class="muted">·</span> ' + tif(L.zgh[pk]) : '');
    const help = [L.help(num), n].filter(Boolean).join(' · ');
    const lab = `<th scope="row" class="rowh">${L.zgh[num] ? top : esc(help)}${L.zgh[num] ? `<small>${esc(help)}</small>` : ''}</th>`;
    return `<tr>${lab}<td>${cell(p, 'm')}</td><td>${cell(p, 'f')}</td></tr>`;
  }).join('');
  return `<div class="cjt" data-t="${tense}" style="--tc:var(--t-${tense},var(--accent))"><div class="tw"><table class="cj"><caption>${label(L, tense)}</caption><thead>${head}</thead><tbody>${body}</tbody></table></div></div>`;
}

// Tables of one verb type, with a small filter (progressive enhancement: without JavaScript every theme stays visible).
function typeTables(forms, L, u, lang) {
  const present = TENSES.filter(t => forms.some(f => f.tense === t));
  const vv = V[lang] || V.en;
  const bar = present.length > 1 ? `<div class="cjfilter" role="group" aria-label="${esc(vv.filter)}"><button type="button" aria-pressed="true" data-t="">${esc(vv.all)}</button>${present.map(t => `<button type="button" aria-pressed="false" data-t="${t}" style="--tc:var(--t-${t},var(--accent))">${esc(L.help(t) || L.zgh[t] || t)}</button>`).join('')}</div>` : '';
  return `${bar}<div class="cjgrid">${present.map(t => formsTable(forms, L, u, lang, t)).join('')}</div>`;
}
const FILTER_JS = `<script>(function(){document.querySelectorAll('.cjfilter').forEach(function(f){var g=f.nextElementSibling;f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;f.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});var t=b.getAttribute('data-t');g.querySelectorAll('.cjt').forEach(function(c){c.hidden=!!t&&c.getAttribute('data-t')!==t})})})})();</script>`;
const QUIZ_JS = `<script>(function(){var b=document.getElementById('cjquiz'),a=document.querySelector('.lesson');if(!a)return;if(b)b.addEventListener('click',function(){var on=a.classList.toggle('quiz');b.setAttribute('aria-pressed',on?'true':'false');var h=document.getElementById('cjqhint');if(h)h.hidden=!on;if(!on)a.querySelectorAll('.vchip.show').forEach(function(c){c.classList.remove('show')})});a.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.vchip');if(c&&a.classList.contains('quiz')&&!c.classList.contains('show')){e.preventDefault();c.classList.add('show')}});a.addEventListener('keydown',function(e){var t=e.target;if((e.key==='Enter'||e.key===' ')&&t.classList&&t.classList.contains('vchip')&&t.getAttribute('role')==='button'){e.preventDefault();t.click()}})})();</script>`;

const STYLE = `<style>
.cj-wrap{--t-aoriste:#2563eb;--t-accompli:#0b7a56;--t-accompli_negatif:#c2410c;--t-inaccompli:#6d28d9;--t-imperatif_simple:#a16207;--t-imperatif_intensif:#be185d;padding-bottom:48px}
.cj-wrap [hidden]{display:none!important}
.cj-wrap .tif{font-family:var(--tif,'Noto Sans Tifinagh'),system-ui,sans-serif}
.cj-wrap h2{margin:1.8em 0 .6em;font-size:clamp(1.3rem,3vw,1.65rem);line-height:1.25}
.cj-wrap small{color:var(--muted)}
/* hero */
.cj-hero{position:relative;overflow:hidden;border:1.5px solid var(--line);border-radius:24px;padding:clamp(20px,4.5vw,42px);margin:6px 0 24px;background:linear-gradient(135deg,var(--accent-soft) 0%,var(--surface) 55%,var(--gold-bg) 130%)}
.cj-hero::after{content:'ⵣ';position:absolute;inset-inline-end:-.12em;bottom:-.32em;font-family:var(--tif,'Noto Sans Tifinagh'),sans-serif;font-size:clamp(9rem,26vw,17rem);line-height:1;color:var(--accent);opacity:.07;pointer-events:none}
.cj-hero>*{position:relative;z-index:1}
.cj-hero h1{margin:.3em 0 .15em;font-size:clamp(1.8rem,5.2vw,3rem);line-height:1.15;letter-spacing:-.01em}
.cj-hero .lead{margin:.5em 0 0;max-width:62ch}
.cj-hero .verb-h{font-size:clamp(2.6rem,9vw,4.6rem);line-height:1.1;margin:.15em 0}
.cj-badge{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:.85rem;border-radius:99px;padding:4px 13px;background:var(--accent);color:var(--accent-ink)}
.cj-meta{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0;padding:0;list-style:none}
.cj-meta li,.cj-meta a{display:inline-flex;align-items:center;gap:6px;font-size:.88rem;font-weight:600;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);border-radius:99px;padding:4px 12px;text-decoration:none}
.cj-meta a:hover{border-color:var(--accent)}
.cj-cta{display:inline-flex;margin-top:18px;font-weight:700;background:var(--accent);color:var(--accent-ink);border-radius:12px;padding:11px 20px;text-decoration:none}
/* search + stats */
.cjsearch{margin-top:20px}.cjsearch input{width:100%;max-width:560px;padding:13px 16px;border:1.5px solid var(--line);border-radius:14px;font:inherit;background:var(--surface);color:var(--ink)}
.cjsearch input:focus{outline:3px solid var(--accent-soft);border-color:var(--accent)}
#cjres{margin-top:12px}
.cjstats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;margin:0 0 8px;padding:0;list-style:none}
.cjstats li{background:var(--surface);border:1.5px solid var(--line);border-radius:16px;padding:14px 16px;text-align:center}
.cjstats b{display:block;font-family:var(--display);font-size:1.9rem;line-height:1.1;color:var(--accent)}
.cjstats span{font-size:.9rem;color:var(--muted)}
/* theme cards and type grid */
.cjtenses{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));gap:12px;list-style:none;padding:0}
.cjtenses a{display:block;height:100%;background:var(--surface);border:1.5px solid var(--line);border-inline-start:7px solid var(--tc,var(--accent));border-radius:14px;padding:14px 16px;text-decoration:none;font-weight:700;color:var(--ink)}
.cjtypes{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:10px;list-style:none;padding:0}
.cjtypes a{display:block;height:100%;background:var(--surface);border:1.5px solid var(--line);border-radius:14px;padding:12px 8px;text-align:center;text-decoration:none;color:var(--ink)}
.cjtypes .tif{font-size:1.5em;display:block;line-height:1.3;color:var(--accent)}
.cjtypes small,.cjtenses small{display:block;font-weight:400}
.cjtenses a:hover,.cjtypes a:hover,.vchip:hover,.vlist a:hover,.lcards a:hover,.lnav a:hover{border-color:var(--accent);background:var(--accent-soft)}
@media(prefers-reduced-motion:no-preference){.cjtenses a,.cjtypes a,.vchip,.vlist a,.lcards a,.lnav a{transition:transform .15s,border-color .15s,background .15s}.cjtenses a:hover,.cjtypes a:hover,.vchip:hover,.lcards a:hover{transform:translateY(-2px)}}
/* lesson cards on the home page */
.lcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:12px;list-style:none;padding:0;counter-reset:l}
.lcards a{display:flex;gap:14px;align-items:center;height:100%;background:var(--surface);border:1.5px solid var(--line);border-radius:16px;padding:14px 16px;text-decoration:none;color:var(--ink)}
.lcards .n{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:var(--accent);color:var(--accent-ink);font-weight:800}
.lcards .tt{font-weight:700;line-height:1.3}.lcards small{display:block;font-weight:400}
/* tables */
.cjfilter{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}
.cjfilter button{font:inherit;font-size:.9rem;font-weight:600;cursor:pointer;border:1.5px solid var(--tc,var(--accent));background:var(--surface);color:var(--ink);border-radius:99px;padding:6px 14px}
.cjfilter button[aria-pressed=true]{background:var(--tc,var(--accent));color:#fff}
.cjgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(430px,100%),1fr));gap:18px;margin:16px 0 24px}.cjgrid>*{min-width:0}
.tw{overflow-x:auto;border:1.5px solid var(--line);border-radius:16px;background:var(--surface);-webkit-overflow-scrolling:touch}
.cjt .tw{border-color:var(--tc,var(--line))}
table.cj{border-collapse:collapse;width:100%;min-width:260px}
table.cj caption{caption-side:top;text-align:start;font-weight:700;padding:10px 14px;background:var(--tc,var(--accent));color:#fff}
table.cj caption small{display:block;font-weight:400;color:#fff;opacity:.88}
table.cj th,table.cj td{border-bottom:1px solid var(--line);border-inline-end:1px solid var(--line);padding:8px 11px;vertical-align:middle;text-align:start}
table.cj tr>*:last-child{border-inline-end:0}table.cj tbody tr:last-child>*{border-bottom:0}
table.cj thead th{background:color-mix(in srgb,var(--tc,var(--accent)) 13%,var(--surface));font-weight:700}
table.cj th.rowh{background:color-mix(in srgb,var(--tc,var(--accent)) 7%,var(--surface));white-space:nowrap;position:sticky;inset-inline-start:0}
table.cj tbody tr:nth-child(even) td{background:color-mix(in srgb,var(--surface2) 45%,var(--surface))}
table.cj tbody tr:hover td{background:var(--accent-soft)}
table.cj td .tif{font-size:1.15em}
table.cj small,.vchip small,.vlist small{display:block;font-weight:400;font-size:.78em;color:var(--muted)}
@media(max-width:560px){table.cj th,table.cj td{padding:7px 8px;font-size:.93rem}}
/* lists of verbs */
.vlist{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(250px,100%),1fr));gap:8px}
.vlist a{display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--surface);border:1.5px solid var(--line);border-radius:12px;padding:9px 12px;text-decoration:none;color:var(--ink)}
.vlist .tif{font-size:1.25em;color:var(--accent)}
.gl{margin:.35em 0}.gl b{margin-inline-end:.4em}
.pager{display:flex;align-items:center;gap:12px;margin:18px 0}
/* lessons */
.lsteps{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 20px;padding:0;list-style:none}
.lsteps a{display:grid;place-items:center;min-width:38px;height:38px;padding:0 6px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);font-weight:700;text-decoration:none}
.lsteps a[aria-current=page]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
.lesson{max-width:76ch;margin-inline:auto}
.lesson.wide{max-width:none}
.toc{margin:18px 0 24px;padding:14px 18px;border:1.5px solid var(--line);border-radius:16px;background:var(--surface)}
.toc b,.toc summary{display:block;margin-bottom:6px;font-size:.95rem;font-weight:700;color:var(--muted)}.toc summary{cursor:pointer;margin:0}.toc[open] summary{margin-bottom:10px}
.toc ol{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}
.toc a{display:inline-block;padding:5px 12px;border-radius:99px;background:var(--accent-soft);color:var(--ink);text-decoration:none;font-size:.92rem;font-weight:600}
.cjtools{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:0 0 18px}
.cjtools button{font:inherit;font-weight:700;cursor:pointer;border:1.5px solid var(--accent);background:var(--surface);color:var(--accent);border-radius:12px;padding:8px 16px}
.cjtools button[aria-pressed=true]{background:var(--accent);color:var(--accent-ink)}
.cjtools p{margin:0;color:var(--muted);font-size:.92rem}
.lesson .body{font-size:1.06rem;line-height:1.85}
.lesson .body p{margin:.85em 0;overflow-wrap:anywhere}
.lesson .body p.lead{font-size:1.2rem;line-height:1.75;color:var(--ink);max-width:none}
.lesson .body p.ex{background:color-mix(in srgb,var(--accent-soft) 70%,var(--surface));border-inline-start:5px solid var(--accent);border-radius:12px;padding:10px 16px}
.lesson .body p.diag{white-space:pre-line;text-align:center;background:var(--surface);border:1.5px dashed var(--line);border-radius:14px;padding:14px;font-size:1.2rem}
.lesson .body ul.bl{padding-inline-start:1.3em;margin:.7em 0}.lesson .body ul.bl li{margin:.35em 0}
.lesson .body h2.sh{margin:1.6em 0 .5em;font-size:1.35rem}
.grp{margin:26px 0;padding:18px clamp(14px,3vw,24px);border:1.5px solid var(--line);border-radius:20px;background:var(--surface)}
.grp>h2{display:flex;align-items:flex-start;gap:12px;margin:0 0 .5em;font-size:1.2rem}
.grp .lt{flex:none;display:grid;place-items:center;min-width:34px;height:34px;border-radius:10px;background:var(--gold-bg);color:var(--gold);font-weight:800}
.grp>h2 small{display:block;margin-top:3px;font-weight:400;font-size:.88rem;line-height:1.5}
.vchips{list-style:none;margin:10px 0 4px;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(150px,100%),1fr));gap:10px}
.vchip{display:flex;flex-direction:column;gap:3px;height:100%;background:var(--bg);border:1.5px solid var(--line);border-radius:14px;padding:10px 14px;text-decoration:none;color:var(--ink);cursor:pointer}
.vchip .tif{font-size:1.55rem;line-height:1.25;color:var(--accent)}.vchip .g{color:var(--muted);font-size:.95rem;line-height:1.4}
.quiz .vchip:not(.show) .g{filter:blur(7px);user-select:none}
.tblh{display:flex;align-items:center;gap:8px}
.lesson .tw{margin:8px 0 18px}
.lesson .fn,.notes li{font-size:.9rem;line-height:1.7;color:var(--muted)}
.notes{margin:28px 0 0;border:1.5px solid var(--line);border-radius:16px;padding:12px 18px;background:var(--surface)}
.notes summary{cursor:pointer;font-weight:700}.notes ul{list-style:none;padding:0;margin:10px 0 0}.notes li{margin:.6em 0}
.lnav{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:34px 0 0}
.lnav a{display:block;border:1.5px solid var(--line);border-radius:16px;background:var(--surface);padding:14px 18px;text-decoration:none;color:var(--ink);font-weight:700}
.lnav a small{display:block;font-weight:400}.lnav .nx{grid-column:2;text-align:end}.lnav .pv{grid-column:1}
@media(max-width:560px){.lnav{grid-template-columns:1fr}.lnav .nx,.lnav .pv{grid-column:1;text-align:start}}
.cjsrc{margin-top:28px;padding-top:12px;border-top:1px solid var(--line);font-size:.9rem;color:var(--muted)}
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

const fmtN = (n, lang) => Number(n).toLocaleString(lang === 'ar' ? 'en' : lang);
const heroMeta = items => `<ul class="cj-meta">${items.filter(Boolean).map(x => `<li>${x}</li>`).join('')}</ul>`;
const crumbLd = (origin, items, selfPath) => jsonLd({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: origin + (b.path || selfPath) })) });

async function lessonTitles(env, lang) {
  const { results } = await env.DB.prepare('SELECT id, title_fr, printed_pages FROM conj_lessons ORDER BY position').all();
  const tr = TRNOTE[lang] ? Object.fromEntries((await safeAll(env.DB.prepare('SELECT lesson_id, title FROM conj_lesson_i18n WHERE lang = ?').bind(lang))).map(x => [x.lesson_id, x.title])) : {};
  return results.map(l => ({ id: l.id, title: tr[l.id] || l.title_fr, pages: String(l.printed_pages || '').replace('-', '–') }));
}

export async function conjRoute(ctx, lang) {
  const { request, env, params, next } = ctx;
  const parts = [].concat(params.path || []).filter(Boolean);
  const origin = new URL(request.url).origin;
  const u = U[lang], base = CBASE[lang], vv = V[lang] || V.en;
  const noindex = lang === 'zgh' || env.CONJ_PUBLIC !== '1';
  const altBuilder = rest => l => CBASE[l] + rest;
  const homeCrumb = { name: u.home, path: DL[lang].home };
  const mainCrumb = { name: u.title, path: base };

  return cached(ctx, async () => {
    const L = await loadTerms(env, lang);
    const page = (opts, rest) => frame(env, request, { lang, noindex, path: base + rest, alt: altBuilder(rest), maxAge: 3600, ...opts, head: STYLE + (opts.ld || '') });
    const wrap = (inner, crumbs) => `<main class="cj-wrap container">${crumbHtml(crumbs)}${inner}</main>`;

    // ---- home
    if (!parts.length) {
      const [types, lessons, tenses, nverbs] = await Promise.all([
        env.DB.prepare('SELECT type, model_lemma FROM conj_verb_types WHERE type IN (SELECT DISTINCT type FROM conj_forms) ORDER BY type').all(),
        lessonTitles(env, lang),
        env.DB.prepare('SELECT code, definition_lesson FROM conj_tenses ORDER BY position').all(),
        env.DB.prepare('SELECT COUNT(*) c FROM conj_verbs').first(),
      ]);
      const tenseList = tenses.results.map(t => `<li><a href="${base}lesson/${t.definition_lesson}/" style="--tc:var(--t-${t.code},var(--accent))">${label(L, t.code)}</a></li>`).join('');
      const typeList = types.results.map(t => `<li><a href="${base}type/${t.type}/">${t.model_lemma ? tif(t.model_lemma) : ''}<small>${esc(u.type(t.type))}</small></a></li>`).join('');
      const lessonList = lessons.map(l => `<li><a href="${base}lesson/${l.id}/"><span class="n">${l.id}</span><span class="tt">${esc(l.title)}<small>${esc(vv.pp(l.pages))}</small></span></a></li>`).join('');
      const stats = `<ul class="cjstats"><li><b>${fmtN(nverbs.c, lang)}</b><span>${esc(vv.nv)}</span></li><li><b>${types.results.length}</b><span>${esc(vv.nt)}</span></li><li><b>${tenses.results.length}</b><span>${esc(vv.nth)}</span></li><li><b>${lessons.length}</b><span>${esc(vv.nl)}</span></li></ul>`;
      const body = wrap(`<header class="cj-hero"><h1>${esc(u.title)}</h1><p class="lead">${esc(u.desc)}</p>
<div class="cjsearch"><input id="cjq" type="search" autocomplete="off" placeholder="${esc(u.search)}" aria-label="${esc(u.search)}"><div id="cjres" aria-live="polite"></div></div>
<a class="cj-cta" href="${base}lesson/1/">${esc(vv.start)}</a></header>
${stats}
<h2>${esc(u.tenses)}</h2><ul class="cjtenses">${tenseList}</ul>
<h2>${esc(u.types)}</h2><ul class="cjtypes">${typeList}</ul>
<h2>${esc(u.lessons)}</h2><ol class="lcards">${lessonList}</ol>
<script>(function(){var q=document.getElementById('cjq'),r=document.getElementById('cjres'),t;if(!q)return;q.addEventListener('input',function(){clearTimeout(t);var v=q.value.trim();if(!v){r.innerHTML='';return}t=setTimeout(function(){fetch('/api/conjugation/search?lang=${lang}&q='+encodeURIComponent(v)).then(function(x){return x.json()}).then(function(d){r.innerHTML=d.html||${JSON.stringify('<p class="muted">' + u.noRes + '</p>')}})},250)})})();</script>
<p class="cjsrc">${esc(u.source('7–23, 26–217').replace('p. 7–23, 26–217', 'pp. 7–217').replace('ص 7–23, 26–217', 'ص 7–217'))}</p>`, [homeCrumb, { name: u.title }]);
      return page({ title: `${u.title} | Azul Amazigh`, desc: u.desc, body, ld: crumbLd(origin, [homeCrumb, { name: u.title }], base) }, '');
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
      const pagerHtml = pages > 1 ? `<nav class="pager">${pg > 1 ? `<a class="btn btn-sm" href="${base}type/${n}/${pg - 1 === 1 ? '' : (pg - 1) + '/'}">${esc(u.prev)}</a>` : ''}<span class="muted"> ${pg} / ${pages} </span>${pg < pages ? `<a class="btn btn-sm" href="${base}type/${n}/${pg + 1}/">${esc(u.next)}</a>` : ''}</nav>` : '';
      const table = forms.results.length ? typeTables(forms.results, L, u, lang) : `<p class="muted">${esc(u.noTable)}</p>`;
      const hero = `<header class="cj-hero"><span class="cj-badge">${esc(u.types)}</span><h1>${esc(u.type(n))}${meta.model_lemma ? ` · ${tif(meta.model_lemma)}` : ''}</h1>${meta.model_lemma ? `<p class="lead">${esc(u.model)} : ${tif(meta.model_lemma)}</p>` : ''}${heroMeta([`${fmtN(cnt.c, lang)} ${esc(vv.nv)}`, meta.printed_page ? esc(vv.pp(meta.printed_page)) : ''])}</header>`;
      const body = wrap(`${hero}${table}${ruleHtml}<h2>${esc(u.verbs)} (${cnt.c})</h2><ul class="vlist">${vlist}</ul>${pagerHtml}${sourceLine(u, meta.printed_page || '')}${FILTER_JS}`, [homeCrumb, mainCrumb, { name: u.type(n) }]);
      const rest = `type/${n}/${pg > 1 ? pg + '/' : ''}`;
      return page({ title: `${u.type(n)}${meta.model_lemma ? ' (' + meta.model_lemma + ')' : ''} | ${u.title}`, desc: vv.typeDesc(n, meta.model_lemma, fmtN(cnt.c, lang)), body, ld: crumbLd(origin, [homeCrumb, mainCrumb, { name: u.type(n) }], base + rest) }, rest);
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
      const typeLinks = ts.length ? `<ul class="cj-meta">${ts.map(n => `<li><a href="${base}type/${n}/">${esc(u.type(n))}</a></li>`).join('')}</ul>` : '';
      const hero = `<header class="cj-hero"><span class="cj-badge">${esc(u.verb)}</span><h1 class="verb-h">${tif(v.lemma)}</h1>${v.variants ? `<p class="lead">${esc(u.variants)} : ${tif(v.variants)}</p>` : ''}<div class="glosses">${glossHtml(gl.results, lang)}</div>${typeLinks}</header>`;
      const body = wrap(`${hero}${tables}${sourceLine(u, v.printed_page || '')}${FILTER_JS}`, [homeCrumb, mainCrumb, { name: v.lemma }]);
      const first = (gl.results.find(g => g.lang === lang) || gl.results.find(g => g.lang === 'fr') || { gloss: '' }).gloss;
      return page({ title: `${v.lemma}${first ? ' · ' + first.slice(0, 40) : ''} | ${u.title}`, desc: `${v.lemma}${first ? ' : ' + first : ''}. ${u.desc}`.slice(0, 200), body, ld: crumbLd(origin, [homeCrumb, mainCrumb, { name: v.lemma }], base + `v/${id}/`) }, `v/${id}/`);
    }

    // ---- lesson page
    if (parts[0] === 'lesson' && isInt(parts[1]) && parts.length === 2) {
      const id = Number(parts[1]);
      const les = await env.DB.prepare('SELECT * FROM conj_lessons WHERE id = ?').bind(id).first();
      if (!les) return next();
      const m = /(\d+)(?:\s*[-–]\s*(\d+))?/.exec(les.printed_pages || '') || [];
      const lo = Number(m[1] || 0), hi = Number(m[2] || m[1] || 0);
      const [tabs, all] = await Promise.all([
        env.DB.prepare('SELECT id, printed_page, title, data FROM conj_lesson_tables WHERE printed_page BETWEEN ? AND ? ORDER BY printed_page, rowid').bind(lo, hi).all(),
        lessonTitles(env, lang),
      ]);
      let tTitle = les.title_fr, tBody = les.body_fr, tabRows = tabs.results, note = '', draft = false;
      if (TRNOTE[lang]) {
        const li = (await safeAll(env.DB.prepare('SELECT title, body FROM conj_lesson_i18n WHERE lesson_id = ? AND lang = ?').bind(id, lang)))[0];
        if (li) {
          draft = true; tTitle = li.title; tBody = li.body; note = `<p class="cjsrc" style="margin-top:0">${esc(TRNOTE[lang])}</p>`;
          const tt = Object.fromEntries((await safeAll(env.DB.prepare('SELECT id, data FROM conj_lesson_tables_i18n WHERE lang = ?').bind(lang))).map(x => [x.id, x.data]));
          tabRows = tabs.results.map(t => tt[t.id] ? { ...t, data: tt[t.id], dataFr: t.data } : t);
        }
      }
      // Verbs quoted in the lesson link to their own page.
      const doc = parseLesson(tBody, tTitle);
      const lemmas = [...new Set(doc.units.filter(x => x.k === 'ex').map(x => x.lemma))].slice(0, 90);
      const vmap = {};
      if (lemmas.length) for (const r of await safeAll(env.DB.prepare(`SELECT id, lemma FROM conj_verbs WHERE lemma IN (${lemmas.map(() => '?').join(',')}) ORDER BY id DESC`).bind(...lemmas))) vmap[r.lemma] = r.id;
      const rendered = renderLesson(doc, vmap, base, vv);
      const tblHtml = tabRows.map(t => lessonTable(t, base, u)).filter(Boolean);
      const toc = [...tabRows.map(t => ({ id: t.id, text: tableTitle(t) })), ...rendered.toc];
      const tocList = `<ol>${toc.map(x => `<li><a href="#${esc(x.id)}">${esc(x.text)}</a></li>`).join('')}</ol>`;
      const tocHtml = toc.length < 3 ? '' : toc.length > 8 ? `<nav aria-label="${esc(vv.toc)}"><details class="toc"><summary>${esc(vv.toc)} (${toc.length})</summary>${tocList}</details></nav>` : `<nav class="toc" aria-label="${esc(vv.toc)}"><b>${esc(vv.toc)}</b>${tocList}</nav>`;
      const tools = rendered.chips >= 4 ? `<div class="cjtools"><button type="button" id="cjquiz" aria-pressed="false">${esc(vv.quiz)}</button><p id="cjqhint" hidden>${esc(vv.quizOn)}</p></div>` : '';
      const steps = `<nav aria-label="${esc(vv.steps)}"><ol class="lsteps">${all.map(l => `<li><a href="${base}lesson/${l.id}/" title="${esc(l.title)}"${l.id === id ? ' aria-current="page"' : ''}>${l.id}</a></li>`).join('')}</ol></nav>`;
      const ix = all.findIndex(l => l.id === id), pv = all[ix - 1], nx = all[ix + 1];
      const lnav = `<nav class="lnav">${pv ? `<a class="pv" href="${base}lesson/${pv.id}/"><small>${esc(vv.prevL)}</small>${esc(pv.title)}</a>` : ''}${nx ? `<a class="nx" href="${base}lesson/${nx.id}/"><small>${esc(vv.nextL)}</small>${esc(nx.title)}</a>` : ''}</nav>`;
      const mins = Math.max(1, Math.round(doc.words / 190));
      const hero = `<header class="cj-hero"><span class="cj-badge">${esc(vv.lesson(id, all.length))}</span><h1>${esc(tTitle)}</h1>${heroMeta([esc(vv.pp(String(les.printed_pages).replace('-', '–'))), esc(vv.min(mins))])}</header>`;
      const notes = rendered.notes.length ? `<details class="notes" open><summary>${esc(vv.notes)} (${rendered.notes.length})</summary><ul>${rendered.notes.join('')}</ul></details>` : '';
      const inner = `${steps}${hero}${note}${tocHtml}${tools}<article class="lesson${tblHtml.length > 1 ? ' wide' : ''}">${tblHtml.join('')}<div class="body">${rendered.html}</div>${notes}</article>${lnav}${sourceLine(u, les.printed_pages.replace('-', '–'))}${QUIZ_JS}`;
      const desc = (doc.summary ? doc.summary : `${tTitle}. ${u.desc}`).slice(0, 160);
      const crumbs = [homeCrumb, mainCrumb, { name: tTitle }];
      const ld = crumbLd(origin, crumbs, base + `lesson/${id}/`) + jsonLd({ '@context': 'https://schema.org', '@type': 'Article', headline: tTitle.slice(0, 110), description: desc, inLanguage: lang, isAccessibleForFree: true, url: origin + base + `lesson/${id}/`, isPartOf: { '@type': 'CreativeWork', name: u.title, url: origin + base }, isBasedOn: { '@type': 'Book', name: 'Manuel de conjugaison de l’amazighe', publisher: { '@type': 'Organization', name: 'IRCAM' } }, publisher: { '@type': 'Organization', name: 'Azul Amazigh' } });
      // Our own translations of the lessons stay noindex until TR_PUBLIC=1 (after a native review).
      return page({ title: `${tTitle} | ${u.title}`, desc, body: wrap(inner, crumbs), ld, noindex: noindex || (draft && env.TR_PUBLIC !== '1') }, `lesson/${id}/`);
    }
    return next();
  });
}

// ---- lesson text -> structure ------------------------------------------------------------
// The text is shown exactly as extracted (nothing dropped, only a repeated title line removed). The structure is read from the layout:
// lettered headings (a. b. c. / أ. ب.), examples (Tifinagh followed by a quoted meaning), footnotes ("5) ..."), bullets, diagrams.
const TIFC = 'ⴰ-⵿ⵯ';
const EX = new RegExp(`^([${TIFC}]+(?:\\s*[/,]\\s*[${TIFC}]+)*)\\s+[«"“](.+?)[»"”]\\s*$`);
const HEAD = /^((?:[a-eA-E]|[أبجد]|هـ?)[.\-–])\s+([\s\S]+)$/;
const NOTE = /^\d{1,2}\)\s/;

// Lessons 1-3 come as printed lines (wrapped at the page width): lines are joined back into paragraphs. Lessons 4-7 already have blank-line paragraphs.
// A heading, an example or a footnote always starts a new unit.
function reflow(raw) {
  const s = String(raw || '');
  const marker = l => /^-\s*\d+\s*-$/.test(l.trim());
  const max = Math.max(1, ...s.split('\n').map(l => l.replace(/\s+$/, '').length));
  const struct = l => HEAD.test(l.trim()) || NOTE.test(l.trim()) || EX.test(l.trim());
  const out = [];
  for (const chunk of s.split(/\n{2,}/)) {
    const lines = chunk.split('\n').map(l => l.replace(/\s+$/, '')).filter(l => l.trim() && !marker(l));
    if (lines.length < 2) { if (lines.length) out.push(lines[0].trim()); continue; }
    let cur = '', prev = '';
    for (const line of lines) {
      if (cur && (struct(line) || (prev.length < max * 0.6 && /^[A-ZÀ-ÝÇ«(]/.test(line.trim())))) { out.push(cur); cur = ''; prev = ''; }
      cur = cur ? cur + (prev.length < max * 0.6 ? '\n' : ' ') + line.trim() : line.trim();
      prev = line;
      if (/[.!?:»”"…)]$/.test(line.trim()) && line.length < max * 0.8) { out.push(cur); cur = ''; prev = ''; }
    }
    if (cur) out.push(cur);
  }
  return out;
}

function parseLesson(raw, title) {
  let units = reflow(raw).map(text => {
    const one = !text.includes('\n');
    if (NOTE.test(text)) return { k: 'note', text };
    let m;
    if (one && (m = EX.exec(text))) return { k: 'ex', tif: m[1].trim(), gloss: m[2].trim(), lemma: m[1].split(/[/,]/)[0].trim() };
    if (one && (m = HEAD.exec(text))) { const r = m[2].trim(), i = r.indexOf('('); return { k: 'head', letter: m[1].replace(/[.\-–]/, ''), main: (i > 0 ? r.slice(0, i) : r).trim(), sub: i > 0 ? r.slice(i).trim() : '' }; }
    if (/^-\s+/.test(text) && one) return { k: 'li', text: text.replace(/^-\s+/, '') };
    return { k: 'p', text };
  });
  // the first line often repeats the lesson title
  const t0 = units[0];
  if (t0 && t0.k === 'p' && !new RegExp(`[${TIFC}]`).test(t0.text) && t0.text.length < 100) {
    const a = t0.text.toLowerCase().replace(/\s+/g, ' '), b = String(title || '').toLowerCase().replace(/\s+/g, ' ');
    if (a === b || b.startsWith(a) || a.startsWith(b)) units = units.slice(1);
  }
  const prose = units.find(x => x.k === 'p' && /^\p{L}/u.test(x.text) && !new RegExp(`^[${TIFC}]`).test(x.text) && x.text.length > 60);
  const summary = prose ? firstSentence(prose.text) : '';
  const words = units.reduce((n, x) => n + String(x.text || x.gloss || '').split(/\s+/).filter(Boolean).length + (x.tif ? 1 : 0), 0);
  return { units, summary, words };
}

function firstSentence(t) {
  const s = t.replace(/\s+/g, ' ').replace(/(\p{L})\d{1,2}(?=[\s.,;:])/gu, '$1').trim();
  const m = /^(.{40,155}?[.!?؟])(\s|$)/u.exec(s);
  return m ? m[1] : s.slice(0, 155).replace(/\s+\S*$/, '') + '…';
}

const wrapTif = x => esc(x).replace(new RegExp(`([${TIFC}]+(?:[ \\t]+[${TIFC}]+)*)`, 'g'), '<span class="tif" lang="zgh">$1</span>');

function renderLesson(doc, vmap, base, vv) {
  const out = [], toc = [], notes = []; let chips = [], bullets = [], open = false, gi = 0, first = true, nchips = 0;
  const flush = () => {
    if (chips.length) { out.push(`<ul class="vchips">${chips.join('')}</ul>`); chips = []; }
    if (bullets.length) { out.push(`<ul class="bl">${bullets.join('')}</ul>`); bullets = []; }
  };
  const hasHeads = doc.units.some(x => x.k === 'head');
  for (const x of doc.units) {
    if (x.k !== 'ex') { if (chips.length) flush(); }
    if (x.k !== 'li') { if (bullets.length) flush(); }
    if (x.k === 'head') {
      if (open) out.push('</section>');
      gi++; open = true;
      const id = `g${gi}`; toc.push({ id, text: x.main });
      out.push(`<section class="grp" aria-labelledby="${id}"><h2 id="${id}"><span class="lt">${esc(x.letter)}</span><span>${wrapTif(x.main)}${x.sub ? `<small>${wrapTif(x.sub)}</small>` : ''}</span></h2>`);
    } else if (x.k === 'ex') {
      nchips++;
      const inner = `<span class="tif" lang="zgh">${esc(x.tif)}</span><span class="g">${esc(x.gloss)}</span>`;
      const vid = vmap[x.lemma];
      chips.push(`<li>${vid ? `<a class="vchip" href="${base}v/${vid}/">${inner}</a>` : `<div class="vchip" tabindex="0" role="button">${inner}</div>`}</li>`);
    } else if (x.k === 'li') bullets.push(`<li>${wrapTif(x.text)}</li>`);
    else if (x.k === 'note') notes.push(`<li>${wrapTif(x.text)}</li>`);
    else {
      const t = x.text, tifStart = new RegExp(`^[${TIFC}]`).test(t);
      const short = t.length <= 70 && !new RegExp(`[${TIFC}]`).test(t) && !/[.:;!?»”")]\s*$/.test(t.replace(/\d{1,2}$/, '')) && !/\s{2,}/.test(t) && !t.includes('\n') && !/^\(/.test(t);
      if (short && doc.units.length > 3) { flush(); if (open) { out.push('</section>'); open = false; } gi++; const id = `g${gi}`; const dm = /(\d{1,2})$/.exec(t); const tt = t.replace(/\d{1,2}$/, ''); toc.push({ id, text: tt }); out.push(`<h2 id="${id}" class="sh">${wrapTif(tt)}${dm ? `<sup>${dm[1]}</sup>` : ''}</h2>`); }
      else if (t.includes('\n') && (new RegExp(`[${TIFC}]`).test(t) || t.includes('—›'))) out.push(`<p class="diag">${wrapTif(t)}</p>`);
      else if (tifStart && /["«“]/.test(t)) out.push(`<p class="ex">${wrapTif(t)}</p>`);
      else { out.push(`<p${first && !hasHeads && !tifStart ? ' class="lead"' : ''}>${wrapTif(t)}</p>`); if (!tifStart) first = false; }
    }
  }
  flush(); if (open) out.push('</section>');
  return { html: out.join(''), toc, notes, chips: nchips };
}

const tableTitle = t => { try { const d = JSON.parse(t.data); return d.heading || d.title_fr || t.title; } catch { return t.title; } };

function lessonTable(t, base, u) {
  let d, d0; try { d = JSON.parse(t.data); d0 = t.dataFr ? JSON.parse(t.dataFr) : d; } catch { return ''; }
  const title = d.heading || d.title_fr || t.title;
  const cellHtml = s => esc(s).replace(/([ⴰ-⵿ⵯ]+(?:\s+[ⴰ-⵿ⵯ]+)*)/g, '<span class="tif" lang="zgh">$1</span>');
  const rows = (d.rows || []).map(r => {
    if (Array.isArray(r)) return `<tr>${r.map((c, i) => (i === 0 ? '<th scope="row" class="rowh">' : '<td>') + cellHtml(c) + (i === 0 ? '</th>' : '</td>')).join('')}</tr>`;
    const first = r.type ? `<th scope="row" class="rowh"><a href="${base}type/${r.type}/">${esc(u.type(r.type))}</a></th>` : '';
    return `<tr>${first}${(r.cells || []).map(c => `<td>${cellHtml(c)}</td>`).join('')}</tr>`;
  }).join('');
  const typed = (d.rows || []).some(r => !Array.isArray(r) && r.type);
  const cols = (d.columns || []).map(c => `<th scope="col">${cellHtml(c)}</th>`).join('');
  const head = `<tr>${typed && d0.columns && d0.columns[0] !== 'Types de verbes' && !(d0.columns[0] || '').toLowerCase().startsWith('type') ? '<th></th>' : ''}${cols}</tr>`;
  const fn = d.footnote_table ? `<p class="fn">${esc(d.footnote_table.note)}) ${esc(d.footnote_table.text)}</p>` : '';
  return `<h2 id="${esc(t.id)}">${esc(title)}</h2><div class="tw"><table class="cj"><thead>${head}</thead><tbody>${rows}</tbody></table></div>${fn}`;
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
