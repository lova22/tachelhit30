import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/site.config.mjs';
// The domain lives in src/site.config.mjs.
export default defineConfig({ site: SITE_URL, trailingSlash: 'ignore', integrations: [sitemap()] });
