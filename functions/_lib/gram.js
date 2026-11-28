// Grammar section. Books are shown as printed (IRCAM permission); the only added text is the source line.
// Routes (one catch-all file per language): <base>/ , <base>/<book>/ , <base>/<book>/<chapter>/ , search: GET /api/grammar/search
import { esc } from './dict.js';
import { frame, cached, jsonLd } from './dict-page.js';
import { DL } from './dict-i18n.js';
import { GLYPHS } from './gram-glyphs.js';
import { TERMS, TERMS_LANGS } from './gram-terms.js';
import { TOPICS, START } from './gram-topics.js';

// Interface texts of the redesigned pages (one language per page)
const V = {
  fr: { read: 'Lire le chapitre', sub: '', start: 'Par où commencer', startD: 'Un parcours en 6 étapes pour comprendre les bases.', topics: 'Les grands sujets', open: 'Ouvrir', here: 'Vous êtes dans', ch: 'Chapitre', of: 'sur', about: 'De quoi parle ce chapitre', terms: 'Termes clés', allTerms: 'Voir le glossaire', exact: 'Le texte et les tableaux ci-dessous sont reproduits tels qu’imprimés dans l’ouvrage.', bk2: 'Le nom en tachelhit (Iġerm)' },
  ar: { trNote: 'ترجمة أزول أمازيغ عن النسخة الفرنسية. الكلمات والأمثلة الأمازيغية دون تغيير. لم تُراجَع بعد.', frNote: 'هذا الفصل متاح حاليًا بالفرنسية فقط، وترجمته قيد الإنجاز.', read: 'اقرأ الفصل', sub: '', start: 'من أين أبدأ', startD: 'مسار من 6 خطوات لفهم الأساسيات.', topics: 'المواضيع الرئيسية', open: 'افتح', here: 'أنت في', ch: 'الفصل', of: 'من', about: 'ما موضوع هذا الفصل', terms: 'مصطلحات أساسية', allTerms: 'عرض المسرد', exact: 'النص والجداول أدناه كما طُبعت في الكتاب.', bk2: 'الاسم في تاشلحيت (إيغرم)' },
  en: { frNote: 'This chapter is available in French only for now; its translation is in progress.', trNote: 'Translation by Azul Amazigh of the IRCAM French edition. Amazigh words and examples are unchanged. Not yet proofread.', read: 'Read the chapter', sub: 'Section titles and the book text are in French, as printed.', start: 'Where to start', startD: 'A 6-step path to understand the basics.', topics: 'Main topics', open: 'Open', here: 'You are in', ch: 'Chapter', of: 'of', about: 'What this chapter covers', terms: 'Key terms', allTerms: 'See the glossary', exact: 'The text and tables below are reproduced as printed in the book.', bk2: 'The noun in Tashelhit (Iġerm)' },
  es: { frNote: 'Este capítulo solo está disponible en francés por ahora; su traducción está en curso.', trNote: 'Traducción de Azul Amazigh de la edición francesa del IRCAM. Las palabras y los ejemplos amazighes no se han modificado. Pendiente de revisión.', read: 'Leer el capítulo', sub: 'Los títulos de las secciones y el texto del libro están en francés, tal como se imprimieron.', start: 'Por dónde empezar', startD: 'Un recorrido de 6 pasos para entender lo básico.', topics: 'Temas principales', open: 'Abrir', here: 'Estás en', ch: 'Capítulo', of: 'de', about: 'De qué trata este capítulo', terms: 'Términos clave', allTerms: 'Ver el glosario', exact: 'El texto y las tablas de abajo se reproducen tal como se imprimieron en la obra.', bk2: 'El nombre en tashelhit (Iġerm)' },
};
V.zgh = V.fr;

