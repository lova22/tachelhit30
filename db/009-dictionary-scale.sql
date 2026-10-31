-- Dictionary at scale: theme, first letter, review flags, quality score, and a table of "same meaning" links.
ALTER TABLE dictionary_entries ADD COLUMN theme TEXT NOT NULL DEFAULT '';
ALTER TABLE dictionary_entries ADD COLUMN letter TEXT NOT NULL DEFAULT '';
ALTER TABLE dictionary_entries ADD COLUMN flags TEXT NOT NULL DEFAULT '';
ALTER TABLE dictionary_entries ADD COLUMN needs_review INTEGER NOT NULL DEFAULT 0;
ALTER TABLE dictionary_entries ADD COLUMN q INTEGER NOT NULL DEFAULT 0;
CREATE INDEX IF NOT EXISTS idx_dict_status_letter ON dictionary_entries(status, kind, letter, skel_latin);
CREATE INDEX IF NOT EXISTS idx_dict_status_theme ON dictionary_entries(status, theme, q);
CREATE INDEX IF NOT EXISTS idx_dict_review ON dictionary_entries(needs_review, status);
CREATE TABLE IF NOT EXISTS dictionary_links (a TEXT NOT NULL, b TEXT NOT NULL, rel TEXT NOT NULL DEFAULT 'syn', PRIMARY KEY (a, b, rel));
