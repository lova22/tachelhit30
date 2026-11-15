-- Conjugation section (source: IRCAM "Manuel de conjugaison de l'amazighe"). Everything here is imported from the book as is.
-- Nothing is published until status = 'native_reviewed' (or the owner turns publishing on). Source page is kept on every row.
-- Run once on the remote database BEFORE deploying code that reads it:
--   npx wrangler d1 execute tachelhit30-db --remote --file=db/015-conjugation.sql
-- then load the seed files in db/conjugation-seed/ in order (001, 002, ...).
CREATE TABLE IF NOT EXISTS conj_sources (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  publisher TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS conj_verb_types (
  type INTEGER PRIMARY KEY,            -- 1..31 as numbered in the book (31 = heterogeneous, no table)
  model_lemma TEXT NOT NULL DEFAULT '', -- model verb of the table (Tifinagh)
  printed_page INTEGER,
  pdf_page INTEGER,
  status TEXT NOT NULL DEFAULT 'extracted'
);
CREATE TABLE IF NOT EXISTS conj_forms (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type INTEGER NOT NULL,
  tense TEXT NOT NULL,                  -- aoriste | accompli | accompli_negatif | inaccompli | imperatif_simple | imperatif_intensif
  person TEXT NOT NULL,                 -- 1sg 2sg 3sg 1pl 2pl 3pl (imperative: sg | pl)
  gender TEXT NOT NULL,                 -- m | f | f_variant
  form TEXT NOT NULL,                   -- Tifinagh, exactly as printed
  pdf_page INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'extracted' -- extracted | image_transcribed | double_checked | native_reviewed
);
CREATE INDEX IF NOT EXISTS idx_conj_forms_type ON conj_forms(type, tense);
CREATE TABLE IF NOT EXISTS conj_verbs (
  id INTEGER PRIMARY KEY,
  lemma TEXT NOT NULL,                  -- Tifinagh, as in the book index
  variants TEXT NOT NULL DEFAULT '',    -- variant forms printed in brackets
  types TEXT NOT NULL DEFAULT '',       -- type numbers, comma separated
  printed_page INTEGER,
  pdf_page INTEGER,
  status TEXT NOT NULL DEFAULT 'extracted'
);
CREATE INDEX IF NOT EXISTS idx_conj_verbs_lemma ON conj_verbs(lemma);
-- One row per verb and language. The Amazigh verb (Tifinagh) and its type are stored once; each language only adds its translation.
-- Reverse lookups (French -> Amazigh, Arabic -> Amazigh, English -> ...) are built from this table, not stored separately.
CREATE TABLE IF NOT EXISTS conj_verb_gloss (
  verb_id INTEGER NOT NULL,
  lang TEXT NOT NULL,                   -- fr | ar | en | es ...
  sense INTEGER NOT NULL DEFAULT 1,     -- 1,2,3 as numbered in the book
  gloss TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'ircam', -- ircam (as printed in the book) | site (our own translation)
  status TEXT NOT NULL DEFAULT 'extracted', -- ar: corroborated | vision_read | vision_read_uncertain; fr: extracted | check; site: draft | native_reviewed
  PRIMARY KEY (verb_id, lang, sense, gloss)
);
CREATE INDEX IF NOT EXISTS idx_conj_gloss_lang ON conj_verb_gloss(lang, gloss);
CREATE TABLE IF NOT EXISTS conj_lessons (
  id INTEGER PRIMARY KEY,
  position INTEGER NOT NULL,
  title_fr TEXT NOT NULL,
  body_fr TEXT NOT NULL,
  printed_pages TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'extracted'
);
CREATE TABLE IF NOT EXISTS conj_lesson_tables (
  id TEXT PRIMARY KEY,
  printed_page INTEGER,
  title TEXT NOT NULL DEFAULT '',
  data TEXT NOT NULL,                   -- JSON: columns, rows, notes
  status TEXT NOT NULL DEFAULT 'checked_against_page'
);
CREATE TABLE IF NOT EXISTS conj_notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pdf_page INTEGER,
  note TEXT NOT NULL
);
INSERT OR IGNORE INTO conj_sources (id, title, publisher, note) VALUES
 (1, 'Manuel de conjugaison de l''amazighe', 'IRCAM (Institut Royal de la Culture Amazighe)', 'Published with the Institute''s permission for educational use. Keep the written permission on file. Credit shown on every page: IRCAM, title, page.');

