// Turns the Spanish batches (db/dict-es/batch-*.json, {"<entry id>": "es meaning"}) into SQL files in db/dict-es/sql/.
// An entry is only filled when its es column is still empty, so a reviewed Spanish text is never overwritten.
// The search column gets the folded Spanish text too, so Spanish words are found by the dictionary search.
//   node scripts/build-es.mjs
//   npx wrangler d1 execute tachelhit30-db --remote --file=db/dict-es/sql/es-001.sql      (once per file)
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fold } from '../functions/_lib/dict.js';
const IN = 'db/dict-es', OUT = IN + '/sql';
mkdirSync(OUT, { recursive: true });
const lit = s => "'" + String(s).replace(/'/g, "''") + "'";
let total = 0;
for (const f of readdirSync(IN).filter(f => /^batch-\d+\.json$/.test(f)).sort()) {
  const d = JSON.parse(readFileSync(`${IN}/${f}`, 'utf8'));
  const lines = Object.entries(d).map(([id, es]) => {
    const t = String(es).trim();
    if (!/^\d+$/.test(id) || !t) throw new Error('bad row ' + id);
    total++;
    return `UPDATE dictionary_entries SET es = ${lit(t)}, search = search || ' ' || ${lit(fold(t))} WHERE id = ${id} AND es = '' AND status = 'published';`;
  });
  writeFileSync(`${OUT}/es-${f.match(/\d+/)[0]}.sql`, lines.join('\n') + '\n');
}
console.log(total, 'entries written to', OUT);
