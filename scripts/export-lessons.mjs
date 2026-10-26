// Evaluates content/*.js and writes content/json/: tracks.json, grammar.json, verbs.json, lessons/<id>.json.
// content/*.js stays the source of truth for now; the JSON is generated and verified against it.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import vm from 'node:vm';

const files = ['content.js', 'acad.js', 'bridge.js'];
const src = files.map(f => readFileSync('content/' + f, 'utf8')).join('\n');
const ctx = vm.createContext({});
vm.runInContext(src + '\n;this.__out={TRACKS,LESSONS,GRAMMAR:typeof GRAMMAR==="undefined"?[]:GRAMMAR,VERBS:typeof VERBS==="undefined"?[]:VERBS};', ctx);
const { TRACKS, LESSONS, GRAMMAR, VERBS } = JSON.parse(JSON.stringify(ctx.__out));

const ids = LESSONS.map(l => l.id);
const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
if (dup.length) throw new Error('duplicate lesson ids: ' + dup.join(', '));
const trackIds = new Set(TRACKS.map(t => t.id));
for (const l of LESSONS) if (!trackIds.has(l.track)) throw new Error(`lesson ${l.id} has unknown track ${l.track}`);

const out = 'content/json';
rmSync(out, { recursive: true, force: true });
mkdirSync(out + '/lessons', { recursive: true });
const w = (p, v) => writeFileSync(`${out}/${p}`, JSON.stringify(v, null, 2) + '\n');
w('tracks.json', TRACKS);
w('grammar.json', GRAMMAR);
w('verbs.json', VERBS);
LESSONS.forEach((l, i) => w(`lessons/${l.id}.json`, { ...l, position: i + 1 }));
w('index.json', LESSONS.map((l, i) => ({ id: l.id, track: l.track, position: i + 1, title: l.title, free: !!l.free })));

// Round-trip check: reading the files back must reproduce the evaluated data exactly.
const back = LESSONS.map(l => { const { position, ...rest } = JSON.parse(readFileSync(`${out}/lessons/${l.id}.json`, 'utf8')); return rest; });
if (JSON.stringify(back) !== JSON.stringify(LESSONS)) throw new Error('round-trip mismatch');
console.log(`exported ${TRACKS.length} tracks, ${LESSONS.length} lessons, ${GRAMMAR.length} grammar, ${VERBS.length} verbs; round-trip OK`);
