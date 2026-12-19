// Fonte única de dados das clínicas do guia.
// Para cadastrar uma clínica nova, adicione um item em `clinicas`:
// o card, o diretório, a página da cidade, a landing page e o schema
// são gerados a partir desta ficha. Campos sem dado confirmado ficam
// vazios (null) e a página mostra "consultar pelo WhatsApp".

export interface FaqItem {
  pergunta: string;
  resposta: string;
}

export interface MidiaClinica {
  src: string;
  alt: string;
  largura: number;
  altura: number;
  legenda: string;
  /** Post/reel original no Instagram da clínica, quando a mídia veio de lá. */
  instagramUrl?: string;
}

export interface VideoClinica {
  titulo: string;
  descricao: string;
  /** Capa local; o vídeo em si abre no Instagram. */
  poster: string;
  posterAlt: string;
  posterLargura: number;
  posterAltura: number;
  instagramUrl: string;
}

export interface Clinica {
  /** Slug da landing page: /laser-day-em-<cidadeSlug>/<slug>/ */
  slug: string;
  nome: string;
  /** Nome anterior da empresa, para continuidade da entidade no schema. */
  nomeAnterior?: string;
  profissional: string;
  cidade: string;
  cidadeSlug: string;
  estado: string;
  bairro: string;
  endereco: string;
  cep: string;
  geo: { latitude: number; longitude: number };
  whatsapp: string; // só dígitos, com DDI e DDD
  whatsappExibicao: string;
  instagram: string;
  instagramUrl: string;
  foto: string;
  fotoAlt: string;
  fotoLargura: number;
  fotoAltura: number;
  /** Foto principal da landing page (profissional/equipamento). */
  fotoDestaque: MidiaClinica;
  formacao: string;
  equipamento: string;
  /** Serviços reais divulgados pela clínica (bio do Instagram). */
  servicos: string[];
  galeria: MidiaClinica[];
  videos: VideoClinica[];
  sobre: string[];
  /** Preencha só com data confirmada pela clínica. */
  proximaData: string | null;
  /** Preencha só com áreas confirmadas pela clínica. */
  areas: string[] | null;
  /** Preencha só com valores confirmados pela clínica. */
  valores: string | null;
  mapaEmbedUrl: string;
  faq: FaqItem[];
}

