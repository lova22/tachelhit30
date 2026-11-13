
## 2026-11-04: Free mode + naming
- FREE_MODE=true (app/src/core.js + functions/_lib/free-mode.js): all lessons/grammar/verbs open to every signed-in learner, all prices hidden (landing, FAQ, account, checkout, fr/ar home). Set both to false to bring plans and prices back (landing price sections and checkout code are kept, only switched off).
- Standard Amazigh level labels renamed "Academic A1–B2" -> "Standard A1–B2" (A1 is a beginner level, not advanced). Landing text no longer says "researchers" first.
- Legal pages (terms, refunds, privacy) untouched on purpose.
- fr/ar home pages: removed outdated "explanations in English for now".

## 2026-11-05 — Focus on Spoken Tashelhit; Academy and Bridge hidden
- Decision (owner): hide the Standard Amazigh Academy (sa1–sa4, grammar library, verb lab, certificates) and the Darija bridge (sd). Reason: no demand yet, would be a burden; focus on the tourist track and making Spoken Tashelhit more professional. Hidden, not deleted.
- Flag: `SHOW_ACADEMY=false` in `app/src/core.js` AND `src/site.config.mjs`. Content files (content/acad.js, content/bridge.js) untouched. Static pages (home fr/ar, courses, about) wrap Academy parts in `SHOW_ACADEMY`; meta/FAQ texts were rewritten (old wording is in git history). Restore: set both flags true, rebuild, and re-check fr/ar texts.
- Kept: Spoken Tashelhit (4 levels, 48 lessons), dictionary, free tools (alphabet, keyboard, converter, name tool). Services pages (tutoring, translation) and legal pages still mention Standard Amazigh/grammar library: left as is, to review.
- Everything stays free (FREE_MODE=true).
- D1 over-limit fixes (pending push): word pages cached 24 h, cheaper related-words query, sitemaps cached 24 h, robots.txt blocks AI-training crawlers (keeps Google/Bing). Cloudflare rate-limit rule (1 rule, 10 s window) is active. Re-check D1 metrics ~1 day after deploy.

## 2026-11-05 — Visuals and phrase cards
- 10 hand-built SVG illustrations (public/illus/t1–t10.svg, built by scripts/make-illus.py) in the site palette, one per Tourist Express lesson. Fixed colours (used as <img>).
- Landing section "Ten situations, ten phrases": picture, then the phrase in Tashelhit, then the meaning. Phrases are copied verbatim from the lessons (PCARDS in app/src/core.js). Tifinagh line shows only when the Tifinagh script toggle is on, because the course transcription is not IRCAM Latin.
- Optional Workers AI artwork: scripts/gen-images.mjs (needs CF_ACCOUNT_ID and CF_API_TOKEN set by the owner in his terminal). Rule: no text/Tifinagh inside images, no logos or known characters, review every image.
- Arabic writing rule: "تشلحيت" without the article (not "التشلحيت").

## 2026-11-09 — Flashcards, Pinterest, dictionary growth plan
- Lesson images: `LIMG` in app/src/core.js lists lessons that have an illustration (t1–t10 now). Shown in the lesson scene, review card and My words. Image per lesson, not per word. Extend `LIMG` when more images exist.
- Pinterest: Pin button on each landing phrase card (`pinUrl` in core.js). Pins are 1000x1500 PNGs in public/pins/ made by `node scripts/make-pins.mjs` (Playwright; phrases come from PCARDS). The media URL is https://azulamazigh.com/pins/<id>.png, so the pins must be deployed first. Pin text is English only.
- Dictionary plan (living doc "خطة تطوير قاموس تشلحيت والسيو"): 17,779 published words, 17,104 indexable, none has examples, word type, forms or audio. Biggest lever = reverse pages (Arabic/French/English word -> Amazigh), then examples and audio from native speakers.
- Reverse pages are built but OFF: `REVERSE_PAGES="0"` in wrangler.toml. To switch on: run db/012-dictionary-terms.sql, `node scripts/build-terms.mjs` then `--apply`, review the fr/ar page texts in functions/_lib/dict-i18n.js (keys rTitle, rDesc, rH1, rLead, rLabel), set REVERSE_PAGES="1". Routes: /dictionary/translate/<word>/, /fr/dictionnaire/traduction/<mot>/, /ar/qamus/tarjama/<كلمة>/. Sitemap parts terms-N.xml appear only when on.
- English word-page title now "<latin> (<tifinagh>) meaning: ..." to match real queries ("X meaning").
- Rule: the owner checks all English/French/Arabic/Amazigh sentences; Claude does not write language content for the dictionary.
- SEO audit 2026-11-09: pages indexed, canonical correct, http->https 301, PageSpeed mobile 100, sitemap 52,089 URLs accepted. 667 entries await review and 189 lack a language (kept noindex).
