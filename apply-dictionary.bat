@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"
echo === Tachelhit30 - applying dictionary to remote D1 (run ONCE) ===
call npx wrangler d1 execute tachelhit30-db --remote --yes --file=db\009-dictionary-scale.sql || goto :err
call npx wrangler d1 execute tachelhit30-db --remote --yes --file=db\010-dictionary-community.sql || goto :err
for %%f in (db\dict-import\import-*.sql) do (
  echo %%f
  call npx wrangler d1 execute tachelhit30-db --remote --yes --file=%%f || goto :err
)
for %%f in (db\dict-import\links-*.sql) do (
  echo %%f
  call npx wrangler d1 execute tachelhit30-db --remote --yes --file=%%f || goto :err
)
echo === DONE ===
goto :eof
:err
echo !!! FAILED - stop and send me the message above. Do not rerun 009/010 (ALTERs run once).
exit /b 1
