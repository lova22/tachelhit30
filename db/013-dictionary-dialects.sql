-- Word page v2: dialect forms (JSON list) and a flag for the recorded pronunciation of the word (R2 key d<id>_w).
-- Run once on the remote database BEFORE deploying the code that reads them:
--   npx wrangler d1 execute tachelhit30-db --remote --file=db/013-dictionary-dialects.sql
ALTER TABLE dictionary_entries ADD COLUMN dialects TEXT NOT NULL DEFAULT '';
ALTER TABLE dictionary_entries ADD COLUMN has_audio INTEGER NOT NULL DEFAULT 0;
