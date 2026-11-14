import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL, FEATURES, ZGH_PUBLIC } from './src/site.config.mjs';
// The domain lives in src/site.config.mjs.
// Left out of the sitemap: the internal entry template, the manager screen, and the dictionary search page until it is switched on.
const hidden = ['-entry-template', '/phrases-template', '/manage/'];
export default defineConfig({
  site: SITE_URL, trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !hidden.some(h => page.includes(h)) && (ZGH_PUBLIC || !page.includes('/zgh/')) && (FEATURES.dictionary || !page.includes('/dictionary')) && (FEATURES.phrases || !page.includes('/phrases')) && (FEATURES.tutoring || !page.includes('/tutoring')) && (FEATURES.translation || !page.includes('/translation')) })],
});
