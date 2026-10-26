-- Amazigh dictionary (Standard Amazigh, Tifinagh-IRCAM, with French, Arabic and English).
-- status: draft -> review -> published. Only 'published' rows are ever shown to the public.
CREATE TABLE IF NOT EXISTS dictionary_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  latin TEXT NOT NULL DEFAULT '',     -- IRCAM Latin transcription
  tif TEXT NOT NULL DEFAULT '',       -- Tifinagh-IRCAM
  pos TEXT NOT NULL DEFAULT '',       -- part of speech: noun, verb, adjective, ...
  fr TEXT NOT NULL DEFAULT '',
  ar TEXT NOT NULL DEFAULT '',
  en TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  examples TEXT NOT NULL DEFAULT '[]', -- JSON: [{tif, latin, fr, ar, en}]
  source TEXT NOT NULL DEFAULT '',     -- where the draft came from (e.g. lesson n1); never third-party text
  skel_latin TEXT NOT NULL DEFAULT '', -- normalised latin, for search
  search TEXT NOT NULL DEFAULT '',     -- normalised text of all fields, for search
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','review','published')),
  reviewed_by TEXT,
  reviewed_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_dict_status ON dictionary_entries(status, skel_latin);
