// Assembles app/app.src.html (shell) + app/src/* + content/*.js into public/app/index.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { splitContent } from './split-content.mjs';
import { NAV, FEATURES } from '../src/site.config.mjs';
const read = p => readFileSync(p, 'utf8');
const fill = (html, tag, text) => {
  if (html.split(tag).length !== 2) throw new Error(`placeholder ${tag} must appear once`);
  return html.replace(tag, () => text);
};
// Order matters: the app files share one closure and are joined in this order.
const style = ['style.css'];
const app = ['core.js', 'ui.js', 'lesson.js', 'render.js'];
const split = splitContent(); // public data for the bundle, paid bodies for the server
let html = read('app/app.src.html');
html = fill(html, '/*CSS*/', style.map(f => read('app/src/' + f)).join('\n'));
const siteNav = 'var SITE_NAV=' + JSON.stringify(NAV.filter(n => !n.feature || FEATURES[n.feature]).map(n => ({ label: n.label, href: n.href }))) + ';\n';
html = fill(html, '/*APP*/', siteNav + app.map(f => read('app/src/' + f)).join('\n'));
html = fill(html, '/*CONTENT*/', split.publicJs);
mkdirSync('public/app', { recursive: true });
writeFileSync('public/app/index.html', html);
console.log('app built:', style.length + app.length, 'app files;', split.free, 'free lessons in the bundle,', split.paid, 'paid lessons kept on the server');
