// Builds db/seed-dictionary-draft.sql: DRAFT dictionary entries taken from this course's own Academy word lists
// (tracks sa2-sa4 and the Arabic bridge). Nothing here is third-party dictionary text, and nothing is published:
// every row is a draft, the Tifinagh is a script conversion of the Latin form, and French is empty.
// The content manager completes and reviews each entry in /manage/dictionary/ before it can go public.
// Run:  node scripts/seed-dictionary.mjs
import { writeFileSync } from 'node:fs';
import { loadContent } from '../src/lib/content.mjs';
import { convert } from '../src/lib/tifconvert.js';
import { skel, slugOf, searchText } from '../functions/_lib/dict.js';

const { LESSONS } = loadContent();
const q = s => "'" + String(s).replace(/'/g, "''") + "'";
const seen = new Set(), slugs = new Set(), rows = [];
const now = Date.now();
for (const l of LESSONS) {
  if (!/^(sa[234]|sd)$/.test(l.track) || l.letters) continue;
  for (const v of l.vocab || []) {
    const latin = String(v[0] || '').trim();
    if (!latin || /[\s?!.,]/.test(latin) || latin.length < 2 || !/^\p{L}+$/u.test(latin)) continue;   // single words only
    const arabic = l.track === 'sd';
    const gloss = String(v[1] || ''), [main, ...rest] = gloss.split(' · ');
    const key = skel(latin) + '|' + main;
    if (seen.has(key)) continue; seen.add(key);
    const c = convert(latin);
    const tif = c.unknown.length ? '' : c.out;
    let slug = slugOf(latin), n = 1; while (slugs.has(slug)) { n++; slug = slugOf(latin) + '-' + n; } slugs.add(slug);
    const e = { latin, tif, fr: '', ar: arabic ? main : '', en: arabic ? '' : main };
    const note = [arabic ? (v[2] || '') : rest.join(' · ')].filter(Boolean).join(' ');
    rows.push(`INSERT OR IGNORE INTO dictionary_entries (slug, latin, tif, pos, fr, ar, en, note, examples, source, skel_latin, search, status, created_at, updated_at) VALUES (${q(slug)}, ${q(latin)}, ${q(tif)}, '', '', ${q(e.ar)}, ${q(e.en)}, ${q(note)}, '[]', ${q('lesson ' + l.id)}, ${q(skel(latin))}, ${q(searchText(e))}, 'draft', ${now}, ${now});`);
  }
}
writeFileSync('db/seed-dictionary-draft.sql', rows.join('\n') + '\n');
console.log(rows.length + ' draft entries written to db/seed-dictionary-draft.sql');
