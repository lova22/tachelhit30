-- Lets the "more in this theme" query read 8 rows instead of scanning the whole table (D1 bills rows read).
CREATE INDEX IF NOT EXISTS idx_dict_theme ON dictionary_entries(theme, status, kind, id);
