// Grammar card on a dictionary word page: links by part of speech to the matching chapters of the grammar section
// (IRCAM "La nouvelle grammaire de l'amazighe") and, for verbs, to the conjugation section.
import { esc } from './dict.js';
import { GBASE } from './gram.js';
import { CBASE } from './conj.js';

const T = {
  en: { h: 'Grammar of this word', sub: 'Where the rules for this kind of word are explained (IRCAM, “La nouvelle grammaire de l’amazighe”).', conj: 'Conjugation of verbs' },
  fr: { h: 'Grammaire de ce mot', sub: 'Où sont expliquées les règles de ce type de mot (IRCAM, « La nouvelle grammaire de l’amazighe »).', conj: 'Conjugaison des verbes' },
  ar: { h: 'قواعد هذه الكلمة', sub: 'أين تُشرح قواعد هذا النوع من الكلمات (المعهد الملكي للثقافة الأمازيغية، «نحو الأمازيغية»).', conj: 'تصريف الأفعال' },
  es: { h: 'Gramática de esta palabra', sub: 'Dónde se explican las reglas de este tipo de palabra (IRCAM, «La nueva gramática del amazigh»).', conj: 'Conjugación de los verbos' },
};
T.zgh = T.fr;
// [section id, labels per language]
const L = {
  noun: [['3.1.1', { en: 'Gender', fr: 'Le genre', ar: 'الجنس', es: 'El género' }], ['3.1.2', { en: 'Number (plural)', fr: 'Le nombre (pluriel)', ar: 'العدد (الجمع)', es: 'El número (plural)' }], ['3.1.3', { en: 'Free state and annexed state', fr: 'État libre et état d’annexion', ar: 'حالة الإرسال وحالة الإلحاق', es: 'Estado libre y estado de anexión' }]],
  verb: [['5.1.1', { en: 'Root and stem', fr: 'La racine et le radical', ar: 'الجذر والجذع', es: 'Raíz y radical' }], ['5.1.3', { en: 'Verbal stems (aorist, accomplished, unaccomplished)', fr: 'Les thèmes verbaux (aoriste, accompli, inaccompli)', ar: 'الفعل البسيط وصيغه', es: 'Los temas verbales' }], ['5.1.2', { en: 'Verbal endings', fr: 'Les désinences verbales', ar: 'العلامات الفعلية', es: 'Las desinencias verbales' }], ['5.2', { en: 'Derived verbs', fr: 'Le verbe dérivé', ar: 'الفعل المشتق', es: 'El verbo derivado' }]],
  adj: [['3.3', { en: 'Quality nouns (adjectives)', fr: 'Le nom de qualité (adjectif)', ar: 'الصفة', es: 'El nombre de cualidad (adjetivo)' }]],
  adv: [['7', { en: 'Adverbs', fr: 'L’adverbe', ar: 'الظرف', es: 'El adverbio' }]],
  prep: [['6.1', { en: 'Simple prepositions', fr: 'Les prépositions simples', ar: 'الحروف البسيطة', es: 'Preposiciones simples' }], ['6.3', { en: 'Preposition with a pronoun', fr: 'La préposition et le pronom', ar: 'بنية الحرف', es: 'La preposición y el pronombre' }]],
  pron: [['4.1', { en: 'Personal pronouns', fr: 'Les pronoms personnels', ar: 'ضمير الشخص', es: 'Pronombres personales' }], ['4.2', { en: 'Demonstrative pronouns', fr: 'Les pronoms démonstratifs', ar: 'الضمائر الإشارية', es: 'Pronombres demostrativos' }], ['4.3', { en: 'Possessive pronouns', fr: 'Les pronoms possessifs', ar: 'ضمائر الملكية', es: 'Pronombres posesivos' }]],
  num: [['3.4', { en: 'Numerals', fr: 'Les noms de nombre', ar: 'اسم العدد', es: 'Los numerales' }]],
};
export function gramCard(lang, pos) {
  const items = L[pos];
  if (!items) return '';
  const t = T[lang] || T.en, base = GBASE[lang] || GBASE.en;
  const li = items.map(([sid, lab]) => {
    const ch = sid.split('.')[0];
    const id = lang === 'ar' ? sid.split('.').slice(0, 2).join('.') : sid; // the Arabic edition is anchored at level 2
    return `<li><a href="${base}ng/${ch}/${id.includes('.') ? '#s' + id.replace(/\./g, '-') : ''}">${esc(lab[lang] || lab.fr || lab.en)}</a></li>`;
  }).join('');
  const conj = pos === 'verb' ? `<li><a href="${CBASE[lang] || CBASE.en}">${esc(t.conj)}</a></li>` : '';
  return `<section class="card"><h2>${esc(t.h)}</h2><p class="sub">${esc(t.sub)}</p><ul>${li}${conj}</ul></section>`;
}