export const GBASE = { en: '/grammar/', fr: '/fr/grammaire/', ar: '/ar/qawaid/', es: '/es/gramatica/', zgh: '/zgh/grammar/' };
const U = {
  fr: { home: 'Accueil', title: 'Grammaire de l’amazighe', desc: 'Grammaire de l’amazighe : phonèmes, orthographe, nom, pronom, verbe, préposition, adverbe et phrase, d’après les ouvrages de l’IRCAM.', books: 'Ouvrages', chapters: 'Chapitres', contents: 'Dans ce chapitre', search: 'Chercher dans la grammaire…', none: 'Aucun résultat.', prev: 'Chapitre précédent', next: 'Chapitre suivant', variety: 'Variété décrite', standard: 'amazighe standard', source: (b, p) => `Source : ${b}, ${p}.`, pp: (a, b) => (a === b ? `p. ${a}` : `pp. ${a}–${b}`), note: 'Texte de l’ouvrage tel qu’il est publié (français).' },
  ar: { home: 'الرئيسية', title: 'نحو الأمازيغية', desc: 'قواعد اللغة الأمازيغية: الأصوات والإملاء والاسم والضمير والفعل والحرف والظرف والجملة، وفق مؤلفات المعهد الملكي للثقافة الأمازيغية.', books: 'المؤلفات', chapters: 'الفصول', contents: 'في هذا الفصل', search: 'ابحث في القواعد…', none: 'لا نتائج.', prev: 'الفصل السابق', next: 'الفصل التالي', variety: 'الصنف الموصوف', standard: 'الأمازيغية المعيارية', source: (b, p) => `المصدر: ${b}، ${p}.`, pp: (a, b) => (a === b ? `ص ${a}` : `ص ${a}–${b}`), note: 'نص المؤلَّف كما نُشر (بالفرنسية).' },
  en: { home: 'Home', title: 'Amazigh grammar', desc: 'Amazigh grammar: phonemes, spelling, noun, pronoun, verb, preposition, adverb and sentence, from the IRCAM reference works.', books: 'Books', chapters: 'Chapters', contents: 'In this chapter', search: 'Search the grammar…', none: 'No results.', prev: 'Previous chapter', next: 'Next chapter', variety: 'Variety described', standard: 'standard Amazigh', source: (b, p) => `Source: ${b}, ${p}.`, pp: (a, b) => (a === b ? `p. ${a}` : `pp. ${a}–${b}`), note: 'Text of the book as published (French).' },
  es: { home: 'Inicio', title: 'Gramática del amazigh', desc: 'Gramática del amazigh: fonemas, ortografía, nombre, pronombre, verbo, preposición, adverbio y oración, según las obras del IRCAM.', books: 'Obras', chapters: 'Capítulos', contents: 'En este capítulo', search: 'Buscar en la gramática…', none: 'Sin resultados.', prev: 'Capítulo anterior', next: 'Capítulo siguiente', variety: 'Variedad descrita', standard: 'amazigh estándar', source: (b, p) => `Fuente: ${b}, ${p}.`, pp: (a, b) => (a === b ? `p. ${a}` : `pp. ${a}–${b}`), note: 'Texto de la obra tal como se publicó (francés).' },
};
U.zgh = { ...U.fr, home: 'ⴰⵙⵏⵜⵍ' };
// Edition switch, notes for the Arabic edition (IRCAM translation series no. 30, 2014) and figures
const UE = {
  fr: { fr: 'Édition française', ar: 'Édition arabe', page: p => `p. ${p}`, orig: 'voir la page originale', altImg: 'Tableau ou exemples tels qu’imprimés dans l’ouvrage', arNote: 'Traduction arabe de l’ouvrage (IRCAM, série Traduction n° 30, 2014). Le texte courant est lu par reconnaissance de caractères puis relu ; les tableaux et les exemples en tifinaghe sont reproduits en images de la page originale.', srcAr: 'IRCAM, nouvelle grammaire de l’amazighe, édition arabe (série Traduction n° 30), 2014', figs: 'Figure tirée de l’ouvrage' },
  ar: { fr: 'النسخة الفرنسية', ar: 'النسخة العربية', page: p => `ص ${p}`, orig: 'عرض صفحة الأصل', altImg: 'جدول أو أمثلة كما وردت في الكتاب', arNote: 'الترجمة العربية للمؤلَّف (المعهد الملكي للثقافة الأمازيغية، سلسلة الترجمة رقم 30، 2014). النص مقروء آليًّا من صفحات الكتاب وصُحّحت أخطاؤه الظاهرة، ولم يُدقَّق بعدُ تدقيقًا كاملًا، أما الجداول والأمثلة بتيفيناغ فهي صور مقتطعة من الصفحة الأصلية، وحيث تعذّرت قراءة كلمة بتيفيناغ وُضعت علامة […] فيُرجع إلى الصفحة الأصلية.', srcAr: 'المعهد الملكي للثقافة الأمازيغية، نحو الأمازيغية، الطبعة العربية (سلسلة الترجمة رقم 30)، 2014', figs: 'شكل من الكتاب' },
  en: { fr: 'French edition', ar: 'Arabic edition', page: p => `p. ${p}`, orig: 'view the original page', altImg: 'Table or examples as printed in the book', arNote: 'Arabic translation of the book (IRCAM, Translation series no. 30, 2014). Running text is read from the pages by character recognition and then proofread; tables and Tifinagh examples are images cut from the original page.', srcAr: 'IRCAM, The new grammar of Amazigh, Arabic edition (Translation series no. 30), 2014', figs: 'Figure from the book' },
  es: { fr: 'Edición francesa', ar: 'Edición árabe', page: p => `p. ${p}`, orig: 'ver la página original', altImg: 'Tabla o ejemplos tal como se imprimen en la obra', arNote: 'Traducción árabe de la obra (IRCAM, serie Traducción n.º 30, 2014). El texto corrido se lee por reconocimiento de caracteres y se revisa; las tablas y los ejemplos en tifinagh son imágenes de la página original.', srcAr: 'IRCAM, La nueva gramática del amazigh, edición árabe (serie Traducción n.º 30), 2014', figs: 'Figura de la obra' },
};
UE.zgh = UE.fr;

