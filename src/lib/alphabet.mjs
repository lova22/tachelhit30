// The 33 letters of Tifinagh-IRCAM. Order, Latin values and the Arabic approximations and shape notes come from the
// course's own Academy lessons (content/acad.js lessons s1 to s3 and content/bridge.js lessons d1 to d4).
// English sound hints are written for this site.
import { loadContent } from './content.mjs';

const HINT = {
  a: 'open vowel, like the “a” in “father”', i: 'like the “ee” in “see”', u: 'like the “oo” in “moon”', e: 'short neutral vowel, like the “a” in “about”',
  b: 'as in “bed”', d: 'as in “dog”', 'ḍ': 'emphatic d: said with the tongue pulled back and the throat tight', f: 'as in “fish”',
  l: 'as in “lamp”', m: 'as in “moon”', n: 'as in “name”', r: 'a quick tapped r, as in Spanish “pero”', 'ṛ': 'emphatic r: a heavier, darker r',
  s: 'as in “sun”', 'ṣ': 'emphatic s: heavier, with the tongue pulled back', t: 'as in “tea”, without a puff of air', 'ṭ': 'emphatic t: heavier, with the throat tight',
  z: 'as in “zoo”', 'ẓ': 'emphatic z: heavier, with the throat tight', g: 'hard g, as in “go”', 'gʷ': 'g said with rounded lips, like “gw”',
  k: 'as in “skate”', 'kʷ': 'k said with rounded lips, like “kw”', 'ɣ': 'voiced sound from the back of the throat, like the French “r” in “rouge” (Arabic غ)',
  x: 'rough sound from the back of the throat, like “ch” in German “Bach” (Arabic خ)', q: 'k said far back in the throat (Arabic ق)',
  'ḥ': 'breathy sound from deep in the throat (Arabic ح)', 'ɛ': 'tight sound from the throat, with no English equivalent (Arabic ع)',
  h: 'as in “hat”', c: 'like “sh” in “shoe”', j: 'like the “s” in “measure”, or French “j”', w: 'as in “water”', y: 'as in “yes”',
};

export function alphabet() {
  const { LESSONS } = loadContent();
  const byId = Object.fromEntries(LESSONS.map(l => [l.id, l]));
  const out = [];
  const ar = {};
  for (const id of ['d1', 'd2', 'd3', 'd4']) for (const v of byId[id].vocab) ar[v[1]] = { ar: v[3], shape: v[2] };
  for (const id of ['s1', 's2', 's3']) byId[id].vocab.forEach((v, i) => {
    out.push({ latin: v[0], tif: v[1], arabic: (ar[v[1]] || {}).ar || '', shape: (ar[v[1]] || {}).shape || '', hint: HINT[v[0]] || '', audio: `${id}_p${i}`, group: id });
  });
  return out;
}
