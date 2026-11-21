@echo off
rem Loads the conjugation lesson translations (en/es/ar) into the remote D1. Run from the project folder, after git pull.
call npx wrangler d1 execute tachelhit30-db --remote --yes --file=db/018-conjugation-i18n.sql || goto :err
call npx wrangler d1 execute tachelhit30-db --remote --yes --file=db/conjugation-seed/005-lessons-i18n.sql || goto :err
call npx wrangler d1 execute tachelhit30-db --remote --command "SELECT lang, COUNT(*) n FROM conj_lesson_i18n GROUP BY lang; SELECT lang, COUNT(*) n FROM conj_lesson_tables_i18n GROUP BY lang;"
goto :eof
:err
echo FAILED & exit /b 1
