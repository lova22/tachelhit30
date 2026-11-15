// Languages of the site. English has no URL prefix; the others live under /fr/, /ar/ and /zgh/.
// A language is "live" (shown in the switcher) only once its pages exist. Add pages to TRANSLATED as they are written:
// a link to a page that has no translation falls back to the English page instead of a 404.
export const LANGS = {
  en: { native: 'English', dir: 'ltr', html: 'en', prefix: '' },
  fr: { native: 'Français', dir: 'ltr', html: 'fr', prefix: '/fr' },
  ar: { native: 'العربية', dir: 'rtl', html: 'ar', prefix: '/ar' },
  es: { native: 'Español', dir: 'ltr', html: 'es', prefix: '/es' },
  zgh: { native: 'ⵜⴰⵎⴰⵣⵉⵖⵜ', dir: 'ltr', html: 'zgh', prefix: '/zgh' },
};
export const TRANSLATED = {
  fr: ['/', '/learn/', '/about/', '/contact/', '/refunds/', '/tools/', '/tools/alphabet/', '/tools/keyboard/', '/tools/converter/', '/tools/name/', '/tutoring/', '/translation/', '/terms/', '/privacy/', '/dictionary/', '/conjugation/', '/grammar/'],
  ar: ['/', '/learn/', '/about/', '/contact/', '/refunds/', '/tools/', '/tools/alphabet/', '/tools/keyboard/', '/tools/converter/', '/tools/name/', '/tutoring/', '/translation/', '/terms/', '/privacy/', '/dictionary/', '/conjugation/', '/grammar/'],
  es: ['/', '/learn/', '/about/', '/contact/', '/refunds/', '/terms/', '/privacy/', '/tools/', '/tools/alphabet/', '/tools/keyboard/', '/tools/converter/', '/tools/name/', '/tutoring/', '/translation/', '/dictionary/', '/conjugation/', '/grammar/'],
  zgh: ['/', '/learn/', '/about/', '/contact/', '/dictionary/', '/conjugation/', '/grammar/'],
};
// Localised URL words. Keys are the English path segments; a language without an entry keeps the English word.
export const SLUGS = {
  es: { learn: 'cursos', about: 'acerca-de', contact: 'contacto', refunds: 'reembolsos', terms: 'condiciones', privacy: 'privacidad', tools: 'herramientas', alphabet: 'alfabeto', keyboard: 'teclado', converter: 'convertidor', name: 'nombre', tutoring: 'clases-particulares', translation: 'traduccion', dictionary: 'diccionario', conjugation: 'conjugacion', grammar: 'gramatica' },
  fr: { learn: 'cours', about: 'a-propos', contact: 'contact', refunds: 'remboursements', terms: 'conditions', privacy: 'confidentialite', tools: 'outils', alphabet: 'alphabet', keyboard: 'clavier', converter: 'convertisseur', name: 'prenom', tutoring: 'cours-particuliers', translation: 'traduction', dictionary: 'dictionnaire', conjugation: 'conjugaison', grammar: 'grammaire' },
  ar: { learn: 'duroos', about: 'man-nahnu', contact: 'ittisal', refunds: 'istirjaa', terms: 'shurut', privacy: 'khususiyya', tools: 'adawat', alphabet: 'abjadiyya', keyboard: 'lawhat-al-mafatih', converter: 'muhawwil', name: 'ismuk', tutoring: 'duroos-khususiyya', translation: 'tarjama', dictionary: 'qamus', conjugation: 'tasrif', grammar: 'qawaid' },
  zgh: { learn: 'aselmed', about: 'ghef-nnagh', contact: 'anermis', dictionary: 'amawal' },
};
const seg = (lang, enPath) => enPath.replace(/[^/]+/g, w => (SLUGS[lang] && SLUGS[lang][w]) || w);
const unseg = (lang, path) => { const r = Object.fromEntries(Object.entries(SLUGS[lang] || {}).map(([k, v]) => [v, k])); return path.replace(/[^/]+/g, w => r[w] || w); };
// English path for a page address in any language (used to highlight the current menu item).
export function enPathOf(path) { const l = langOf(path); return l === 'en' ? path : unseg(l, stripLang(path)); }
export function langOf(path) { const m = path.match(/^\/(fr|ar|es|zgh)(\/|$)/); return m ? m[1] : 'en'; }
export function stripLang(path) { return path.replace(/^\/(fr|ar|es|zgh)(?=\/|$)/, '') || '/'; }
const norm = p => (p.endsWith('/') ? p : p + '/');
// Localised URL for an internal page; falls back to the English URL when the page is not translated yet.
export function lp(lang, path) {
  if (lang === 'en' || path.startsWith('/?') || path.startsWith('#')) return path;
  return (TRANSLATED[lang] || []).includes(norm(path)) ? LANGS[lang].prefix + seg(lang, path) : path;
}
// hreflang alternates for an English path: every language that has the page.
export function altsFor(enPath) {
  const p = norm(enPath), out = { en: p };
  for (const l of Object.keys(TRANSLATED)) if (TRANSLATED[l].includes(p)) out[l] = LANGS[l].prefix + seg(l, p);
  return out;
}
