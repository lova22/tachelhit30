// One place for the things that change when the domain or the offer changes.
// After buying the domain: set SITE_URL, rebuild, and update public/robots.txt (the Sitemap line).
export const SITE_URL = 'https://azulamazigh.com';
export const SITE_NAME = 'Azul Amazigh';
// Standard Amazigh Academy + Darija bridge: hidden for now. Set true here AND in app/src/core.js (SHOW_ACADEMY) to bring them back.
export const SHOW_ACADEMY = false;
export const CONTACT_EMAIL = 'rachidelaouad@gmail.com';

// Services switch on here when they are ready. A switched-off service is not shown in the menu and has no page.
export const FEATURES = { tutoring: true, translation: true, dictionary: true, phrases: false }; // dictionary and phrases: switch on after the first entries are published

export const NAV = [
  { key: 'courses', label: 'Courses', href: '/learn/', icon: 'book', match: ['/learn'] },
  { key: 'dictionary', label: 'Dictionary', href: '/dictionary/', icon: 'search', feature: 'dictionary', match: ['/dictionary'] },
  { key: 'conjugation', label: 'Conjugation', href: '/conjugation/', icon: 'book', match: ['/conjugation'] },
  { key: 'grammar', label: 'Grammar', href: '/grammar/', icon: 'book', match: ['/grammar'] },
  { key: 'tools', label: 'Free tools', href: '/tools/', icon: 'tools', match: ['/tools', '/phrases'] },
  { key: 'tutoring', label: 'Tutoring', href: '/tutoring/', icon: 'chat', feature: 'tutoring', match: ['/tutoring'] },
  { key: 'translation', label: 'Translation', href: '/translation/', icon: 'translate', feature: 'translation', match: ['/translation'] },
  { key: 'about', label: 'About', href: '/about/', icon: 'info', match: ['/about', '/contact'] },
];

// The Amazigh (zgh) pages are built but kept out of Google (noindex, no hreflang, no sitemap) until a native reviewer has approved the text.
// Switch on with ZGH_PUBLIC=1 in the Pages build variables AND the runtime variables (functions read env.ZGH_PUBLIC).
export const ZGH_PUBLIC = (typeof process !== 'undefined' && process.env && process.env.ZGH_PUBLIC === '1');
