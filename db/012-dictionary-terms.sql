-- Reverse lookup: an English, French or Arabic word -> the Amazigh entries that carry it as a meaning.
-- Filled by scripts/build-terms.mjs. Used only when the REVERSE_PAGES variable is "1".
CREATE TABLE IF NOT EXISTS dictionary_terms (
  lang TEXT NOT NULL,
  term TEXT NOT NULL,
  slug TEXT NOT NULL,
  PRIMARY KEY (lang, term, slug)
);
CREATE INDEX IF NOT EXISTS idx_terms_lookup ON dictionary_terms(lang, term);
