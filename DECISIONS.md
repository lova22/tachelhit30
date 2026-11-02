# DECISIONS — Tachelhit 30 (azulamazigh.com)

Read this first in every session. Owner: Rachid (Arabic speaker; answer in Arabic, concise). Update it whenever a decision is made.

## Reporting rule
Every progress report must end with a short **"Needs your review"** line listing anything not yet checked by a native speaker or by Rachid (see section 6).

## 1. Standing rules
- Secrets stay in Cloudflare. Never ask for or enter credentials. DNS, Cloudflare dashboard, email routing and `git push` are Rachid's actions.
- No invented content. No mention of any partnership ("لا تذكر أية شراكة").
- Do not rush results; show verified work (screenshots, builds, console checks).
- Deploy: files are written to `C:\Users\hp\Desktop\tachlhit\tachelhit30` by the assistant; Rachid runs `npm run build`, `git add -A`, `git commit`, `git push` (repo lova22/tachelhit30, main, auto-deploys on Cloudflare Pages).

## 2. Design (done, batch 1 + 2)
- One design system `src/styles/ds.css` shared by the Astro site and the app (calm indigo + Amazigh gold; light and dark; same top bar on every page).
- Learner area: left sidebar (Learn / Study tools / Account), "Continue learning" card, bottom tab bar on mobile.
- Still to do: admin pages (`/manage/*`), lesson/test screens polish, original SVG illustrations and picture cards for vocabulary, onboarding (3 short screens: why you learn, your level, daily goal).

## 3. Languages — DECISION (2026-11-02)
- Four languages: **English, French, Arabic, Amazigh (Tifinagh, code zgh)**.
- **Each language version explains in its own language.** The French site is fully French, the Arabic site fully Arabic, the Amazigh site fully Amazigh, the English site English. This includes the **lesson explanations**, not only marketing pages.
- URLs: English has no prefix; others under `/fr/`, `/ar/`, `/zgh/`. `hreflang` links every translated page to its siblings.
- **URL words are translated too** (map `SLUGS` in `src/i18n/index.mjs`): French `/fr/cours/`, `/fr/outils/`, `/fr/a-propos/`, `/fr/remboursements/`, `/fr/conditions/`, `/fr/confidentialite/`, `/fr/cours-particuliers/`, `/fr/traduction/`, `/fr/dictionnaire/`, tools `/fr/outils/{alphabet,clavier,convertisseur}/`. Arabic uses transliterated Latin words (`/ar/duroos/`, `/ar/adawat/`, `/ar/qamus/` ...) so links stay readable when shared. Old French URLs 301-redirect (`public/_redirects`). A new page = add it to `TRANSLATED` and `SLUGS`.
- A link to a page that is not yet translated falls back to the English page (no 404). The language switcher only shows languages that have the current page.
- Code: `src/i18n/index.mjs` (languages, TRANSLATED list), `src/i18n/ui.mjs` (header/footer strings), `src/i18n/tools.mjs` (tool pages), `src/views/*.astro` (shared templates).
- Order: French (biggest market in keyword data) → Arabic → Amazigh. Static pages first, then a native `/fr/` home page, then the course (the app) in each language.
- Lessons: there are **84 lessons**: 48 spoken (Tourist 10, Beginner 13, Intermediate 12, Advanced 13) + 36 Academy/bridge (sa1–sa4: 24, sd bridge: 12). Their French/Arabic/Amazigh versions are a large content job done after the marketing pages, in batches, each batch reviewed by Rachid.

## 4. SEO findings (from Rachid's keyword files, Oct 2026)
- Biggest market is French. FR monthly volumes: "alphabet tifinagh" and "tifinagh alphabet" 3600 (KD 16–24), "alphabet amazigh" 1300, "alphabet en tifinagh" 1300, "alphabet kabyle" 1300, "clavier amazigh" 590 (KD 16), "clavier tifinagh" 480 (KD 12), "écriture berbère" 590. US: "tifinagh alphabet" 1600, "tifinagh" 1600, "tamazight" 1900.
- Google Trends (worldwide, French-heavy): "amazigh"/"tamazight" top; translation queries dominate ("traduction amazigh"); rising: tifinagh +80%, tamazight language +100%, english to tamazight +50%, "dictionnaire français tamazight" breakout.
- Translation queries are mostly machine-translation intent: do not chase "traduction"; use dictionary + converter angle.
- Not yet measured: phrase queries ("how to say hello in Tashelhit"). Check with Search Console before writing phrase pages.
- Kabyle/Rif searchers find the alphabet page; be clear that the course teaches Tashelhit.
- Not done yet: OG images per page, blog/phrase pages, sitemap submission in Search Console (Rachid), Embeddable widget, name-in-Tifinagh generator.
- Rejected ideas from an external plan: Google Indexing API (only for jobs/live streams), Supabase (we use D1), "hybrid" output (Astro 5), AudioObject for assistants.

## 5. Status (2026-11-02, updated)
- Published/written: design system, landing, learner dashboard, sign-in screen, i18n core, logo → learner Home fix.
- **French static site complete** (home, courses, about, contact, refunds, terms, privacy, tutoring, translation, dictionary index, 3 tools + tools index) with French URLs.
- **Arabic static site complete** under `/ar/` (same 14 pages), right-to-left CSS block at the end of `ds.css`, Noto Sans Arabic font. Dictionary theme names are shown in French (no Arabic theme names exist yet).
- App (course) has an EN/Français switcher; Arabic not yet added there. App UI and the 84 lessons are still English.
- Not translated yet: dictionary entry/letter/theme pages (server-rendered in `functions/`), 404, app UI, lessons, admin pages (`/manage/*`, English only by design).
- Next: Amazigh (zgh) drafts, not live until native review → app UI (fr/ar) → lessons in batches; then admin pages, illustrations, onboarding, name generator.
- Rachid's side: deploy; delete old French files (see report); test Google sign-in; Email Routing contact@azulamazigh.com; www CNAME; Cal.com/Stripe; Turnstile keys; Resend; Search Console sitemap; monitor D1 reads.

## 6. Needs review (keep this list current)
- **Amazigh (zgh) interface text**: not written yet; must be reviewed by a native speaker before publishing.
- **French texts written by the assistant** (UI, tools, home, about, contact, refunds, tutoring, translation, dictionary): proofread.
- **French Terms of Use and Privacy Policy are a translation of the English legal text**: have them checked by someone qualified before relying on them. The site address in both languages was changed to https://azulamazigh.com (the old text said tachelhit30.pages.dev).
- **Arabic texts written by the assistant** (all `/ar/` pages, tool texts, letter hints): proofread by a native Arabic reader. Arabic Terms and Privacy are translations of the English legal text: have them checked by someone qualified.
- Arabic URL words (transliterated) are a choice: confirm or change.
- English columns of dictionaries 2–5 are machine translation; Tifinagh in dictionaries 3–5 is OCR/unverified; permissions for dictionaries 2–5 not confirmed (do not publish those entries until confirmed).
- Tifinagh name generator (when built): results must be checked by a native speaker; show a visible warning.
