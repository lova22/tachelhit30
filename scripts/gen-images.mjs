// Optional: generate extra artwork with Cloudflare Workers AI, in the SAME style as the hand-made illustrations.
// Best quality: FLUX.2 [klein 9B] with a style reference (our own illustration is sent as "image 0", so the palette,
// flat shapes and diamond band carry over). Falls back to FLUX.1 [schnell] if the reference model is not available.
// Your Cloudflare token stays on your computer: set it in the terminal only, never in a file or in chat.
//   set CF_ACCOUNT_ID=<your account id>
//   set CF_API_TOKEN=<token with permission "Workers AI: Read">
//   node scripts/gen-images.mjs            all subjects, 2 variants each   |   node scripts/gen-images.mjs souk   one subject
// Output: public/illus/ai/<name>-1.jpg, -2.jpg ... Look at every image and keep the best; delete the rest.
// Never put Tifinagh or any text inside an image (write it as real text on the page). No logos, brands or known characters.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const { CF_ACCOUNT_ID: acc, CF_API_TOKEN: tok } = process.env;
if (!acc || !tok) { console.error('Set CF_ACCOUNT_ID and CF_API_TOKEN first (see the top of this file).'); process.exit(1); }
const MODEL = process.env.MODEL || '@cf/black-forest-labs/flux-2-klein-9b';
const REF = 'public/illus/ref/t6.png'; // style reference, 480x320 (limit: under 512 px)
const STYLE = 'Same visual style as image 0: flat vector illustration, soft geometric shapes, calm indigo, Amazigh gold and terracotta, deep navy ground band with a row of small diamond shapes, sun disc in the upper right, clean minimal composition, no text, no letters, no logos, no watermark.';
const SOUSS = 'Setting: Souss region of southern Morocco (Agadir, Taroudant, Tiznit, Anti-Atlas), Amazigh (Tashelhit-speaking) everyday life, realistic details, not a generic Arabian or Middle-Eastern scene. People, if any, are simple stylised figures seen from behind or with no facial features, dressed as in the Souss.';
const PROMPTS = {
  souk: 'A Souk el Had style market lane in the Souss: stalls with woven Amazigh rugs and woollen blankets in red, indigo and ochre, baskets of dates, pyramids of spices, a vendor and a customer bargaining, seen from behind.',
  silver: 'A Tiznit silver jewellery stall: Amazigh silver fibulae, necklaces with amber and enamel, round trays, a jeweller at work, faceless.',
  argan: 'An argan tree in the Souss plain with goats in its branches, a woman in a headscarf cracking argan nuts on a stone beside a cooperative, faceless.',
  saffron: 'Saffron harvest in Taliouine: violet crocus flowers picked into baskets, red-ochre village walls and Anti-Atlas hills behind.',
  agadir: 'An Anti-Atlas fortified granary (agadir / igherm) built of red-ochre pise on a rocky hill, almond trees in bloom, sunrise.',
  taroudant: 'The ochre rammed-earth ramparts and a gate of Taroudant with a horse cart and orange trees.',
  tea: 'Mint tea served Amazigh style: a silver teapot poured from height into small glasses, fresh mint, a tray of almonds and amlou, low round table, a rug.',
  tagine: 'A clay tagine on a low table with bread, olives and a jug of argan oil and honey, a family seated around, faceless.',
  taxi: 'A cream Agadir petit taxi at a roadside with palm trees and the seafront promenade, a traveller with a backpack.',
  greeting: 'Two Amazigh friends greeting each other on a village lane, a hand on the chest, hooded djellaba and a woman in a colourful headscarf, faceless, whitewashed and ochre houses.',
  atlas: 'High Atlas mountains with an Amazigh village, terraces and walnut trees at sunrise.',
  desert: 'Sand dunes near Tafraoute with pink granite boulders and an argan grove, soft evening light.',
};
async function run(prompt) {
  const url = `https://api.cloudflare.com/client/v4/accounts/${acc}/ai/run/${MODEL}`;
  const form = new FormData();
  form.append('prompt', prompt); form.append('width', '1024'); form.append('height', '683');
  form.append('input_image_0', new Blob([readFileSync(REF)], { type: 'image/png' }), 'ref.png');
  let r = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${tok}` }, body: form });
  let j = await r.json().catch(() => null);
  if (!j || !j.result || !j.result.image) console.error('  main model:', r.status, JSON.stringify(j && j.errors || j).slice(0, 300));
  if (!j || !j.result || !j.result.image) { // fallback: text only
    r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${acc}/ai/run/@cf/black-forest-labs/flux-1-schnell`, {
      method: 'POST', headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: prompt.replace('Same visual style as image 0:', 'Style:'), steps: 6 }) });
    j = await r.json().catch(() => null);
    if (!j || !j.result || !j.result.image) console.error('  fallback model:', r.status, JSON.stringify(j && j.errors || j).slice(0, 300));
  }
  return j && j.result && j.result.image ? Buffer.from(j.result.image, 'base64') : null;
}
mkdirSync('public/illus/ai', { recursive: true });
const only = process.argv[2], VARIANTS = 2;
for (const [name, subject] of Object.entries(PROMPTS)) {
  if (only && only !== name) continue;
  for (let v = 1; v <= VARIANTS; v++) {
    const img = await run(`${subject} ${SOUSS} ${STYLE}`);
    if (!img) { console.error(name, v, 'failed'); continue; }
    writeFileSync(`public/illus/ai/${name}-${v}.jpg`, img); console.log('saved', `${name}-${v}`);
  }
}
