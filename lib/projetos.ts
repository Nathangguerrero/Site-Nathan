export type Projeto = {
  slug: string;
  titulo: string;
  cliente: string;
  ano: string;
  areas: string[];
  /** Cor da luz atrás do projeto na espiral. */
  cor: string;
  capa: string;
  loop?: string;
  video?: { src: string; poster: string; vertical: boolean };
  secoes: { titulo: string; texto: string[] }[];
  galeria: string[];
};

export const projetos: Projeto[] = [
  {
    slug: "riberalves",
    titulo: "Moqueca de Bacalhau",
    cliente: "Riberalves",
    ano: "2025",
    areas: ["Audiovisual", "Motion"],
    cor: "#1e4fd8",
    capa: "/media/capas/riberalves.webp",
    loop: "/media/capas/riberalves.mp4",
    video: {
      src: "/media/projetos/riberalves/moqueca-de-bacalhau-i-riberalves.mp4",
      poster: "/media/projetos/riberalves/poster.webp",
      vertical: true,
    },
    secoes: [
      {
        titulo: "Tradição portuguesa, sabor brasileiro.",
        texto: [
          "Produção audiovisual para a Riberalves, marca premium de bacalhau português com décadas de presença no Brasil. O vídeo apresenta a receita de Moqueca de Bacalhau, unindo a tradição culinária portuguesa com os sabores e a alma da cozinha brasileira.",
          "A proposta visual buscou transmitir sofisticação e apetite ao mesmo tempo, com uma direção de cor quente e uma edição que valoriza cada detalhe do preparo, do ingrediente ao prato final.",
        ],
      },
    ],
    galeria: [],
  },
  {
    slug: "matriculas-crecei",
    titulo: "Matrículas 2025",
    cliente: "CRECEI",
    ano: "2025",
    areas: ["Audiovisual", "Motion"],
    cor: "#f5a300",
    capa: "/media/capas/matriculas-crecei.webp",
    loop: "/media/capas/matriculas-crecei.mp4",
    video: {
      src: "/media/projetos/matriculas-crecei/matriculas-novembro-i-crecei.mp4",
      poster: "/media/projetos/matriculas-crecei/poster.webp",
      vertical: false,
    },
    secoes: [
      {
        titulo: "Comunicar com energia e clareza.",
        texto: [
          "Campanha audiovisual de matrículas para o período de novembro do CRECEI. O vídeo foi desenvolvido para comunicar as vagas disponíveis para o novo ciclo escolar com energia, clareza e uma estética moderna alinhada à identidade visual da instituição.",
          "A direção criativa priorizou uma linguagem acessível e envolvente, capaz de impactar pais e responsáveis nas redes sociais e gerar interesse imediato pela matrícula.",
        ],
      },
    ],
    galeria: [],
  },
  {
    slug: "o-que-e-a-stalo",
    titulo: "O que é a Stalo",
    cliente: "Stalo Agência",
    ano: "2026",
    areas: ["Motion", "Design"],
    cor: "#ff1fb4",
    capa: "/media/capas/o-que-e-a-stalo.webp",
    loop: "/media/capas/o-que-e-a-stalo.mp4",
    video: {
      src: "/media/projetos/o-que-e-a-stalo/o-que-e-a-stalo.mp4",
      poster: "/media/projetos/o-que-e-a-stalo/poster.jpg",
      vertical: true,
    },
    secoes: [
      {
        titulo: "Marca boa não fica parada.",
        texto: [
          "Filme-manifesto para a Stalo Agência, criado para apresentar uma visão de marca que não se limita ao estático. A peça transforma o posicionamento da agência em uma narrativa direta e dinâmica, na qual movimento, ritmo e design trabalham juntos para dar presença às ideias.",
          "A direção criativa e de pós-produção conduziu a linguagem visual, o timing e o acabamento do filme. O resultado traduz a personalidade inquieta da Stalo em uma experiência feita para prender o olhar e reforçar que marcas vivas estão sempre em movimento.",
        ],
      },
    ],
    galeria: [],
  },
  {
    slug: "lkc-con-anuncio",
    titulo: "LKC CON",
    cliente: "LKC",
    ano: "2025",
    areas: ["Audiovisual", "Motion"],
    cor: "#8b3dff",
    capa: "/media/capas/lkc-con-anuncio.webp",
    loop: "/media/capas/lkc-con-anuncio.mp4",
    video: {
      src: "/media/projetos/lkc-con-anuncio/lkc-con-chamada.mp4",
      poster: "/media/projetos/lkc-con-anuncio/poster-anuncio.webp",
      vertical: false,
    },
    secoes: [
      {
        titulo: "Antecipação & impacto digital.",
        texto: [
          "Vídeo de divulgação oficial do LKC CON, evento cultural voltado à comunidade da LKC. A peça foi desenvolvida para criar antecipação e impacto nas redes sociais, comunicando data, local e a proposta do evento de forma dinâmica e envolvente.",
          "A edição foi pensada para capturar a energia e a identidade do evento, gerando buzz e mobilizando a comunidade antes mesmo das portas abrirem.",
        ],
      },
    ],
    galeria: [],
  },
  {
    slug: "hybrid-media",
    titulo: "Hybrid Media",
    cliente: "São Paulo",
    ano: "2025",
    areas: ["Audiovisual", "Motion"],
    cor: "#19b8c4",
    capa: "/media/capas/hybrid-media.webp",
    loop: "/media/capas/hybrid-media.mp4",
    video: {
      src: "/media/projetos/hybrid-media/5-video-720.mp4",
      poster: "/media/projetos/hybrid-media/5-video-poster.webp",
      vertical: false,
    },
    secoes: [
      {
        titulo: "Real encontra o imaginário.",
        texto: [
          "Este projeto explora a fusão entre o real e o imaginário ao misturar cenas da cidade de São Paulo com elementos animados. A proposta foi transformar a paisagem urbana em um espaço lúdico, onde personagens e animações interagem com o cotidiano da metrópole.",
          "A ideia nasceu da vontade de enxergar São Paulo sob uma nova ótica, mais leve, criativa e divertida, trazendo à tona o contraste entre o concreto e o fantástico.",
          "O resultado é um experimento visual no estilo hybrid animation, que combina filmagens com animações 2D, inspirando-se em referências como O Incrível Mundo de Gumball e outros universos que misturam o digital ao real.",
        ],
      },
      {
        titulo: "Processo & composição.",
        texto: [
          "Para dar vida a essa ideia, combinei algumas filmagens feitas em diferentes pontos de São Paulo com elementos animados que ajudaram a construir a narrativa e a atmosfera. Alguns assets visuais foram adaptados e integrados para enriquecer a composição, garantindo uma fusão harmoniosa entre o real e o animado.",
          "O processo envolveu um trabalho cuidadoso de composição, ajustes de cor e tempo de animação para que as interações parecessem naturais, como se a própria cidade fizesse parte da história.",
        ],
      },
    ],
    galeria: ["/media/projetos/hybrid-media/51-photo-1.webp", "/media/projetos/hybrid-media/61-photo-2.webp", "/media/projetos/hybrid-media/71-photo-3.webp"],
  },
  {
    slug: "asafe-quirino",
    titulo: "Aulas de Bateria",
    cliente: "Asafe Quirino",
    ano: "2025",
    areas: ["Audiovisual", "Motion", "Design"],
    cor: "#ff2a1f",
    capa: "/media/capas/asafe-quirino.webp",
    loop: "/media/capas/asafe-quirino.mp4",
    video: {
      src: "/media/projetos/asafe-quirino/aulas-de-bateria.mp4",
      poster: "/media/projetos/asafe-quirino/poster.webp",
      vertical: true,
    },
    secoes: [
      {
        titulo: "Ritmo, didática e presença.",
        texto: [
          "Produção audiovisual para a série de aulas de bateria do Asafe Quirino. O conteúdo une dinâmica musical, didática visual e uma edição envolvente para criar vídeos que educam e inspiram músicos em formação dentro da comunidade.",
          "A proposta foi transformar a aula em uma experiência visual rica, onde cada detalhe técnico é apresentado com clareza sem perder a energia e o ritmo que fazem a diferença nas plataformas digitais.",
        ],
      },
    ],
    galeria: [],
  },
  {
    slug: "welcome-day",
    titulo: "Welcome Day",
    cliente: "CCRP",
    ano: "2025",
    areas: ["Motion", "Design"],
    cor: "#ff6a3d",
    capa: "/media/capas/welcome-day.webp",
    loop: "/media/capas/welcome-day.mp4",
    video: {
      src: "/media/projetos/welcome-day/motion-720.mp4",
      poster: "/media/projetos/welcome-day/poster.webp",
      vertical: false,
    },
    secoes: [
      {
        titulo: "Um evento que marca o começo.",
        texto: [
          "O Welcome Day é o evento de boas-vindas da CCRP, criado para receber novos membros e apresentar a cultura e os valores da comunidade. O projeto teve como objetivo desenvolver toda a identidade visual e as peças em motion design para tornar o evento mais imersivo e memorável.",
          "A proposta visual foi construída para transmitir acolhimento, energia e pertencimento, sentimentos centrais que o evento busca despertar em quem chega pela primeira vez.",
          "Cada peça foi pensada para funcionar tanto nas telas do evento quanto nas redes sociais, garantindo uma experiência visual coesa do início ao fim.",
        ],
      },
      {
        titulo: "Motion & atmosfera.",
        texto: [
          "O processo criativo envolveu o desenvolvimento de animações e peças gráficas que dialogassem com a identidade já existente da CCRP, ao mesmo tempo em que traziam uma linguagem mais dinâmica e atual para o contexto do evento.",
          "As animações foram construídas para criar transições fluidas entre os momentos do evento, guiando o público de forma orgânica ao longo da experiência. O vídeo de abertura foi a peça central, responsável por definir o tom e a energia de tudo que viria a seguir.",
        ],
      },
    ],
    galeria: [
      "/media/projetos/welcome-day/img-01.webp",
      "/media/projetos/welcome-day/img-03.webp",
      "/media/projetos/welcome-day/img-04.webp",
      "/media/projetos/welcome-day/img-05.webp",
      "/media/projetos/welcome-day/img-06.webp",
      "/media/projetos/welcome-day/img-07.webp",
      "/media/projetos/welcome-day/img-08.webp",
      "/media/projetos/welcome-day/img-09.webp",
      "/media/projetos/welcome-day/img-10.webp",
      "/media/projetos/welcome-day/img-11.webp",
      "/media/projetos/welcome-day/img-12.webp",
      "/media/projetos/welcome-day/img-13.webp",
    ],
  },
  {
    slug: "acampa-lkc",
    titulo: "Acampa 2033",
    cliente: "LKC",
    ano: "",
    areas: ["Audiovisual", "Motion"],
    cor: "#ff8a1f",
    capa: "/media/capas/acampa-lkc.webp",
    loop: "/media/capas/acampa-lkc.mp4",
    video: {
      src: "/media/projetos/acampa-lkc/highlights-720.mp4",
      poster: "/media/projetos/acampa-lkc/poster.webp",
      vertical: false,
    },
    secoes: [
      {
        titulo: "Experiências que ficam para sempre.",
        texto: [
          "O Acampa LKC 2033 é um evento voltado para jovens e adolescentes, marcado por grandes experiências com Deus.",
          "A nossa atuação no projeto consistiu na edição completa dos vídeos de cobertura e peças de comunicação, criação de animações e elementos de motion design para reforçar a identidade do evento, montagem de vinhetas e transições dinâmicas, garantindo ritmo e engajamento e adequação de formatos para diferentes canais de divulgação (redes sociais e telões).",
        ],
      },
      {
        titulo: "Energia, emoção e unidade visual.",
        texto: ["Um conjunto de materiais audiovisuais que ampliaram a presença do Acampa LKC 2033, transmitindo energia, emoção e unidade visual para os participantes."],
      },
    ],
    galeria: [
      "/media/projetos/acampa-lkc/img-01.webp",
      "/media/projetos/acampa-lkc/img-02.webp",
      "/media/projetos/acampa-lkc/img-03.webp",
      "/media/projetos/acampa-lkc/img-04.webp",
      "/media/projetos/acampa-lkc/img-05.webp",
    ],
  },
  {
    slug: "stalo",
    titulo: "Stalo",
    cliente: "Stalo Agência",
    ano: "2025",
    areas: ["Identidade Visual", "Estratégia"],
    cor: "#ffb800",
    capa: "/media/capas/stalo.webp",
    secoes: [],
    galeria: [
      "/media/projetos/stalo/logotipo.webp",
      "/media/projetos/stalo/estetica-da-disrupcao.webp",
      "/media/projetos/stalo/decomposicao-tecnica.webp",
      "/media/projetos/stalo/diagrama-de-eixos.webp",
      "/media/projetos/stalo/o-simbolo-torto.webp",
      "/media/projetos/stalo/variacoes-de-cor.webp",
      "/media/projetos/stalo/paleta-de-cores.webp",
      "/media/projetos/stalo/tipografia-a-voz.webp",
      "/media/projetos/stalo/elementos-de-apoio.webp",
      "/media/projetos/stalo/diretrizes-fotograficas.webp",
      "/media/projetos/stalo/nosso-tom-de-voz.webp",
      "/media/projetos/stalo/dos-and-donts.webp",
      "/media/projetos/stalo/design-real.webp",
      "/media/projetos/stalo/posts.webp",
      "/media/projetos/stalo/book-and-echobag.webp",
      "/media/projetos/stalo/mug-and-cards.webp",
      "/media/projetos/stalo/outdoor-2.webp",
      "/media/projetos/stalo/web.webp",
      "/media/projetos/stalo/screenshot.webp",
      "/media/projetos/stalo/encerramento.webp",
    ],
  },
  {
    slug: "crecei",
    titulo: "Brand Refresh",
    cliente: "CRECEI",
    ano: "2025",
    areas: ["Identidade Visual", "Design"],
    cor: "#0a6cff",
    capa: "/media/capas/crecei.webp",
    loop: "/media/capas/crecei.mp4",
    secoes: [
      {
        titulo: "Uma marca que cresce com propósito.",
        texto: [
          "O CRECEI é uma iniciativa voltada ao desenvolvimento humano e espiritual, e este projeto teve como objetivo renovar sua identidade visual para refletir com mais clareza os valores que a marca carrega: crescimento, transformação e pertencimento.",
          "O brand refresh partiu de uma análise profunda da essência da marca, resultando em uma linguagem visual mais coesa, moderna e com maior presença em diferentes aplicações, do digital ao impresso.",
          "O resultado é uma identidade que une força visual com sensibilidade humana, posicionando o CRECEI como uma referência em seu segmento.",
        ],
      },
      {
        titulo: "Processo & identidade.",
        texto: [
          "O processo criativo envolveu a revisão de todos os elementos que compõem a identidade do CRECEI: tipografia, paleta de cores, símbolo e suas variações de aplicação. Cada decisão foi tomada com base nos pilares da marca e na experiência que ela proporciona ao seu público.",
          "A tipografia foi escolhida para transmitir seriedade e acolhimento ao mesmo tempo. A paleta foi refinada para garantir contraste e legibilidade, sem perder a identidade original que já existia na marca.",
        ],
      },
    ],
    galeria: [
      "/media/projetos/crecei/img-01.webp",
      "/media/projetos/crecei/img-02.webp",
      "/media/projetos/crecei/img-03.webp",
      "/media/projetos/crecei/img-04.webp",
      "/media/projetos/crecei/img-05.webp",
      "/media/projetos/crecei/img-06.webp",
      "/media/projetos/crecei/img-07.webp",
      "/media/projetos/crecei/img-08.webp",
    ],
  },
  {
    slug: "charlotte",
    titulo: "Charlotte",
    cliente: "Charlotte",
    ano: "2025",
    areas: ["Identidade Visual", "Design"],
    cor: "#ff0f4f",
    capa: "/media/capas/charlotte.webp",
    loop: "/media/capas/charlotte.mp4",
    secoes: [
      {
        titulo: "Sofisticação & atemporalidade.",
        texto: [
          "Charlotte nasceu da união entre sofisticação e atemporalidade, trazendo ao mercado um novo conceito em joias e semijoias de prata. Com um design elegante e identidade visual refinada, a marca foi cuidadosamente desenvolvida para refletir exclusividade, qualidade e modernidade.",
          "Cada detalhe foi pensado para traduzir a essência da marca: uma curadoria impecável de peças, aliada a uma narrativa visual que transmite luxo acessível e autenticidade.",
          "Charlotte não é apenas uma marca de joias; é uma expressão de estilo e personalidade.",
        ],
      },
      {
        titulo: "Luxo acessível, identidade real.",
        texto: [
          "Charlotte não é apenas uma marca de joias e semijoias, mas uma expressão de estilo, personalidade e confiança. A ideia central é oferecer peças refinadas que complementam a identidade de quem as usa, trazendo um toque de luxo acessível e duradouro.",
          "A Charlotte é elegante, confiante e moderna, mas sem ser distante. Ela conversa com seu público de maneira envolvente, transmitindo confiança e desejo, sem exageros. Seu tom de voz é refinado, mas acessível, criando uma conexão genuína com quem busca peças que marcam presença.",
        ],
      },
      {
        titulo: "Feminilidade forte e atemporal.",
        texto: [
          "Charlotte nasce da fusão entre sofisticação e ousadia, trazendo ao mercado joias e semijoias de prata que representam a essência da feminilidade forte e atemporal. A marca se posiciona como um símbolo de elegância autêntica, onde cada peça carrega uma história e um propósito: exaltar a beleza única de quem as usa.",
          "Sua identidade visual foi cuidadosamente estruturada para refletir requinte, intensidade e calor emocional. A paleta de cores combina a profundidade e a nobreza do Blue Sapphire, transmitindo confiança e exclusividade; a energia vibrante do Fuchsia Red, que simboliza paixão e poder; a sofisticação do Copper Brown, evocando luxo e durabilidade; e a suavidade moderna do Pale Blush, equilibrando delicadeza e refinamento.",
        ],
      },
    ],
    galeria: [
      "/media/projetos/charlotte/capa.webp",
      "/media/projetos/charlotte/img-01.webp",
      "/media/projetos/charlotte/img-02.webp",
      "/media/projetos/charlotte/img-03.webp",
      "/media/projetos/charlotte/img-04.webp",
      "/media/projetos/charlotte/img-05.webp",
      "/media/projetos/charlotte/img-06.webp",
      "/media/projetos/charlotte/img-07.webp",
      "/media/projetos/charlotte/img-08.webp",
      "/media/projetos/charlotte/img-09.webp",
      "/media/projetos/charlotte/img-10.webp",
      "/media/projetos/charlotte/img-11.webp",
    ],
  },
  {
    slug: "wave-agency",
    titulo: "Wave",
    cliente: "Wave Agency",
    ano: "2024",
    areas: ["Identidade Visual", "Design"],
    cor: "#ff4b0a",
    capa: "/media/capas/wave-agency.webp",
    secoes: [
      {
        titulo: "Ideias que viram realidade.",
        texto: [
          "Nascida da parceria de dois amigos que dominam diferentes áreas do marketing, surge a Wave. A agência tem como missão trazer soluções criativas e estratégicas em marketing, design e mídia social, ajudando seus clientes a atingir seus objetivos de forma impactante e memorável para o público-alvo.",
          "A Wave transforma ideias em realidade, impulsionando inovação e criando conexões emocionais através de estratégias inteligentes e design diferenciado.",
          "Com o propósito de apresentar uma nova abordagem e comunicação, a agência desenvolveu uma nova identidade visual e estratégias de marca, redefinindo sua presença e propósito no mercado.",
        ],
      },
    ],
    galeria: [
      "/media/projetos/wave-agency/capa.webp",
      "/media/projetos/wave-agency/img-01.webp",
      "/media/projetos/wave-agency/img-02.webp",
      "/media/projetos/wave-agency/img-03.webp",
      "/media/projetos/wave-agency/img-04.webp",
      "/media/projetos/wave-agency/img-05.webp",
      "/media/projetos/wave-agency/img-06.webp",
      "/media/projetos/wave-agency/img-07.webp",
      "/media/projetos/wave-agency/img-08.webp",
      "/media/projetos/wave-agency/img-09.webp",
      "/media/projetos/wave-agency/img-10.webp",
      "/media/projetos/wave-agency/img-11.webp",
      "/media/projetos/wave-agency/img-12.webp",
      "/media/projetos/wave-agency/img-13.webp",
      "/media/projetos/wave-agency/img-14.webp",
      "/media/projetos/wave-agency/img-15.webp",
      "/media/projetos/wave-agency/img-16.webp",
    ],
  },
];

export const projetoPorSlug = (slug: string) => projetos.find((p) => p.slug === slug);
