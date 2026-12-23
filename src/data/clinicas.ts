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
  /** Link de origem da mídia (ex.: site oficial), quando não é Instagram. */
  link?: string;
  linkRotulo?: string;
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

export interface TemaClinica {
  primaria: string;
  primariaEscura: string;
  secundaria: string;
  fundo: string;
  fundoAlt: string;
}

export interface Clinica {
  /**
   * Formato da página: 'onepage' = site onepage da clínica dentro do guia
   * (sem site próprio); 'perfil-guia' = perfil do guia comercial apontando
   * para o site oficial da clínica, sem competir com ele.
   */
  formatoPagina: 'onepage' | 'perfil-guia';
  /** Perfil do guia com o visual das onepages, mantendo links ao site oficial. */
  visualOnepage?: boolean;
  /** Logotipo oficial da clínica, quando houver arquivo com qualidade. */
  logo?: { src: string; alt: string; largura: number; altura: number; fundo?: string };
  /** Identidade visual da LP da profissional. */
  tema: TemaClinica;
  /** Subtítulo fixo da LP: benefício, bairro/cidade e diferencial, sem data. */
  subtitulo: string;
  /** Diferenciais reais, em linha curta abaixo do subtítulo. */
  diferenciais: string[];
  /** Texto rico de abertura da seção sobre a profissional. */
  sobreTitulo: string;
  /** Como a sessão acontece, em texto próprio da profissional. */
  sessaoIntro: string;
  sessaoPassos: { titulo: string; texto: string }[];
  /** Tecnologia/equipamento ou, sem aparelho confirmado, a avaliação. */
  tecnologiaTitulo: string;
  tecnologiaTexto: string[];
  /** Para quem é o atendimento e como os outros serviços entram. */
  atendimentoTexto: string[];
  /** Slug da landing page: /depilacao-a-laser-em-<cidadeSlug>/<slug>/ */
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
  geo?: { latitude: number; longitude: number };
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
  /** Cargo da profissional, para o schema da pessoa. */
  cargo: string;
  /** Null quando a clínica não divulga o aparelho: a LP não inventa. */
  equipamento: string | null;
  /** Tecnologia exibida nos cards e usada para relacionar clínicas em /tecnologias/. */
  tecnologia: string;
  tecnologiaSlug: string;
  /** Como a clínica atende o laser: data marcada, equipamento próprio ou a confirmar. */
  modelo: 'data-marcada' | 'equipamento-proprio' | 'consultar';
  /** Linha de disponibilidade do card (sem foto/logo fora da LP). */
  cardMeta: string;
  resumoCard?: string;
  siteOficial?: string;
  precosUrl?: string;
  horarios?: string;
  horariosSchema?: string[];
  avaliacoes?: {
    /** Link direto para avaliar no Google (g.page/.../review). */
    url?: string;
    nota: string;
    total: number;
    depoimentos: { autor: string; texto: string; foto?: string }[];
  };
  fotoEquipamento?: MidiaClinica;
  /** Linha de origem das fotos da galeria, quando difere do padrão. */
  galeriaDescricao?: string;
  /** H1 próprio da página, quando difere do padrão nome + bairro + cidade. */
  h1?: string;
  titulo?: string;
  descricao?: string;
  /** Serviços reais divulgados pela clínica (bio do Instagram). */
  servicos: string[];
  galeria: MidiaClinica[];
  videos: VideoClinica[];
  sobre: string[];
  /** Preencha só com data confirmada pela clínica (texto exibido). */
  proximaData: string | null;
  /** Mesma data em ISO (AAAA-MM-DD), para o schema de evento. */
  proximaDataISO?: string;
  /** Preencha só com áreas confirmadas pela clínica. */
  areas: string[] | null;
  /** Preencha só com valores confirmados pela clínica. */
  valores: string | null;
  mapaEmbedUrl: string;
  faq: FaqItem[];
}

