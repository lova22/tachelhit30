// Builds the reverse-lookup table (English / French / Arabic word -> Amazigh entries) and writes SQL files to run on D1.
//   node scripts/build-terms.mjs                  reads entries from the live D1 through wrangler, writes db/terms/part-N.sql
//   node scripts/build-terms.mjs entries.json     reads a JSON array of {slug, fr, ar, en} instead (for tests)
// Then run:  node scripts/build-terms.mjs --apply   (executes db/012-dictionary-terms.sql and every part on the remote D1)
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { termsOf } from '../functions/_lib/dict-terms.js';

const DB = 'tachelhit30-db', OUT = 'db/terms';
const sh = c => execSync(c, { encoding: 'utf8', maxBuffer: 1 << 28 });
if (process.argv.includes('--apply')) {
  sh(`npx wrangler d1 execute ${DB} --remote --file=db/012-dictionary-terms.sql`);
  for (const f of readdirSync(OUT).filter(f => f.endsWith('.sql')).sort()) { console.log('applying', f); sh(`npx wrangler d1 execute ${DB} --remote --file=${OUT}/${f}`); }
  process.exit(0);
}
const arg = process.argv[2];
let rows;
if (arg && arg.endsWith('.json')) rows = JSON.parse(readFileSync(arg, 'utf8'));
else {
  // Only entries Google may index (all three languages, reviewed), the same rule as the sitemap.
  const q = "SELECT slug, fr, ar, en, es FROM dictionary_entries WHERE status='published' AND kind='word' AND fr!='' AND ar!='' AND en!='' AND needs_review=0";
  const j = JSON.parse(sh(`npx wrangler d1 execute ${DB} --remote --json --command "${q}"`));
  rows = j[0].results;
}
const lit = s => "'" + String(s).replace(/'/g, "''") + "'";
const tuples = [];
for (const r of rows) for (const lang of ['en', 'fr', 'ar', 'es']) for (const t of termsOf(lang, r[lang])) tuples.push(`(${lit(lang)},${lit(t)},${lit(r.slug)})`);
mkdirSync(OUT, { recursive: true });
const CH = 400; let n = 0;
for (let i = 0; i < tuples.length; i += CH) { n++; writeFileSync(`${OUT}/part-${String(n).padStart(3, '0')}.sql`, 'INSERT OR IGNORE INTO dictionary_terms (lang, term, slug) VALUES\n' + tuples.slice(i, i + CH).join(',\n') + ';\n'); }
console.log(rows.length, 'entries ->', tuples.length, 'term rows in', n, 'files in', OUT);