export const clinicas: Clinica[] = [
  {
    slug: 'nathaliadias',
    nome: 'Natalia Dias Estética e Saúde',
    nomeAnterior: 'Natália Dias Esteticista',
    profissional: 'Natália Dias',
    cidade: 'Santos',
    cidadeSlug: 'santos',
    estado: 'SP',
    bairro: 'Campo Grande',
    endereco: 'Rua Espírito Santo, 35',
    cep: '11075-390',
    geo: { latitude: -23.95615477853069, longitude: -46.33567412465792 },
    whatsapp: '5513974249589',
    whatsappExibicao: '(13) 97424-9589',
    instagram: '@nataliadias.esteticista',
    instagramUrl: 'https://www.instagram.com/nataliadias.esteticista/',
    foto: '/assets/images/clinicas/nathaliadias/nathalia-dias.jpg',
    fotoAlt: 'Natália Dias, esteticista em Santos',
    fotoLargura: 540,
    fotoAltura: 960,
    fotoDestaque: {
      src: '/assets/images/clinicas/nathaliadias/depilacao-laser-acrus-natalia-dias-santos.jpg',
      alt: 'Natália Dias ao lado do equipamento de depilação a laser Ácrus da HTM, em Santos',
      largura: 1080,
      altura: 1350,
      legenda: 'Natália Dias com o equipamento Ácrus, da HTM, usado no Laser Day em Santos.',
      instagramUrl: 'https://www.instagram.com/p/DfpVCu2jqk-/',
    },
    formacao: 'Estética e Cosmética desde 2020 (Faculdade São Judas, Campus Unimonte)',
    equipamento: 'Ácrus, da HTM',
    servicos: [
      'Depilação a laser',
      'Drenagem linfática',
      'Limpeza de pele',
      'Lipedema',
      'Gordura localizada',
      'Flacidez',
      'Acne',
    ],
    galeria: [
      {
        src: '/assets/images/clinicas/nathaliadias/depilacao-laser-acrus-natalia-dias-santos.jpg',
        alt: 'Natália Dias segurando a ponteira do laser Ácrus da HTM no Laser Day em Santos',
        largura: 1080,
        altura: 1350,
        legenda: 'Depilação a laser com o Ácrus, da HTM. Veja o post completo no Instagram.',
        instagramUrl: 'https://www.instagram.com/p/DfpVCu2jqk-/',
      },
      {
        src: '/assets/images/clinicas/nathaliadias/equipamento-acrus-htm-laser-day-santos.jpg',
        alt: 'Equipamento de depilação a laser Ácrus da HTM usado no Laser Day da Natália Dias em Santos',
        largura: 640,
        altura: 432,
        legenda: 'O equipamento Ácrus, da HTM, em um Laser Day da clínica. Assista ao reel no Instagram.',
        instagramUrl: 'https://www.instagram.com/reel/De2eUwNB83A/',
      },
      {
        src: '/assets/images/clinicas/nathaliadias/limpeza-de-pele-natalia-dias-santos.jpg',
        alt: 'Natália Dias apresentando a limpeza de pele personalizada em Santos',
        largura: 1080,
        altura: 1350,
        legenda: 'Limpeza de pele personalizada, outro atendimento da clínica em Santos.',
        instagramUrl: 'https://www.instagram.com/p/Dcv7ywzjkc3/',
      },
      {
        src: '/assets/images/clinicas/nathaliadias/cuidado-personalizado-pele-natalia-dias-santos.jpg',
        alt: 'Feedback de cliente sobre limpeza de pele publicado no Instagram da Natália Dias',
        largura: 1080,
        altura: 1440,
        legenda: 'Feedback de cliente publicado pela própria clínica no Instagram.',
        instagramUrl: 'https://www.instagram.com/p/DdaHWO0OWat/',
      },
    ],
    videos: [
      {
        titulo: 'Como foi um Laser Day na clínica',
        descricao:
          'Registro em vídeo de um dia de Laser Day com a Natália Dias em Santos, publicado no Instagram dela. Toque para assistir.',
        poster: '/assets/images/clinicas/nathaliadias/equipamento-acrus-htm-laser-day-santos.jpg',
        posterAlt: 'Equipamento Ácrus da HTM em um Laser Day em Santos',
        posterLargura: 640,
        posterAltura: 432,
        instagramUrl: 'https://www.instagram.com/reel/De2eUwNB83A/',
      },
    ],
    sobre: [
      'Natália Dias reside em Santos e é formada em Estética e Cosmética desde 2020 pela Faculdade São Judas, Campus Unimonte.',
      'No bairro Campo Grande, realiza o Laser Day de depilação a laser com o equipamento Ácrus, da HTM, com avaliação individual da pele antes da sessão. Além do laser, atende com drenagem linfática, limpeza de pele e cuidados voltados a lipedema, gordura localizada, flacidez e acne, como divulga no perfil dela.',
    ],
    proximaData: null,
    areas: null,
    valores: null,
    mapaEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3646.1211772072147!2d-46.33567412465792!3d-23.95615477853069!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce032a8b5eac59%3A0x7b6a66f386e91e09!2sNat%C3%A1lia%20Dias%20Esteticista!5e0!3m2!1spt-BR!2sbr!4v1795032109300!5m2!1spt-BR!2sbr',
    faq: [
      {
        pergunta: 'Onde fica a clínica de depilação a laser?',
        resposta:
          'A clínica fica na Rua Espírito Santo, 35, no bairro Campo Grande, em Santos – SP, CEP 11075-390.',
      },
      {
        pergunta: 'Quanto custa a depilação a laser em Santos?',
        resposta:
          'O valor depende da área escolhida e das condições do Laser Day. A Natália informa áreas, valores e formas de pagamento pelo WhatsApp (13) 97424-9589, antes do agendamento.',
      },
      {
        pergunta: 'Quando é o próximo Laser Day?',
        resposta:
          'O Laser Day acontece em datas programadas, com horários agendados. Consulte a próxima data e a disponibilidade pelo WhatsApp (13) 97424-9589.',
      },
      {
        pergunta: 'Como funciona a depilação a laser?',
        resposta:
          'A luz do laser é direcionada ao pelo para atingir sua estrutura e reduzir progressivamente o crescimento. O equipamento e os parâmetros precisam ser definidos pela profissional após avaliar a pele, os pelos e a área.',
      },
      {
        pergunta: 'Depilação a laser dói?',
        resposta:
          'A sensação varia conforme a área e a sensibilidade de cada pessoa. É comum perceber aquecimento ou pequenos beliscões. A profissional orienta o preparo e o procedimento adequado para cada caso.',
      },
      {
        pergunta: 'Quantas sessões são necessárias?',
        resposta:
          'Não existe um número igual para todo mundo. A quantidade depende da área, do ciclo de crescimento dos pelos, da espessura, do tom de pele e da resposta individual ao tratamento.',
      },
      {
        pergunta: 'Quais áreas podem ser tratadas?',
        resposta:
          'As áreas atendidas e as condições do Laser Day são informadas diretamente pela clínica. Fale com a Natália para consultar as opções disponíveis em Santos.',
      },
      {
        pergunta: 'Como devo me preparar para a sessão?',
        resposta:
          'A clínica pode orientar a evitar métodos que retirem o pelo pela raiz, proteger a pele do sol e informar medicamentos, produtos e condições de pele. Siga as recomendações recebidas no agendamento.',
      },
      {
        pergunta: 'A depilação a laser é indicada para todos os tipos de pele?',
        resposta:
          'Depende da avaliação. No Laser Day da Natália, o equipamento é o Ácrus, da HTM, e o tratamento é ajustado às características de cada pele, incluindo a possibilidade de atender peles negras e fototipos mais altos quando a avaliação indica. A profissional analisa pele, pelos, região e histórico antes de iniciar.',
      },
      {
        pergunta: 'Como agendar em Santos?',
        resposta:
          'Envie uma mensagem pelo WhatsApp (13) 97424-9589 e informe que veio pelo Meu Laser Day. A clínica confirma áreas, valores, datas e disponibilidade.',
      },
      {
        pergunta: 'Quem é Natália Dias?',
        resposta:
          'Natália Dias reside em Santos e é formada em Estética e Cosmética desde 2020 pela Faculdade São Judas, Campus Unimonte. Na clínica, realiza atendimentos de depilação a laser entre outros procedimentos estéticos.',
      },
    ],
  },
];

