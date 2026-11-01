// Assembles app/app.src.html (shell) + app/src/* + content/*.js into public/app/index.html
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { splitContent } from './split-content.mjs';
import { NAV, FEATURES } from '../src/site.config.mjs';
const read = p => readFileSync(p, 'utf8');
const fill = (html, tag, text) => {
  if (html.split(tag).length !== 2) throw new Error(`placeholder ${tag} must appear once`);
  return html.replace(tag, () => text);
};
// Order matters: the app files share one closure and are joined in this order.
const style = ['../../src/styles/ds.css', 'style.css'];
const app = ['core.js', 'ui.js', 'lesson.js', 'render.js'];
const split = splitContent(); // public data for the bundle, paid bodies for the server
let html = read('app/app.src.html');
html = fill(html, '/*CSS*/', style.map(f => read('app/src/' + f)).join('\n'));
const siteNav = 'var SITE_NAV=' + JSON.stringify(NAV.filter(n => !n.feature || FEATURES[n.feature]).map(n => ({ label: n.label, href: n.href, icon: n.icon }))) + ';\n';
// The course code and the lesson data go in one cacheable, fingerprinted file instead of ~190 KB of inline script.
const code = split.publicJs + '\n;(function(){\n\'use strict\';\n' + siteNav + app.map(f => read('app/src/' + f)).join('\n') + '\n})();\n';
const hash = createHash('sha256').update(code).digest('hex').slice(0, 10);
mkdirSync('public/app', { recursive: true });
for (const f of readdirSync('public/app')) if (/^app\.[0-9a-f]+\.js$/.test(f)) unlinkSync('public/app/' + f);
writeFileSync(`public/app/app.${hash}.js`, code);
html = fill(html, '<!--SCRIPT-->', `<script src="/app/app.${hash}.js" defer></script>`);
writeFileSync('public/app/index.html', html);
console.log('app built:', style.length + app.length, 'app files;', split.free, 'free lessons in the bundle,', split.paid, 'paid lessons kept on the server');
