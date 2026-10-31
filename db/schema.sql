-- Tachelhit 30: D1 (SQLite) schema.
-- Better Auth creates its own user/session tables; our tables reference user_id as TEXT.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS tracks (
  id TEXT PRIMARY KEY,            -- tourist, beg, int, adv, sa1..sa4, sd
  name TEXT NOT NULL,
  family TEXT NOT NULL CHECK (family IN ('spoken','academy')),
  lang TEXT NOT NULL DEFAULT 'en',-- explanation language: en | ar
  position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS lessons (
  id TEXT PRIMARY KEY,            -- same ids as content/*.js (t1, b1, s1, d1...)
  track_id TEXT NOT NULL REFERENCES tracks(id),
  position INTEGER NOT NULL,
  title TEXT NOT NULL,
  is_free INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','review','published')),
  content_json TEXT                -- optional override edited from the teacher dashboard
);
CREATE INDEX IF NOT EXISTS idx_lessons_track ON lessons(track_id, position);

CREATE TABLE IF NOT EXISTS progress (
  user_id TEXT NOT NULL,
  lesson_id TEXT NOT NULL REFERENCES lessons(id),
  score INTEGER NOT NULL,
  completed_at INTEGER NOT NULL,   -- unix ms
  PRIMARY KEY (user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS cards (   -- spaced repetition (Leitner boxes)
  user_id TEXT NOT NULL,
  card_key TEXT NOT NULL,           -- lessonId:index
  box INTEGER NOT NULL DEFAULT 1,
  due_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, card_key)
);

CREATE TABLE IF NOT EXISTS subscriptions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  plan TEXT NOT NULL,               -- tourist | full | acad_month | acad_year
  provider TEXT NOT NULL CHECK (provider IN ('stripe','paypal','demo')),
  provider_ref TEXT,                -- stripe subscription id / paypal id
  status TEXT NOT NULL CHECK (status IN ('active','past_due','canceled')),
  renews_at INTEGER,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_subs_user ON subscriptions(user_id, status);
CREATE UNIQUE INDEX IF NOT EXISTS idx_subs_provider_ref ON subscriptions(provider, provider_ref);

CREATE TABLE IF NOT EXISTS payment_events (  -- idempotency for webhooks
  event_id TEXT PRIMARY KEY,
  provider TEXT NOT NULL,
  received_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS certificates (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  track_id TEXT NOT NULL REFERENCES tracks(id),
  score INTEGER NOT NULL,
  issued_at INTEGER NOT NULL
);

INSERT OR IGNORE INTO tracks (id,name,family,lang,position) VALUES
 ('tourist','Tourist Express','spoken','en',1),('beg','Beginner','spoken','en',2),
 ('int','Intermediate','spoken','en',3),('adv','Advanced','spoken','en',4),
 ('sa1','Standard I: Script and sound','academy','en',5),('sa2','Standard II: Noun and pronoun','academy','en',6),
 ('sa3','Standard III: The verb','academy','en',7),('sa4','Standard IV: The sentence','academy','en',8),
 ('sd','Bridge: Standard Amazigh through Darija','academy','ar',9);

-- Waitlist for plans that are not open yet (also in db/003-waitlist.sql)
CREATE TABLE IF NOT EXISTS waitlist (
  email TEXT PRIMARY KEY,
  plan TEXT,
  created_at INTEGER NOT NULL
);

-- member study state (see db/004-user-state.sql)
CREATE TABLE IF NOT EXISTS user_state (
  user_id TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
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
  kind TEXT NOT NULL DEFAULT 'word',   -- 'word' | 'phrase'
  cat TEXT NOT NULL DEFAULT '',        -- phrase category
  theme TEXT NOT NULL DEFAULT '',      -- theme key (politics, family...), see src/lib/dict-themes.json
  letter TEXT NOT NULL DEFAULT '',     -- first Latin letter, for the A-Z pages
  flags TEXT NOT NULL DEFAULT '',      -- notes from the source file (ocr, check, ...)
  needs_review INTEGER NOT NULL DEFAULT 0,
  q INTEGER NOT NULL DEFAULT 0,        -- completeness score 0-100
  etymology TEXT NOT NULL DEFAULT '',
  forms TEXT NOT NULL DEFAULT '',
  skel_latin TEXT NOT NULL DEFAULT '', -- normalised latin, for search
  search TEXT NOT NULL DEFAULT '',     -- normalised text of all fields, for search
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','review','published')),
  reviewed_by TEXT,
  reviewed_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_dict_status ON dictionary_entries(status, skel_latin);

CREATE TABLE IF NOT EXISTS tutoring_leads (
  email TEXT PRIMARY KEY,
  name TEXT NOT NULL DEFAULT '',
  goal TEXT NOT NULL DEFAULT '',
  level TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS translation_requests (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL,
  from_lang TEXT NOT NULL,
  to_lang TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'text',
  deadline TEXT NOT NULL DEFAULT '',
  purpose TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  file_key TEXT NOT NULL DEFAULT '',
  file_name TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new',
  quote TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  ip_hash TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_tr_status ON translation_requests(status, created_at);
CREATE INDEX IF NOT EXISTS idx_tr_ip ON translation_requests(ip_hash, created_at);

CREATE INDEX IF NOT EXISTS idx_dict_status_letter ON dictionary_entries(status, kind, letter, skel_latin);
CREATE INDEX IF NOT EXISTS idx_dict_status_theme ON dictionary_entries(status, theme, q);
CREATE INDEX IF NOT EXISTS idx_dict_review ON dictionary_entries(needs_review, status);
CREATE INDEX IF NOT EXISTS idx_dict_order ON dictionary_entries(status, kind, skel_latin, slug);
-- Words with the same meaning (for the "Same meaning" links on a word page).
CREATE TABLE IF NOT EXISTS dictionary_links (a TEXT NOT NULL, b TEXT NOT NULL, rel TEXT NOT NULL DEFAULT 'syn', PRIMARY KEY (a, b, rel));
-- "Suggest a word" and "Report a problem" from visitors; reviewed in /manage/feedback/.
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
