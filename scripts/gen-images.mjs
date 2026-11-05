// Optional: generate extra artwork with Cloudflare Workers AI (FLUX.1 schnell), in the site's visual style.
// Your Cloudflare token stays on your computer: set it in the terminal only, never in a file or in chat.
//   set CF_ACCOUNT_ID=<your account id>
//   set CF_API_TOKEN=<a token with "Workers AI: Read" permission>
//   node scripts/gen-images.mjs            (all prompts)   |   node scripts/gen-images.mjs souk   (one by name)
// Output: public/illus/ai/<name>.jpg. Look at every image before you publish it. Never put Tifinagh text inside an image:
// write it as real text on the page. Do not ask for logos, brands or known characters.
import { mkdirSync, writeFileSync } from 'node:fs';
const { CF_ACCOUNT_ID: acc, CF_API_TOKEN: tok } = process.env;
if (!acc || !tok) { console.error('Set CF_ACCOUNT_ID and CF_API_TOKEN first (see the top of this file).'); process.exit(1); }
const STYLE = 'flat vector illustration, soft geometric shapes, calm indigo (#3338B0) and Amazigh gold (#E8B33A) with terracotta (#C4553A) accents, deep navy (#151A3C) outlines only where needed, subtle Amazigh diamond pattern band, clean minimal composition, lots of space, no text, no letters, no logos, no watermark';
const PROMPTS = {
  souk: 'a Moroccan souk stall with hanging brass lanterns and woven rugs',
  tea: 'a silver teapot and small tea glasses with fresh mint on a tray',
  atlas: 'High Atlas mountains with an Amazigh village at sunrise',
  argan: 'an argan tree with a goat, Souss valley landscape',
  taxi: 'a Moroccan petit taxi on a market street',
  riad: 'a riad courtyard with a fountain and zellige tiles',
  desert: 'sand dunes with a camel caravan at golden hour',
  greeting: 'two friends greeting each other warmly, faces simple and friendly',
};
mkdirSync('public/illus/ai', { recursive: true });
const only = process.argv[2];
for (const [name, subject] of Object.entries(PROMPTS)) {
  if (only && only !== name) continue;
  const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${acc}/ai/run/@cf/black-forest-labs/flux-1-schnell`, {
    method: 'POST', headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: `${subject}, ${STYLE}`, steps: 6 }) });
  const j = await r.json().catch(() => null);
  if (!j || !j.result || !j.result.image) { console.error(name, 'failed:', r.status, JSON.stringify(j && j.errors)); continue; }
  writeFileSync(`public/illus/ai/${name}.jpg`, Buffer.from(j.result.image, 'base64'));
  console.log('saved', name);
}