export const clinicas: Clinica[] = [
  {
    formatoPagina: 'onepage',
    tema: { primaria: '#b84a12', primariaEscura: '#7c2d0e', secundaria: '#c98a1b', fundo: '#fff4e8', fundoAlt: '#fde8d7' },
    subtitulo:
      'Clínica de estética em Santos, no bairro Campo Grande, com drenagem linfática, limpeza de pele, depilação a laser e cuidados para lipedema, gordura localizada, flacidez e acne.',
    diferenciais: ['Avaliação antes da sessão', 'Ácrus, da HTM', 'Horário agendado'],
    sobreTitulo: 'Sobre a Natalia Dias',
    sessaoIntro:
      'Meu Laser Day é o dia que reservo para concentrar os atendimentos de depilação a laser aqui no Campo Grande. Você chega com horário marcado e a avaliação da pele e da área define o ajuste do aparelho. Nada de sessão igual para todo mundo: fototipo, espessura do pelo e histórico da sua pele entram na decisão.',
    sessaoPassos: [
      { titulo: 'Você reserva seu horário', texto: 'Me chama no WhatsApp, me conta a área que quer tratar e eu confirmo disponibilidade, valores e as orientações de preparo para o seu caso.' },
      { titulo: 'Avaliação da pele', texto: 'Antes da primeira sessão, olho pele, pelos e região. É essa avaliação que define se o laser é indicado para você e com quais parâmetros.' },
      { titulo: 'Sessão e acompanhamento', texto: 'Você faz a sessão no horário marcado e sai com as orientações de cuidado. Nas sessões seguintes, acompanho como sua pele respondeu e ajusto o que for preciso.' },
    ],
    tecnologiaTitulo: 'Ácrus, da HTM',
    tecnologiaTexto: [
      'Trabalho com o Ácrus, da HTM, equipamento de depilação a laser que permite ajustar o tratamento às características de cada pele, inclusive peles negras e fototipos mais altos, quando a avaliação indica.',
      'O laser age na estrutura do pelo e o crescimento vai diminuindo ao longo das sessões. Sensação e número de sessões variam de pessoa para pessoa, por isso não prometo resultado nem prazo: prometo avaliação séria e acompanhamento.',
    ],
    atendimentoTexto: [
      'Na clínica são realizados os procedimentos listados ao lado: depilação a laser, drenagem linfática, limpeza de pele e cuidados para lipedema, gordura localizada, flacidez e acne.',
      'Para saber qual procedimento é indicado para o seu caso, agende uma avaliação pelo WhatsApp.',
    ],
    slug: 'nataliadias',
    logo: {
      src: '/assets/images/clinicas/nathaliadias/logo-natalia-dias.png',
      alt: 'Natália Dias Estética e Saúde',
      largura: 662,
      altura: 372,
      fundo: '#f8ecec',
    },
    nome: 'Natalia Dias Estética e Saúde',
    h1: 'Natalia Dias Estética e Saúde',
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
      legenda: 'Com o Ácrus, da HTM.',
      instagramUrl: 'https://www.instagram.com/p/DfpVCu2jqk-/',
    },
    formacao: 'Estética e Cosmética desde 2020 (Faculdade São Judas, Campus Unimonte)',
    cargo: 'Esteticista',
    equipamento: 'Ácrus, da HTM',
    tecnologia: 'Ácrus (HTM)',
    tecnologiaSlug: 'acrus-htm',
    modelo: 'data-marcada',
    cardMeta: 'Próxima data: sexta-feira, 15 de janeiro de 2027',
    resumoCard:
      'Depilação a laser em Santos, no bairro Campo Grande.',
    avaliacoes: {
      url: 'https://g.page/r/CQke6YbzZmp7EBM/review',
      nota: '5,0',
      total: 23,
      depoimentos: [
        {
          autor: 'Luciana Brandi',
          texto: 'Excelente profissional, primeira vez que faço uma limpeza de pele tão completa, maravilhosa e sem dor, muito bom, recomendo.',
        },
        {
          autor: 'Karla Vannuchi',
          texto: 'Depilação maravilhosa, meninas atenciosas, simplesmente amei! Super recomendo!',
        },
        {
          autor: 'Livia Reys',
          texto: 'Super recomendo! Atendimento maravilhoso e personalizado. Profissionais do melhor gabarito. Parabéns',
        },
        {
          autor: 'Francieli Gonçalves',
          texto: 'Esteticista atenciosa, ótima massagem, procedimentos muito bem feitos e ambiente agradável. Super indico',
        },
        {
          autor: 'Felipe Augusto da Silva Rodrigues',
          texto: 'Lugar excepcional! Ambiente estruturado, pronto pra propiciar uma experiência ímpar. Natália é uma profissional extremamente competente e disposta a proporcionar uma experiência muito acima da média, parabéns!',
        },
        {
          autor: 'Talita Nolasco',
          texto: 'A experiência foi maravilhosa, me senti renovada! A Naty é muito cuidadosa e atenta a detalhes. Recomendo!',
        },
        {
          autor: 'Iomara Rios',
          texto: 'A limpeza de pele tem feito toda a diferença para mim... E já fiz drenagem também e AMEI. Seu espaço é super aconchegante e cada detalhe especial. Amo de coração e não troco por nada',
        },
        {
          autor: 'Bruna Lucena',
          texto: 'Profissional muito competente, entende muito do que diz.. passa muita confiança do seu trabalho. Recomendo superrrrrr',
        },
      ],
    },
    fotoEquipamento: {
      src: '/assets/images/clinicas/nathaliadias/equipamento-acrus-htm-laser-day-santos.jpg',
      alt: 'Equipamento de depilação a laser Ácrus da HTM usado no Laser Day da Natália Dias em Santos',
      largura: 640,
      altura: 432,
      legenda: 'Ácrus, da HTM.',
      instagramUrl: 'https://www.instagram.com/reel/De2eUwNB83A/',
    },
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
        legenda: 'Depilação a laser com o Ácrus, da HTM.',
        instagramUrl: 'https://www.instagram.com/p/DfpVCu2jqk-/',
      },
      {
        src: '/assets/images/clinicas/nathaliadias/equipamento-acrus-htm-laser-day-santos.jpg',
        alt: 'Equipamento de depilação a laser Ácrus da HTM usado no Laser Day da Natália Dias em Santos',
        largura: 640,
        altura: 432,
        legenda: 'Ácrus, da HTM.',
        instagramUrl: 'https://www.instagram.com/reel/De2eUwNB83A/',
      },
      {
        src: '/assets/images/clinicas/nathaliadias/limpeza-de-pele-natalia-dias-santos.jpg',
        alt: 'Natália Dias apresentando a limpeza de pele personalizada em Santos',
        largura: 1080,
        altura: 1350,
        legenda: 'Limpeza de pele.',
        instagramUrl: 'https://www.instagram.com/p/Dcv7ywzjkc3/',
      },
      {
        src: '/assets/images/clinicas/nathaliadias/cuidado-personalizado-pele-natalia-dias-santos.jpg',
        alt: 'Feedback de cliente sobre limpeza de pele publicado no Instagram da Natália Dias',
        largura: 1080,
        altura: 1440,
        legenda: 'Retorno de cliente.',
        instagramUrl: 'https://www.instagram.com/p/DdaHWO0OWat/',
      },
    ],
    videos: [
      {
        titulo: 'Um dos meus Laser Days',
        descricao: 'Um dos meus dias de Laser Day.',
        poster: '/assets/images/clinicas/nathaliadias/equipamento-acrus-htm-laser-day-santos.jpg',
        posterAlt: 'Equipamento Ácrus da HTM em um Laser Day em Santos',
        posterLargura: 640,
        posterAltura: 432,
        instagramUrl: 'https://www.instagram.com/reel/De2eUwNB83A/',
      },
    ],
    sobre: [
      'Natalia Dias é formada em Estética e Cosmética desde 2020, pela Faculdade São Judas, Campus Unimonte. Sua clínica, a Natalia Dias Estética e Saúde, fica localizada no bairro Campo Grande, em Santos, e os atendimentos incluem depilação a laser, drenagem linfática, limpeza de pele e cuidados para lipedema, gordura localizada, flacidez e acne. O atendimento é com horário agendado.',
    ],
    proximaData: 'sexta-feira, 15 de janeiro de 2027',
    proximaDataISO: '2027-01-15',
    areas: null,
    valores: null,
    mapaEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3646.1211772072147!2d-46.33567412465792!3d-23.95615477853069!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce032a8b5eac59%3A0x7b6a66f386e91e09!2sNat%C3%A1lia%20Dias%20Esteticista!5e0!3m2!1spt-BR!2sbr!4v1795032109300!5m2!1spt-BR!2sbr',
    titulo: 'Natalia Dias Estética e Saúde em Santos | Depilação a laser',
    descricao:
      'Natalia Dias Estética e Saúde, clínica de estética em Santos, no Campo Grande, com Laser Day de depilação a laser, drenagem linfática e limpeza de pele.',
    faq: [
      {
        pergunta: 'Onde fica a clínica?',
        resposta:
          'Atendo na Rua Espírito Santo, 35, no bairro Campo Grande, em Santos – SP, CEP 11075-390.',
      },
      {
        pergunta: 'Quanto custa a depilação a laser em Santos?',
        resposta:
          'Depende da área. Eu te passo áreas, valores e pagamento pelo WhatsApp (13) 97424-9589, antes de você agendar.',
      },
      {
        pergunta: 'Quando é o próximo Laser Day?',
        resposta:
          'A data vigente fica no cartão de agendamento no topo desta página. Para garantir horário, me chama no WhatsApp (13) 97424-9589.',
      },
      {
        pergunta: 'Como funciona a depilação a laser?',
        resposta:
          'A luz do laser atinge a estrutura do pelo e o crescimento vai diminuindo ao longo das sessões. Eu defino aparelho e intensidade depois de avaliar sua pele.',
      },
      {
        pergunta: 'Depilação a laser dói?',
        resposta:
          'Depende da área e da sua sensibilidade. O comum é sentir o calor e uns beliscões rápidos. Eu te oriento antes.',
      },
      {
        pergunta: 'Quantas sessões são necessárias?',
        resposta:
          'Não tem número fixo. Muda com a área, a espessura do pelo, o tom de pele e como seu corpo responde.',
      },
      {
        pergunta: 'Quais áreas podem ser tratadas?',
        resposta:
          'Me pergunta no WhatsApp que eu te passo as áreas e as condições.',
      },
      {
        pergunta: 'Como devo me preparar para a sessão?',
        resposta:
          'Em geral: não arranque o pelo pela raiz nos dias antes, proteja a pele do sol e me conte se usa algum medicamento. Eu te passo as orientações certas no agendamento.',
      },
      {
        pergunta: 'A depilação a laser é indicada para todos os tipos de pele?',
        resposta:
          'Depende da minha avaliação. Uso o Ácrus, da HTM, e ajusto o tratamento a cada pele, inclusive peles negras e fototipos mais altos, quando a avaliação indica.',
      },
      {
        pergunta: 'Como agendar em Santos?',
        resposta:
          'Me chama no WhatsApp (13) 97424-9589. Eu confirmo data, áreas e valores.',
      },
      {
        pergunta: 'Quem é Natália Dias?',
        resposta:
          'Sou Natália Dias, moro em Santos e sou formada em Estética e Cosmética desde 2020, pela Faculdade São Judas, Campus Unimonte. Atendo no Campo Grande com depilação a laser e outros procedimentos de estética.',
      },
    ],
  },
  {
    formatoPagina: 'perfil-guia',
    visualOnepage: true,
    tema: { primaria: '#17624a', primariaEscura: '#0d3d2e', secundaria: '#b8862b', fundo: '#eef6f1', fundoAlt: '#dcefe3' },
    subtitulo:
      'Clínica de estética na Enseada, Guarujá: depilação a laser, drenagem linfática, limpeza de pele e terapias faciais, com avaliação sem custo e atendimento direto com Grazielle Diniz.',
    diferenciais: ['Avaliação sem custo', 'Ácrus HTM Triple Wave', '5,0 no Google · 67 avaliações'],
    sobreTitulo: 'Sobre mim',
    sessaoIntro:
      'Laser Day toda semana: com equipamento próprio na clínica, atendo depilação a laser de segunda a sábado, com horário agendado. Não é preciso esperar uma data de Laser Day: você agenda no dia que funciona para você. Começamos pela avaliação, sem custo, em que defino com você áreas, parâmetros e o caminho do tratamento.',
    sessaoPassos: [
      { titulo: 'Avaliação sem custo', texto: 'Conversamos sobre objetivo, pele e possibilidades. Eu te indico áreas e pacotes que fazem sentido, sem empurrar o que você não precisa.' },
      { titulo: 'Parâmetros para a sua pele', texto: 'Ajusto o Ácrus Triple Wave ao seu fototipo e às características da área. O resfriamento do aparelho ajuda no conforto durante a sessão.' },
      { titulo: 'Ciclos com reavaliação', texto: 'Trabalho em ciclos de 5 sessões, com reavaliação ao final de cada um. O tratamento completo costuma levar de 8 a 10 sessões, com intervalos de 30 a 45 dias.' },
    ],
    tecnologiaTitulo: 'Ácrus HTM Triple Wave',
    tecnologiaTexto: [
      'Uso o Ácrus HTM Triple Wave, equipamento de depilação a laser com resfriamento, que ajuda a tornar a sessão mais confortável.',
      'Ajusto os parâmetros ao fototipo e às características de cada pele. É por isso que a avaliação vem antes de qualquer pacote: é ela que diz como o tratamento deve ser conduzido no seu caso.',
    ],
    atendimentoTexto: [
      'Atendo axilas, virilha, rosto e buço, pernas, braços, costas, barba e tronco, com pacotes em ciclos de 5 sessões e valores publicados no meu site.',
      'Além do laser, trabalho com drenagem linfática premium e tradicional, limpeza de pele e terapias faciais. Muita cliente chega por um tratamento e continua comigo nos outros, porque o atendimento é direto comigo, do começo ao fim.',
    ],
    slug: 'graziellediniz',
    logo: {
      src: '/assets/images/clinicas/graziellediniz/logo-grazielle-diniz.png',
      alt: 'Grazielle Diniz Estética & Bem Estar',
      largura: 603,
      altura: 336,
      fundo: '#eef6f1',
    },
    nome: 'Grazielle Diniz - Estética e Depilação a Laser',
    h1: 'Grazielle Diniz - Estética e Depilação a Laser',
    profissional: 'Grazielle Diniz',
    cidade: 'Guarujá',
    cidadeSlug: 'guaruja',
    estado: 'SP',
    bairro: 'Enseada',
    endereco: 'Av. Dom Pedro I, 1785, sala 406',
    cep: '11440-002',
    geo: { latitude: -23.9824932, longitude: -46.23479372 },
    whatsapp: '5513991630136',
    whatsappExibicao: '(13) 99163-0136',
    instagram: '@esteticagraziellediniz',
    instagramUrl: 'https://www.instagram.com/esteticagraziellediniz/',
    foto: '/assets/images/clinicas/graziellediniz/grazielle-diniz-na-clinica-enseada-guaruja.jpg',
    fotoAlt: 'Grazielle Diniz na clínica dela, na Enseada, Guarujá',
    fotoLargura: 1080,
    fotoAltura: 1350,
    fotoDestaque: {
      src: '/assets/images/clinicas/graziellediniz/grazielle-diniz-esteticista-enseada-guaruja.jpg',
      alt: 'Grazielle Diniz, esteticista e cosmetóloga na Enseada, Guarujá',
      largura: 1200,
      altura: 675,
      legenda: 'Grazielle Diniz, esteticista e cosmetóloga.',
    },
    galeriaDescricao: 'Um pouco do meu atendimento.',
    formacao: 'Cosmetologia e Estética, mais de 8 anos de área',
    cargo: 'Esteticista e cosmetóloga',
    equipamento: 'Ácrus HTM Triple Wave',
    tecnologia: 'Ácrus (HTM)',
    tecnologiaSlug: 'acrus-htm',
    modelo: 'equipamento-proprio',
    cardMeta: 'Laser Day semanal · equipamento próprio',
    resumoCard:
      'Depilação a laser em Guarujá, no bairro Enseada.',
    siteOficial: 'https://www.esteticagraziellediniz.com.br/',
    precosUrl: 'https://www.esteticagraziellediniz.com.br/depilacao-laser-guaruja/depilacao-a-laser-preco/',
    horarios: 'Segunda a sexta, 08h às 21h · Sábado, 08h às 18h',
    horariosSchema: ['Mo-Fr 08:00-21:00', 'Sa 08:00-18:00'],
    avaliacoes: {
      url: 'https://g.page/r/CYQx6nCFvMshEBM/review',
      nota: '5,0',
      total: 67,
      depoimentos: [
        {
          autor: 'Paola Mariano',
          texto: 'Fiz depilação a laser e na primeira sessão já tive um resultado muito bom, me surpreendeu. Grazi é um doce desde a conversa para tirar dúvidas até o procedimento! Recomendo demaiss',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjVU8zS3rJcquqOxMZuEXxPSP0FDYjWsIMHxEpo2JQkAuiGWA1U=s120-c-rp-mo-br100',
        },
        {
          autor: 'Jessica Pacheco',
          texto: 'A Grazi é uma profissional maravilhosa, me senti em casa com ela! Ambiente muito limpinho, higienizado, fácil localização, saí super relaxada com a drenagem. Obrigado pela recepção Grazi Deus abençoe! Teremos uma longa relação a partir de hj kkkk 🥰🤩',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjXnTxVgNzsK6Y4jPOKClsPGbu-cA4zsXzrQt-RPws282PMM6gbKKQ=s120-c-rp-mo-br100',
        },
        {
          autor: 'Roberta Cruz',
          texto: 'Fiz drenagem com a Grazi e eu simplesmente ameiii. Me senti super leve no dia seguinte e muito relaxada',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjVdOszgc12iCPtmc79bj-gzAjd19-i-QyoLp_-UrCFtcd7A19vg3Q=s120-c-rp-mo-br100',
        },
        {
          autor: 'Caroline Moura',
          texto: 'Ótima primeira experiência! As meninas são super acolhedoras, assim como o espaço. Sem dúvidas, voltarei.',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjUWhfSvHcHPXt9Weavn2ZKi6u729_Wv6o4gBybSfWoOlL7xLmphVw=s120-c-rp-mo-br100',
        },
        {
          autor: 'Sueli Ferreira',
          texto: 'Profissional maravilhosa, gentil, competente!!! Minha família é atendida por ela!!! Indico para todos!!!',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjVZGFAdKZ6_1cYZaXXmMk6teZHJ4BbYZnzRXGirznINvDj8S9Ae=s120-c-rp-mo-br100',
        },
        {
          autor: 'Alexsandra Bueno',
          texto: 'Profissional maravilhosa!! Atualizada nos procedimentos e valor acessível Super recomendo!',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjWzYvVQtUlMNHU0qbWYREHr_nOSjPxP-7XbWvCZGRUM2-qavByN=s120-c-rp-mo-br100',
        },
        {
          autor: 'Graziellen Silva',
          texto: 'Melhor depilação a laser ❤️',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjWFzelHJFv6C3yXBkaqtZY0aJTaacTvy8yXXKZ7NjQr5GX8qG-0=s120-c-rp-mo-br100',
        },
        {
          autor: 'Ana Teixeira',
          texto: 'Ótima profissional, super educada, muito gentil, engraçada, faz ser tudo ótimo e tranquilo, fiquei super confortável, além dela explicar tudo certinho, vou fechar todas minhas sessões com ela 😍 O atendimento é de altíssima qualidade.',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjWhs4wdIYo6D_wMRPcI-GyqnDxf3BwRKEjRZpMBS77wiB6DEf_v=s120-c-rp-mo-br100',
        },
        {
          autor: 'Maria Eduarda',
          texto: 'Experiência única, resultados maravilhosos. Profissional de ótima qualidade, recomendo 👏🏾',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjUBIeun9HN_sgwaIKdv2Spg7jZ81i5AQ8JToHyj8j1BU0if93kN=s120-c-rp-mo-br100',
        },
        {
          autor: 'Francisca',
          texto: 'Profissionalismo e excelente nos procedimentos e atendimento',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjVIgJp-B49x6BnfQ8KsIdH1taTGxSx_umGQh0kgdzVJsmwPv98P-A=s120-c-rp-mo-ba12-br100',
        },
        {
          autor: 'Kelly Silvestre',
          texto: 'Magnífica, atendimento incrível, super atenciosa, cuidadosa.... amei cada segundo',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjVTVkoRb7P5Ww5j-ne7Gg9YXaSAh_AX1Hg2x9hf9s_8wOla4u7PIw=s120-c-rp-mo-ba12-br100',
        },
        {
          autor: 'Carla Cordeiro',
          texto: 'Atendimento excelente, tratamento vip. Sempre que vou me sinto em casa, à vontade.',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjVAtN-I9ouu_YwUAZbrQCom48apLdtXv8C0iQdLVuF12IkG_n2V=s120-c-rp-mo-br100',
        },
        {
          autor: 'Aline Costa',
          texto: 'Amo o trabalho da Grazi, ela tem mãos mágicas, meus dias ficam mais leves e felizes depois de passar por lá. Espaço super aconchegante e bem cuidado. Uma das melhores profissionais que conheço. Não vivo sem minhas drenagens!',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjUaT1U0R7ln3MZnHIXRc36hUBwl3Bh4OxKAem1yVqaNCxDmfKKIkg=s120-c-rp-mo-br100',
        },
        {
          autor: 'Vivian Kellen',
          texto: 'Grazi é maravilhosa, um atendimento excelente, indico para TODAS !!! Não troco por nada meninas',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjWv5PKEn3W_iU6Ag0JcOAhHYmFZz2J6SXQXbajSlGJBtVjBUc9Xsg=s120-c-rp-mo-br100',
        },
        {
          autor: 'Helen Borges',
          texto: 'Eu adorei tudo, foi a minha primeira vez no espaço da Grazi e fiquei encantada, ela me recebeu com uma plaquinha de boas vindas, amei esse carinho. Tudo muito limpo e organizado, e o atendimento dela é de excelência, fui muito bem atendida, a Grazi é muito atenciosa e me deixou muito a vontade durante todo o atendimento. Estou muito feliz por ter conhecido essa profissional maravilhosa.',
          foto: 'https://lh3.googleusercontent.com/a-/ALV-UjXninysaVwUsuMxeRSZneDMsnGtVMwiIywUuskxsBBhqd1gHv8m=s120-c-rp-mo-br100',
        },
      ],
    },
    servicos: [
      'Depilação a laser',
      'Drenagem linfática premium',
      'Drenagem linfática tradicional',
      'Limpeza de pele',
      'Terapias faciais',
    ],
    galeria: [
      {
        src: '/assets/images/clinicas/graziellediniz/atendimento-facial-grazielle-diniz-guaruja.jpg',
        alt: 'Grazielle Diniz em atendimento facial na clínica, no Guarujá',
        largura: 1000,
        altura: 1333,
        legenda: 'Atendimento facial.',
      },
      {
        src: '/assets/images/clinicas/graziellediniz/limpeza-de-pele-real-grazielle-diniz-guaruja.jpg',
        alt: 'Detalhe de cuidado facial com esfera de gelo na clínica da Grazielle Diniz, Guarujá',
        largura: 1200,
        altura: 827,
        legenda: 'Limpeza de pele.',
        instagramUrl: 'https://www.instagram.com/p/Dg0FXYsoJH9/',
      },
      {
        src: '/assets/images/clinicas/graziellediniz/avaliacao-atendimento-grazielle-diniz-guaruja.jpg',
        alt: 'Grazielle Diniz atendendo cliente na maca, na Enseada, Guarujá',
        largura: 900,
        altura: 1599,
        legenda: 'Em atendimento.',
        instagramUrl: 'https://www.instagram.com/reel/DdJvKg4RW_k/',
      },
    ],
    videos: [
      {
        titulo: 'Preparo da sessão',
        descricao: 'Como se preparar para a sessão de laser, sem complicação.',
        poster: '/assets/images/clinicas/graziellediniz/grazielle-diniz-com-laser-enseada-guaruja.jpg',
        posterAlt: 'Grazielle Diniz segurando o aplicador do laser na clínica, na Enseada, Guarujá',
        posterLargura: 1080,
        posterAltura: 1065,
        instagramUrl: 'https://www.instagram.com/reel/DdwQCqjo3_N/',
      },
    ],
    sobre: [
      'Sou Grazielle Diniz, formada em Cosmetologia e Estética, com mais de 8 anos de área. Atendo na Enseada, no Guarujá, direto comigo em todas as etapas, da avaliação à última sessão.',
      'A avaliação é sem custo. Nela, explico o tratamento indicado, as áreas e os valores antes de você decidir.',
    ],
    proximaData: null,
    areas: ['Axilas', 'Virilha', 'Rosto e buço', 'Pernas', 'Braços', 'Costas', 'Barba', 'Tronco'],
    valores: 'Pacotes de 5 sessões, com valores no meu site',
    mapaEmbedUrl:
      'https://www.google.com/maps?q=Av.%20Dom%20Pedro%20I%2C%201785%2C%20Enseada%2C%20Guaruj%C3%A1%20-%20SP%2C%2011440-002&output=embed',
    titulo: 'Grazielle Diniz - Estética e Depilação a Laser | Enseada, Guarujá',
    descricao:
      'Grazielle Diniz - Estética e Depilação a Laser na Enseada, Guarujá: Laser Day toda semana, equipamento próprio Ácrus HTM Triple Wave, agendamento de segunda a sábado.',
    faq: [
      {
        pergunta: 'Onde fica a clínica?',
        resposta:
          'Atendo na Av. Dom Pedro I, 1785, sala 406, na Enseada, Guarujá – SP, CEP 11440-002. É no Guarujá Trade Center, perto do Extra, com elevador e ambiente climatizado.',
      },
      {
        pergunta: 'Preciso esperar a data do Laser Day?',
        resposta:
          'Não. Como o equipamento é próprio e fica na clínica, o atendimento de depilação a laser acontece toda semana, de segunda a sábado, com horário agendado.',
      },
      {
        pergunta: 'Quanto custa a depilação a laser no Guarujá?',
        resposta:
          'Trabalho com pacotes em ciclos de 5 sessões. Os valores por área e pacote estão no meu site, e na avaliação, sem custo, eu te indico o que faz sentido para você.',
      },
      {
        pergunta: 'Quais áreas podem ser tratadas?',
        resposta:
          'Atendo axilas, virilha, rosto e buço, pernas, braços, costas, barba e tronco. A combinação certa a gente define na avaliação.',
      },
      {
        pergunta: 'Qual é o equipamento?',
        resposta:
          'Uso o Ácrus HTM Triple Wave. Ajusto os parâmetros ao fototipo e às características de cada pele, e o aparelho tem resfriamento.',
      },
      {
        pergunta: 'Depilação a laser dói?',
        resposta:
          'A sensação muda conforme a pessoa e a área. O resfriamento do aparelho ajuda, e eu defino os parâmetros na avaliação.',
      },
      {
        pergunta: 'Quantas sessões são necessárias?',
        resposta:
          'No meu protocolo, o tratamento completo costuma levar de 8 a 10 sessões, em ciclos de 5, com reavaliação ao final de cada ciclo. O intervalo entre sessões geralmente fica entre 30 e 45 dias.',
      },
      {
        pergunta: 'A avaliação tem custo?',
        resposta: 'Não. Faço a avaliação sem custo para conversarmos sobre objetivo, pele e possibilidades.',
      },
      {
        pergunta: 'Como agendar?',
        resposta:
          'Me chama no WhatsApp (13) 99163-0136 e diz que veio pelo Meu Laser Day. Eu confirmo horário, áreas e valores.',
      },
      {
        pergunta: 'Quem é Grazielle Diniz?',
        resposta:
          'Sou esteticista e cosmetóloga, com mais de 8 anos de área. Atendo na Enseada, no Guarujá, com depilação a laser, drenagem linfática e terapias faciais.',
      },
    ],
  },
  {
    formatoPagina: 'onepage',
    tema: { primaria: '#d95d14', primariaEscura: '#8a3410', secundaria: '#7a4a21', fundo: '#fff3e6', fundoAlt: '#ffe3cb' },
    subtitulo:
      'Clínica de estética no Guarujá, no bairro Jardim Helena Maria, com depilação a laser, estética facial e corporal, pós-operatório especializado, limpeza de pele, microagulhamento, ultrassom estético e massagem, sempre com horário agendado.',
    diferenciais: ['Atendimento com horário agendado', 'Estética facial e corporal', 'Jardim Helena Maria, Guarujá'],
    sobreTitulo: 'Sobre a Joanna',
    sessaoIntro:
      'Meu Laser Day é o dia que reservo para os atendimentos de depilação a laser aqui no Jardim Helena Maria. Você agenda seu horário, passa pela avaliação da pele antes de começar e recebe as orientações de preparo e cuidados depois da sessão.',
    sessaoPassos: [
      { titulo: 'Você agenda seu horário', texto: 'Me chama no WhatsApp, me conta a área que quer tratar e eu confirmo horário, valores e as orientações de preparo.' },
      { titulo: 'Avaliação da pele', texto: 'Olho sua pele, os pelos e a região. Se algo precisar de cuidado antes do laser, eu te falo com franqueza.' },
      { titulo: 'Sessão e orientações', texto: 'Você faz a sessão no horário marcado e sai sabendo como cuidar da pele nos dias seguintes e quando voltar.' },
    ],
    tecnologiaTitulo: 'Avaliação antes de qualquer sessão',
    tecnologiaTexto: [
      'A depilação a laser é um tratamento progressivo: a luz atinge a estrutura do pelo e o crescimento vai diminuindo ao longo das sessões.',
      'Sensação e número de sessões mudam conforme área, espessura do pelo, tom de pele e resposta do seu corpo. Por isso a avaliação vem antes da sessão, com explicação do que esperar, sem promessa de resultado.',
    ],
    atendimentoTexto: [
      'Na clínica são realizados os procedimentos listados ao lado: depilação a laser, estética facial e corporal, pós-operatório especializado, limpeza de pele, microagulhamento facial, ultrassom estético e massagem.',
      'Para saber qual procedimento é indicado para o seu caso, agende uma avaliação pelo WhatsApp.',
    ],
    slug: 'joannaestetica',
    logo: {
      src: '/assets/images/clinicas/joannaestetica/logo-joanna-estetica.png',
      alt: 'Joanna Estética & Saúde',
      largura: 575,
      altura: 473,
      fundo: '#faf7ee',
    },
    nome: 'Joanna Estética & Saúde',
    h1: 'Joanna Estética & Saúde',
    nomeAnterior: 'Joana Esteticista',
    profissional: 'Joanna',
    cidade: 'Guarujá',
    cidadeSlug: 'guaruja',
    estado: 'SP',
    bairro: 'Jardim Helena Maria',
    endereco: 'Av. Ademar de Barros, 2131, sala 305',
    cep: '11430-003',
    whatsapp: '5513997676727',
    whatsappExibicao: '(13) 99767-6727',
    instagram: '@joannaestetica',
    instagramUrl: 'https://www.instagram.com/joannaestetica/',
    foto: '/assets/images/clinicas/joannaestetica/joana-esteticista-guaruja.jpg',
    fotoAlt: 'Joanna, esteticista no Jardim Helena Maria, Guarujá',
    fotoLargura: 150,
    fotoAltura: 150,
    fotoDestaque: {
      src: '/assets/images/clinicas/joannaestetica/joana-esteticista-guaruja.jpg',
      alt: 'Joanna, esteticista no Jardim Helena Maria, Guarujá',
      largura: 150,
      altura: 150,
      legenda: 'Joanna.',
      instagramUrl: 'https://www.instagram.com/joannaestetica/',
    },
    formacao: 'Esteticista · Fisioterapia em formação',
    cargo: 'Esteticista',
    equipamento: null,
    tecnologia: 'Ácrus (HTM)',
    tecnologiaSlug: 'acrus-htm',
    modelo: 'data-marcada',
    cardMeta: 'Próxima data: quinta-feira, 21 de janeiro de 2027',
    resumoCard:
      'Depilação a laser em Guarujá, no bairro Jardim Helena Maria.',
    servicos: [
      'Depilação a laser',
      'Estética facial e corporal',
      'Pós-operatório especializado',
      'Limpeza de pele',
      'Microagulhamento facial',
      'Ultrassom estético',
      'Massagem',
    ],
    galeria: [],
    videos: [
      {
        titulo: 'Depilação a laser',
        descricao: 'Um pouco de como é o atendimento de depilação a laser.',
        poster: '/assets/images/clinicas/joannaestetica/joana-esteticista-guaruja.jpg',
        posterAlt: 'Joanna, esteticista no Jardim Helena Maria, Guarujá',
        posterLargura: 150,
        posterAltura: 150,
        instagramUrl: 'https://www.instagram.com/reel/C-I3w2Pv74m/',
      },
    ],
    sobre: [
      'A Joanna Estética & Saúde é uma clínica de estética no bairro Jardim Helena Maria, no Guarujá. Os atendimentos incluem depilação a laser, estética facial e corporal, pós-operatório especializado, limpeza de pele, microagulhamento facial, ultrassom estético e massagem, com horário agendado.',
      'Esteticista, com Fisioterapia em formação. O atendimento é com horário agendado.',
    ],
    proximaData: 'quinta-feira, 21 de janeiro de 2027',
    proximaDataISO: '2027-01-21',
    areas: null,
    valores: null,
    mapaEmbedUrl:
      'https://www.google.com/maps?q=Av.%20Ademar%20de%20Barros%2C%202131%2C%20Jardim%20Helena%20Maria%2C%20Guaruj%C3%A1%20-%20SP%2C%2011430-003&output=embed',
    titulo: 'Joanna Estética & Saúde no Guarujá | Depilação a laser',
    descricao:
      'Joanna Estética & Saúde, clínica de estética no Guarujá, no Jardim Helena Maria, com Laser Day de depilação a laser e estética facial e corporal.',
    faq: [
      {
        pergunta: 'Onde fica o atendimento?',
        resposta:
          'Atendo na Av. Ademar de Barros, 2131, sala 305, no Jardim Helena Maria, Guarujá – SP, CEP 11430-003.',
      },
      {
        pergunta: 'Quando é o próximo Laser Day?',
        resposta:
          'A data vigente fica no cartão de agendamento no topo desta página. Para garantir horário, me chama no WhatsApp (13) 99767-6727.',
      },
      {
        pergunta: 'Quanto custa a depilação a laser?',
        resposta:
          'Depende da área. Eu te passo áreas, valores e pagamento pelo WhatsApp, antes de você agendar.',
      },
      {
        pergunta: 'Como funciona a depilação a laser?',
        resposta:
          'A luz do laser atinge a estrutura do pelo e o crescimento vai diminuindo ao longo das sessões. A avaliação da pele vem antes da primeira sessão.',
      },
      {
        pergunta: 'Depilação a laser dói?',
        resposta:
          'Depende da área e da sua sensibilidade. O comum é sentir o calor e uns beliscões rápidos. Eu te oriento antes.',
      },
      {
        pergunta: 'Quantas sessões são necessárias?',
        resposta:
          'Não tem número fixo. Muda com a área, a espessura do pelo, o tom de pele e como seu corpo responde.',
      },
      {
        pergunta: 'Como devo me preparar para a sessão?',
        resposta:
          'Em geral: não arranque o pelo pela raiz nos dias antes, proteja a pele do sol e me conte se usa algum medicamento. Eu te passo as orientações certas no agendamento.',
      },
      {
        pergunta: 'O que mais você atende?',
        resposta:
          'Também atendo estética facial e corporal, pós-operatório especializado, limpeza de pele, microagulhamento facial, ultrassom estético e massagem, como divulgo no meu Instagram.',
      },
      {
        pergunta: 'Como agendar no Guarujá?',
        resposta:
          'Me chama no WhatsApp (13) 99767-6727. Eu confirmo horário, áreas e valores.',
      },
    ],
  },
];

