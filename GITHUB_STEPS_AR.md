# خطوات GitHub + Cloudflare D1 (بالترتيب)

## 1) رفع المشروع إلى GitHub
1. في github.com اضغط New repository: الاسم `tachelhit30`، اختر **Private**، لا تضف README.
2. فك ضغط الملف، ثم في الطرفية داخل المجلد:
```
git init
git add .
git commit -m "Initial skeleton"
git branch -M main
git remote add origin https://github.com/USERNAME/tachelhit30.git
git push -u origin main
```
(غيّر USERNAME باسم حسابك.)

## 2) قاعدة D1 (أُنشئت مسبقاً في حسابك: tachelhit30-db، والجداول جاهزة، والمعرّف مكتوب في wrangler.toml)
```
npm install
npx wrangler login
npm run db:create
```
انسخ `database_id` الظاهر والصقه في `wrangler.toml`، ثم:
```
npm run db:init:remote
```

## 3) ربط GitHub بـ Cloudflare Pages
1. Cloudflare Dashboard ← Workers & Pages ← Create ← Pages ← Connect to Git ← اختر `tachelhit30`.
2. Build command: `npm run build` — Output directory: `dist`.
3. بعد أول نشر: Settings ← Bindings ← Add ← **D1 database** ← Variable name: `DB` ← اختر `tachelhit30-db`.
4. أعد النشر ثم افتح `/api/health` ، يجب أن ترى `{"ok":true,"tracks":9}`.

## 4) بعدها
افتح Claude Code داخل المجلد واكتب: «اقرأ CLAUDE.md وابدأ بالخطوة 2 من Build order».
