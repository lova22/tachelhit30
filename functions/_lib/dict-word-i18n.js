// Labels for the word page sections (audio, forms, dialects, lessons, trust). The Amazigh (zgh) site uses the English labels until a native reviewer supplies them.
const en = {
  playWord: 'Play pronunciation', audioWord: 'Pronunciation: to be recorded', audioEx: 'Audio: to be recorded', meaning: 'Meaning',
  exEmpty: 'An example sentence in Amazigh, with its audio and translations, will be added here.', exLimit: 'Up to 3 examples per meaning',
  forms: 'Forms', formCol: 'Form', latinCol: 'Latin', tifCol: 'Tifinagh', singular: 'Singular', plural: 'Plural', construct: 'Construct state',
  dialects: 'Across dialects', dialNote: 'Each dialect form is added by the editor. A speaker icon shows when a recording exists.',
  d_shi: 'Tashelhit · Souss', d_tzm: 'Central Atlas Tamazight', d_rif: 'Tarifit · Rif', d_kab: 'Kabyle · Algeria',
  lessons: 'Meet it in the lessons', lessonsEmpty: 'Lessons and phrases that use this word will be linked here.', openCourse: 'Open the course',
  related: 'Related words', reviewed: '✓ Reviewed', unreviewed: 'Being checked by the editor', updated: 'Updated', editor: 'Edited by',
  spelling: 'Spelling: Tifinagh-IRCAM', aboutEditor: 'About the editor',
};
const fr = {
  playWord: 'Écouter la prononciation', audioWord: 'Prononciation : à enregistrer', audioEx: 'Audio : à enregistrer', meaning: 'Sens',
  exEmpty: 'Une phrase d’exemple en amazigh, avec son audio et ses traductions, sera ajoutée ici.', exLimit: 'Jusqu’à 3 exemples par sens',
  forms: 'Formes', formCol: 'Forme', latinCol: 'Latin', tifCol: 'Tifinagh', singular: 'Singulier', plural: 'Pluriel', construct: 'État d’annexion',
  dialects: 'Selon les parlers', dialNote: 'Chaque forme de parler est ajoutée par l’éditeur. Une icône de haut-parleur apparaît quand un enregistrement existe.',
  d_shi: 'Tachelhit · Souss', d_tzm: 'Tamazight du Moyen Atlas', d_rif: 'Tarifit · Rif', d_kab: 'Kabyle · Algérie',
  lessons: 'À retrouver dans les leçons', lessonsEmpty: 'Les leçons et phrases qui emploient ce mot seront liées ici.', openCourse: 'Ouvrir le cours',
  related: 'Mots liés', reviewed: '✓ Relu', unreviewed: 'En cours de vérification par l’éditeur', updated: 'Mis à jour', editor: 'Édité par',
  spelling: 'Orthographe : tifinagh-IRCAM', aboutEditor: 'À propos de l’éditeur',
};
const es = {
  playWord: 'Escuchar la pronunciación', audioWord: 'Pronunciación: pendiente de grabar', audioEx: 'Audio: pendiente de grabar', meaning: 'Significado',
  exEmpty: 'Aquí se añadirá una frase de ejemplo en amazigh, con su audio y sus traducciones.', exLimit: 'Hasta 3 ejemplos por significado',
  forms: 'Formas', formCol: 'Forma', latinCol: 'Latín', tifCol: 'Tifinagh', singular: 'Singular', plural: 'Plural', construct: 'Estado de anexión',
  dialects: 'Entre variedades', dialNote: 'El editor añade cada forma de cada variedad. Aparece un icono de altavoz cuando hay una grabación.',
  d_shi: 'Tashelhit · Sus', d_tzm: 'Tamazight del Atlas Central', d_rif: 'Tarifit · Rif', d_kab: 'Cabila · Argelia',
  lessons: 'Encuéntrala en las lecciones', lessonsEmpty: 'Aquí se enlazarán las lecciones y frases que usan esta palabra.', openCourse: 'Abrir el curso',
  related: 'Palabras relacionadas', reviewed: '✓ Revisada', unreviewed: 'En revisión por el editor', updated: 'Actualizada', editor: 'Editada por',
  spelling: 'Ortografía: tifinagh-IRCAM', aboutEditor: 'Sobre el editor',
};
const ar = {
  playWord: 'استمع إلى النطق', audioWord: 'النطق: يُسجَّل لاحقًا', audioEx: 'الصوت: يُسجَّل لاحقًا', meaning: 'المعنى',
  exEmpty: 'ستُضاف هنا جملة مثال بالأمازيغية مع صوتها وترجماتها.', exLimit: 'حتى 3 أمثلة لكل معنى',
  forms: 'الصيغ', formCol: 'الصيغة', latinCol: 'لاتيني', tifCol: 'تيفيناغ', singular: 'المفرد', plural: 'الجمع', construct: 'حالة الإضافة',
  dialects: 'بين اللهجات', dialNote: 'يضيف المحرّر صيغة كل لهجة. تظهر أيقونة الصوت عند وجود تسجيل.',
  d_shi: 'تشلحيت · سوس', d_tzm: 'تمازيغت الأطلس المتوسط', d_rif: 'تاريفيت · الريف', d_kab: 'القبائلية · الجزائر',
  lessons: 'تجدها في الدروس', lessonsEmpty: 'ستُربط هنا الدروس والعبارات التي تستعمل هذه الكلمة.', openCourse: 'افتح الدورة',
  related: 'كلمات مرتبطة', reviewed: '✓ مراجَعة', unreviewed: 'قيد التدقيق من المحرّر', updated: 'آخر تحديث', editor: 'تحرير',
  spelling: 'الإملاء: تيفيناغ-إركام', aboutEditor: 'عن المحرّر',
};
export const WL = { en, fr, es, ar, zgh: en };
export const EDITOR = 'Rachid El Aouad';
