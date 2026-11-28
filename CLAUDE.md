# Tachelhit 30: project brief for Claude Code

## What this is
Online course for foreigners to learn Tashelhit (Tachelhit, Morocco) and Standard Amazigh (IRCAM).
Two families of tracks:
- spoken (Peace Corps–based, 48 lessons): tourist, beg, int, adv
- academy (paid, Tifinagh + IRCAM grammar): sa1–sa4, plus `sd` (Bridge: Standard Amazigh explained in Arabic/Darija)

## Current state
- `app/app.src.html` is the page shell; the app lives in `app/src/` (`style.css`, `core.js` state+helpers, `ui.js` views, `lesson.js` lesson engine/test/review/checkout, `render.js` render+events). Vanilla JS, no libs, localStorage prefix `t30c_`. The JS files share one closure and are joined in that order by the build.
- `content/content.js`, `acad.js`, `bridge.js` hold all lessons (`LESSONS.push`, `TRACKS.push`).
- `npm run build:app` inlines css, app files and content into `public/app/index.html` (this file is generated, git-ignored).
- Payments, accounts and dashboards in the app are DEMO only (localStorage). Real ones are built here.

## Stack (decided)
Astro on Cloudflare Pages · Pages Functions in `functions/api/*` (Hono later if routes grow) · D1 binding `DB` ·
R2 for audio (later) · Better Auth for member login (NOT Cloudflare Access) · Stripe + PayPal via webhooks.

## Decisions
1. Lessons live as files in this repo (reviewed by git diff). D1 holds members, progress, subscriptions, certificates.
2. Access is decided on the server from `subscriptions`, never from the browser.
3. Free lessons: Tourist track + `free:true` ones (d1, d5, ...). Everything else needs a plan.
4. Public SEO pages are static Astro pages; the app lives under `/app/`.

## Build order
1. Deploy skeleton to Cloudflare Pages from GitHub, create D1, run `db/schema.sql`, check `/api/health`.
2. Split `app.src.html` into modules (css, engine, ui); export lessons to JSON; keep tests passing.
3. Better Auth (email + Google), wire `/api/progress`, sync localStorage -> D1 after login.
4. Stripe Checkout + PayPal, webhooks, `subscriptions` gating.
5. Public lesson pages for SEO, sitemap, audio on R2, teacher dashboard.

