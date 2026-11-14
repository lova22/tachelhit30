@echo off
echo ===== 1. LOCAL FILES =====
if exist db\013-dictionary-dialects.sql (echo [OK] migration file) else (echo [FAIL] migration file missing - apply the patch)
if exist functions\_lib\share.js (echo [OK] share.js) else (echo [FAIL] share.js missing)
if exist functions\_lib\dict-word-i18n.js (echo [OK] dict-word-i18n.js) else (echo [FAIL] dict-word-i18n.js missing)
findstr /C:"Please fill in the required fields" public\js\dict-community.js >nul && (echo [OK] report-box fix) || echo [FAIL] report-box fix missing
echo.
echo ===== 2. DATABASE COLUMNS (need dialects + has_audio) =====
call npx wrangler d1 execute tachelhit30-db --remote --command "SELECT name FROM pragma_table_info('dictionary_entries') WHERE name IN ('dialects','has_audio')"
echo.
echo ===== 3. GIT =====
git status --short
git log --oneline -2
echo.
echo ===== 4. LIVE SITE =====
curl -s https://azulamazigh.com/dictionary/l3fit/ -o _page.html
findstr /C:"dcard" _page.html >nul && (echo [OK] dialects section live) || echo [FAIL] dialects section not live
findstr /C:"class=\"share\"" _page.html >nul && (echo [OK] share buttons live) || echo [FAIL] share buttons not live
findstr /C:"Rachid El Aouad" _page.html >nul && (echo [OK] editor name live) || echo [FAIL] editor name not live
curl -s https://azulamazigh.com/js/dict-community.js | findstr /C:"Please fill in the required fields" >nul && (echo [OK] report script live) || echo [FAIL] report script not live
curl -s -o nul -w "about page: HTTP %%{http_code}\n" https://azulamazigh.com/about/
del _page.html
echo.
echo Done. Send me any [FAIL] lines.
pause
