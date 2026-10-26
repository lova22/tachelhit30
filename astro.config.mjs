import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// Replace with your real domain once you have one.
export default defineConfig({ site: 'https://tachelhit30.pages.dev', integrations: [sitemap()] });
