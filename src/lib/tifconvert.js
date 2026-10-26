// Latin (IRCAM-style transcription) -> Tifinagh-IRCAM characters. Script conversion only, letter by letter.
// It does not translate, and it does not apply spelling rules such as word boundaries.
const MAP = {
  a: 'ⴰ', b: 'ⴱ', g: 'ⴳ', d: 'ⴷ', 'ḍ': 'ⴹ', e: 'ⴻ', f: 'ⴼ', k: 'ⴽ', h: 'ⵀ', 'ḥ': 'ⵃ', 'ɛ': 'ⵄ', x: 'ⵅ', q: 'ⵇ', i: 'ⵉ', j: 'ⵊ',
  l: 'ⵍ', m: 'ⵎ', n: 'ⵏ', u: 'ⵓ', r: 'ⵔ', 'ṛ': 'ⵕ', 'ɣ': 'ⵖ', s: 'ⵙ', 'ṣ': 'ⵚ', c: 'ⵛ', t: 'ⵜ', 'ṭ': 'ⵟ', w: 'ⵡ', y: 'ⵢ', z: 'ⵣ', 'ẓ': 'ⵥ',
  'ʷ': 'ⵯ',
};
// Spellings people type on a normal keyboard, and the older textbook letters.
const ALIAS = [['gh', 'ɣ'], ['sh', 'c'], ['kh', 'x'], ['3', 'ɛ'], ['7', 'ḥ'], ['ε', 'ɛ'], ['ġ', 'ɣ'], ['š', 'c'], ['o', 'u']];

export function convert(text, { dropHyphens = true } = {}) {
  let s = String(text).toLowerCase().normalize('NFC');
  for (const [from, to] of ALIAS) s = s.split(from).join(to);
  let out = '';
  const unknown = new Set();
  for (const ch of s) {
    if (MAP[ch]) out += MAP[ch];
    else if (dropHyphens && (ch === '-' || ch === "'" || ch === '’')) continue;
    else {
      out += ch;
      if (/\p{L}/u.test(ch)) unknown.add(ch);
    }
  }
  return { out, unknown: [...unknown] };
}
