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
- Not done yet: per-page OG images (language cards exist), blog/phrase pages, sitemap submission in Search Console (Rachid), Embeddable widget, name-in-Tifinagh generator (done, see section 5).
- Rejected ideas from an external plan: Google Indexing API (only for jobs/live streams), Supabase (we use D1), "hybrid" output (Astro 5), AudioObject for assistants.

## 5. Status (2026-11-03, updated)
- **NEEDS REVIEW (all of it):** everything translated so far (French and Arabic static pages, dictionary pages, app UI batches 1–2, track names) was written by the assistant and has not been proofread by a native speaker. It is published on Rachid's decision (2026-11-03); proofreading is still open. See section 6.
- Published/written: design system, landing, learner dashboard, sign-in screen, i18n core, logo → learner Home fix.
- **French and Arabic static sites complete** (14 pages each + dictionary index + 3 tools), localized URLs, RTL block at the end of `ds.css`.
- **Dictionary entry/letter/theme pages and the "Suggest a word" form are localized** (en/fr/ar) in `functions/_lib/dict-*.js`; theme names have Arabic names (`ar` field in `src/lib/dict-themes.json`). Not verified live: D1 daily read limit was exceeded on 2026-11-02 (letter pages return 503 "unavailable" until midnight UTC or a Workers Paid plan). Cause not yet diagnosed (suspects: crawlers on the new pages, LIKE search scans). The index `idx_dict_status_letter` is in `db/schema.sql`; check that it exists in production.
- Travel track renamed: "Guide du Voyageur" (fr) / "دليل المسافر" (ar). English still says "Tourist Express" (candidate: "Traveller's Guide"). Level names: Débutant/Intermédiaire/Avancé, المبتدئ/المتوسط/المتقدم.
- **App UI translation engine** (`app/src/i18n.js`): the code keeps English text; `app/i18n/fr.json` and `ar.json` map exact English strings (`s`) and regex patterns (`p`, `$1` groups, `$t1` = translate group 1 recursively) to French/Arabic, applied to text nodes and aria-label/placeholder/title/alt by a MutationObserver. Language comes from `?lang=fr|ar` or `localStorage t30c_lang` (static pages set it on load). Audio is keyed by the Amazigh phrase (`/api/audio/<key>`), never by UI language, so recordings and the `manage` audio tools are shared by all languages. Batches done: 1 landing/pricing/FAQ, 2 sign-in, learner home, review, my words, certificates, account, grammar library labels, verb lab labels; 3 lesson screens (steps, exercises, results), tests, review, paywall/checkout/onboarding/delete-account modals, toasts. Lesson content itself (dialogues, vocabulary meanings, pattern/culture/mission text, lesson titles) is still English: that is the lesson phase, and the pattern `$t1` already translates a quoted meaning once its vocabulary entry exists.
- Remaining in the app: lesson titles/summaries and content (84 lessons), grammar chapter paragraphs, test/review screens, modals, toasts/errors, bridge course UI, admin (English by design).
- Guide du Voyageur lessons 1–10 + Beginner b1–b13 + Intermediate i1–i12 + Advanced a1–a13 + Academy s1–s24 (sa1–sa4) translated; the Darija bridge course (sd) stays Arabic by design (fr/ar) in `app/i18n/lessons-<lang>.json` — **needs Rachid's review** (tu/vous style, Arabic wording). Grammar library chapters g1–g9 (summaries, rules, tables, verb lab glosses) translated. Done: fr/ar dictionary URLs added to the dictionary sitemaps with hreflang alternates (en/fr/ar); localized OG cards public/icons/og-{en,fr,ar}.png (1200x630) wired in Base.astro (per-language, not per-page). Done: "Your name in Tifinagh" tool (/tools/name/, /fr/outils/prenom/, /ar/adawat/ismuk/) with copy and PNG download; name-spelling prep (ch→c, ou→u, é→e, v→f, p→b) is an approximation and needs native review. Also: leftover app strings (Which Amazigh explainer, keyboard page, verb lab note) translated. Mobile check (320/360/390px, en/fr/ar): no horizontal overflow on static pages, app landing, learner pages and lessons; fixed the app header on phones (CTA hidden under 560px). Dictionary server pages not tested on phone. Next: phrase pages after Search Console data.
- Not translated yet: 404, lessons, admin pages (`/manage/*`, English only by design).
- Next: app lesson screens → lessons in batches (fr then ar); Amazigh (zgh) drafts, not live until native review; then admin pages, illustrations, onboarding, name generator.
- Rachid's side: run the cmd block (delete old fr files, build, commit, push); verify deployment; Workers Paid or wait for D1 reset; test Google sign-in; www CNAME; Cal.com/Stripe; Turnstile keys; Resend; Search Console sitemap; monitor D1 reads.

- **Email Routing (Cloudflare) set up by Rachid, 2026-11-03:** noreply@, billing@, admin@, support@, hello@, contact@azulamazigh.com all forward to Rachid's Gmail (active); catch-all is Drop. This only RECEIVES mail. Sending (sign-in links, receipts) needs Resend with its own SPF/DKIM DNS records: still to verify.

## 6. Needs review (keep this list current)
- **Amazigh (zgh) interface text**: not written yet; must be reviewed by a native speaker before publishing.
- **French texts written by the assistant** (UI, tools, home, about, contact, refunds, tutoring, translation, dictionary): proofread.
- **French Terms of Use and Privacy Policy are a translation of the English legal text**: have them checked by someone qualified before relying on them. The site address in both languages was changed to https://azulamazigh.com (the old text said tachelhit30.pages.dev).
- **Arabic texts written by the assistant** (all `/ar/` pages, tool texts, letter hints): proofread by a native Arabic reader. Arabic Terms and Privacy are translations of the English legal text: have them checked by someone qualified.
- Arabic URL words (transliterated) are a choice: confirm or change.
- English columns of dictionaries 2–5 are machine translation; Tifinagh in dictionaries 3–5 is OCR/unverified; permissions for dictionaries 2–5 not confirmed (do not publish those entries until confirmed).
- Tifinagh name generator (when built): results must be checked by a native speaker; show a visible warning.
- **App UI translations (fr/ar)** in `app/i18n/*.json` and track names: proofread. Arabic grammar terms (المطلق / المنجَز / غير المنجَز for aorist / accompli / inaccompli) are the assistant's choice: have them checked against IRCAM's Arabic terminology.