// Study guide and glossary (text written by us; every section it points to is in the books)
const GD = {
  fr: { gl: 'Glossaire', guide: 'Guide d’étude', glDesc: 'Les termes de grammaire utilisés dans ce livre, avec la section où chacun est traité.', gdDesc: 'Comment utiliser cette grammaire : parcours de lecture pour l’apprenant, l’enseignant et le chercheur.', cols: ['Terme', 'Livre'], glNote: 'Termes du livre imprimé (IRCAM).', toGuide: 'Guide d’étude', toGl: 'Glossaire',
    intro: 'Cette section réunit deux ouvrages de référence. Le premier décrit l’amazighe standard (celui de l’école marocaine). Le second décrit en profondeur le nom dans un parler précis du tachelhit, celui d’Iġerm. Les deux utilisent l’alphabet tifinaghe.',
    sects: [
      { h: 'Les deux livres', ul: [['La nouvelle grammaire de l’amazighe (IRCAM, 2008)', 'ng/', 'description de l’amazighe standard en neuf chapitres : sons, orthographe, nom, pronom, verbe, préposition, adverbe, phrase simple et phrase complexe. Existe aussi en arabe.'], ['Grammaire structurale de l’amazighe : Le Nom (El Moujahid, 2021)', 'em/', 'le nom en tachelhit d’Iġerm : classe, morphologie, pronoms et déterminants, possession, indéfini, quantification, focalisation.']] },
      { h: 'Parcours de lecture', ul: [['Apprenant débutant', 'ng/1/#s1-1', 'chapitre 1 (1.1 les phonèmes, 1.2 l’alphabet), puis chapitre 2 (2.1 le mot graphique), 3.1 (le nom : genre, nombre, état), 4.1 (les pronoms personnels), 5.1 (le verbe simple), 8.1 (la phrase affirmative).'], ['Enseignant ou rédacteur', 'ng/2/', 'chapitre 2 en entier (orthographe), 3.5 (le groupe nominal), puis les chapitres 8 et 9 (phrase simple et complexe).'], ['Chercheur sur le tachelhit', 'em/', 'le second livre, en commençant par les chapitres 2 et 3 (classe et morphologie du nom), puis les chapitres 5 et 6.']] },
      { h: 'Pour lire les tableaux', ul: [['Signes et abréviations', 'ng/0/', 'A = aoriste, Acc. = accompli, Inacc. = inaccompli, EL = état libre, EA = état d’annexion, GN = groupe nominal, etc.']] },
      { h: 'À savoir', ul: [['Standard ou tachelhit ?', '', 'le premier livre décrit la norme de l’IRCAM, le second un parler. Les formes d’un mot peuvent donc différer ; le dictionnaire du site donne les deux.']] },
    ] },
  ar: { gl: 'المسرد', guide: 'دليل الدراسة', glDesc: 'مصطلحات القواعد كما وردت في الطبعة العربية للكتاب، مع القسم الذي يعالج كل مصطلح.', gdDesc: 'كيف تستعمل هذا النحو: مسارات قراءة للمتعلم والمعلم والباحث.', cols: ['المصطلح', 'الكتاب'], glNote: 'المصطلحات الواردة في الطبعة العربية للكتاب (المعهد الملكي للثقافة الأمازيغية، سلسلة الترجمة رقم 30، 2014).', toGuide: 'دليل الدراسة', toGl: 'المسرد',
    intro: 'يجمع هذا القسم مرجعين: الأول يصف الأمازيغية المعيارية (لغة المدرسة المغربية)، والثاني يصف الاسم بتعمق في لهجة محددة من تاشلحيت هي لهجة إيغرم. وكلاهما يكتب بحرف تيفيناغ.',
    sects: [
      { h: 'الكتابان', ul: [['نحو الأمازيغية (المعهد الملكي للثقافة الأمازيغية، 2008)', 'ng/', 'وصف للأمازيغية المعيارية في تسعة فصول: الأصوات، الإملاء، الاسم، الضمير، الفعل، الحرف، الظرف، الجملة البسيطة والجملة المركبة. وله طبعة عربية.'], ['النحو البنيوي للأمازيغية: الاسم (الحسين المجاهد، 2021)', 'em/', 'الاسم في تاشلحيت إيغرم: الصنف، الصرف، الضمائر والمحددات، الملكية، النكرة، الكمية، التبئير. (نصه بالفرنسية).']] },
      { h: 'مسارات القراءة', ul: [['المتعلم المبتدئ', 'ng/1/#s1-1', 'الفصل 1 (1.1 الفونيمات، 1.2 الألفبائية) ثم الفصل 2 (2.1 الكلمة الإملائية) ثم 3.1 (الاسم: الجنس والعدد والحالة) ثم 4.1 (ضمير الشخص) ثم 5.1 (الفعل البسيط) ثم 8.1 (الجملة المثبتة).'], ['المعلم أو الكاتب', 'ng/2/', 'الفصل 2 كاملاً (الإملاء)، ثم 3.5 (المركب الاسمي)، ثم الفصلان 8 و9 (الجملة البسيطة والمركبة).'], ['الباحث في تاشلحيت', 'em/', 'الكتاب الثاني، بدءاً بالفصلين 2 و3 (صنف الاسم وصرفه) ثم الفصلين 5 و6.']] },
      { h: 'لقراءة الجداول', ul: [['الرموز والاختصارات', 'ng/0/fr/', 'A = المجرد (aoriste)، Acc. = التام، Inacc. = غير التام، EL = حالة الإرسال، EA = حالة الإلحاق، GN = المركب الاسمي، وغيرها.']] },
      { h: 'للانتباه', ul: [['معيارية أم تاشلحيت؟', '', 'الكتاب الأول يصف معيار المعهد الملكي، والثاني يصف لهجة بعينها. لذلك قد تختلف صيغ الكلمة الواحدة؛ ويعرض قاموس الموقع الصيغتين.']] },
    ] },
  en: { gl: 'Glossary', guide: 'Study guide', glDesc: 'The grammar terms used in this book, with the section where each is treated.', gdDesc: 'How to use this grammar: reading paths for the learner, the teacher and the researcher.', cols: ['Term', 'Book'], glNote: 'English terms are our renderings and still need proofreading.', toGuide: 'Study guide', toGl: 'Glossary',
    intro: 'This section brings together two reference books. The first describes standard Amazigh (the language of Moroccan schools). The second describes the noun in depth in one variety of Tashelhit, that of Iġerm. Both use the Tifinagh alphabet.',
    sects: [
      { h: 'The two books', ul: [['La nouvelle grammaire de l’amazighe (IRCAM, 2008)', 'ng/', 'a description of standard Amazigh in nine chapters: sounds, spelling, noun, pronoun, verb, preposition, adverb, simple and complex sentence. Also published in Arabic.'], ['Grammaire structurale de l’amazighe: Le Nom (El Moujahid, 2021)', 'em/', 'the noun in the Tashelhit of Iġerm: class, morphology, pronouns and determiners, possession, indefinite, quantification, focus.']] },
      { h: 'Reading paths', ul: [['Beginner', 'ng/1/#s1-1', 'chapter 1 (1.1 phonemes, 1.2 the alphabet), then chapter 2 (2.1 the written word), 3.1 (the noun: gender, number, state), 4.1 (personal pronouns), 5.1 (the simple verb), 8.1 (the affirmative sentence).'], ['Teacher or writer', 'ng/2/', 'all of chapter 2 (spelling), 3.5 (the noun phrase), then chapters 8 and 9 (simple and complex sentences).'], ['Researcher on Tashelhit', 'em/', 'the second book, starting with chapters 2 and 3 (noun class and morphology), then chapters 5 and 6.']] },
      { h: 'Reading the tables', ul: [['Signs and abbreviations', 'ng/0/', 'A = aorist, Acc. = accomplished, Inacc. = unaccomplished, EL = free state, EA = annexed state, GN = noun phrase, and so on.']] },
      { h: 'Good to know', ul: [['Standard or Tashelhit?', '', 'the first book describes the IRCAM standard, the second one variety. The forms of a word can therefore differ; the dictionary on this site gives both.']] },
    ] },
  es: { gl: 'Glosario', guide: 'Guía de estudio', glDesc: 'Los términos de gramática usados en este libro, con la sección donde se trata cada uno.', gdDesc: 'Cómo usar esta gramática: itinerarios de lectura para el aprendiz, el docente y el investigador.', cols: ['Término', 'Libro'], glNote: 'Los términos en español son nuestra traducción y están por revisar.', toGuide: 'Guía de estudio', toGl: 'Glosario',
    intro: 'Esta sección reúne dos obras de referencia. La primera describe el amazigh estándar (el de la escuela marroquí). La segunda describe a fondo el nombre en una variedad concreta del tashelhit, la de Iġerm. Ambas usan el alfabeto tifinagh.',
    sects: [
      { h: 'Las dos obras', ul: [['La nouvelle grammaire de l’amazighe (IRCAM, 2008)', 'ng/', 'descripción del amazigh estándar en nueve capítulos: sonidos, ortografía, nombre, pronombre, verbo, preposición, adverbio, oración simple y compleja. También existe en árabe.'], ['Grammaire structurale de l’amazighe : Le Nom (El Moujahid, 2021)', 'em/', 'el nombre en el tashelhit de Iġerm: clase, morfología, pronombres y determinantes, posesión, indefinido, cuantificación, focalización.']] },
      { h: 'Itinerarios de lectura', ul: [['Principiante', 'ng/1/#s1-1', 'capítulo 1 (1.1 los fonemas, 1.2 el alfabeto), luego capítulo 2 (2.1 la palabra gráfica), 3.1 (el nombre: género, número, estado), 4.1 (pronombres personales), 5.1 (el verbo simple), 8.1 (la oración afirmativa).'], ['Docente o redactor', 'ng/2/', 'todo el capítulo 2 (ortografía), 3.5 (el sintagma nominal), luego los capítulos 8 y 9 (oración simple y compleja).'], ['Investigador del tashelhit', 'em/', 'la segunda obra, empezando por los capítulos 2 y 3 (clase y morfología del nombre), luego 5 y 6.']] },
      { h: 'Para leer las tablas', ul: [['Signos y abreviaturas', 'ng/0/', 'A = aoristo, Acc. = realizado, Inacc. = no realizado, EL = estado libre, EA = estado de anexión, GN = sintagma nominal, etc.']] },
      { h: 'Conviene saber', ul: [['¿Estándar o tashelhit?', '', 'la primera obra describe la norma del IRCAM, la segunda una variedad. Las formas de una palabra pueden por tanto diferir; el diccionario del sitio ofrece ambas.']] },
    ] },
};
GD.zgh = GD.fr;
const TIFRUN = /([ⴰ-⵿ⵯ]+(?:[ \t]+[ⴰ-⵿ⵯ]+)*)/g;
const GL = /⟦g:(\w+)⟧/g;
const rich = s => esc(s).replace(TIFRUN, '<span class="tif" lang="zgh">$1</span>').replace(GL, (m, n) => GLYPHS[n] || '');
const slug = sid => 's' + sid.replace(/\./g, '-');

