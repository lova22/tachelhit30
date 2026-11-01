# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Astro 5 (static content pages) + a single-page vanilla-JS course app (app/src/*.js assembled by scripts/build-app.mjs into public/app) + Cloudflare Pages Functions, D1, R2, Better Auth. Delivered by git push to main.

## Users
Adults and teens who want to speak Tashelhit (Morocco) for travel, daily life or family, and students/researchers/diaspora who study Standard Amazigh (IRCAM, Tifinagh). The owner (Rachid) is an Arabic speaker. Long study sessions on phones and laptops; many are in bright daylight or at night.

## Product Purpose
Short spoken lessons with audio and spaced review (48 lessons, 4 levels), a Standard Amazigh Academy (36 lessons, Tifinagh, grammar library), a 17,000+ word dictionary, free Tifinagh tools, tutoring and translation services. Success: learners start, return daily, and finish levels.

## Positioning
Course content built on the Peace Corps Morocco Tashlheet Textbook (2011) and IRCAM's grammar (2008), with a Tifinagh-first dictionary and tools no generic language app offers.

## Capabilities and Constraints
UI language is English now; French, Arabic and Amazigh come later (design must tolerate RTL and long strings). Never mention partnerships. No invented content, testimonials or numbers. Secrets stay in Cloudflare. Pages: course app (landing, dashboard, lessons, review, certificates, account), tools (alphabet, keyboard, converter), dictionary (server-rendered, 17k entries), phrases, tutoring, translation, about, contact, legal pages, manage/* admin pages.

## Brand Commitments
Name "Tachelhit 30", logo mark ⵣ (yaz). Amazigh-inspired colours, calm enough for long study. Light and dark modes must both be designed, not inverted.

## Evidence on Hand
No testimonials, instructor photos, or user counts exist. Do not fabricate them.

## Product Principles
One system everywhere: the same header, menu, theme and components on every page. Learning first: calm, high-contrast, readable. Honest content. Accessible (AAA text contrast already enforced).

## Accessibility & Inclusion
Text contrast >= 7:1, keyboard and screen-reader support, RTL-ready for Arabic.
