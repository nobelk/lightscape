import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_ORIGIN || 'https://lightscape.photos',
  base: process.env.SITE_BASE ? process.env.SITE_BASE.replace(/\/$/, "") + "/" : "/",
});
