-- Translated lessons and lesson tables of the conjugation manual (en / es / ar). The French text stays in conj_lessons / conj_lesson_tables.
-- Run once on the remote database, then db/conjugation-seed/005-lessons-i18n.sql.
CREATE TABLE IF NOT EXISTS conj_lesson_i18n (
  lesson_id INTEGER NOT NULL,
  lang TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',       -- draft | native_reviewed
  PRIMARY KEY (lesson_id, lang)
);
CREATE TABLE IF NOT EXISTS conj_lesson_tables_i18n (
  id TEXT NOT NULL,
  lang TEXT NOT NULL,
  data TEXT NOT NULL,                          -- same JSON as conj_lesson_tables.data, French words translated
  status TEXT NOT NULL DEFAULT 'draft',
  PRIMARY KEY (id, lang)
);
