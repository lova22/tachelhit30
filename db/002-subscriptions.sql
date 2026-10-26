-- Migration for databases created before the 'demo' provider and the (provider, provider_ref) unique key.
-- Only run while subscriptions is empty: it drops and recreates the table.
DROP TABLE IF EXISTS subscriptions;
CREATE TABLE subscriptions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  plan TEXT NOT NULL,               -- tourist | full | acad_month | acad_year
  provider TEXT NOT NULL CHECK (provider IN ('stripe','paypal','demo')),
  provider_ref TEXT,                -- stripe payment/subscription id, paypal order id, demo_<uuid>
  status TEXT NOT NULL CHECK (status IN ('active','past_due','canceled')),
  renews_at INTEGER,
  created_at INTEGER NOT NULL
);
CREATE INDEX idx_subs_user ON subscriptions(user_id, status);
CREATE UNIQUE INDEX idx_subs_provider_ref ON subscriptions(provider, provider_ref);