const STYLE = `<style>
.gr-wrap{max-width:960px;margin:0 auto;padding:18px clamp(4px,2vw,24px) 48px;line-height:1.75}
.gr-wrap h1{margin:.2em 0}.gr-wrap h2{margin:1.5em 0 .4em}.gr-wrap h3{margin:1.3em 0 .3em}.gr-wrap h4{margin:1.1em 0 .2em}
.gr-wrap .tif{font-family:'Noto Sans Tifinagh','Tifinagh',system-ui,sans-serif}
.gr-wrap .gl{height:1.05em;width:auto;vertical-align:-.15em;fill:currentColor}
.gr-wrap .lead{color:var(--muted)}.gbody{text-align:left}
.gr-wrap p{margin:.6em 0}.gr-wrap .fn{font-size:.88em;color:var(--muted);border-top:1px solid var(--line);padding-top:4px}
.gr-wrap ul.gli{margin:.4em 0 .8em;padding-inline-start:1.4em}.gr-wrap ul.gli li{margin:.25em 0}
.gr-wrap .gtw{overflow-x:auto;margin:.8em 0}.gr-wrap table.gt{border-collapse:collapse;min-width:60%}
.gr-wrap table.gt td{border:1px solid var(--line);padding:5px 10px;vertical-align:top}.gr-wrap table.gt tr:nth-child(odd) td{background:var(--surface2)}
.gt.rt{width:100%;border-collapse:collapse}.gt.rt>tbody>tr>td{border:1px solid var(--line);padding:5px 9px;vertical-align:middle;background:var(--surface)!important}
.gt.rt>tbody>tr:first-child>td{background:var(--accent-soft)!important;font-weight:600}.gt.rt td.gl{font-weight:600;background:var(--surface2)!important}
table.gin{border-collapse:collapse;width:100%}table.gin td{border:0!important;padding:2px 10px 2px 0!important;background:transparent!important;white-space:nowrap}
.tw{height:1.75em;width:auto;vertical-align:middle;margin:0 .2em;direction:ltr}
.gimg{margin:.9em 0;text-align:center}.gimg img{max-width:100%;height:auto;border:1px solid var(--line);border-radius:6px;background:var(--surface)}
.ged{display:flex;gap:8px;flex-wrap:wrap;margin:.6em 0 1em}.ged a{padding:6px 14px;border:1px solid var(--line);border-radius:999px;text-decoration:none;color:inherit;font-size:.95em}.ged a.on{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}
.gar{direction:rtl;text-align:right;font-size:1.08em;line-height:2}.gar p{text-align:justify}.gar .gimg{direction:ltr}
.gar h3.gah{margin:1.6em 0 .4em;font-size:1.2em;color:var(--accent)}.gar h2.gah{margin:1.8em 0 .5em;font-size:1.4em;color:var(--accent)}
.gpg{margin:1.4em 0 .6em;padding-top:6px;border-top:1px dashed var(--line);font-size:.82em;color:var(--muted);display:flex;gap:12px;align-items:center}.gpg a{color:inherit}
.gnote{margin:.8em 0 1.2em;padding:10px 14px;border-inline-start:4px solid var(--line);background:var(--accent-soft);font-size:.92em;color:var(--muted)}
.gbooks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:16px 0}
@media(max-width:640px){.gbooks{grid-template-columns:1fr}}
.gbooks a{display:block;padding:14px 16px;border:1px solid var(--line);border-radius:12px;text-decoration:none;color:inherit;background:var(--surface)}
.gbooks a small{display:block;color:var(--muted)}
.gtoc{columns:2 280px;column-gap:28px;margin:.6em 0 1.2em;padding-inline-start:1.2em}.gtoc li{break-inside:avoid;margin:.2em 0}
.gtoc ul{margin:.1em 0 .3em;padding-inline-start:1.1em;font-size:.95em}
.gsrc{margin-top:28px;padding-top:10px;border-top:1px solid var(--line);font-size:.9em;color:var(--muted)}
.gpn{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:26px 0 0}
.gsearch input{width:100%;max-width:520px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-size:1em}
#grres{margin-top:10px}#grres li{margin:.4em 0}#grres small{display:block;color:var(--muted)}
.gtop{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(250px,100%),1fr));gap:12px;list-style:none;padding:0;margin:.6em 0 1.4em}
.gtop a{display:flex;gap:12px;height:100%;padding:14px;border:1px solid var(--line);border-radius:12px;text-decoration:none;color:inherit;background:var(--surface);box-sizing:border-box}
.gtop a:hover,.gbooks a:hover{border-color:var(--accent)}
.gtop .n{flex:none;width:2.2em;height:2.2em;border-radius:50%;background:var(--accent-soft);color:var(--accent);display:flex;align-items:center;justify-content:center;font-weight:600}
.gtop b{display:block}.gtop small{display:block;color:var(--muted);line-height:1.5;margin-top:2px}
.gpath{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:.6em 0 1.4em;counter-reset:st}
.gpath a{display:inline-flex;gap:8px;align-items:center;padding:8px 14px;border:1px solid var(--line);border-radius:999px;text-decoration:none;color:inherit;background:var(--surface)}
.gpath a:before{counter-increment:st;content:counter(st);width:1.6em;height:1.6em;border-radius:50%;background:var(--accent);color:var(--surface);font-size:.8em;display:flex;align-items:center;justify-content:center}
.gchs{list-style:none;padding:0;margin:.6em 0 1.2em;display:grid;gap:10px}
.gch{border:1px solid var(--line);border-radius:12px;background:var(--surface)}.gch summary{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;cursor:pointer;list-style:none}
.gch summary::-webkit-details-marker{display:none}.gch summary .n{flex:none;width:2.2em;height:2.2em;border-radius:50%;background:var(--accent-soft);color:var(--accent);display:flex;align-items:center;justify-content:center;font-weight:600}
.gch summary b{display:block}.gch summary small{display:block;color:var(--muted);line-height:1.5;margin-top:2px}
.gch[open]{border-color:var(--accent)}.gch>div{padding:0 14px 14px}.gch ul{margin:.8em 0 0;padding-inline-start:1.2em}.gch li{margin:.35em 0}.gch a:not(.btn){text-decoration:none}.gch a:not(.btn):hover{text-decoration:underline}
.gprog{margin:.4em 0 1em}.gprog .lab{font-size:.85em;color:var(--muted);margin-bottom:6px}
.gprog .bar{display:flex;gap:4px}.gprog .bar a{flex:1;height:8px;border-radius:4px;background:var(--line);display:block}.gprog .bar a.d{background:var(--line)}.gprog .bar a.n{background:var(--accent)}
.gabout{background:var(--accent-soft);border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin:0 0 1.2em;line-height:1.7}
.gabout b{display:block;color:var(--accent);font-size:.88em;margin-bottom:3px}.gabout .terms{margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.gabout .terms span{background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:2px 10px;font-size:.9em}
.gpn a{flex:1 1 220px;padding:10px 14px;border:1px solid var(--line);border-radius:10px;text-decoration:none;color:inherit;background:var(--surface)}.gpn a:last-child{text-align:end}
@media(max-width:560px){.gr-wrap{padding:14px 12px 32px}.gtoc{columns:1}.gabout{font-size:.95em}}
.gr-wrap .gabout .terms a{font-weight:600}
.gtop a,.gbooks a,.gch,.gpath a,.gpn a{transition:border-color .15s,background .15s,transform .15s}
.gtop a:hover,.gbooks a:hover,.gpn a:hover,.gpath a:hover{background:var(--accent-soft)}
@media(prefers-reduced-motion:no-preference){.gtop a:hover,.gbooks a:hover{transform:translateY(-2px)}}
.gr-wrap .pagehead .gprog{margin:.8em 0 0}
.gr-wrap .gbody{overflow-wrap:anywhere}
.gr-wrap .gbody p{max-width:75ch}.gr-wrap .gbody.gar p{max-width:none}
.gr-wrap details.gtocd{margin:1em 0;border:1.5px solid var(--line);border-radius:16px;background:var(--surface);padding:10px 16px}
.gr-wrap details.gtocd summary{cursor:pointer;font-weight:700;font-family:var(--display);font-size:1.15rem}
.gr-wrap details.gtocd .gtoc{margin:.6em 0 .2em}
.gr-wrap .gbooks a{border-radius:16px}.gr-wrap .gtop a{border-radius:16px}
</style>`;

