// Assembles app/app.src.html (shell) + app/src/* + content/*.js into public/app/index.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const read = p => readFileSync(p, 'utf8');
const fill = (html, tag, text) => {
  if (html.split(tag).length !== 2) throw new Error(`placeholder ${tag} must appear once`);
  return html.replace(tag, () => text);
};
// Order matters: the app files share one closure and are joined in this order.
const style = ['style.css'];
const app = ['core.js', 'ui.js', 'lesson.js', 'render.js'];
const content = ['content.js', 'acad.js', 'bridge.js'];
let html = read('app/app.src.html');
html = fill(html, '/*CSS*/', style.map(f => read('app/src/' + f)).join('\n'));
html = fill(html, '/*APP*/', app.map(f => read('app/src/' + f)).join('\n'));
html = fill(html, '/*CONTENT*/', content.map(f => read('content/' + f)).join('\n'));
mkdirSync('public/app', { recursive: true });
writeFileSync('public/app/index.html', html);
console.log('app built:', style.length + app.length, 'app files,', content.length, 'content files');
