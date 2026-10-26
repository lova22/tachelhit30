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
- Do not copy text from the IRCAM grammar or "Awal Amazigh"; explanations are original, examples short, credit in About page.
  Partnership with Nasser Jbouja Amlir: sign a short written agreement before publishing Bridge content.
- Test app logic after any change: syntax check the built page and run a Playwright lesson walk-through.

## Audio (recordings by the content manager)
- The only back-office role is the **Content manager** (internal role id `teacher`, kept so saved browser state keeps working). Lesson editor: Record / Stop / play / Upload per phrase.
- `GET /api/audio` lists recorded keys; `GET /api/audio/<lessonId>_<phraseIndex>` streams one; `PUT` needs `Authorization: Bearer <ADMIN_TOKEN>`, audio only, max 2 MB. Stored in R2 bucket `tachelhit30-audio` (binding `AUDIO`).
- `ADMIN_TOKEN` is a Pages secret (`wrangler pages secret put ADMIN_TOKEN`), never committed. The admin key is typed once in the editor and kept in localStorage (`t30c_admkey`) on that device only. Phase 3 replaces it with the Better Auth admin role.
- Known limit: keys use the phrase position. Reordering or deleting phrases moves recordings. Next step: stable phrase ids.
- The Content manager area (and the "View as" switch) is only for emails in `ADMIN_EMAILS` (`wrangler.toml` [vars]), checked on the server by `GET /api/me`; the email must be verified. Everyone else only sees the learner app.
