-- Spanish (standard, worldwide) meanings for the dictionary. Run once on the remote D1 BEFORE deploying the code that reads it:
--   npx wrangler d1 execute tachelhit30-db --remote --file=db/014-dictionary-es.sql
ALTER TABLE dictionary_entries ADD COLUMN es TEXT NOT NULL DEFAULT '';
