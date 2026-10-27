-- People who asked for one-to-one lessons (waiting list now, before booking opens). Deleted on request.
CREATE TABLE IF NOT EXISTS tutoring_leads (
  email TEXT PRIMARY KEY,
  name TEXT NOT NULL DEFAULT '',
  goal TEXT NOT NULL DEFAULT '',
  level TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