export interface SecaoGuiaCidade {
  titulo: string;
  paragrafos: string[];
  itens?: { titulo: string; texto: string }[];
  linkFinal?: { rotulo: string; href: string };
}

export interface Cidade {
  slug: string;
  nome: string;
  estado: string;
  bairros: string[];
  /** Cidade ainda sem clínica publicada: página do guia com mercado local. */
  semClinicaAinda?: boolean;
  /** Bloco editorial de mercado local, só com dado verificável. */
  mercadoTitulo?: string;
  mercado?: string[];
  /**
   * Seções próprias da página da cidade (Laser Day, regiões, participação,
   * educativo enxuto). Quando presente, substitui o texto educativo genérico.
   */
  secoesGuia?: SecaoGuiaCidade[];
  /** Título da seção de dúvidas, quando difere do padrão. */
  faqTitulo?: string;
  /** FAQ com contexto local, quando difere do padrão da página de cidade. */
  faqLocal?: FaqItem[];
}


interface ConteudoGuiaCidade {
  nome: string;
  prep: 'em' | 'no';
  laserDay: string[];
  regioesIntro: string;
  regioes: { titulo: string; texto: string }[];
  participacao: string;
}

const secoesGuiaCidade = (c: ConteudoGuiaCidade): SecaoGuiaCidade[] => [
  {
    titulo: `Laser Day ${c.prep} ${c.nome}: datas e oportunidades`,
    paragrafos: c.laserDay,
  },
  {
    titulo: 'Clínicas por região: onde encontrar depilação a laser',
    paragrafos: [c.regioesIntro],
    itens: c.regioes,
  },
  {
    titulo: 'Como participar do guia MeuLaserDay',
    paragrafos: [
      c.participacao,
      'A clínica participante ganha uma página própria no guia para divulgar o seu Laser Day, com apresentação, fotos, endereço, mapa, próximas datas e botão de WhatsApp, além de aparecer nesta página da cidade. O link da página pode ser compartilhado nas redes sociais e enviado diretamente às clientes.',
    ],
    linkFinal: { rotulo: 'Conheça as condições para divulgar seu Laser Day no guia', href: '/para-clinicas/' },
  },
  {
    titulo: 'Depilação a laser: o essencial antes de agendar',
    paragrafos: [
      'A depilação a laser emite uma luz absorvida pelo pigmento do pelo, que chega até a raiz e enfraquece o crescimento ao longo das sessões. Como nem todo pelo está na mesma fase ao mesmo tempo, o tratamento é progressivo e feito em sessões espaçadas, definidas na avaliação de cada pessoa.',
      'Axilas, virilha, pernas, buço, barba e costas estão entre as áreas mais procuradas. Antes da sessão, a orientação mais comum é não arrancar o pelo pela raiz nos dias anteriores, proteger a pele do sol e avisar sobre medicamentos e produtos em uso. Áreas, valores e preparo exato são confirmados pela clínica no agendamento.',
    ],
    linkFinal: { rotulo: 'Leia o conteúdo completo sobre depilação a laser no blog do guia', href: '/blog/depilacao-a-laser/' },
  },
];

