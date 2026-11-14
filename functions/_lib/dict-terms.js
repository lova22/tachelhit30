// Turns the free-text meanings of an entry into the short search terms of the reverse pages (English, French, Arabic -> Amazigh).
// Shared by scripts/build-terms.mjs (which fills the table) and the reverse page handler (which turns an address into a term).
import { fold, arNorm } from './dict.js';

export const normTerm = (lang, s) => {
  const t = lang === 'ar' ? arNorm(s) : fold(s);
  return t.replace(/[-’'_.]+/g, ' ').replace(/\s+/g, ' ').trim();
};
export const termToSlug = t => t.replace(/ /g, '-');
export const slugToTerm = s => String(s || '').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();

// A usable term is one to three words, no digits, at least two letters, not an obvious sentence.
export function termsOf(lang, meaning) {
  const out = new Set();
  const parts = String(meaning || '').replace(/\([^)]*\)?/g, ' ').replace(/\[[^\]]*\]?/g, ' ').split(/[;,،؛\/|]|\s+ou\s+|\s+or\s+|\s+o\s+|\s+أو\s+/);
  for (let p of parts) {
    p = p.trim();
    if (lang === 'en') p = p.replace(/^(to be|to|a|an|the)\s+/i, '');
    if (lang === 'fr') p = p.replace(/^(le|la|les|l'|l’|un|une|des)\s*/i, '').replace(/^(se|s'|s’)\s*/i, '');
    if (lang === 'es') p = p.replace(/^(el|la|los|las|un|una|unos|unas)\s+/i, '').replace(/^(se)\s+/i, '');
    if (lang === 'ar') p = p.replace(/^ال/, '');
    const t = normTerm(lang, p);
    if (t.length < 2 || t.length > 32 || /\d/.test(t) || t.split(' ').length > 3) continue;
    out.add(t);
  }
  return [...out];
}
