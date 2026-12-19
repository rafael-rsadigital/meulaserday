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
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/clinicas/') &&
        !page.endsWith('/guia/') &&
        !page.endsWith('/laser-day-em-santos/nathaliadias/'),
    }),
  ],
});
