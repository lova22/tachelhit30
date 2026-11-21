-- Translated section titles (run once on the remote database, before the translation seeds)
ALTER TABLE grammar_sections ADD COLUMN title_en TEXT NOT NULL DEFAULT '';
ALTER TABLE grammar_sections ADD COLUMN title_es TEXT NOT NULL DEFAULT '';
