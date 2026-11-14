// Run after `npm run build`:  node scripts/check-links.mjs
// Checks that every internal link in the built pages points to a page or file that exists.
import fs from 'node:fs';
import path from 'node:path';
const dist = 'dist';
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(dist);
const htmls = files.filter(f => f.endsWith('.html'));
const exists = u => {
  const p = path.join(dist, u);
  return fs.existsSync(p) && fs.statSync(p).isFile() || fs.existsSync(path.join(p, 'index.html')) || fs.existsSync(p + '.html');
};
const dynamic = [/^\/api\//, /^\/phrases\/[a-z]+\/?$/, /^\/dictionary\/[a-z0-9-]+\/?$/,
  // Server-rendered dictionary pages in every language (word, letter, theme, reverse); the dictionary home of each language is a real page.
  /^\/dictionary\/(letter|theme|translate)\/[a-z0-9-]+\/(\d+\/)?$/, /^\/(fr\/dictionnaire|ar\/qamus|es\/diccionario|zgh\/amawal)\/[a-z0-9-]+\/?$/,
  /^\/(fr\/dictionnaire\/(lettre|theme|traduction)|ar\/qamus\/(harf|mawdu|tarjama)|es\/diccionario\/(letra|tema|traduccion)|zgh\/amawal\/(asekkil|asentel|asuqqel))\/[a-z0-9-]+\/(\d+\/)?$/]; // served by Pages Functions (but /dictionary/ itself is a real page)
const rewrites = ['/']; // see public/_redirects
let bad = 0, n = 0;
for (const f of htmls) {
  const html = fs.readFileSync(f, 'utf8');
  const hrefs = new Set([...html.matchAll(/\b(?:href|src)="([^"#?]+)[^"]*"/g)].map(m => m[1]));
  for (const h of hrefs) {
    if (!h.startsWith('/') || h.startsWith('//')) continue;
    if (dynamic.some(r => r.test(h)) || rewrites.includes(h)) continue;
    n++;
    if (!exists(h)) { bad++; console.log('BROKEN', f.replace(dist, ''), '->', h); }
  }
}
console.log(`${htmls.length} pages, ${n} internal links checked, ${bad} broken`);
process.exit(bad ? 1 : 0);
