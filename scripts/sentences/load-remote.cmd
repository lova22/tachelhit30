@echo off
rem Loads the example sentences of the grammar book ng into the remote D1. Run from the project folder after git pull.
call npx wrangler d1 execute tachelhit30-db --remote --yes --file=db/019-sentences.sql || goto :err
call npx wrangler d1 execute tachelhit30-db --remote --yes --file=db/sentences-seed/001-ng.sql || goto :err
call npx wrangler d1 execute tachelhit30-db --remote --command "SELECT source_book, kind, COUNT(*) n FROM sentences GROUP BY 1,2;"
goto :eof
:err
echo FAILED & exit /b 1
