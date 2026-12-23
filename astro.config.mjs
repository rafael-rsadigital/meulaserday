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
    // Links curtos (/natalia/, /joanna/, /grazielle/) são páginas próprias
    // em src/pages/, com prévia og/twitter da clínica e redirecionamento
    // com UTM para a página da clínica. Não voltar para redirect daqui,
    // senão a prévia some.
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/laser-day-em-') &&
        !page.endsWith('/clinicas/') &&
        !page.endsWith('/guia/') &&
        !page.endsWith('/natalia/') &&
        !page.endsWith('/joanna/') &&
        !page.endsWith('/grazielle/') &&
        !page.endsWith('/bio/') &&
        !page.endsWith('/aceite/') &&
        !page.endsWith('/gerador-aceite/') &&
        !page.includes('/cidades/'),
    }),
  ],
});
