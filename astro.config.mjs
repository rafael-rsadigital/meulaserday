// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.meulaserday.com.br',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
