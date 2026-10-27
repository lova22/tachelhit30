-- Translation requests (human translation by the site owner; no machine translation).
-- status: new -> quoted -> accepted -> in_progress -> delivered | declined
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
