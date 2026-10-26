-- Phrases share the dictionary table and the same draft -> review -> published workflow.
ALTER TABLE dictionary_entries ADD COLUMN kind TEXT NOT NULL DEFAULT 'word';   -- 'word' | 'phrase'
ALTER TABLE dictionary_entries ADD COLUMN cat TEXT NOT NULL DEFAULT '';        -- phrase category (see PHRASE_CATS in functions/_lib/dict.js)