const faqGuiaCidade = (c: ConteudoGuiaCidade, regioes: string): FaqItem[] => [
  {
    pergunta: `Onde encontrar as próximas datas de Laser Day ${c.prep} ${c.nome}?`,
    resposta: `As próximas datas são divulgadas nesta página e na página de cada clínica participante do guia, com bairro, endereço e WhatsApp. Clínicas com atendimento semanal são identificadas como Laser Day Semanal.`,
  },
  {
    pergunta: 'Qual é a diferença entre Laser Day e atendimento semanal?',
    resposta:
      'No Laser Day, a clínica concentra os atendimentos de depilação a laser em datas programadas, com horários agendados para aquele dia. No atendimento semanal, a agenda fica aberta em mais dias da semana. A diferença prática é a agenda: em data de Laser Day, vale reservar com antecedência.',
  },
  {
    pergunta: 'Como agendar um horário em uma clínica participante?',
    resposta:
      'Abra a página da clínica aqui do guia e chame no WhatsApp. É a clínica quem confirma data ou horário, áreas atendidas e valores.',
  },
  {
    pergunta: 'Os valores e as condições são iguais em todas as clínicas?',
    resposta:
      'Não. Valores, pacotes de sessões e formas de pagamento são definidos por cada clínica. O guia apresenta as opções da cidade para você comparar e confirmar as condições diretamente com a clínica escolhida.',
  },
  {
    pergunta: 'Como encontrar uma clínica de depilação a laser perto do meu bairro?',
    resposta: `Nesta página, as clínicas participantes ${c.prep} ${c.nome} são apresentadas por bairro e região: ${regioes}. Na página de cada uma você confere endereço, mapa e WhatsApp antes de agendar.`,
  },
  {
    pergunta: 'Como uma clínica pode participar do MeuLaserDay?',
    resposta:
      'Chame o guia no WhatsApp (12) 98805-2097 e informe o endereço da clínica. Como a participação é limitada a 2 clínicas por região, a disponibilidade é analisada pela localização onde você atende.',
  },
];

