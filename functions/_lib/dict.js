// Shared rules for the dictionary. Everything that decides what is public lives here.

// Search skeleton: lower case, no accents or dots, and the keyboard spellings of the special letters
// (gh = ɣ, sh = c, kh = x, 3 = ɛ, 7 = ḥ) collapse to one form, so "tamghart" finds "tamɣart".
export function skel(s) {
  let t = String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  t = t.replace(/[ɣġ]/g, 'gh').replace(/[ɛε]/g, '3').replace(/š/g, 'sh').replace(/ʷ/g, 'w');
  t = t.replace(/c/g, 'sh').replace(/x/g, 'kh').replace(/7/g, 'h');
  return t.replace(/\s+/g, ' ').trim();
}
// Plain fold for French and English text: lower case, no accents. The Amazigh letter rules above are not applied to it.
export function fold(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim(); }
// The patterns a search term is matched with: as Amazigh Latin, as plain French/English, and as Arabic.
export function patterns(q) { return [...new Set([skel(q), fold(q), arNorm(q)].filter(Boolean))]; }
export function arNorm(s) {
  return String(s || '').replace(/[ً-ٰٟـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').trim();
}
// Phrase categories: key -> [title, one-line description]. Add a line here to open a new category.
export const PHRASE_CATS = {
  greetings: ['Greetings', 'Hello, how are you, thanks and goodbye.'],
  introductions: ['Introductions', 'Your name, where you are from, and asking the same of others.'],
  understanding: ['Understanding and being understood', 'I do not understand, please repeat, speak slowly.'],
  shopping: ['Shopping and prices', 'Asking the price, bargaining, paying.'],
  restaurant: ['Café and restaurant', 'Ordering food and drinks, asking for the bill.'],
  taxi: ['Taxis, buses and directions', 'Getting around and finding your way.'],
  numbers: ['Numbers and dates', 'Counting, days of the week, months.'],
};
const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);

export function cleanExamples(list) {
  if (!Array.isArray(list)) return [];
  return list.slice(0, 8).map(x => ({
    tif: clean(x && x.tif, 300), latin: clean(x && x.latin, 300), fr: clean(x && x.fr, 400), ar: clean(x && x.ar, 400), en: clean(x && x.en, 400), es: clean(x && x.es, 400),
    audio: x && x.audio ? 1 : 0, // 1 once a recording of this sentence is stored in R2 (key d<entry id>_e<n>)
  })).filter(x => x.tif || x.latin || x.fr || x.ar || x.en);
}
// Dialect forms of the word, entered by the content manager. Tashelhit is the entry itself; the others are listed here.
export const DIALECTS = ['tzm', 'rif', 'kab'];
export function cleanDialects(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  return list.map(x => ({ d: clean(x && x.d, 4), latin: clean(x && x.latin, 120), tif: clean(x && x.tif, 120), audio: x && x.audio ? 1 : 0 }))
    .filter(x => DIALECTS.includes(x.d) && (x.latin || x.tif) && !seen.has(x.d) && seen.add(x.d)).slice(0, 6);
}
export function parseDialects(s) { try { const a = JSON.parse(s); return Array.isArray(a) ? a : []; } catch { return []; } }
export function cleanEntry(b) {
  return {
    latin: clean(b.latin, 120), tif: clean(b.tif, 120), pos: clean(b.pos, 40), fr: clean(b.fr, 400), ar: clean(b.ar, 400), en: clean(b.en, 400), es: clean(b.es, 400),
    note: clean(b.note, 1000), etymology: clean(b.etymology, 1500), forms: clean(b.forms, 1500), source: clean(b.source, 120), examples: cleanExamples(b.examples), dialects: cleanDialects(b.dialects), has_audio: b.has_audio ? 1 : 0,
    kind: b.kind === 'phrase' ? 'phrase' : 'word', cat: b.kind === 'phrase' && PHRASE_CATS[b.cat] ? b.cat : '',
  };
}
// What is missing before an entry may be published. An empty list means it is complete.
export function missing(e) {
  const m = [];
  // A word needs Tifinagh. A phrase may be spoken-form only: Tifinagh is shown when it has been filled and reviewed.
  if (!e.latin) m.push('latin'); if (!e.tif && e.kind !== 'phrase') m.push('tifinagh'); if (e.kind === 'phrase' && !e.cat) m.push('category'); if (!e.fr) m.push('french'); if (!e.ar) m.push('arabic'); if (!e.en) m.push('english');
  return m;
}
// The least an entry needs to be public: Tifinagh, Latin and at least one meaning. Imported entries may lack one language.
export function missingMin(e) {
  const m = [];
  if (!e.latin) m.push('latin'); if (!e.tif && e.kind !== 'phrase') m.push('tifinagh'); if (!e.fr && !e.ar && !e.en) m.push('meaning');
  return m;
}
export function searchText(e) {
  return [skel(e.latin), e.tif, fold(e.fr), arNorm(e.ar), fold(e.en), fold(e.es)].filter(Boolean).join(' ');
}
export function slugOf(latin) {
  return skel(latin).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'entry';
}
export function parseExamples(s) { try { const a = JSON.parse(s); return Array.isArray(a) ? a : []; } catch { return []; } }
// Examples are public only when they are complete, like the entry itself.
export function publicExamples(s) { return parseExamples(s).filter(x => x.tif && x.fr && x.ar && x.en); }
export function publicRow(r) {
  return { slug: r.slug, kind: r.kind, cat: r.cat, latin: r.latin, tif: r.tif, pos: r.pos, fr: r.fr, ar: r.ar, en: r.en, es: r.es || '', note: r.note, etymology: r.etymology || '', forms: r.forms || '', examples: publicExamples(r.examples), dialects: parseDialects(r.dialects), has_audio: r.has_audio ? 1 : 0 };
}
export function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
