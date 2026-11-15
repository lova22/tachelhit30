-- Grammar section. Books are imported as printed (IRCAM permission). Run once on the remote database:
--   npx wrangler d1 execute tachelhit30-db --remote -y --file=db/016-grammar.sql
-- then the seed files in db/grammar-seed/ in order.
CREATE TABLE IF NOT EXISTS grammar_books (
  id TEXT PRIMARY KEY,                 -- ng = La nouvelle grammaire de l'amazighe, em = Grammaire structurale (Le Nom)
  title TEXT NOT NULL,
  authors TEXT NOT NULL DEFAULT '',
  publisher TEXT NOT NULL DEFAULT '',
  year INTEGER,
  variety TEXT NOT NULL DEFAULT '',    -- 'standard' or the parler described
  position INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS grammar_sections (
  book TEXT NOT NULL,
  sid TEXT NOT NULL,                   -- section number as printed: 3, 3.1, 3.1.2
  parent TEXT NOT NULL DEFAULT '',
  level INTEGER NOT NULL,
  position INTEGER NOT NULL,
  printed_page INTEGER,
  title_fr TEXT NOT NULL DEFAULT '',
  title_ar TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (book, sid)
);
CREATE INDEX IF NOT EXISTS idx_gsec_pos ON grammar_sections(book, position);
CREATE TABLE IF NOT EXISTS grammar_blocks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  book TEXT NOT NULL,
  sid TEXT NOT NULL,
  lang TEXT NOT NULL DEFAULT 'fr',     -- language of the edition the block comes from (fr | ar)
  position INTEGER NOT NULL,
  kind TEXT NOT NULL,                  -- p | li | fn | tbl (body is JSON rows)
  body TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_gblk ON grammar_blocks(book, sid, lang, position);