## Rules
- Never commit secrets. Use `wrangler pages secret put NAME` and `.dev.vars` (git-ignored).
- Never ask the owner to paste Stripe/PayPal keys in chat.
- Linguistic forms flagged REVIEW (header of `content/bridge.js`) need native-speaker approval before launch.
- IRCAM books (conjugation manual, La nouvelle grammaire de l'amazighe, Grammaire structurale: Le Nom): the owner holds IRCAM's permission to use them in full. They are shown as printed with a source line (book, page). Do not copy third-party books that are not covered by a permission; there, write original explanations with short examples and credit them in the About page.
- Test app logic after any change: syntax check the built page and run a Playwright lesson walk-through.

## Audio (recordings by the content manager)
- The only back-office role is the **Content manager** (internal role id `teacher`, kept so saved browser state keeps working). Lesson editor: Record / Stop / play / Upload per phrase.
- `GET /api/audio` lists recorded keys; `GET /api/audio/<lessonId>_<phraseId>` streams one (old `t1_0` position keys still read); `PUT` needs the content manager's signed-in session (verified email in `ADMIN_EMAILS`) or, for scripts, `Authorization: Bearer <ADMIN_TOKEN>`; audio only, max 2 MB. Stored in R2 bucket `tachelhit30-audio` (binding `AUDIO`).
- `ADMIN_TOKEN` is a Pages secret (`wrangler pages secret put ADMIN_TOKEN`), never committed. It is only a fallback for scripts; the editor no longer has an admin key field and nothing secret is kept in the browser.
- Phrase ids are stable (`pid` next to `vocab`; originals are p0, p1, ...; new phrases get n+random). Reordering or deleting phrases keeps each recording. `POST /api/audio/migrate` (Bearer ADMIN_TOKEN) copies old `t1_0` objects to `t1_p0`.
- The Content manager area (and the "View as" switch) is only for emails in `ADMIN_EMAILS` (`wrangler.toml` [vars]), checked on the server by `GET /api/me`; the email must be verified. Everyone else only sees the learner app.

## Paid content is served by the server (not shipped in the page)
- `content/*.js` stays the single source. `scripts/split-content.mjs` (run by `npm run build`) writes the PUBLIC data into the page (tracks, lesson titles and goals, the 9 `free:true` lessons in full, free grammar chapters and verbs) and the PRIVATE bodies into `functions/_lib/paid-content.js` (generated, committed as a fallback).
- `GET /api/lesson/<id>` (one paid lesson), `GET /api/lessons?track=<id>` (a whole track) and `GET /api/ref` (paid grammar rules/tables and verb forms): 401 no session, 403 plan does not cover it, 404 unknown or free. Admin = verified email in `ADMIN_EMAILS`.
- The app calls `hydrate()` after sign-in and after the access sync; lesson stubs have `loaded:false` and `nv` (phrase count). Use `nv(L)` for counts in lists.
- To change a lesson: edit `content/*.js`, run `npm run build`. Never put paid text into `app/src` or the public bundle.
- Security headers live in `public/_headers` (CSP keeps `unsafe-inline` until the inline script and styles move to files).

## Plans not open yet, legal pages, account data
- When signed in on the real site and no payment method is on (`/api/config` pay.stripe, pay.paypal and pay.demo all false), buy buttons open a "Coming soon" modal that posts the email to `POST /api/waitlist` (table `waitlist`, see `db/003-waitlist.sql`). Run it once on the remote D1.
- Static pages: `/about`, `/terms`, `/refunds`, `/contact`, `/privacy` (Astro, `src/pages`), linked from the footer. The refund terms (14 days one-time and yearly, monthly cancel any time) are defaults the owner must confirm.
- `GET /api/account/export` downloads the member's data as JSON. "Delete my account" calls Better Auth `POST /api/auth/delete-user` (password, or a session signed in within a day); `functions/_lib/auth.js` blocks it while a Stripe/PayPal Academy subscription is active and removes progress, cards, certificates, subscriptions and waitlist rows afterwards.

## Conjugation section (IRCAM "Manuel de conjugaison de l'amazighe")
- Data: `db/015-conjugation.sql` + `db/conjugation-seed/001..004` (generated by `scripts/build-conjugation-seed.py` from the extraction in `conjugation_extraction.zip`). 3,618 verbs, 30 type tables, 7 lessons. Run on remote D1 before deploy.
- Pages: `functions/_lib/conj.js`, routes `functions/{conjugation,fr/conjugaison,ar/tasrif,es/conjugacion,zgh/conjugation}/[[path]].js`, search `GET /api/conjugation/search`. Pages are `noindex` until the env var `CONJ_PUBLIC=1`.
- Book material is shown as printed; the only added text is the source line (IRCAM, title, page). Amazigh labels first, reader's language only as help. English/Spanish tense labels are our proposals (in `conj.js`), to be reviewed.

- Translation layer (conjugation lessons): the 7 intro lessons and 23 lesson tables exist in en / es / ar as OUR translation of the French text (draft, to be reviewed by a native speaker; shown with a note on the page). Sources in `scripts/conj/i18n/` (`{en,es,ar}_lessons.py`, `{en,es,ar}_tables.py` = 47 heads + 112 glosses index-aligned with `tables.fr.json`); `python3 scripts/conj/build-i18n.py` writes `db/018-conjugation-i18n.sql` (tables `conj_lesson_i18n`, `conj_lesson_tables_i18n`) and `db/conjugation-seed/005-lessons-i18n.sql`. Run 018 then 005 on the remote D1 before deploying `conj.js` (the page falls back to French if the tables are empty or missing). Tifinagh and printed examples are never changed.

## Grammar section (IRCAM "La nouvelle grammaire de l'amazighe" + El Moujahid "Grammaire structurale de l'amazighe: Le Nom")
- Data: `db/016-grammar.sql` + `db/grammar-seed/001..003` (generated by `scripts/grammar/` : `extract_ng.py` reads the PDFs with pdfplumber and converts the book's Tifinagh-IRCAM font (Latin-keyed glyphs) to Unicode Tifinagh; `parse_ng.py` / `parse_em.py` build sections and blocks; `build-seed.py` writes the SQL). Tables: `grammar_books`, `grammar_sections` (sid as printed, title_fr, title_ar), `grammar_blocks` (kind p|li|fn|tbl, lang of the edition).
- Pages: `functions/_lib/gram.js`, routes `functions/{grammar,fr/grammaire,ar/qawaid,es/gramatica,zgh/grammar}/[[path]].js`, search `GET /api/grammar/search`. Book `ng` = standard Amazigh (French text), `em` = tašəlḥiyt of Iġerm (the noun). Pages are `noindex` until the env var `GRAM_PUBLIC=1`.
- Five Tifinagh glyphs have no Unicode letter (spirant/labialised forms); they are drawn from the font outlines (`functions/_lib/gram-glyphs.js`, token `⟦g:name⟧`). The Arabic edition (translation series no. 30, 2014) is only used for the Arabic titles for now; its body text needs vision reading (corrupt text layer).
- Extraction quality: page layout is rebuilt from character positions; tables are detected by column gaps, so a few prose lines may appear as table rows. Needs a reader's pass before launch.

- Arabic edition (IRCAM translation no. 30, 2014): the PDF is images only, so text is OCR (tesseract `ara`, tessdata_best) in `db/grammar-seed/004-ng-ar-edition.sql` (blocks `lang='ar'`, book `ng`, one sid per chapter 0-9); Tifinagh words, tables and examples are image crops in `public/grammar-img/` (`ng-ar-*.webp`, page images `ng-ar-page-N.webp`). Routes `/<ch>/`, `/<ch>/fr/`, `/<ch>/ar/` (edition switch). OCR is NOT yet proofread: heading numbers are missing and some letters are wrong. Ruled paradigm tables of the French books are kind `rt` (rebuilt from the PDF cell grid). Bibliographies are section `bib`; front matter and abbreviations are section `0` of `ng`.
- Study aids: `/grammar/guide/` (reading paths) and `/grammar/glossary/` (`functions/_lib/gram-terms.js`, one language per page: the term in the reader's language only; add a language = add a key per term; Arabic terms are those printed in the Arabic edition, EN/ES are ours and need review). Dictionary word pages show a "Grammar of this word" card (`functions/_lib/dict-gram.js`). `CACHE_V` is 'v23'.

- Translation layer (grammar): section titles and block text exist per language (`title_en/es`, blocks with `lang`). Pipeline in `scripts/grammar/` (`i18n.py units|build`, `mk-i18n-dict.py`, dictionaries `scripts/grammar/i18n/book.lang.json`, TSV batches `em_*.tsv`). Seeds: `db/grammar-seed/005-ng-en.sql`, `006-ng-es.sql`, `007-em-en.sql`, `008-em-es.sql`, `009-em-ar.sql` (+ migration 017). Amazigh text, corpus texts and bibliography entries stay as printed. `ng` Arabic = official IRCAM edition; `em` Arabic, and all EN/ES, are our translations and need review (ask IRCAM whether their permission covers translation before going public). Pages without a translation show a French-only notice. Book index cards: two columns.

- Indexing rules (2026-11-28): a grammar/conjugation page is indexable only when it is in the language of its content and the content is final. `GRAM_PUBLIC` / `CONJ_PUBLIC` open the French originals; our draft translations (grammar en/es, Arabic of Le Nom, conjugation lessons en/es/ar) stay `noindex` until `TR_PUBLIC=1` (after native review); the Arabic OCR edition of `ng` until `AR_PUBLIC=1` (after proofreading). `gramIndexable()` in `gram.js` decides, `sitemap-grammar.xml` lists only indexable variants. Pages use `<header class="pagehead">` (grammar, dictionary) or `ui`-style `cj-hero` (conjugation); colours only from the site CSS variables; `.chips` already exists in `site.css`, new components use their own class names. `CACHE_V` is 'v26'.
