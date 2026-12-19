// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.meulaserday.com.br',
  trailingSlash: 'always',
  // /clinicas/ e /guia/ eram redundantes: a lista vive na home e o conteúdo útil, em /tecnologias/.
  redirects: {
    '/clinicas/': '/#proximos',
    '/guia/': '/tecnologias/',
    // Rota antiga da Natalia, com h: mantém links já compartilhados e o
    // botão do Perfil da Empresa funcionando.
    '/laser-day-em-santos/nathaliadias/': '/laser-day-em-santos/nataliadias/',
    // Links curtos para bio do Instagram, com UTM de origem.
    '/natalia/':
      '/laser-day-em-santos/nataliadias/?utm_source=instagram&utm_medium=bio',
    '/joanna/':
      '/laser-day-em-guaruja/joannaestetica/?utm_source=instagram&utm_medium=bio',
    '/grazielle/':
      '/laser-day-em-guaruja/graziellediniz/?utm_source=instagram&utm_medium=bio',
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/clinicas/') &&
        !page.endsWith('/guia/') &&
        !page.endsWith('/laser-day-em-santos/nathaliadias/') &&
        !page.endsWith('/natalia/') &&
        !page.endsWith('/joanna/') &&
        !page.endsWith('/grazielle/'),
    }),
  ],
});
