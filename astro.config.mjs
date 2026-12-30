import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://three-i-co.workers.dev',
  output: 'static',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});