const conteudoSantos: ConteudoGuiaCidade = {
  nome: 'Santos',
  prep: 'em',
  laserDay: [
    'O Laser Day é o dia que a clínica reserva para concentrar os atendimentos de depilação a laser, com horários agendados. Algumas clínicas trabalham assim, em datas programadas ao longo do mês. Outras oferecem atendimento semanal, com agenda aberta em mais dias. As duas formas aparecem no guia, identificadas na página de cada clínica.',
    'As próximas datas de Laser Day em Santos são divulgadas nesta página e na página de cada clínica participante, junto do bairro, do endereço e do WhatsApp. Como os horários de um Laser Day são limitados ao dia do evento, quem tem interesse em uma data específica deve entrar em contato com antecedência para confirmar disponibilidade, áreas atendidas e condições.',
    'Valores, pacotes de sessões e formas de pagamento são definidos por cada clínica e confirmados diretamente com ela no agendamento. O guia reúne as informações para você comparar as opções da sua região antes de chamar no WhatsApp.',
  ],
  regioesIntro:
    'Em Santos, a referência de endereço costuma ser o bairro e o canal mais próximo. A região onde a clínica fica pesa na rotina de quem fará sessões ao longo de meses, por isso o guia apresenta as clínicas participantes por bairro e região, sem transformar a cidade inteira em uma lista única.',
  regioes: [
    { titulo: 'Orla e zona intermediária', texto: 'José Menino, Pompéia, Gonzaga, Boqueirão, Embaré, Aparecida e Ponta da Praia formam a faixa da orla. Campo Grande, Marapé, Vila Belmiro, Encruzilhada e Macuco ficam logo atrás dela e concentram parte importante da rotina de comércio e serviços da área insular.' },
    { titulo: 'Centro Histórico', texto: 'Centro, Valongo, Paquetá, Vila Nova e Vila Mathias reúnem a área histórica, administrativa e portuária. Para quem trabalha ou resolve a rotina no Centro, a proximidade pode pesar mais do que a distância até a orla.' },
    { titulo: 'Zona Noroeste', texto: 'Areia Branca, Castelo, Santa Maria, Rádio Clube, Saboó e São Manoel formam uma região residencial com comércio e serviços próprios. Quem mora ali tende a comparar primeiro as opções do próprio entorno.' },
    { titulo: 'Morros', texto: 'Monte Serrat, Nova Cintra, Vila Progresso e os demais bairros dos morros têm acessos e rotina diferentes da parte plana da ilha. O endereço exato e o trajeto até a clínica fazem diferença na escolha.' },
    { titulo: 'Área Continental', texto: 'Caruara, Monte Cabrão e os outros bairros continentais ficam separados da área insular e têm deslocamento próprio. Por isso, a apresentação por região evita comparar como equivalentes clínicas que atendem rotinas muito diferentes.' },
  ],
  participacao:
    'O Meu Laser Day trabalha com limite de 2 clínicas por região. Em Santos, a participação é analisada pela localização da clínica, considerando a diferença entre orla, zona intermediária, Centro, Zona Noroeste, Morros e Área Continental. O objetivo é não concentrar clínicas concorrentes na mesma área e dar espaço real de divulgação para cada participante.',
};