const crumbHtml = items => '<div class="crumbs">' + items.map((b, i) => (i === items.length - 1 || !b.path ? `<span dir="auto">${esc(b.name)}</span>` : `<a dir="auto" href="${b.path}">${esc(b.name)}</a>`)).join(' / ') + '</div>';

// Ruled tables (rebuilt from the printed grid): cells with row/col spans; a cell with several columns inside is a small inner table.
function cellHtml(c) {
  const lines = (c.l || []).filter(l => l.length);
  if (!lines.length) return '';
  if (lines.every(l => l.length === 1)) return lines.map(l => rich(l[0])).join('<br>');
  const cnt = {}; for (const l of lines) cnt[l.length] = (cnt[l.length] || 0) + 1;
  const k = +Object.entries(cnt).sort((a, b) => b[1] - a[1] || b[0] - a[0])[0][0];
  const rows = lines.map(l => {
    const a = l.slice(0, k); if (l.length > k) a[k - 1] = l.slice(k - 1).join(' ');
    while (a.length < k) a.push('');
    return `<tr>${a.map(x => `<td>${rich(x)}</td>`).join('')}</tr>`;
  });
  return `<table class="gin"><tbody>${rows.join('')}</tbody></table>`;
}
function ruledTable(b, u) {
  let d; try { d = JSON.parse(b.body); } catch { return ''; }
  const at = {}; for (const c of d.cells) at[c.r + ',' + c.c] = c;
  const used = new Set(); let out = '';
  for (let r = 0; r < d.nr; r++) {
    let tr = '';
    for (let c = 0; c < d.nc; c++) {
      if (used.has(r + ',' + c)) continue;
      const cell = at[r + ',' + c];
      if (!cell) { tr += '<td></td>'; continue; }
      for (let i = 0; i < cell.rs; i++) for (let j = 0; j < cell.cs; j++) used.add((r + i) + ',' + (c + j));
      const lab = c === 0 && cell.l.length && cell.l.every(l => l.length === 1) && r > 0;
      tr += `<td${cell.rs > 1 ? ` rowspan="${cell.rs}"` : ''}${cell.cs > 1 ? ` colspan="${cell.cs}"` : ''}${lab ? ' class="gl"' : ''}>${cellHtml(cell)}</td>`;
    }
    out += `<tr>${tr}</tr>`;
  }
  return `<div class="gtw"><table class="gt rt"><tbody>${out}</tbody></table></div>`;
}
function renderBlocks(blocks, u) {
  let out = '', list = [];
  const flush = () => { if (list.length) { out += `<ul class="gli">${list.join('')}</ul>`; list = []; } };
  for (const b of blocks) {
    if (b.kind === 'li') { list.push(`<li>${rich(b.body)}</li>`); continue; }
    flush();
    if (b.kind === 'p') out += `<p>${rich(b.body)}</p>`;
    else if (b.kind === 'fn') out += `<p class="fn">${rich(b.body)}</p>`;
    else if (b.kind === 'rt') out += ruledTable(b, u);
    else if (b.kind === 'img') out += imgHtml(b, u);
    else if (b.kind === 'tbl') {
      let rows; try { rows = JSON.parse(b.body); } catch { rows = []; }
      const w = Math.max(...rows.map(r => r.length), 1);
      out += `<div class="gtw"><table class="gt"><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i === r.length - 1 && r.length < w ? ` colspan="${w - r.length + 1}"` : ''}>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
  }
  flush();
  return out;
}
function imgHtml(b, u) {
  let d; try { d = JSON.parse(b.body); } catch { return ''; }
  if (!/^[\w.-]+\.webp$/.test(d.src || '')) return '';
  return `<figure class="gimg"><img loading="lazy" decoding="async" src="/grammar-img/${d.src}" width="${+d.w || ''}" height="${+d.h || ''}" alt="${esc(u.altImg)}"></figure>`;
}
// Arabic edition: page markers, headings, running text and cut-out images (tables, Tifinagh examples)
function renderAr(blocks, u) {
  let out = '';
  for (const b of blocks) {
    if (b.kind === 'pg') {
      const [pr, pdf] = String(b.body).split('|');
      out += `<div class="gpg" id="p${esc(pr)}"><span>${esc(u.page(pr))}</span>${pdf ? `<a href="/grammar-img/ng-ar-page-${+pdf}.webp" target="_blank" rel="noopener">${esc(u.orig)}</a>` : ''}</div>`;
    } else if (b.kind === 'a') out += `<span id="${slug(String(b.body))}"></span>`;
    else if (b.kind === 'h') {
      let d; try { d = JSON.parse(b.body); } catch { d = { x: b.body }; }
      const lvl = d.id ? Math.max(2, Math.min(String(d.id).split('.').length, 4)) : 2;
      out += `<h${lvl} class="gah"${d.id ? ` id="${slug(String(d.id))}"` : ''}>${d.id ? '' : ''}${rich(d.x)}</h${lvl}>`;
    } else if (b.kind === 'p') out += `<p>${rich(b.body).replace(/⟦i:([\w.-]+\.webp)⟧/g, '<img class="tw" loading="lazy" decoding="async" src="/grammar-img/$1" alt="">')}</p>`;
    else if (b.kind === 'img') out += imgHtml(b, u);
  }
  return out;
}

// A page is offered to search engines only when it is in the language of its content and that content is final.
// Our own translations (en, es, and the Arabic of Le Nom) and the unproofread Arabic OCR stay noindex until TR_PUBLIC / AR_PUBLIC = 1.
export function gramIndexable(env, lang, ed, bookId) {
  if (env.GRAM_PUBLIC !== '1' || lang === 'zgh' || ed !== lang) return false;
  if (ed === 'en' || ed === 'es') return env.TR_PUBLIC === '1';
  if (ed === 'ar') return bookId === 'em' ? env.TR_PUBLIC === '1' : env.AR_PUBLIC === '1';
  return true;
}
const crumbLd = (origin, items, selfPath) => jsonLd({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: origin + (b.path || selfPath) })) });

export async function gramRoute(ctx, lang) {
  const { request, env, params, next } = ctx;
  const parts = [].concat(params.path || []).filter(Boolean);
  const u = U[lang], ue = UE[lang], base = GBASE[lang], origin = new URL(request.url).origin;
  const noindex = lang === 'zgh' || env.GRAM_PUBLIC !== '1';
  const homeCrumb = { name: u.home, path: DL[lang].home }, mainCrumb = { name: u.title, path: base };
  const titleOf = s => (lang === 'ar' && s.title_ar) || (lang === 'en' && s.title_en) || (lang === 'es' && s.title_es) || s.title_fr;

  return cached(ctx, async () => {
    const page = (opts, rest) => frame(env, request, { lang, noindex, path: base + rest, alt: l => GBASE[l] + rest, maxAge: 3600, ...opts, head: STYLE + (opts.ld || '') });
    const wrap = (inner, crumbs) => `<main class="gr-wrap container">${crumbHtml(crumbs)}${inner}</main>`;
    const bookRow = id => env.DB.prepare('SELECT * FROM grammar_books WHERE id = ?').bind(id).first();
    const chapterList = async id => (await env.DB.prepare('SELECT sid, title_fr, title_ar, title_en, title_es, printed_page FROM grammar_sections WHERE book = ? AND level = 1 ORDER BY position').bind(id).all()).results;

    if (!parts.length) {
      const books = (await env.DB.prepare('SELECT * FROM grammar_books ORDER BY position').all()).results;
      if (!books.length) return next();
      const cards = books.map(b => `<a href="${base}${b.id}/">${esc(b.title)}<small>${esc(b.authors)} · ${b.year}</small><small>${esc(u.variety)} : ${esc(b.variety === 'standard' ? u.standard : b.variety)}</small></a>`).join('');
      const v = V[lang], tk = TOPICS.map(t => ({ ch: t.ch, t: (t[lang] || t.fr)[0], d: (t[lang] || t.fr)[1] }));
      const homeTop = `<h2>${esc(v.start)}</h2><p class="lead">${esc(v.startD)}</p><ol class="gpath">${START.map(c => { const t = tk.find(x => x.ch === c); return `<li><a href="${base}ng/${c}/">${esc(t.t)}</a></li>`; }).join('')}</ol><h2>${esc(v.topics)}</h2><ul class="gtop">${tk.map(t => `<li><a href="${base}ng/${t.ch}/"><span class="n">${t.ch}</span><span><b>${esc(t.t)}</b><small>${esc(t.d)}</small></span></a></li>`).join('')}</ul>`;
      const body = wrap(`<header class="pagehead"><h1>${esc(u.title)}</h1><p class="lead">${esc(u.desc)}</p>
<section class="gsearch"><input id="grq" type="search" autocomplete="off" placeholder="${esc(u.search)}" aria-label="${esc(u.search)}"><div id="grres"></div></section></header>
${homeTop}<h2>${esc(u.books)}</h2><div class="gbooks">${cards}</div><p><a class="btn btn-sm" href="${base}guide/">${esc(GD[lang].guide)}</a> <a class="btn btn-sm" href="${base}glossary/">${esc(GD[lang].gl)}</a></p>
<script>(function(){var q=document.getElementById('grq'),r=document.getElementById('grres'),t;if(!q)return;q.addEventListener('input',function(){clearTimeout(t);var v=q.value.trim();if(!v){r.innerHTML='';return}t=setTimeout(function(){fetch('/api/grammar/search?lang=${lang}&q='+encodeURIComponent(v)).then(function(x){return x.json()}).then(function(d){r.innerHTML=d.html||${JSON.stringify('<p class="muted">' + u.none + '</p>')}})},250)})})();</script>`, [homeCrumb, { name: u.title }]);
      return page({ title: `${u.title} | Azul Amazigh`, desc: u.desc, body, ld: crumbLd(origin, [homeCrumb, { name: u.title }], base) }, '');
    }

    // ---- study guide and glossary
    if (parts.length === 1 && (parts[0] === 'guide' || parts[0] === 'glossary')) {
      const g = GD[lang];
      if (parts[0] === 'guide') {
        const secs = g.sects.map(sct => `<h2>${esc(sct.h)}</h2><ul>${sct.ul.map(([a, href, d]) => `<li>${href ? `<a href="${base}${href}">${esc(a)}</a>` : `<b>${esc(a)}</b>`}${d ? ' — ' + esc(d) : ''}</li>`).join('')}</ul>`).join('');
        const body = wrap(`<header class="pagehead"><h1>${esc(g.guide)}</h1><p class="lead">${esc(g.intro)}</p></header>${secs}<p><a class="btn btn-sm" href="${base}glossary/">${esc(g.toGl)}</a></p>`, [homeCrumb, mainCrumb, { name: g.guide }]);
        return page({ title: `${g.guide} | ${u.title}`, desc: g.gdDesc, body }, 'guide/');
      }
      // one language per page: the term in the reader's language only (add a language = add a key in gram-terms.js)
      const key = TERMS_LANGS.includes(lang) ? lang : 'fr';
      const rows = TERMS.map(t => {
        const ch = t[0].split('.')[0], anchor = t[0].includes('.') ? '#s' + t[0].replace(/\./g, '-') : '';
        return `<tr><td lang="${key}">${esc(t[1][key] || t[1].fr)}</td><td><a href="${base}ng/${ch}/${anchor}">${esc(t[0])}</a></td></tr>`;
      }).join('');
      const body = wrap(`<header class="pagehead"><h1>${esc(g.gl)}</h1><p class="lead">${esc(g.glDesc)}</p></header><div class="gtw"><table class="gt"><thead><tr><th>${esc(g.cols[0])}</th><th>${esc(g.cols[1])}</th></tr></thead><tbody>${rows}</tbody></table></div><p class="gnote">${esc(g.glNote)}</p><p><a class="btn btn-sm" href="${base}guide/">${esc(g.toGuide)}</a></p>`, [homeCrumb, mainCrumb, { name: g.gl }]);
      return page({ title: `${g.gl} | ${u.title}`, desc: g.glDesc, body }, 'glossary/');
    }

    const book = await bookRow(parts[0]);
    if (!book) return next();
    const bookPath = base + book.id + '/';
    const srcLine = (a, b) => `<p class="gsrc">${esc(u.source(`${book.authors}, ${book.title}, ${book.year}`, u.pp(a, b)))}<br>${esc(u.note)}</p>`;

    // ---- book contents
    if (parts.length === 1) {
      const secs = (await env.DB.prepare('SELECT sid, level, title_fr, title_ar, title_en, title_es, printed_page FROM grammar_sections WHERE book = ? AND level <= 2 ORDER BY position').bind(book.id).all()).results;
      const vv = V[lang];
      const l2by = {};
      for (const s of secs) if (s.level === 2) (l2by[s.sid.split('.')[0]] ||= []).push(s);
      let toc = '';
      for (const s of secs.filter(x => x.level === 1)) {
        const tp = book.id === 'ng' ? TOPICS.find(t => t.ch === s.sid) : null;
        const head = tp ? (tp[lang] || tp.fr)[0] : titleOf(s), desc = tp ? (tp[lang] || tp.fr)[1] : '';
        const subs = (l2by[s.sid] || []).map(x => `<li><a href="${bookPath}${s.sid}/#${slug(x.sid)}">${x.sid} ${esc(titleOf(x))}</a></li>`).join('');
        toc += `<li><details class="gch"><summary><span class="n">${/^[1-9]\d*$/.test(s.sid) ? s.sid : '·'}</span><span><b>${esc(head)}</b>${desc ? `<small>${esc(desc)}</small>` : ''}</span></summary><div><a class="btn btn-sm" href="${bookPath}${s.sid}/">${esc(vv.read)}</a>${subs ? `<ul>${subs}</ul>` : ''}</div></details></li>`;
      }
      const body = wrap(`<header class="pagehead"><h1>${esc(book.title)}</h1><p class="lead">${esc(book.authors)} · ${esc(book.publisher)} · ${book.year}</p></header><ol class="gchs">${toc}</ol>${book.id === 'ng' && lang !== 'fr' && lang !== 'ar' ? `<p class="gnote">${esc(vv.sub)}</p>` : ''}${srcLine(1, 1).replace(/<p class="gsrc">[^<]*<br>/, '<p class="gsrc">')}`, [homeCrumb, mainCrumb, { name: book.title }]);
      return page({ title: `${book.title} | ${u.title}`, desc: `${book.title}. ${book.authors}, ${book.year}. ${u.desc}`.slice(0, 200), body, ld: crumbLd(origin, [homeCrumb, mainCrumb, { name: book.title }], bookPath) }, book.id + '/');
    }

    // ---- chapter (French edition, or the Arabic translation for book 'ng')
    if ((parts.length === 2 || (parts.length === 3 && ['fr', 'ar', 'en', 'es'].includes(parts[2]))) && /^[a-z0-9]{1,12}$/.test(parts[1])) {
      const ch = parts[1];
      const chaps = await chapterList(book.id);
      const idx = chaps.findIndex(c => c.sid === ch);
      if (idx < 0) return next();
      const avail = new Set((await env.DB.prepare("SELECT DISTINCT lang FROM grammar_blocks WHERE book = ? AND (sid = ? OR sid LIKE ?)").bind(book.id, ch, ch + '.%').all()).results.map(r => r.lang));
      const hasAr = avail.has('ar');
      const defEd = (lang === 'ar' || lang === 'en' || lang === 'es') && avail.has(lang) ? lang : 'fr';
      const ed = parts[2] || defEd;
      if (parts[2] && parts[2] === defEd) return Response.redirect(new URL(`${bookPath}${ch}/`, request.url).toString(), 301);
      if (ed !== 'fr' && !avail.has(ed)) return next();
      const chPath = `${bookPath}${ch}/`, edPath = ed === defEd ? chPath : `${chPath}${ed}/`;
      const rest = `${book.id}/${ch}/${ed === defEd ? '' : ed + '/'}`;
      const num = /^[1-9]\d*$/.test(ch) ? ch + '. ' : '';
      const prev = chaps[idx - 1], nxt = chaps[idx + 1];
      const pn = `<nav class="gpn">${prev ? `<a href="${bookPath}${prev.sid}/">‹ ${esc(u.prev)} : ${esc(titleOf(prev))}</a>` : '<span></span>'}${nxt ? `<a href="${bookPath}${nxt.sid}/">${esc(u.next)} : ${esc(titleOf(nxt))} ›</a>` : ''}</nav>`;
      const title = titleOf(chaps[idx]);
      const EDN = { fr: 'Français', ar: 'العربية', en: 'English', es: 'Español' };
      const eds = ['fr', 'ar', 'en', 'es'].filter(k => k === 'fr' || avail.has(k));
      const switcher = eds.length > 1 ? `<nav class="ged" aria-label="Edition">${eds.map(k => `<a class="${ed === k ? 'on' : ''}" ${ed === k ? 'aria-current="page" ' : ''}href="${k === defEd ? chPath : chPath + k + '/'}" lang="${k}">${EDN[k]}</a>`).join('')}</nav>` : '';
      const crumbs = [homeCrumb, mainCrumb, { name: book.title, path: bookPath }, { name: title }];
      const v = V[lang], tp = book.id === 'ng' ? TOPICS.find(t => t.ch === ch) : null;
      const prog = /^[1-9]\d*$/.test(ch) ? chaps.filter(c => /^[1-9]\d*$/.test(c.sid)) : [];
      const pi = prog.findIndex(c => c.sid === ch);
      const progHtml = pi >= 0 ? `<div class="gprog"><div class="lab">${esc(v.here)} : ${esc(v.ch)} ${pi + 1} ${esc(v.of)} ${prog.length}</div><div class="bar">${prog.map((c, i) => `<a class="${i < pi ? 'd' : i === pi ? 'n' : ''}" href="${bookPath}${c.sid}/" title="${esc(titleOf(c))}" aria-label="${esc(titleOf(c))}"></a>`).join('')}</div></div>` : '';
      const chTerms = TERMS.filter(t => t[0] === ch || t[0].startsWith(ch + '.')).slice(0, 8).map(t => `<span>${esc(t[1][TERMS_LANGS.includes(lang) ? lang : 'fr'])}</span>`).join('');
      const aboutHtml = tp ? `<div class="gabout"><b>${esc(v.about)}</b>${esc((tp[lang] || tp.fr)[1])}${chTerms ? `<div class="terms"><small>${esc(v.terms)} :</small> ${chTerms} <a href="${base}glossary/">${esc(v.allTerms)}</a></div>` : ''}${(ed === 'en' || ed === 'es' || (ed === 'ar' && book.id === 'em')) ? '' : `<div class="lab" style="font-size:.85em;color:#5b6b85;margin-top:6px">${esc(v.exact)}</div>`}</div>` : '';
      const cdesc = `${title}${tp ? ': ' + (tp[lang] || tp.fr)[1] : '. ' + u.desc}`.slice(0, 200);
      const chLd = crumbLd(origin, crumbs, base + rest) + jsonLd({ '@context': 'https://schema.org', '@type': 'Article', headline: title.slice(0, 110), description: cdesc, inLanguage: ed, isAccessibleForFree: true, url: origin + base + rest, isPartOf: { '@type': 'Book', name: book.title, author: book.authors, datePublished: String(book.year), publisher: { '@type': 'Organization', name: book.publisher } }, publisher: { '@type': 'Organization', name: 'Azul Amazigh' } });
      const mk = (toc, html, src) => wrap(`<header class="pagehead"><h1>${num}${esc(title)}</h1>${progHtml}</header>${aboutHtml}${switcher}${toc ? `<details class="gtocd" open><summary>${esc(u.contents)}</summary><ul class="gtoc">${toc}</ul></details>` : ''}${html}${pn}${src}`, crumbs);

      if (ed === 'ar' && book.id !== 'em') {
        const blocks = (await env.DB.prepare("SELECT kind, body FROM grammar_blocks WHERE book = ? AND sid = ? AND lang = 'ar' ORDER BY id").bind(book.id, ch).all()).results;
        const anchors = new Set(blocks.filter(b => b.kind === 'a').map(b => String(b.body)));
        const l2 = (await env.DB.prepare("SELECT sid, title_ar FROM grammar_sections WHERE book = ? AND level = 2 AND (sid LIKE ?) ORDER BY position").bind(book.id, ch + '.%').all()).results;
        const toc = l2.filter(x => anchors.has(x.sid) && x.title_ar).map(x => `<li><a href="#${slug(x.sid)}">${x.sid} ${esc(x.title_ar)}</a></li>`).join('');
        const pgs = blocks.filter(b => b.kind === 'pg').map(b => parseInt(String(b.body), 10)).filter(Boolean);
        const srcA = `<p class="gsrc">${esc(u.source(ue.srcAr, u.pp(pgs[0] || 1, pgs[pgs.length - 1] || 1)))}</p>`;
        const html = `<div class="gnote">${esc(ue.arNote)}</div><div class="gbody gar" dir="rtl" lang="ar">${renderAr(blocks, ue)}</div>`;
        return page({ title: `${title} | ${book.title}`, desc: cdesc, body: mk(toc, html, srcA), noindex: !gramIndexable(env, lang, ed, book.id), ld: chLd }, rest);
      }

      const secs = (await env.DB.prepare("SELECT sid, level, title_fr, title_ar, title_en, title_es, printed_page FROM grammar_sections WHERE book = ? AND (sid = ? OR sid LIKE ?) ORDER BY position").bind(book.id, ch, ch + '.%').all()).results;
      const blocks = (await env.DB.prepare("SELECT sid, kind, body FROM grammar_blocks WHERE book = ? AND (sid = ? OR sid LIKE ?) AND lang = ? ORDER BY id").bind(book.id, ch, ch + '.%', ed).all()).results;
      const bySid = {};
      for (const b of blocks) (bySid[b.sid] ||= []).push(b);
      let html = (ed === 'en' || ed === 'es' || ed === 'ar') ? `<div class="gnote">${esc(V[ed].trNote)}</div>` : (lang !== 'fr' && !avail.has(lang) ? `<div class="gnote">${esc((V[lang] || V.en).frNote)}</div>` : '');
      const toc = secs.filter(s => s.level === 2).map(s => `<li><a href="#${slug(s.sid)}">${s.sid} ${esc(titleOf(s))}</a></li>`).join('');
      for (const s of secs) {
        if (s.level > 1) html += `<h${Math.min(s.level, 4)} id="${slug(s.sid)}">${s.sid} ${esc(titleOf(s))}</h${Math.min(s.level, 4)}>`;
        html += `<div class="gbody" dir="${ed === 'ar' ? 'rtl' : 'ltr'}" lang="${ed}">${renderBlocks(bySid[s.sid] || [], ue)}</div>`;
      }
      const last = secs.length ? Math.max(...secs.map(s => s.printed_page || 0)) : 0;
      return page({ title: `${title} | ${book.title}`, desc: cdesc, body: mk(toc, html, srcLine(chaps[idx].printed_page, last)), noindex: !gramIndexable(env, lang, ed, book.id), ld: chLd }, rest);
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
    env.DB.prepare("SELECT book, sid, lang, body FROM grammar_blocks WHERE kind IN ('p','li') AND body LIKE ? ESCAPE '\\' LIMIT 15").bind(like).all(),
  ]);
  const link = (book, sid, bl) => `${base}${book}/${sid.split('.')[0]}/${bl === 'ar' ? (lang === 'ar' ? '' : 'ar/') : (lang === 'ar' ? 'fr/' : '')}${sid.includes('.') ? '#' + slug(sid) : ''}`;
  const snip = s => { const i = s.toLowerCase().indexOf(q.toLowerCase()); const a = Math.max(0, i - 40); return (a ? '…' : '') + s.slice(a, a + 120) + '…'; };
  const items = [
    ...t.results.map(r => `<li><a href="${link(r.book, r.sid, 'fr')}">${esc(r.sid)} ${esc((lang === 'ar' && r.title_ar) || r.title_fr)}</a></li>`),
    ...b.results.map(r => `<li><a href="${link(r.book, r.sid, r.lang)}">${esc(r.sid)}</a><small>${esc(snip(r.body))}</small></li>`),
  ].join('');
  return new Response(JSON.stringify({ html: items ? `<ul>${items}</ul>` : '' }), { headers });
}
