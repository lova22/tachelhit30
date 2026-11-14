// Builds public/pins/t1..t10.png: vertical 1000x1500 Pinterest pins (illustration, Tashelhit phrase, English meaning, site name).
// Needs Playwright:  node scripts/make-pins.mjs   Phrases are copied from app/src/core.js (PCARDS), so they stay identical to the site.
import { readFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(process.env.PW_PATH || '/home/claude/.npm-global/lib/node_modules/playwright')); }
const core = readFileSync('app/src/core.js', 'utf8');
const m = core.match(/var PCARDS=(\[\[.*?\]\]);/s);
const cards = Function('return ' + m[1])();
const font = f => pathToFileURL(process.cwd() + '/public/fonts/' + f).href;
const css = `
@font-face{font-family:B;src:url(${font('BricolageGrotesque-latin-ca98c3.woff2')});font-weight:200 800}
@font-face{font-family:BX;src:url(${font('BricolageGrotesque-latin-ext-90a9a1.woff2')});font-weight:200 800}
@font-face{font-family:F;src:url(${font('Figtree-latin-dab710.woff2')});font-weight:300 900}
@font-face{font-family:FX;src:url(${font('Figtree-latin-ext-c15953.woff2')});font-weight:300 900}
body{margin:0;width:1000px;height:1500px;background:#F5F6FB;font-family:F,FX,sans-serif;color:#151A3C;display:flex;flex-direction:column}
.top{background:#151A3C;color:#fff;padding:34px 56px;display:flex;align-items:center;gap:18px;font:800 34px B,BX,sans-serif}
.logo{width:56px;height:56px;border-radius:14px;background:#3338B0;display:grid;place-items:center;font-size:32px;font-family:'Noto Sans Tifinagh',sans-serif}
.img{margin:0;width:1000px;height:667px;display:block}
.bd{flex:1;padding:70px 56px 0;text-align:center;display:flex;flex-direction:column;gap:22px;align-items:center}
.eye{font:700 28px F;letter-spacing:.14em;text-transform:uppercase;color:#664000;background:#FBF0CF;padding:8px 22px;border-radius:999px}
.ph{font:800 88px/1.05 B,BX,sans-serif;color:#3338B0}
.mean{font:500 50px/1.25 F,FX,sans-serif;color:#434A6C}
.foot{margin-top:auto;background:#151A3C;color:#fff;padding:26px 56px 34px;text-align:center;font:700 38px F}
.foot small{display:block;margin-top:6px;color:#F6D98A;font-weight:600;font-size:30px}
.dm{display:flex;justify-content:center;gap:14px;padding:0 0 22px;background:#151A3C}
.dm i{width:28px;height:28px;transform:rotate(45deg);display:block}
`;
mkdirSync('public/pins', { recursive: true });
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1000, height: 1500 } });
for (const [id, latin, en] of cards) {
  const diamonds = Array.from({ length: 14 }, (_, i) => `<i style="background:${i % 2 ? '#E8B33A' : '#3338B0'}"></i>`).join('');
  const html = `<!doctype html><meta charset="utf-8"><style>${css}</style><body>
  <div class="top"><span class="logo">ⵣ</span>Azul Amazigh</div>
  <img class="img" src="data:image/svg+xml;base64,${readFileSync(process.cwd() + '/public/illus/' + id + '.svg').toString('base64')}">
  <div class="bd"><span class="eye">Say it in Tashelhit</span><div class="ph">${latin}</div><div class="mean">${en}</div></div>
  <div class="foot">Learn Tashelhit free<small>azulamazigh.com</small></div><div class="dm">${diamonds}</div></body>`;
  await p.setContent(html); await p.waitForTimeout(300);
  await p.screenshot({ path: `public/pins/${id}.png` });
  console.log('pin', id);
}
await b.close();