const conteudoGuaruja: ConteudoGuiaCidade = {
  nome: 'Guarujá',
  prep: 'no',
  laserDay: [
    'O Laser Day é o dia que a clínica reserva para concentrar os atendimentos de depilação a laser, com horários agendados. Algumas clínicas trabalham assim, em datas programadas ao longo do mês. Outras oferecem atendimento semanal, com agenda aberta em mais dias. As duas formas aparecem no guia, identificadas na página de cada clínica.',
    'As próximas datas de Laser Day no Guarujá são divulgadas nesta página e na página de cada clínica participante, junto do bairro, do endereço e do WhatsApp. Como os horários de um Laser Day são limitados ao dia do evento, quem tem interesse em uma data específica deve entrar em contato com antecedência para confirmar disponibilidade, áreas atendidas e condições.',
    'Valores, pacotes de sessões e formas de pagamento são definidos por cada clínica e confirmados diretamente com ela no agendamento. O guia reúne as informações para você comparar as opções da sua região antes de chamar no WhatsApp.',
  ],
  regioesIntro:
    'No Guarujá, bairro e região mudam bastante o deslocamento. Orla, bairros internos e Vicente de Carvalho funcionam como rotinas diferentes, por isso o guia apresenta as clínicas participantes pela localização, e não apenas pelo nome da cidade.',
  regioes: [
    { titulo: 'Enseada, Pernambuco e Perequê', texto: 'A Enseada é a maior faixa de praia da cidade e reúne moradores, visitantes e serviços ao longo da orla. Pernambuco e Perequê ficam em outro trecho do município, com acesso e rotina próprios.' },
    { titulo: 'Pitangueiras, Astúrias, Tombo e Guaiúba', texto: 'Pitangueiras concentra comércio e movimento na região central da orla. Astúrias, Tombo e Guaiúba formam trechos próximos, mas cada bairro tem seu entorno residencial e sua forma de acesso.' },
    { titulo: 'Jardim Helena Maria e bairros internos', texto: 'Jardim Helena Maria, Santa Rosa, Santo Antônio, Jardim Primavera e Morrinhos ficam fora da faixa imediata da praia e atendem principalmente à rotina de quem mora na cidade durante todo o ano.' },
    { titulo: 'Vicente de Carvalho', texto: 'O distrito de Vicente de Carvalho tem centro comercial próprio e bairros como Sítio Paecara, Jardim Boa Esperança, Conceiçãozinha e Vila Áurea. Para quem mora ou trabalha ali, ele funciona como uma região separada do restante do Guarujá.' },
  ],
  participacao:
    'O Meu Laser Day trabalha com limite de 2 clínicas por região. No Guarujá, a participação é analisada pela localização da clínica, porque Enseada, Pitangueiras, bairros internos e Vicente de Carvalho atendem rotinas diferentes. O objetivo é não concentrar clínicas concorrentes na mesma área e dar espaço real de divulgação para cada participante.',
};

const conteudoBertioga: ConteudoGuiaCidade = {
  nome: 'Bertioga',
  prep: 'em',
  laserDay: [
    'O Laser Day é o dia que a clínica reserva para concentrar os atendimentos de depilação a laser, com horários agendados. Algumas clínicas trabalham assim, em datas programadas ao longo do mês. Outras oferecem atendimento semanal, com agenda aberta em mais dias. As duas formas aparecem no guia, identificadas na página de cada clínica.',
    'As próximas datas de Laser Day em Bertioga são divulgadas nesta página e na página de cada clínica participante, junto do bairro, do endereço e do WhatsApp. Em uma cidade espalhada ao longo da costa, confirmar a região da clínica antes de reservar evita deslocamento desnecessário no dia do atendimento.',
    'Valores, pacotes de sessões e formas de pagamento são definidos por cada clínica e confirmados diretamente com ela no agendamento. O guia reúne as informações para você comparar as opções da sua região antes de chamar no WhatsApp.',
  ],
  regioesIntro:
    'Bertioga se distribui ao longo da costa, e bairros que parecem próximos no nome da cidade podem exigir deslocamentos bem diferentes. Por isso, o guia apresenta as clínicas participantes por bairro e trecho do município.',
  regioes: [
    { titulo: 'Centro e Enseada', texto: 'Centro e Enseada concentram comércio, serviços e parte importante da rotina administrativa e turística de Bertioga. É a referência mais imediata para quem está na área central.' },
    { titulo: 'Indaiá e Vista Linda', texto: 'Indaiá e Vista Linda ficam em outro trecho da orla, com entorno residencial e de segunda residência. A proximidade com a praia e com a avenida principal orienta a escolha de quem mora ou passa temporada ali.' },
    { titulo: 'São Lourenço e Riviera', texto: 'São Lourenço e a Riviera de São Lourenço formam uma região própria, afastada do Centro e com rotina ligada a moradores, condomínios e veraneio.' },
    { titulo: 'Guaratuba e Boraceia', texto: 'Guaratuba e Boraceia ficam no trecho mais afastado do município. Para quem está ali, a distância até o Centro pesa na decisão e torna a localização da clínica ainda mais importante.' },
  ],
  participacao:
    'O Meu Laser Day trabalha com limite de 2 clínicas por região. Em Bertioga, a participação é analisada pela localização da clínica ao longo da costa, e não pelo município inteiro. O objetivo é não concentrar clínicas concorrentes no mesmo trecho e dar espaço real de divulgação para cada participante.',
};