export interface Cidade {
  slug: string;
  nome: string;
  estado: string;
  bairros: string[];
}

export const cidades: Cidade[] = Array.from(
  new Map(
    clinicas.map((c) => [
      c.cidadeSlug,
      {
        slug: c.cidadeSlug,
        nome: c.cidade,
        estado: c.estado,
        bairros: Array.from(
          new Set(clinicas.filter((x) => x.cidadeSlug === c.cidadeSlug).map((x) => x.bairro)),
        ),
      },
    ]),
  ).values(),
);

export const clinicasDaCidade = (cidadeSlug: string) =>
  clinicas.filter((c) => c.cidadeSlug === cidadeSlug);

export const urlCidade = (cidadeSlug: string) => `/laser-day-em-${cidadeSlug}/`;
export const urlClinica = (c: Clinica) => `/laser-day-em-${c.cidadeSlug}/${c.slug}/`;

export const whatsappLink = (numero: string, mensagem: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

export const whatsappClinica = (c: Clinica) =>
  whatsappLink(
    c.whatsapp,
    `Olá! Vim pelo site Meu Laser Day e quero consultar a próxima data, as áreas e os valores do Laser Day de depilação a laser da ${c.nome} em ${c.cidade}.`,
  );

/** WhatsApp do Meu Laser Day / Áurea Laser (cadastro e interesse por cidade). */
export const WHATSAPP_GUIA = '5513936182924';
export const WHATSAPP_GUIA_EXIBICAO = '(13) 93618-2924';
