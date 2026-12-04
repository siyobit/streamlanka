// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output — Cloudflare Pages serves the generated `dist/` folder directly.
export default defineConfig({
  site: 'https://streamlanka.com',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
