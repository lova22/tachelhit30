-- Origin and forms fields, an index for "previous / next word", a tidy letter for the 5 odd entries,
-- and the table behind "Suggest a word" and "Report a problem".
ALTER TABLE dictionary_entries ADD COLUMN etymology TEXT NOT NULL DEFAULT '';
ALTER TABLE dictionary_entries ADD COLUMN forms TEXT NOT NULL DEFAULT '';
UPDATE dictionary_entries SET letter = '#' WHERE letter = 'ʷ';
CREATE INDEX IF NOT EXISTS idx_dict_order ON dictionary_entries(status, kind, skel_latin, slug);
CREATE TABLE IF NOT EXISTS dictionary_feedback (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('add','report')),
  slug TEXT NOT NULL DEFAULT '',
  word TEXT NOT NULL DEFAULT '',
  text TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','done','dismissed')),
  ip_hash TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_dictfb_status ON dictionary_feedback(status, created_at);
