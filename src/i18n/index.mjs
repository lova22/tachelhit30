// Languages of the site. English has no URL prefix; the others live under /fr/, /ar/ and /zgh/.
// A language is "live" (shown in the switcher) only once its pages exist. Add pages to TRANSLATED as they are written:
// a link to a page that has no translation falls back to the English page instead of a 404.
export const LANGS = {
  en: { native: 'English', dir: 'ltr', html: 'en', prefix: '' },
  fr: { native: 'Français', dir: 'ltr', html: 'fr', prefix: '/fr' },
  ar: { native: 'العربية', dir: 'rtl', html: 'ar', prefix: '/ar' },
  zgh: { native: 'ⵜⴰⵎⴰⵣⵉⵖⵜ', dir: 'ltr', html: 'zgh', prefix: '/zgh' },
};
export const TRANSLATED = {
  fr: ['/', '/learn/', '/about/', '/contact/', '/refunds/', '/tools/', '/tools/alphabet/', '/tools/keyboard/', '/tools/converter/', '/tutoring/', '/translation/', '/terms/', '/privacy/', '/dictionary/'],
  ar: [],
  zgh: [],
};
export function langOf(path) { const m = path.match(/^\/(fr|ar|zgh)(\/|$)/); return m ? m[1] : 'en'; }
export function stripLang(path) { return path.replace(/^\/(fr|ar|zgh)(?=\/|$)/, '') || '/'; }
const norm = p => (p.endsWith('/') ? p : p + '/');
// Localised URL for an internal page; falls back to the English URL when the page is not translated yet.
export function lp(lang, path) {
  if (lang === 'en' || path.startsWith('/?') || path.startsWith('#')) return path;
  return (TRANSLATED[lang] || []).includes(norm(path)) ? LANGS[lang].prefix + path : path;
}
// hreflang alternates for an English path: every language that has the page.
export function altsFor(enPath) {
  const p = norm(enPath), out = { en: p };
  for (const l of Object.keys(TRANSLATED)) if (TRANSLATED[l].includes(p)) out[l] = LANGS[l].prefix + p;
  return out;
}