// Conteúdo editorial das cidades que já têm clínica no guia. Os cards
// "No guia" continuam vindo dos dados reais das clínicas; este bloco só
// acrescenta mercado, regiões, participação e FAQ ao redor deles.
const editorialCidadesComClinica: Record<string, Partial<Cidade>> = {
  santos: {
    mercadoTitulo: 'O mercado de depilação a laser em Santos',
    mercado: [
      'Santos tem população estimada em 429.528 pessoas pelo IBGE e uma organização urbana bem marcada. A maior parte da rotina acontece na área insular, dividida entre orla e zona intermediária, Centro Histórico, Zona Noroeste e Morros, enquanto a Área Continental fica separada por canais e tem deslocamento próprio. Quem procura depilação a laser em Santos costuma partir do bairro, do canal de referência e do trajeto que já faz para trabalhar, estudar ou resolver a rotina.',
      'Essa divisão também aparece na oferta de estética. A faixa da orla e os bairros logo atrás dela, como Campo Grande, Marapé e Vila Belmiro, concentram comércio e serviços voltados tanto a moradores quanto a visitantes. Centro, Zona Noroeste e Morros atendem rotinas mais locais, e a Área Continental não se confunde com a parte insular. Comparar clínicas só pelo nome da cidade esconde essas diferenças.',
      'É com esse recorte que o Meu Laser Day organiza Santos: as clínicas participantes são apresentadas por bairro e região, cada uma com página própria, endereço, mapa, datas do Laser Day ou atendimento semanal e WhatsApp. Para quem procura, fica mais fácil encontrar uma opção compatível com a própria rotina. Para a clínica, a divulgação é local, sem disputar atenção numa lista genérica.',
    ],
    secoesGuia: secoesGuiaCidade(conteudoSantos),
    faqTitulo: 'Dúvidas sobre depilação a laser e Laser Day em Santos',
    faqLocal: faqGuiaCidade(conteudoSantos, 'orla e zona intermediária, Centro Histórico, Zona Noroeste, Morros e Área Continental'),
  },
  guaruja: {
    mercadoTitulo: 'O mercado de depilação a laser no Guarujá',
    mercado: [
      'O Guarujá tem população estimada em 294.780 pessoas pelo IBGE e reúne realidades bem diferentes dentro do mesmo município. A orla vai de Guaiúba e Tombo a Pitangueiras, Astúrias, Enseada, Pernambuco e Perequê. Fora da faixa da praia, bairros como Jardim Helena Maria, Santa Rosa e Morrinhos sustentam a rotina de moradores durante todo o ano. Vicente de Carvalho, por sua vez, tem centro comercial próprio e funciona como uma região separada.',
      'Essa geografia muda a procura por depilação a laser. Quem mora na Enseada, trabalha em Pitangueiras ou vive em Vicente de Carvalho não necessariamente compara as mesmas clínicas, porque o deslocamento e a rotina são diferentes. A sazonalidade turística também influencia a agenda em alguns trechos da orla, enquanto os bairros internos e Vicente de Carvalho mantêm demanda mais ligada ao morador.',
      'É com esse recorte que o Meu Laser Day organiza o Guarujá: as clínicas participantes são apresentadas por bairro e região, cada uma com página própria, endereço, mapa, datas do Laser Day ou atendimento semanal e WhatsApp. Para quem procura, a escolha começa pela região onde a rotina acontece. Para a clínica, a divulgação é local, sem disputar atenção numa lista genérica da cidade inteira.',
    ],
    secoesGuia: secoesGuiaCidade(conteudoGuaruja),
    faqTitulo: 'Dúvidas sobre depilação a laser e Laser Day no Guarujá',
    faqLocal: faqGuiaCidade(conteudoGuaruja, 'Enseada e Perequê, Pitangueiras e Astúrias, bairros internos e Vicente de Carvalho'),
  },
};

const cidadesComClinica: Cidade[] = Array.from(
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
        ...editorialCidadesComClinica[c.cidadeSlug],
      },
    ]),
  ).values(),
);

