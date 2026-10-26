-- People who asked to be told when paid plans open. Deleted with the account or on request.
CREATE TABLE IF NOT EXISTS waitlist (
  email TEXT PRIMARY KEY,
  plan TEXT,
  created_at INTEGER NOT NULL
);
