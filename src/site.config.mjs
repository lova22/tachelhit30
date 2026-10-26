// One place for the things that change when the domain or the offer changes.
// After buying the domain: set SITE_URL, rebuild, and update public/robots.txt (the Sitemap line).
export const SITE_URL = 'https://tachelhit30.pages.dev';
export const SITE_NAME = 'Tachelhit 30';
export const CONTACT_EMAIL = 'rachidelaouad@gmail.com';

// Services switch on here when they are ready. A switched-off service is not shown in the menu and has no page.
export const FEATURES = { tutoring: false, translation: false, dictionary: false, phrases: false }; // dictionary and phrases: switch on after the first entries are published

export const NAV = [
  { label: 'Courses', href: '/learn/' },
  { label: 'Free tools', href: '/tools/' },
  { label: 'Tutoring', href: '/tutoring/', feature: 'tutoring' },
  { label: 'Translation', href: '/translation/', feature: 'translation' },
  { label: 'About', href: '/about/' },
];
