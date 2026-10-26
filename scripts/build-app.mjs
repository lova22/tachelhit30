// Inlines content/*.js into app/app.src.html and writes public/app/index.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const src = readFileSync('app/app.src.html', 'utf8');
const files = ['content.js', 'acad.js', 'bridge.js'];
const js = files.map(f => readFileSync('content/' + f, 'utf8')).join('\n');
if (src.split('/*CONTENT*/').length !== 2) throw new Error('placeholder /*CONTENT*/ must appear once');
mkdirSync('public/app', { recursive: true });
writeFileSync('public/app/index.html', src.replace('/*CONTENT*/', () => js));
console.log('app built:', files.length, 'content files');
