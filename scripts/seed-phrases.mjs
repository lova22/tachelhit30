// Builds db/seed-phrases-draft.sql: DRAFT phrases taken from the five FREE spoken-course lessons (t1, t2, t3, b1).
// These lessons are already public in the app, so no paid lesson text is copied out. Nothing is published, French and
// Arabic are empty, and Tifinagh is left empty (the course transcription is not IRCAM Latin). The content manager
// completes and reviews each phrase in /manage/dictionary/ before it can go public.
// Run:  node scripts/seed-phrases.mjs
import { writeFileSync } from 'node:fs';
import { loadContent } from '../src/lib/content.mjs';
import { skel, slugOf, searchText } from '../functions/_lib/dict.js';
const CAT = { t1: 'greetings', b1: 'greetings', t2: 'introductions', t3: 'understanding' };
const { LESSONS } = loadContent();
const q = s => "'" + String(s).replace(/'/g, "''") + "'";
const slugs = new Set(), seen = new Set(), rows = [], now = Date.now();
for (const l of LESSONS) {
  if (!CAT[l.id]) continue;
  for (const v of l.vocab || []) {
    const latin = String(v[0] || '').trim(); if (!latin) continue;
    const key = skel(latin) + '|' + v[1]; if (seen.has(key)) continue; seen.add(key);
    const [main, ...rest] = String(v[1] || '').split(' · ');
    const e = { latin, tif: '', fr: '', ar: '', en: main };
    let slug = 'p-' + slugOf(latin), n = 1; while (slugs.has(slug)) { n++; slug = 'p-' + slugOf(latin) + '-' + n; } slugs.add(slug);
    rows.push(`(${q(slug)}, ${q(latin)}, '', 'phrase', '', '', ${q(main)}, ${q(('Spoken Tashelhit, as taught in the course. ' + rest.join(' ')).trim())}, '[]', ${q('lesson ' + l.id)}, ${q(skel(latin))}, ${q(searchText(e))}, 'draft', ${now}, ${now}, 'phrase', ${q(CAT[l.id])})`);
  }
}
const cols = 'slug, latin, tif, pos, fr, ar, en, note, examples, source, skel_latin, search, status, created_at, updated_at, kind, cat';
writeFileSync('db/seed-phrases-draft.sql', `INSERT OR IGNORE INTO dictionary_entries (${cols}) VALUES\n` + rows.join(',\n') + ';\n');
console.log(rows.length + ' draft phrases written to db/seed-phrases-draft.sql');