// Cidades com página do guia antes da primeira clínica entrar.
// O texto fala do mercado local com dado verificável (IBGE, prefeitura),
// sem inventar contagem de clínicas nem prometer Laser Day que ainda
// não está publicado. Quando a primeira clínica entrar, ela passa a
// aparecer na lista e este bloco continua valendo como contexto.
const cidadesSemClinicaAinda: Cidade[] = [
  {
    slug: 'bertioga',
    nome: 'Bertioga',
    estado: 'SP',
    bairros: ['Centro', 'Enseada', 'Indaiá', 'Vista Linda', 'São Lourenço', 'Riviera de São Lourenço', 'Guaratuba', 'Boraceia'],
    semClinicaAinda: true,
    mercadoTitulo: 'O mercado de depilação a laser em Bertioga',
    mercado: [
      'Bertioga é município turístico da Baixada Santista, com população estimada em 67.941 pessoas pelo IBGE e 33 km de praias. A cidade se espalha ao longo da costa: Centro e Enseada concentram comércio e serviços, enquanto Indaiá, Vista Linda, São Lourenço, Riviera de São Lourenço, Guaratuba e Boraceia ficam em trechos bem diferentes do município. Para quem procura depilação a laser, a distância entre um bairro e outro pesa tanto quanto o preço.',
      'Outra característica local é a sazonalidade. Bertioga recebe muita gente de segunda residência e veraneio, então a procura por estética muda ao longo do ano: morador mantém rotina o ano todo e quem passa temporada concentra cuidado antes e durante os meses de praia. Para a clínica que trabalha com Laser Day, isso pede data divulgada com antecedência e agenda organizada, porque os horários de uma data programada são limitados e podem fechar antes do dia do atendimento.',
      'É nesse cenário que o guia entra: em vez de a clínica disputar atenção numa lista genérica, ela ganha página própria com bairro, endereço, mapa, datas do Laser Day e WhatsApp, num guia que limita a participação a 2 clínicas por região.',
    ],
    secoesGuia: secoesGuiaCidade(conteudoBertioga),
    faqTitulo: 'Dúvidas sobre depilação a laser e Laser Day em Bertioga',
    faqLocal: faqGuiaCidade(conteudoBertioga, 'Centro e Enseada, Indaiá e Vista Linda, São Lourenço e Riviera, Guaratuba e Boraceia'),
  },
  {
    slug: 'sao-jose-dos-campos',
    nome: 'São José dos Campos',
    estado: 'SP',
    bairros: ['Centro', 'Jardim Aquarius', 'Jardim Satélite', 'Vila Industrial', 'Santana', 'Urbanova', 'Eugênio de Melo', 'Campo dos Alemães'],
    semClinicaAinda: true,
    mercadoTitulo: 'O mercado de depilação a laser em São José dos Campos',
    mercado: [
      'São José dos Campos é a maior cidade do Vale do Paraíba, com população estimada em 729.153 pessoas pelo IBGE. O tamanho muda a lógica da escolha: pelo Censo 2022, as regiões Sul e Leste concentram cerca de 60% dos moradores, e Centro, Oeste e Norte funcionam como polos próprios de comércio e serviços. Quem procura depilação a laser em São José dos Campos normalmente compara clínicas da própria região, não da cidade inteira.',
      'A oferta também se distribui de forma desigual. No miolo central, em bairros como Jardim São Dimas, Vila Ema, Vila Bethania e Vila Adyana, os estabelecimentos de estética ficam próximos uns dos outros e a comparação entre clínicas é direta. Nas regiões Sul, Leste, Oeste e Norte, a escolha passa mais pela rotina de deslocamento: Jardim Satélite e Campo dos Alemães, na Sul; Vila Industrial e Eugênio de Melo, na Leste; Jardim Aquarius e Urbanova, na Oeste; Santana, na Norte. São mercados locais dentro da mesma cidade.',
      'É com esse recorte que o Meu Laser Day organiza a cidade: as clínicas participantes são apresentadas por bairro e região, cada uma com página própria, endereço, mapa, datas do Laser Day e WhatsApp. Para quem procura, fica mais fácil encontrar uma opção perto de casa ou do trabalho. Para a clínica, a divulgação é local, sem disputar atenção numa lista genérica da cidade inteira.',
    ],
    secoesGuia: [
      {
        titulo: 'Laser Day em São José dos Campos: datas e oportunidades',
        paragrafos: [
          'O Laser Day é o dia que a clínica reserva para concentrar os atendimentos de depilação a laser, com horários agendados. Algumas clínicas trabalham assim, em datas programadas ao longo do mês. Outras oferecem atendimento semanal, com agenda aberta em mais dias. As duas formas aparecem no guia, identificadas na página de cada clínica.',
          'As próximas datas de Laser Day em São José dos Campos são divulgadas nesta página e na página de cada clínica participante, junto do bairro, do endereço e do WhatsApp. Como os horários de um Laser Day são limitados ao dia do evento, quem tem interesse em uma data específica deve entrar em contato com antecedência para confirmar disponibilidade, áreas atendidas e condições.',
          'Valores, pacotes de sessões e formas de pagamento são definidos por cada clínica e confirmados diretamente com ela no agendamento. O guia reúne as informações para você comparar as opções da sua região antes de chamar no WhatsApp.',
        ],
      },
      {
        titulo: 'Clínicas por região: onde encontrar depilação a laser',
        paragrafos: [
          'São José dos Campos é grande demais para uma escolha só pela cidade. A região onde a clínica fica pesa na rotina de quem vai fazer sessões ao longo de meses, por isso o guia organiza a apresentação das clínicas participantes por bairro e região.',
        ],
        itens: [
          {
            titulo: 'Centro',
            texto: 'Centro, Jardim São Dimas, Vila Ema, Vila Bethania e Vila Adyana formam o miolo mais denso da cidade, com comércio e serviços concentrados e clínicas próximas umas das outras.',
          },
          {
            titulo: 'Sul',
            texto: 'Jardim Satélite, Campo dos Alemães e bairros do entorno concentram grande parte dos moradores. É uma região com rotina própria, em que a proximidade de casa costuma decidir a escolha.',
          },
          {
            titulo: 'Leste',
            texto: 'Vila Industrial, Eugênio de Melo e bairros vizinhos atendem quem mora e trabalha na zona leste, sem precisar atravessar a cidade para cada sessão.',
          },
          {
            titulo: 'Oeste',
            texto: 'Jardim Aquarius, Urbanova e Jardim das Indústrias reúnem moradores e profissionais de uma das áreas de maior crescimento da cidade, com oferta própria de estética e serviços.',
          },
          {
            titulo: 'Norte',
            texto: 'Santana e Alto da Ponte são as referências da zona norte, região em que a clínica do bairro tem peso maior na decisão de quem procura depilação a laser.',
          },
        ],
      },
      {
        titulo: 'Como participar do guia MeuLaserDay',
        paragrafos: [
          'O Meu Laser Day trabalha com limite de 2 clínicas por região. Em uma cidade do tamanho de São José dos Campos, isso significa que a participação é analisada pela localização da clínica, e não pela cidade inteira: o objetivo é não concentrar clínicas concorrentes na mesma área e dar espaço real de divulgação para cada participante.',
          'A clínica participante ganha uma página própria no guia para divulgar o seu Laser Day, com apresentação, fotos, endereço, mapa, próximas datas e botão de WhatsApp, além de aparecer nesta página da cidade. O link da página pode ser compartilhado nas redes sociais e enviado diretamente às clientes.',
        ],
        linkFinal: { rotulo: 'Conheça as condições para divulgar seu Laser Day no guia', href: '/para-clinicas/' },
      },
      {
        titulo: 'Depilação a laser: o essencial antes de agendar',
        paragrafos: [
          'A depilação a laser emite uma luz absorvida pelo pigmento do pelo, que chega até a raiz e enfraquece o crescimento ao longo das sessões. Como nem todo pelo está na mesma fase ao mesmo tempo, o tratamento é progressivo e feito em sessões espaçadas, definidas na avaliação de cada pessoa.',
          'Axilas, virilha, pernas, buço, barba e costas estão entre as áreas mais procuradas. Antes da sessão, a orientação mais comum é não arrancar o pelo pela raiz nos dias anteriores, proteger a pele do sol e avisar sobre medicamentos e produtos em uso. Áreas, valores e preparo exato são confirmados pela clínica no agendamento.',
        ],
        linkFinal: { rotulo: 'Leia o conteúdo completo sobre depilação a laser no blog do guia', href: '/blog/depilacao-a-laser/' },
      },
    ],
    faqTitulo: 'Dúvidas sobre depilação a laser e Laser Day em São José dos Campos',
    faqLocal: [
      {
        pergunta: 'Onde encontrar as próximas datas de Laser Day em São José dos Campos?',
        resposta:
          'As próximas datas são divulgadas nesta página e na página de cada clínica participante do guia, com bairro, endereço e WhatsApp. Clínicas com atendimento semanal são identificadas como Laser Day Semanal.',
      },
      {
        pergunta: 'Qual é a diferença entre Laser Day e atendimento semanal?',
        resposta:
          'No Laser Day, a clínica concentra os atendimentos de depilação a laser em datas programadas, com horários agendados para aquele dia. No atendimento semanal, a agenda fica aberta em mais dias da semana. A diferença prática é a agenda: em data de Laser Day, vale reservar com antecedência.',
      },
      {
        pergunta: 'Como agendar um horário em uma clínica participante?',
        resposta:
          'Abra a página da clínica aqui do guia e chame no WhatsApp. É a clínica quem confirma data ou horário, áreas atendidas e valores.',
      },
      {
        pergunta: 'Os valores e as condições são iguais em todas as clínicas?',
        resposta:
          'Não. Valores, pacotes de sessões e formas de pagamento são definidos por cada clínica. O guia apresenta as opções da cidade para você comparar e confirmar as condições diretamente com a clínica escolhida.',
      },
      {
        pergunta: 'Como encontrar uma clínica de depilação a laser perto do meu bairro?',
        resposta:
          'Nesta página, as clínicas participantes em São José dos Campos são apresentadas por bairro e região: Centro, Sul, Leste, Oeste e Norte. Na página de cada uma você confere endereço, mapa e WhatsApp antes de agendar.',
      },
      {
        pergunta: 'Como uma clínica pode participar do MeuLaserDay?',
        resposta:
          'Chame o guia no WhatsApp (12) 98805-2097 e informe o endereço da clínica. Como a participação é limitada a 2 clínicas por região, a disponibilidade é analisada pela localização onde você atende.',
      },
    ],
  },
];

export const cidades: Cidade[] = [...cidadesComClinica, ...cidadesSemClinicaAinda];

export const clinicasDaCidade = (cidadeSlug: string) =>
  clinicas.filter((c) => c.cidadeSlug === cidadeSlug);

export const urlCidade = (cidadeSlug: string) => `/depilacao-a-laser-em-${cidadeSlug}/`;
export const urlClinica = (c: Clinica) => `/depilacao-a-laser-em-${c.cidadeSlug}/${c.slug}/`;

export const whatsappLink = (numero: string, mensagem: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

export const whatsappClinica = (c: Clinica) =>
  whatsappLink(
    c.whatsapp,
    c.proximaData
      ? `Olá, ${c.profissional.split(' ')[0]}! Vim pelo MeuLaserDay e quero saber sobre o seu Laser Day de ${c.proximaData} em ${c.cidade}: áreas, valores e horários.`
      : c.modelo === 'equipamento-proprio'
        ? `Olá, ${c.profissional.split(' ')[0]}! Vim pelo MeuLaserDay e quero agendar depilação a laser com você em ${c.cidade}: áreas, valores e horários disponíveis.`
        : `Olá, ${c.profissional.split(' ')[0]}! Vim pelo MeuLaserDay e quero saber a sua próxima data, as áreas e os valores da depilação a laser em ${c.cidade}.`,
  );

/** WhatsApp a partir de um serviço da onepage: pede informação do procedimento clicado. */
export const whatsappServico = (c: Clinica, servico: string) =>
  whatsappLink(
    c.whatsapp,
    `Olá! Vim pelo seu link do MeuLaserDay e gostaria de informações sobre ${servico}.`,
  );

/** WhatsApp do Meu Laser Day (RSA Digital): cadastro de clínicas e interesse por cidade. */
export const WHATSAPP_GUIA = '5512988052097';
export const WHATSAPP_GUIA_EXIBICAO = '(12) 98805-2097';
