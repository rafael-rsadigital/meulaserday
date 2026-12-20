// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.meulaserday.com.br',
  trailingSlash: 'always',
  redirects: {
    '/clinicas/': '/#proximos',
    '/guia/': '/tecnologias/',
    // Rotas antigas de cidade/clínica: a página da cidade virou
    // /depilacao-a-laser-em-[cidade]/, foco só depilação.
    '/laser-day-em-santos/': '/depilacao-a-laser-em-santos/',
    '/laser-day-em-guaruja/': '/depilacao-a-laser-em-guaruja/',
    '/laser-day-em-santos/nataliadias/': '/depilacao-a-laser-em-santos/nataliadias/',
    '/laser-day-em-santos/nathaliadias/': '/depilacao-a-laser-em-santos/nataliadias/',
    '/laser-day-em-guaruja/graziellediniz/': '/depilacao-a-laser-em-guaruja/graziellediniz/',
    '/laser-day-em-guaruja/joannaestetica/': '/depilacao-a-laser-em-guaruja/joannaestetica/',
    // Links curtos para bio do Instagram, com UTM de origem.
    '/natalia/':
      '/depilacao-a-laser-em-santos/nataliadias/?utm_source=instagram&utm_medium=bio',
    '/joanna/':
      '/depilacao-a-laser-em-guaruja/joannaestetica/?utm_source=instagram&utm_medium=bio',
    '/grazielle/':
      '/depilacao-a-laser-em-guaruja/graziellediniz/?utm_source=instagram&utm_medium=bio',
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/laser-day-em-') &&
        !page.endsWith('/clinicas/') &&
        !page.endsWith('/guia/') &&
        !page.endsWith('/natalia/') &&
        !page.endsWith('/joanna/') &&
        !page.endsWith('/grazielle/'),
    }),
  ],
});
