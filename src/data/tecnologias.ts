export interface Tecnologia {
  slug: string;
  nome: string;
  fabricante?: string;
  especificacao: string;
  uso: string;
  imagem?: string;
  imagemAlt?: string;
}

export interface Categoria {
  id: string;
  slugPagina: string;
  titulo: string;
  descricao: string;
  imagem: string;
  imagemAlt: string;
  tecnologias: Tecnologia[];
}

export const categorias: Categoria[] = [
  {
    id: 'depilacao',
    slugPagina: 'depilacao-a-laser',
    titulo: 'Depilação a laser',
    imagem: '/assets/images/tecnologias/depilacao-a-laser.jpg',
    imagemAlt: 'Aplicador de laser de depilação em atendimento em clínica de estética',
    descricao:
      'Equipamentos de depilação a laser usados pelas clínicas no Laser Day: Ácrus Triple Wave, Soprano Ice, Galaxy Fiber Evo, Vega, LightSheer, OmniLight, Holonyak e Quanta Duetto. A escolha do aparelho e dos parâmetros depende da avaliação da pele, dos pelos e da área tratada.',
    tecnologias: [
      {
        slug: 'acrus-htm',
        imagem: '/assets/images/tecnologias/equipamentos/acrus-htm.jpg',
        imagemAlt: 'Equipamento Ácrus Triple Wave da HTM inteiro, para depilação a laser',
        nome: 'Ácrus',
        fabricante: 'HTM',
        especificacao: 'Aplicador Triple Wave',
        uso: 'Equipamento de depilação a laser Triple Wave da HTM, com Alexandrite 755 nm, Diodo 810 nm e Nd:YAG 1064 nm na mesma ponteira resfriada, parâmetros ajustáveis e indicação para todos os fototipos de pele.',
      },
      {
        slug: 'vega-ibramed',
        imagem: '/assets/images/tecnologias/equipamentos/vega-ibramed.jpg',
        imagemAlt: 'Equipamento Vega da IBRAMED inteiro, para depilação a laser',
        nome: 'Vega',
        fabricante: 'IBRAMED',
        especificacao: 'Triple Wave · 755 nm, 810 nm e 1064 nm',
        uso: 'Epilação a laser combinando Alexandrite, diodo e Nd:YAG, comprimentos de onda usados conforme pele, pelo e região.',
      },
      {
        slug: 'lightsheer',
        imagem: '/assets/images/tecnologias/equipamentos/lightsheer.jpg',
        imagemAlt: 'Equipamento LightSheer inteiro, para depilação a laser',
        nome: 'LightSheer',
        especificacao: 'Plataforma de epilação a laser',
        uso: 'Tecnologia conhecida para depilação a laser em diferentes áreas do corpo, com protocolo definido após avaliação.',
      },
      {
        slug: 'omnilight-bioset',
        imagem: '/assets/images/tecnologias/equipamentos/omnilight-bioset.jpg',
        imagemAlt: 'Equipamento OmniLight da Bioset inteiro, para depilação a laser',
        nome: 'OmniLight',
        fabricante: 'Bioset',
        especificacao: '755 nm, 808 nm e 1064 nm',
        uso: 'Depilação a laser com três comprimentos de onda, recurso usado para adaptar o tratamento a diferentes características de pele e pelo.',
      },
      {
        slug: 'soprano-ice',
        nome: 'Soprano Ice',
        especificacao: 'Diodo · tecnologia SHR',
        uso: 'Equipamento de depilação a laser muito usado em clínicas e Laser Day, com aplicação em movimento e resfriamento da ponteira para conforto durante a sessão.',
      },
      {
        slug: 'galaxy-fiber-evo',
        nome: 'Galaxy Fiber Evo',
        fabricante: 'Icone Medical',
        especificacao: 'Laser de diodo 810 nm por fibra óptica',
        uso: 'Equipamento de depilação a laser de diodo 810 nm da Icone Medical, com condução por fibra óptica, spot de 10 × 15 mm e ponteira resfriada por contato.',
      },
      {
        slug: 'holonyak',
        nome: 'Holonyak',
        especificacao: 'Tecnologia para fototipos mais altos',
        uso: 'Equipamento de depilação citado em agendas de Laser Day voltadas ao atendimento de peles de fototipos mais altos, sempre com avaliação prévia.',
      },
      {
        slug: 'quanta-duetto',
        imagem: '/assets/images/tecnologias/equipamentos/quanta-duetto.jpg',
        imagemAlt: 'Equipamento Quanta Duetto inteiro, para depilação a laser',
        nome: 'Quanta Duetto',
        especificacao: 'Alexandrita e Nd:YAG',
        uso: 'Plataforma usada para epilação e também em protocolos de rejuvenescimento, conforme a avaliação profissional.',
      },
    ],
  },
  {
    id: 'rejuvenescimento',
    slugPagina: 'rejuvenescimento',
    titulo: 'Rejuvenescimento, textura e cicatrizes',
    imagem: '/assets/images/tecnologias/rejuvenescimento-laser.jpg',
    imagemAlt: 'Tratamento facial a laser para rejuvenescimento e textura da pele',
    descricao:
      'Lasers fracionados e plataformas voltadas à qualidade da pele. Indicação, preparo, recuperação e número de sessões variam conforme o caso e precisam de avaliação.',
    tecnologias: [
      {
        slug: 'lavieen',
        imagem: '/assets/images/tecnologias/equipamentos/lavieen.jpg',
        imagemAlt: 'Equipamento Lavieen inteiro, laser de Thulium fracionado',
        nome: 'Lavieen',
        especificacao: 'Laser de Thulium fracionado não ablativo',
        uso: 'Usado em protocolos para textura, uniformidade e aspecto geral da pele, conhecido no mercado pela proposta de “efeito BB Cream”.',
      },
      {
        slug: 'therion-htm',
        nome: 'Therion',
        fabricante: 'HTM',
        especificacao: 'CO₂ fracionado · 10.600 nm',
        uso: 'Laser fracionado usado em protocolos de rejuvenescimento, textura e cicatrizes, com recuperação orientada pela clínica.',
      },
      {
        slug: 'hegon-medical-san',
        nome: 'HEGON',
        fabricante: 'Medical San',
        especificacao: 'CO₂ fracionado · 10.600 nm',
        uso: 'Plataforma de CO₂ fracionado para tratamentos de pele, como textura, linhas e cicatrizes, quando indicada.',
      },
      {
        slug: 'lunya-bioset',
        nome: 'LUNYA',
        fabricante: 'Bioset',
        especificacao: 'CO₂ fracionado · 10.600 nm',
        uso: 'Equipamento fracionado voltado a protocolos de rejuvenescimento e melhora da textura da pele.',
      },
      {
        slug: 'joovier-bioset',
        nome: 'Joovier',
        fabricante: 'Bioset',
        especificacao: 'Thulium 1927 nm e Erbium 1550 nm',
        uso: 'Plataforma com duas tecnologias fracionadas para protocolos de textura, uniformidade e qualidade da pele.',
      },
      {
        slug: 'co2-fracionado',
        nome: 'Laser de CO₂ fracionado',
        especificacao: '10.600 nm · ablativo fracionado',
        uso: 'Tecnologia usada em protocolos de rejuvenescimento, textura, linhas e cicatrizes. Como atua de forma ablativa, preparo e recuperação precisam de orientação da clínica.',
      },
      {
        slug: 'erbium-fracionado',
        nome: 'Erbium fracionado',
        especificacao: 'Er:YAG · 2940 nm',
        uso: 'Laser fracionado usado em protocolos de textura e qualidade da pele. Indicação e intensidade dependem da avaliação e do objetivo do tratamento.',
      },
      {
        slug: 'fotona',
        nome: 'Fotona',
        especificacao: 'Plataformas com Er:YAG e Nd:YAG',
        uso: 'Sistemas multipropósito usados em protocolos faciais e corporais, como os da linha SP Dynamis e o Fotona 4D, conforme avaliação.',
      },
    ],
  },
  {
    id: 'manchas-tatuagem',
    slugPagina: 'manchas-e-remocao-de-tatuagem',
    titulo: 'Manchas, melasma e remoção de tatuagem',
    imagem: '/assets/images/tecnologias/remocao-tatuagem-laser.jpg',
    imagemAlt: 'Sessão de laser para remoção de tatuagem no braço',
    descricao:
      'Tecnologias de pulsos curtos voltadas a pigmentos. O tratamento de manchas, melasma e tatuagens exige avaliação cuidadosa, porque pele, pigmento e histórico mudam a indicação.',
    tecnologias: [
      {
        slug: 'novo-omer-smart',
        imagem: '/assets/images/tecnologias/equipamentos/novo-omer-smart.jpg',
        imagemAlt: 'Equipamento Novo Ômer Smart da Medical San inteiro, laser Nd:YAG Q-Switched',
        nome: 'Novo Ômer Smart',
        fabricante: 'Medical San',
        especificacao: 'Nd:YAG Q-Switched',
        uso: 'Sistema voltado a pigmentos e remoção de tatuagens, com parâmetros definidos conforme pele e desenho.',
      },
      {
        slug: 'pastelle',
        nome: 'Pastelle',
        especificacao: 'Nd:YAG Q-Switched',
        uso: 'Laser usado para lesões pigmentadas e remoção de tatuagem, em sessões planejadas após avaliação.',
      },
      {
        slug: 'magni-ice-yag',
        nome: 'Magni Ice Yag',
        fabricante: 'Bioset',
        especificacao: 'Nd:YAG Q-Switched · 1064 nm e 532 nm',
        uso: 'Equipamento para protocolos voltados a pigmentos e tatuagens, com comprimento de onda escolhido conforme o caso.',
      },
      {
        slug: 'q-switched-picossegundos',
        nome: 'Q-Switched e picossegundos (Nd:YAG)',
        especificacao: 'Pulsos ultracurtos · 1064 nm e 532 nm',
        uso: 'Lasers de pulsos muito curtos usados em protocolos para manchas, melasma e remoção de tatuagem. A escolha entre Q-Switched e picossegundos depende do pigmento, da pele e da avaliação.',
      },
      {
        slug: 'starwalker-pqx',
        nome: 'StarWalker PQX',
        fabricante: 'Fotona',
        especificacao: 'Pulsos curtos e picossegundos',
        uso: 'Plataforma usada em protocolos para lesões pigmentadas e remoção de tatuagem, conforme avaliação da pele e do pigmento.',
      },
    ],
  },
  {
    id: 'vascular',
    slugPagina: 'vascular',
    titulo: 'Vascular',
    imagem: '/assets/images/tecnologias/tecnologia-laser.jpg',
    imagemAlt: 'Equipamento de laser em sala de atendimento estético',
    descricao:
      'Protocolos voltados a vasinhos e microvarizes. A indicação depende do tipo de vaso, da região e da avaliação, e nem todo vasinho é caso de laser.',
    tecnologias: [
      {
        slug: 'vascular-transdermico',
        nome: 'Laser transdérmico',
        especificacao: 'Nd:YAG · 1064 nm',
        uso: 'Usado em protocolos para secar vasinhos e microvarizes no rosto ou nas pernas, com parâmetros definidos após avaliação da pele e dos vasos.',
      },
    ],
  },
  {
    id: 'capilar',
    slugPagina: 'terapia-capilar',
    titulo: 'Terapia capilar',
    imagem: '/assets/images/tecnologias/tecnologia-laser.jpg',
    imagemAlt: 'Equipamento de laser em sala de atendimento estético',
    descricao:
      'Dias dedicados a couro cabeludo e fios. O protocolo costuma ser combinado e a causa da queda precisa ser avaliada antes de qualquer promessa.',
    tecnologias: [
      {
        slug: 'terapia-capilar-laser',
        nome: 'Laser capilar',
        especificacao: 'Baixa potência ou fracionado',
        uso: 'Lasers de baixa potência ou fracionados associados à infusão de ativos no couro cabeludo, em protocolos voltados a estimular o crescimento dos fios e tratar a queda.',
      },
    ],
  },
  {
    id: 'intimo',
    slugPagina: 'estetica-intima',
    titulo: 'Estética íntima',
    imagem: '/assets/images/tecnologias/rejuvenescimento-laser.jpg',
    imagemAlt: 'Tratamento a laser em clínica de estética',
    descricao:
      'Protocolos com ponteira específica para a região íntima. É um tratamento que pede avaliação cuidadosa e conversa franca com a profissional antes de agendar.',
    tecnologias: [
      {
        slug: 'intimo-co2-erbium',
        nome: 'CO₂ ou Erbium íntimo',
        especificacao: 'Ponteira íntima específica',
        uso: 'Ponteira de CO₂ ou Erbium usada em protocolos de rejuvenescimento íntimo, clareamento e melhora da flacidez ou da lubrificação, conforme indicação.',
      },
    ],
  },
  {
    id: 'multiplataformas',
    slugPagina: 'multiplataformas',
    titulo: 'Multiplataformas',
    imagem: '/assets/images/tecnologias/tecnologia-laser.jpg',
    imagemAlt: 'Plataforma de laser com várias ponteiras em clínica de estética',
    descricao:
      'Clínicas maiores costumam trabalhar com plataformas completas por um ou dois dias. Como a máquina tem várias ponteiras intercambiáveis, no mesmo dia ela atende protocolos diferentes.',
    tecnologias: [
      {
        slug: 'etherea-mx',
        nome: 'Etherea-MX',
        especificacao: 'Plataforma multipropósito',
        uso: 'Plataforma com ponteiras para protocolos como vasinhos, manchas, flacidez, cicatrizes e rejuvenescimento, conforme a avaliação de cada caso.',
      },
      {
        slug: 'harmony-xl',
        nome: 'Harmony XL',
        especificacao: 'Plataforma multipropósito',
        uso: 'Sistema com várias tecnologias no mesmo equipamento, usado em dias temáticos com protocolos faciais e corporais diferentes.',
      },
      {
        slug: 'fotona-multiplataforma',
        nome: 'Fotona',
        especificacao: 'Er:YAG e Nd:YAG',
        uso: 'Plataformas multipropósito usadas em protocolos faciais, corporais e íntimos no mesmo dia, com a ponteira escolhida para cada objetivo.',
      },
    ],
  },
  {
    id: 'outros',
    slugPagina: 'outros-laser-days',
    titulo: 'Outros Laser Days',
    imagem: '/assets/images/tecnologias/tecnologia-laser.jpg',
    imagemAlt: 'Equipamento de laser em sala de atendimento estético',
    descricao:
      'Alguns equipamentos aparecem em dias temáticos para indicações específicas. A tecnologia certa depende do objetivo e da avaliação, não só do nome do aparelho.',
    tecnologias: [
      {
        slug: 'restauria',
        nome: 'Restauria',
        especificacao: '980 nm',
        uso: 'Tecnologia de comprimento de onda específico usada em protocolos definidos pela clínica conforme a indicação.',
      },
      {
        slug: 'airmed-ilib',
        nome: 'Airmed Ilib',
        fabricante: 'Bioset',
        especificacao: 'Laserterapia e ILIB',
        uso: 'Equipamento voltado a protocolos de laserterapia e ILIB, diferentes dos lasers de epilação e dos fracionados.',
      },
    ],
  },
];