-- Tense / theme names. The six names are fixed; French and Tifinagh names are those printed in the book (Tifinagh names appear for four of them, lessons 5-6).
-- Every other language only supplies the label (conj_term_i18n). Arabic terms confirmed by the owner on 2026-11-14.
CREATE TABLE IF NOT EXISTS conj_tenses (
  code TEXT PRIMARY KEY,
  position INTEGER NOT NULL,
  term_fr TEXT NOT NULL,
  term_tfng TEXT NOT NULL DEFAULT '',
  definition_lesson INTEGER              -- conj_lessons.id that defines it
);
INSERT OR IGNORE INTO conj_tenses (code, position, term_fr, term_tfng, definition_lesson) VALUES
 ('aoriste', 1, 'Aoriste', 'ⵓⵔⵎⵉⵔ', 5),
 ('accompli', 2, 'Accompli', 'ⵓⵙⵎⵉⴷ', 6),
 ('accompli_negatif', 3, 'Accompli négatif', 'ⵓⵙⵎⵉⴷ ⴰⵏⴰⴱⴰⵡ', 6),
 ('inaccompli', 4, 'Inaccompli', 'ⴰⵔⵓⵙⵎⵉⴷ', 6),
 ('imperatif_simple', 5, 'Impératif simple', '', 7),
 ('imperatif_intensif', 6, 'Impératif intensif', '', 7);
-- Labels of the blue tables by language: tenses, persons, number, gender. The Tifinagh forms inside the tables never change.
CREATE TABLE IF NOT EXISTS conj_term_i18n (
  key TEXT NOT NULL,                    -- aoriste, accompli, ..., singulier, pluriel, 1sg ... 3pl, masculin, feminin, personne
  lang TEXT NOT NULL,
  term TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'proposed', -- proposed | confirmed
  PRIMARY KEY (key, lang)
);
INSERT OR IGNORE INTO conj_term_i18n (key, lang, term, status) VALUES
 ('aoriste','fr','Aoriste','confirmed'),('accompli','fr','Accompli','confirmed'),('accompli_negatif','fr','Accompli négatif','confirmed'),
 ('inaccompli','fr','Inaccompli','confirmed'),('imperatif_simple','fr','Impératif simple','confirmed'),('imperatif_intensif','fr','Impératif intensif','confirmed'),
 ('aoriste','ar','الأوريز','confirmed'),('accompli','ar','التام','confirmed'),('accompli_negatif','ar','التام المنفي','confirmed'),
 ('inaccompli','ar','غير التام','confirmed'),('imperatif_simple','ar','الأمر البسيط','confirmed'),('imperatif_intensif','ar','الأمر المكثف','confirmed'),
 ('singulier','fr','Singulier','confirmed'),('pluriel','fr','Pluriel','confirmed'),('personne','fr','Personne','confirmed'),('masculin','fr','Masculin','confirmed'),('feminin','fr','Féminin','confirmed'),
 ('singulier','ar','المفرد','proposed'),('pluriel','ar','الجمع','proposed'),('personne','ar','الشخص','proposed'),('masculin','ar','المذكر','proposed'),('feminin','ar','المؤنث','proposed');

-- Amazigh (Tifinagh) labels are the primary labels; the user's language is only a help. All taken from the book (lesson 4, printed p.13; lessons 5-6 for the tenses).
-- Impératif simple / intensif have no Amazigh name in the book: left out until the owner supplies one.
INSERT OR IGNORE INTO conj_term_i18n (key, lang, term, status) VALUES
 ('personne','zgh','ⵓⴷⵎ','confirmed'),('masculin','zgh','ⴰⵎⴰⵢ','confirmed'),('feminin','zgh','ⵓⵏⵜⵉ','confirmed'),
 ('singulier','zgh','ⴰⵎⵢⵉⵡⵏ','confirmed'),('pluriel','zgh','ⴰⵎⴰⴳⵓⵜ','confirmed'),
 ('p1','zgh','ⵓⴷⵎ ⴰⵎⵣⵡⴰⵔⵓ','confirmed'),('p2','zgh','ⵓⴷⵎ ⵡⵉⵙ ⵙⵉⵏ','confirmed'),('p3','zgh','ⵓⴷⵎ ⵡⵉⵙ ⴽⵕⴰⴹ','confirmed'),
 ('aoriste','zgh','ⵓⵔⵎⵉⵔ','confirmed'),('accompli','zgh','ⵓⵙⵎⵉⴷ','confirmed'),('accompli_negatif','zgh','ⵓⵙⵎⵉⴷ ⴰⵏⴰⴱⴰⵡ','confirmed'),('inaccompli','zgh','ⴰⵔⵓⵙⵎⵉⴷ','confirmed');
