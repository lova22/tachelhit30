// Languages of the server-rendered dictionary pages (word, letter and theme pages): addresses and every piece of text.
// English keeps its old addresses (/dictionary/...). French lives under /fr/dictionnaire/..., Arabic under /ar/qamus/...
import { ZGH, zghThemeName } from './dict-zgh.js';
export const LANGS = ['en', 'fr', 'ar', 'es', 'zgh'];
// Languages whose pages are public (in hreflang and sitemaps). Amazigh stays out until ZGH_PUBLIC=1 after the native review.
export const indexed = env => LANGS.filter(l => l !== 'zgh' || (env && env.ZGH_PUBLIC === '1'));
export const DL = {
  en: { html: 'en', dir: 'ltr', dict: '/dictionary/', letterSeg: 'letter', dailySeg: 'word-of-the-day', themeSeg: 'theme', home: '/', learn: '/learn/', phrases: '/phrases/', tpl: '/dictionary-entry-template/', revSeg: 'translate' },
  fr: { html: 'fr', dir: 'ltr', dict: '/fr/dictionnaire/', letterSeg: 'lettre', dailySeg: 'mot-du-jour', themeSeg: 'theme', home: '/fr/', learn: '/fr/cours/', phrases: '', tpl: '/fr/dictionnaire-entry-template/', revSeg: 'traduction' },
  es: { html: 'es', dir: 'ltr', dict: '/es/diccionario/', letterSeg: 'letra', dailySeg: 'palabra-del-dia', themeSeg: 'tema', home: '/es/', learn: '/es/cursos/', phrases: '', tpl: '/es/diccionario-entry-template/', revSeg: 'traduccion' },
  zgh: { html: 'zgh', dir: 'ltr', dict: '/zgh/amawal/', letterSeg: 'asekkil', themeSeg: 'asentel', home: '/zgh/', learn: '/zgh/aselmed/', phrases: '', tpl: '/zgh/amawal-entry-template/', revSeg: 'asuqqel' },
  ar: { html: 'ar', dir: 'rtl', dict: '/ar/qamus/', letterSeg: 'harf', dailySeg: 'kalima-al-yawm', themeSeg: 'mawdu', home: '/ar/', learn: '/ar/duroos/', phrases: '', tpl: '/ar/qamus-entry-template/', revSeg: 'tarjama' },
};
export const wordPath = (lang, slug) => `${DL[lang].dict}${slug}/`;
export const letterPath = (lang, k) => `${DL[lang].dict}${DL[lang].letterSeg}/${k}/`;
export const dailyPath = (lang) => (DL[lang] && DL[lang].dailySeg ? `${DL[lang].dict}${DL[lang].dailySeg}/` : '');
export const themePath = (lang, k) => `${DL[lang].dict}${DL[lang].themeSeg}/${k}/`;
export const termPath = (lang, slug) => `${DL[lang].dict}${DL[lang].revSeg}/${slug}/`;
export const themeName = (lang, th) => (lang === 'fr' ? th.fr : lang === 'ar' ? (th.ar || th.fr) : lang === 'es' ? (th.es || th.en) : lang === 'zgh' ? (zghThemeName(th.key) || th.en) : th.en);

