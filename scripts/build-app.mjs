// Assembles app/app.src.html (shell) + app/src/* + content/*.js into public/app/index.html
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { splitContent } from './split-content.mjs';
import { NAV, FEATURES } from '../src/site.config.mjs';
import { TRANSLATED, lp } from '../src/i18n/index.mjs';
const read = p => readFileSync(p, 'utf8');
const fill = (html, tag, text) => {
  if (html.split(tag).length !== 2) throw new Error(`placeholder ${tag} must appear once`);
  return html.replace(tag, () => text);
};
// Order matters: the app files share one closure and are joined in this order.
const style = ['../../src/styles/ds.css', 'style.css'];
const app = ['i18n.js', 'core.js', 'ui.js', 'lesson.js', 'render.js'];
const split = splitContent(); // public data for the bundle, paid bodies for the server
let html = read('app/app.src.html');
html = fill(html, '/*CSS*/', style.map(f => read('app/src/' + f)).join('\n'));
const siteNav = 'var SITE_NAV=' + JSON.stringify(NAV.filter(n => !n.feature || FEATURES[n.feature]).map(n => ({ label: n.label, href: n.href, icon: n.icon }))) + ';\n';
// The course code and the lesson data go in one cacheable, fingerprinted file instead of ~190 KB of inline script.
// UI dictionaries (app/i18n/<lang>.json): one small fingerprinted file per language, loaded only when that language is chosen.
const dictFiles = {};
for (const f of readdirSync('public/app')) if (/^i18n\.[a-z]+\.[0-9a-f]+\.js$/.test(f)) unlinkSync('public/app/' + f);
for (const lang of ['fr', 'ar', 'es']) {
  let d; try { d = JSON.parse(read(`app/i18n/${lang}.json`)); } catch (e) { continue; }
  // Lesson content (titles, dialogues, meanings, notes) lives in its own file so it can be reviewed lesson by lesson.
  try { Object.assign(d.s, JSON.parse(read(`app/i18n/lessons-${lang}.json`)).s); } catch (e) {}
  const pats = (d.p || []).map(([re, t]) => `[new RegExp(${JSON.stringify(re)}),${JSON.stringify(t)}]`).join(',');
  const js = `(window.T30I18N=window.T30I18N||{}).${lang}={s:${JSON.stringify(d.s || {})},p:[${pats}]};\n`;
  const h = createHash('sha256').update(js).digest('hex').slice(0, 10);
  mkdirSync('public/app', { recursive: true });
  writeFileSync(`public/app/i18n.${lang}.${h}.js`, js);
  dictFiles[lang] = `/app/i18n.${lang}.${h}.js`;
}
// Internal links of the app (menu, footer, legal notes) point to the page in the chosen language: /learn/ -> /fr/cours/.
const linkMap = {};
for (const l of ['fr', 'ar', 'es']) { linkMap[l] = {}; for (const p of TRANSLATED[l]) if (p !== '/') linkMap[l][p] = lp(l, p); }
const i18nFiles = 'var I18N_LINKS=' + JSON.stringify(linkMap) + ';\nvar I18N_FILES=' + JSON.stringify(dictFiles) + ';\n';
const code = split.publicJs + '\n;(function(){\n\'use strict\';\n' + siteNav + i18nFiles + app.map(f => read('app/src/' + f)).join('\n') + '\n})();\n';
const hash = createHash('sha256').update(code).digest('hex').slice(0, 10);
mkdirSync('public/app', { recursive: true });
for (const f of readdirSync('public/app')) if (/^app\.[0-9a-f]+\.js$/.test(f)) unlinkSync('public/app/' + f);
writeFileSync(`public/app/app.${hash}.js`, code);
html = fill(html, '<!--SCRIPT-->', `<script src="/app/app.${hash}.js" defer></script>`);
writeFileSync('public/app/index.html', html);
console.log('app built:', style.length + app.length, 'app files;', split.free, 'free lessons in the bundle,', split.paid, 'paid lessons kept on the server');
