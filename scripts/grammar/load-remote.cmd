@echo off
rem Loads the grammar translations into the REMOTE D1 database, in order. Run from the project folder: scripts\grammar\load-remote.cmd
rem Safe to run twice: 005-009 delete their own rows first; 010 only updates text.
rem 017 (ALTER TABLE) is already applied on the remote database.
setlocal
for %%F in (005-ng-en 006-ng-es 007-em-en 008-em-es 009-em-ar 010-ng-ar-proofread) do (
  echo === %%F
  call npx wrangler d1 execute tachelhit30-db --remote --yes --file=db/grammar-seed/%%F.sql
  if errorlevel 1 ( echo FAILED at %%F & exit /b 1 )
)
echo === check
call npx wrangler d1 execute tachelhit30-db --remote --command "SELECT book, lang, COUNT(*) n FROM grammar_blocks GROUP BY book, lang ORDER BY book, lang"