export const S = {
  zgh: ZGH,
  en: {
    home: 'Home', dict: 'Dictionary', letter: L => `Letter ${L}`, page: n => `Page ${n}`, browseLetters: 'Browse the dictionary by letter', pages: 'Pages', prev: '‹ Previous', next: 'Next ›',
    pos: { noun: 'noun', verb: 'verb', adj: 'adjective', adv: 'adverb', prep: 'preposition', pron: 'pronoun', num: 'number', other: '' },
    siteName: 'Azul Amazigh dictionary',
    // word page
    wTitle: (e, parts) => `${e.latin} (${e.tif}) meaning: ${parts} | Amazigh dictionary`,
    wDesc: e => `${e.latin} (${e.tif}) in Amazigh${e.en ? ' means “' + e.en + '” in English' : ''}${e.fr ? ', “' + e.fr + '” in French' : ''}${e.ar ? ' and “' + e.ar + '” in Arabic' : ''}. Related words and spelling in the Azul Amazigh dictionary.`,
    std: 'Standard Amazigh', origin: 'Origin', forms: 'Forms and conjugation', examples: 'Examples', noExample: 'No example sentence yet.', suggestExample: 'Suggest an example', sugAn: 'an example sentence',
    originAsk: 'the origin of this word', formsAsk: 'forms of this word', notYet: 'Not added yet.', suggest: w => `Suggest ${w}`,
    near: 'Next to it in the dictionary', same: 'Same meaning', moreTheme: n => `More words: ${n}`, begin: p => `Words that begin like “${p}”`, browse: 'Browse the dictionary',
    allLetter: L => `All words starting with ${L}`, allTheme: n => `All words: ${n}`, search: 'Search the dictionary', phrases: 'Useful phrases', learn: 'Learn Tashelhit',
    spelling: 'Spelling follows Tifinagh-IRCAM.', reportLink: 'Report a problem', withWord: 'with this word.', correction: 'a correction',
    // letter page
    lTitle: (L, page) => `Amazigh words starting with ${L}${page > 1 ? ` (page ${page})` : ''} | Azul Amazigh dictionary`,
    lDesc: (L, total, page, pages) => `${total} Amazigh words beginning with ${L}, in Tifinagh and Latin letters, with meanings in English, French and Arabic.${page > 1 ? ` Page ${page} of ${pages}.` : ''}`,
    lH1: L => `Amazigh words starting with ${L}`,
    lLead: (total, page, pages) => `${total} words, in alphabetical order${pages > 1 ? ` · page ${page} of ${pages}` : ''}. Click a word for its meanings and related words.`,
    byTheme: 'Browse by theme', byLetter: 'By letter', otherThemes: 'Other themes',
    // theme page
    tTitle: (n, total, page) => `${n} in Amazigh: ${total} words with Tifinagh and meanings${page > 1 ? ` (page ${page})` : ''} | Azul Amazigh`,
    tDesc: (th, total) => `Amazigh vocabulary on “${th.en}” (${th.fr}): ${total} words in Tifinagh and Latin letters, with meanings in English, French and Arabic.`,
    tH1: n => `${n} in Amazigh`,
    // reverse page (a meaning -> the Amazigh words). NEEDS NATIVE REVIEW before REVERSE_PAGES is switched on.
    rTitle: (t, latins) => `${t} in Amazigh (Tashelhit): ${latins} | Azul Amazigh dictionary`,
    rDesc: (t, total, latins) => `How to say “${t}” in Amazigh (Tashelhit): ${latins}. ${total} ${total === 1 ? 'word' : 'words'} with Tifinagh, Latin spelling and related words.`,
    rH1: t => `“${t}” in Amazigh`, rLead: (t, total, w) => (total === 1 && w ? `${w.tif} (${w.latin}) means “${t}”. Click the word for all its meanings.` : `${total} Amazigh words mean “${t}”. Click a word for all its meanings.`),
    rLabel: 'Translation',
    tLead: (total, page, pages, th) => `${total} words on this theme${pages > 1 ? ` · page ${page} of ${pages}` : ''}. In French: <i>${th.fr}</i>.`,
  },
  fr: {
    home: 'Accueil', dict: 'Dictionnaire', letter: L => `Lettre ${L}`, page: n => `Page ${n}`, browseLetters: 'Parcourir le dictionnaire par lettre', pages: 'Pages', prev: '‹ Précédent', next: 'Suivant ›',
    pos: { noun: 'nom', verb: 'verbe', adj: 'adjectif', adv: 'adverbe', prep: 'préposition', pron: 'pronom', num: 'nombre', other: '' },
    siteName: 'Dictionnaire amazigh Azul Amazigh',
    wTitle: (e, parts) => `${e.latin} (${e.tif}) signification : ${parts} | Dictionnaire amazigh`,
    wDesc: e => { const m = [e.fr && `« ${e.fr} » en français`, e.en && `« ${e.en} » en anglais`, e.ar && `« ${e.ar} » en arabe`].filter(Boolean); return `Définition et signification de ${e.latin} (${e.tif}) en amazigh${m.length ? ' : ' + (m.length > 1 ? m.slice(0, -1).join(', ') + ' et ' : '') + m[m.length - 1] : ''}. Mots liés et orthographe dans le dictionnaire Azul Amazigh.`; },
    std: 'Amazighe standard', origin: 'Origine', forms: 'Formes et conjugaison', examples: 'Exemples', noExample: 'Pas encore de phrase d’exemple.', suggestExample: 'Proposer un exemple', sugAn: 'une phrase d’exemple',
    originAsk: 'l’origine de ce mot', formsAsk: 'les formes de ce mot', notYet: 'Pas encore ajouté.', suggest: w => `Proposer ${w}`,
    near: 'À côté dans le dictionnaire', same: 'Même sens', moreTheme: n => `Autres mots : ${n}`, begin: p => `Mots qui commencent comme « ${p} »`, browse: 'Parcourir le dictionnaire',
    allLetter: L => `Tous les mots commençant par ${L}`, allTheme: n => `Tous les mots : ${n}`, search: 'Rechercher dans le dictionnaire', phrases: '', learn: 'Apprendre le tachelhit',
    spelling: 'L’orthographe suit le tifinagh-IRCAM.', reportLink: 'Signaler un problème', withWord: 'avec ce mot.', correction: 'une correction',
    lTitle: (L, page) => `Mots amazighs commençant par ${L}${page > 1 ? ` (page ${page})` : ''} | Dictionnaire Azul Amazigh`,
    lDesc: (L, total, page, pages) => `${total} mots amazighs commençant par ${L}, en tifinagh et en lettres latines, avec leur sens en anglais, français et arabe.${page > 1 ? ` Page ${page} sur ${pages}.` : ''}`,
    lH1: L => `Mots amazighs commençant par ${L}`,
    lLead: (total, page, pages) => `${total} mots, par ordre alphabétique${pages > 1 ? ` · page ${page} sur ${pages}` : ''}. Cliquez sur un mot pour voir ses sens et les mots liés.`,
    byTheme: 'Parcourir par thème', byLetter: 'Par lettre', otherThemes: 'Autres thèmes',
    tTitle: (n, total, page) => `${n} en amazigh : ${total} mots avec tifinagh et sens${page > 1 ? ` (page ${page})` : ''} | Azul Amazigh`,
    tDesc: (th, total) => `Vocabulaire amazigh sur « ${th.fr} » : ${total} mots en tifinagh et en lettres latines, avec leur sens en anglais, français et arabe.`,
    tH1: n => `${n} en amazigh`,
    rTitle: (t, latins) => `${t} en amazigh (tachelhit) : ${latins} | Dictionnaire Azul Amazigh`,
    rDesc: (t, total, latins) => `Comment dire « ${t} » en amazigh (tachelhit) : ${latins}. ${total} ${total === 1 ? 'mot' : 'mots'} avec tifinagh, orthographe latine et mots liés.`,
    rH1: t => `« ${t} » en amazigh`, rLead: (t, total, w) => (total === 1 && w ? `${w.tif} (${w.latin}) signifie « ${t} ». Cliquez sur le mot pour voir tous ses sens.` : `${total} mots amazighs signifient « ${t} ». Cliquez sur un mot pour voir tous ses sens.`),
    rLabel: 'Traduction',
    tLead: (total, page, pages) => `${total} mots sur ce thème${pages > 1 ? ` · page ${page} sur ${pages}` : ''}.`,
  },
  es: {
    home: 'Inicio', dict: 'Diccionario', letter: L => `Letra ${L}`, page: n => `Página ${n}`, browseLetters: 'Explorar el diccionario por letra', pages: 'Páginas', prev: '‹ Anterior', next: 'Siguiente ›',
    pos: { noun: 'sustantivo', verb: 'verbo', adj: 'adjetivo', adv: 'adverbio', prep: 'preposición', pron: 'pronombre', num: 'numeral', other: '' },
    siteName: 'Diccionario amazigh Azul Amazigh',
    wTitle: (e, parts) => `${e.latin} (${e.tif}) significado: ${parts} | Diccionario amazigh`,
    wDesc: e => { const m = [e.es && `«${e.es}» en español`, e.en && `«${e.en}» en inglés`, e.fr && `«${e.fr}» en francés`, e.ar && `«${e.ar}» en árabe`].filter(Boolean); return `Definición y significado de ${e.latin} (${e.tif}) en amazigh${m.length ? ': ' + (m.length > 1 ? m.slice(0, -1).join(', ') + ' y ' : '') + m[m.length - 1] : ''}. Palabras relacionadas y ortografía en el diccionario Azul Amazigh.`; },
    std: 'Amazigh estándar', origin: 'Origen', forms: 'Formas y conjugación', examples: 'Ejemplos', noExample: 'Todavía no hay frase de ejemplo.', suggestExample: 'Proponer un ejemplo', sugAn: 'una frase de ejemplo',
    originAsk: 'el origen de esta palabra', formsAsk: 'las formas de esta palabra', notYet: 'Todavía no se ha añadido.', suggest: w => `Proponer ${w}`,
    near: 'Junto a ella en el diccionario', same: 'Mismo significado', moreTheme: n => `Más palabras: ${n}`, begin: p => `Palabras que empiezan como «${p}»`, browse: 'Explorar el diccionario',
    allLetter: L => `Todas las palabras que empiezan por ${L}`, allTheme: n => `Todas las palabras: ${n}`, search: 'Buscar en el diccionario', phrases: '', learn: 'Aprender tashelhit',
    spelling: 'La ortografía sigue el tifinagh-IRCAM.', reportLink: 'Informar de un problema', withWord: 'con esta palabra.', correction: 'una corrección',
    lTitle: (L, page) => `Palabras amazigs que empiezan por ${L}${page > 1 ? ` (página ${page})` : ''} | Diccionario Azul Amazigh`,
    lDesc: (L, total, page, pages) => `${total} palabras amazigs que empiezan por ${L}, en tifinagh y en letras latinas, con su significado en español, inglés, francés y árabe.${page > 1 ? ` Página ${page} de ${pages}.` : ''}`,
    lH1: L => `Palabras amazigs que empiezan por ${L}`,
    lLead: (total, page, pages) => `${total} palabras, en orden alfabético${pages > 1 ? ` · página ${page} de ${pages}` : ''}. Haz clic en una palabra para ver sus significados y las palabras relacionadas.`,
    byTheme: 'Explorar por tema', byLetter: 'Por letra', otherThemes: 'Otros temas',
    tTitle: (n, total, page) => `${n} en amazigh: ${total} palabras con tifinagh y significado${page > 1 ? ` (página ${page})` : ''} | Azul Amazigh`,
    tDesc: (th, total) => `Vocabulario amazigh sobre «${th.es || th.en}»: ${total} palabras en tifinagh y en letras latinas, con su significado en español, inglés, francés y árabe.`,
    tH1: n => `${n} en amazigh`,
    rTitle: (t, latins) => `${t} en amazigh (tashelhit): ${latins} | Diccionario Azul Amazigh`,
    rDesc: (t, total, latins) => `Cómo se dice «${t}» en amazigh (tashelhit): ${latins}. ${total} ${total === 1 ? 'palabra' : 'palabras'} con tifinagh, ortografía latina y palabras relacionadas.`,
    rH1: t => `«${t}» en amazigh`, rLead: (t, total, w) => (total === 1 && w ? `${w.tif} (${w.latin}) significa «${t}». Haz clic en la palabra para ver todos sus significados.` : `${total} palabras amazigs significan «${t}». Haz clic en una palabra para ver todos sus significados.`),
    rLabel: 'Traducción',
    tLead: (total, page, pages) => `${total} palabras de este tema${pages > 1 ? ` · página ${page} de ${pages}` : ''}.`,
  },
  ar: {
    home: 'الرئيسية', dict: 'القاموس', letter: L => `الحرف ${L}`, page: n => `صفحة ${n}`, browseLetters: 'تصفّح القاموس بحسب الحرف', pages: 'الصفحات', prev: 'السابق ›', next: '‹ التالي',
    pos: { noun: 'اسم', verb: 'فعل', adj: 'صفة', adv: 'ظرف', prep: 'حرف جر', pron: 'ضمير', num: 'عدد', other: '' },
    siteName: 'القاموس الأمازيغي Azul Amazigh',
    wTitle: (e, parts) => `معنى ${e.latin} (${e.tif}): ${parts} | القاموس الأمازيغي`,
    wDesc: e => `${e.latin} (${e.tif}) في الأمازيغية${e.ar ? ' تعني «' + e.ar + '» بالعربية' : ''}${e.fr ? '، و«' + e.fr + '» بالفرنسية' : ''}${e.en ? ' و«' + e.en + '» بالإنجليزية' : ''}. كلمات مرتبطة وإملاء في قاموس Azul Amazigh.`,
    std: 'الأمازيغية المعيارية', origin: 'الأصل', forms: 'الصيغ والتصريف', examples: 'أمثلة', noExample: 'لا توجد جملة مثال بعد.', suggestExample: 'اقترح مثالًا', sugAn: 'جملة مثال',
    originAsk: 'أصل هذه الكلمة', formsAsk: 'صيغ هذه الكلمة', notYet: 'لم يُضف بعد.', suggest: w => `اقترح ${w}`,
    near: 'بجوارها في القاموس', same: 'المعنى نفسه', moreTheme: n => `كلمات أخرى: ${n}`, begin: p => `كلمات تبدأ مثل «${p}»`, browse: 'تصفّح القاموس',
    allLetter: L => `كل الكلمات التي تبدأ بـ ${L}`, allTheme: n => `كل الكلمات: ${n}`, search: 'ابحث في القاموس', phrases: '', learn: 'تعلّم تشلحيت',
    spelling: 'يتبع الإملاء تيفيناغ-إركام.', reportLink: 'أبلغ عن مشكلة', withWord: 'في هذه الكلمة.', correction: 'تصحيحًا',
    lTitle: (L, page) => `كلمات أمازيغية تبدأ بالحرف ${L}${page > 1 ? ` (صفحة ${page})` : ''} | قاموس Azul Amazigh`,
    lDesc: (L, total, page, pages) => `${total} كلمة أمازيغية تبدأ بالحرف ${L}، بحرف تيفيناغ وبالحروف اللاتينية، مع معانيها بالإنجليزية والفرنسية والعربية.${page > 1 ? ` صفحة ${page} من ${pages}.` : ''}`,
    lH1: L => `كلمات أمازيغية تبدأ بالحرف ${L}`,
    lLead: (total, page, pages) => `${total} كلمة بترتيب الحروف${pages > 1 ? ` · صفحة ${page} من ${pages}` : ''}. انقر على كلمة لترى معانيها والكلمات المرتبطة بها.`,
    byTheme: 'تصفّح بحسب الموضوع', byLetter: 'بحسب الحرف', otherThemes: 'مواضيع أخرى',
    tTitle: (n, total, page) => `${n} في الأمازيغية: ${total} كلمة بحرف تيفيناغ ومعانيها${page > 1 ? ` (صفحة ${page})` : ''} | Azul Amazigh`,
    tDesc: (th, total) => `مفردات أمازيغية في موضوع «${th.ar || th.fr}»: ${total} كلمة بحرف تيفيناغ وبالحروف اللاتينية، مع معانيها بالإنجليزية والفرنسية والعربية.`,
    tH1: n => `${n} في الأمازيغية`,
    rTitle: (t, latins) => `${t} بالأمازيغية (تشلحيت): ${latins} | قاموس Azul Amazigh`,
    rDesc: (t, total, latins) => `كيف تقول «${t}» بالأمازيغية (تشلحيت): ${latins}. ${total} كلمة بحرف تيفيناغ وبالحروف اللاتينية مع الكلمات المرتبطة.`,
    rH1: t => `«${t}» بالأمازيغية`, rLead: (t, total, w) => (total === 1 && w ? `${w.tif} (${w.latin}) معناها «${t}». اضغط على الكلمة لترى كل معانيها.` : `${total} كلمة أمازيغية معناها «${t}». اضغط على الكلمة لترى كل معانيها.`),
    rLabel: 'الترجمة',
    tLead: (total, page, pages) => `${total} كلمة في هذا الموضوع${pages > 1 ? ` · صفحة ${page} من ${pages}` : ''}.`,
  },
};
// <link rel="alternate" hreflang> for the three versions of a page. `make(lang)` returns that version's path.
export function altLinks(origin, make, langs = LANGS) {
  const l = langs.map(x => `<link rel="alternate" hreflang="${DL[x].html}" href="${origin}${make(x)}">`);
  l.push(`<link rel="alternate" hreflang="x-default" href="${origin}${make('en')}">`);
  return l.join('');
}
