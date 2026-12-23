// Lista de cidades do menu principal.
//
// Para incluir uma cidade nova, basta adicionar um item aqui:
// - guiaPublicado: true  -> o menu aponta para a página do guia da cidade
//   (/depilacao-a-laser-em-<slug>/, ou para `href` quando informado).
// - guiaPublicado: false -> o menu aponta para a página padrão
//   /cidades/<slug>/ ("O MeuLaserDay ainda não chegou a [Cidade]"),
//   gerada automaticamente a partir desta lista.

export interface CidadeMenu {
  nome: string;
  slug: string;
  guiaPublicado: boolean;
  /** Endereço da página do guia, quando difere do padrão da rota da cidade. */
  href?: string;
}

export const cidadesMenu: CidadeMenu[] = [
  { nome: 'Santos', slug: 'santos', guiaPublicado: true },
  { nome: 'Guarujá', slug: 'guaruja', guiaPublicado: true },
  { nome: 'Bertioga', slug: 'bertioga', guiaPublicado: true },
  { nome: 'São José dos Campos', slug: 'sao-jose-dos-campos', guiaPublicado: true },
];

export const hrefCidadeMenu = (cidade: CidadeMenu) =>
  cidade.guiaPublicado
    ? (cidade.href ?? `/depilacao-a-laser-em-${cidade.slug}/`)
    : `/cidades/${cidade.slug}/`;
