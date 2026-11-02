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

const HINT_FR = {
  a: 'voyelle ouverte, comme le « a » de « patte »', i: 'comme le « i » de « ici »', u: 'comme « ou » dans « fou »', e: 'voyelle brève et neutre, comme le « e » de « le »',
  b: 'comme dans « bateau »', d: 'comme dans « dos »', 'ḍ': 'd emphatique : langue tirée en arrière et gorge serrée', f: 'comme dans « fil »',
  l: 'comme dans « lune »', m: 'comme dans « mer »', n: 'comme dans « nous »', r: 'r roulé léger, comme dans l’espagnol « pero »', 'ṛ': 'r emphatique : plus lourd et plus sombre',
  s: 'comme dans « sac »', 'ṣ': 's emphatique : plus lourd, langue tirée en arrière', t: 'comme dans « table », sans souffle', 'ṭ': 't emphatique : plus lourd, gorge serrée',
  z: 'comme dans « zèbre »', 'ẓ': 'z emphatique : plus lourd, gorge serrée', g: 'g dur, comme dans « gare »', 'gʷ': 'g prononcé les lèvres arrondies, comme « gou »',
  k: 'comme dans « ski », sans souffle', 'kʷ': 'k prononcé les lèvres arrondies, comme « kou »', 'ɣ': 'son voisé du fond de la gorge, proche du « r » français de « rouge » (arabe غ)',
  x: 'son râpeux du fond de la gorge, comme le « ch » allemand de « Bach » (arabe خ)', q: 'k prononcé très en arrière dans la gorge (arabe ق)',
  'ḥ': 'son soufflé du fond de la gorge (arabe ح)', 'ɛ': 'son serré de la gorge, sans équivalent en français (arabe ع)',
  h: 'h aspiré, comme dans l’anglais « hat »', c: 'comme « ch » dans « chat »', j: 'comme « j » dans « jour »', w: 'comme « ou » dans « oui »', y: 'comme « y » dans « yeux »',
};
const HINT_AR = {
  a: 'حركة مفتوحة مثل الفتحة الطويلة «آ»', i: 'مثل كسرة طويلة «ي»', u: 'مثل ضمة طويلة «و»', e: 'حركة قصيرة محايدة، قريبة من الشوا',
  b: 'مثل ب', d: 'مثل د', 'ḍ': 'د مفخّمة: اللسان إلى الخلف والحلق مشدود، قريبة من ض', f: 'مثل ف',
  l: 'مثل ل', m: 'مثل م', n: 'مثل ن', r: 'راء خفيفة مرقّقة', 'ṛ': 'راء مفخّمة',
  s: 'مثل س', 'ṣ': 'س مفخّمة، مثل ص', t: 'مثل ت دون نفَس', 'ṭ': 'ت مفخّمة، مثل ط',
  z: 'مثل ز', 'ẓ': 'ز مفخّمة، قريبة من ظ', g: 'كاف معقودة، مثل g في «go»', 'gʷ': 'g بشفتين مستديرتين، مثل «غو»',
  k: 'مثل ك دون نفَس', 'kʷ': 'k بشفتين مستديرتين، مثل «كو»', 'ɣ': 'مثل غ',
  x: 'مثل خ', q: 'مثل ق', 'ḥ': 'مثل ح', 'ɛ': 'مثل ع',
  h: 'مثل ه', c: 'مثل ش', j: 'مثل ژ، كالجيم الفرنسية في «jour»', w: 'مثل و', y: 'مثل ي',
};
const HINTS = { en: HINT, fr: HINT_FR, ar: HINT_AR };

export function alphabet(lang = 'en') {
  const H = HINTS[lang] || HINT;
  const { LESSONS } = loadContent();
  const byId = Object.fromEntries(LESSONS.map(l => [l.id, l]));
  const out = [];
  const ar = {};
  for (const id of ['d1', 'd2', 'd3', 'd4']) for (const v of byId[id].vocab) ar[v[1]] = { ar: v[3], shape: v[2] };
  for (const id of ['s1', 's2', 's3']) byId[id].vocab.forEach((v, i) => {
    out.push({ latin: v[0], tif: v[1], arabic: (ar[v[1]] || {}).ar || '', shape: (ar[v[1]] || {}).shape || '', hint: H[v[0]] || HINT[v[0]] || '', audio: `${id}_p${i}`, group: id });
  });
  return out;
}
