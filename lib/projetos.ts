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
  /** Endereço no ar, quando o projeto é um site. */
  site?: string;
  video?: { src: string; poster: string; vertical: boolean };
  secoes: { titulo: string; texto: string[] }[];
  galeria: string[];
};

export const projetos: Projeto[] = [
  // Motions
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
    ano: "2023",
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

  // Sites
  {
    slug: "prontfolio",
    titulo: "Prontfólio",
    cliente: "Stalo Agência",
    ano: "2026",
    areas: ["Produto", "Site", "Identidade Visual"],
    cor: "#c3e600",
    capa: "/media/capas/prontfolio.webp",
    loop: "/media/capas/prontfolio.mp4",
    site: "https://prontfolio.staloagc.com.br",
    secoes: [
      {
        titulo: "As artes existem. O portfólio, não.",
        texto: [
          "Todo designer e social media conhece a cena: alguém pede o portfólio e a resposta é “te mando amanhã”. As artes estão prontas. O que trava é escolher, organizar e escrever.",
          "O Prontfólio resolve essa parte. A pessoa joga as artes numa pasta, responde seis perguntas e sai com um site e um PDF. São quatro modelos, com o design já dirigido. Criei o produto, a marca e o site.",
        ],
      },
      {
        titulo: "A abertura já é a explicação.",
        texto: [
          "A página começa bagunçada, com artes tortas e arquivos chamados “post_FINAL_agora_vai.png”. Conforme a pessoa rola, cada peça voa para o lugar e vira um portfólio. O produto fica claro sem precisar de texto.",
          "O logo segue a mesma lógica: cada letra tem uma fonte, e juntas formam uma palavra só.",
        ],
      },
      {
        titulo: "O site inteiro é uma pasta.",
        texto: [
          "Cada seção é uma folha com aba, que empilha sobre a anterior. Fita adesiva, recorte e adesivo dão o clima de colagem, e a Pastinha, a personagem, acompanha a visita.",
          "Dá pra testar ali mesmo: a pessoa responde três perguntas e vê a capa mudar. As artes dos exemplos são de marcas fictícias, desenhadas para o projeto.",
        ],
      },
    ],
    galeria: [
      "/media/projetos/prontfolio/pronto.webp",
      "/media/projetos/prontfolio/desculpas.webp",
      "/media/projetos/prontfolio/perguntas.webp",
      "/media/projetos/prontfolio/modelos.webp",
      "/media/projetos/prontfolio/pdf.webp",
      "/media/projetos/prontfolio/pasta.webp",
      "/media/projetos/prontfolio/celular.webp",
    ],
  },
  {
    slug: "stalo-studio",
    titulo: "Stalo Studio",
    cliente: "Stalo Agência",
    ano: "2026",
    areas: ["Produto", "Site", "Motion"],
    cor: "#d21cc0",
    capa: "/media/capas/stalo-studio.webp",
    loop: "/media/capas/stalo-studio.mp4",
    site: "https://studio.staloagc.com.br",
    secoes: [
      {
        titulo: "Da ideia ao vídeo pronto.",
        texto: [
          "O Stalo Studio é um estúdio de vídeo que funciona dentro do Claude Code ou do Codex. A pessoa conta a ideia em português, vê uma prévia, pede ajustes e recebe o vídeo com a própria marca.",
          "Criei o produto e o site. O desafio era falar com dois públicos: quem nunca editou um vídeo e quem já trabalha com motion e quer dirigir cada curva.",
        ],
      },
      {
        titulo: "Mostrar direção em vez de explicar.",
        texto: [
          "“Direção” é uma palavra abstrata, então ela virou brinquedo. Em “Dirija você”, a pessoa escolhe ritmo, destaque e curva, e a cena muda na hora. Dá pra entender sem conhecer nenhum termo técnico.",
          "Logo antes, a mesma ideia aparece escrita de dois jeitos: o pedido comum e o pedido dirigido. A diferença fica clara antes de qualquer argumento de venda.",
        ],
      },
      {
        titulo: "A palavra final é sua.",
        texto: [
          "Todo vídeo chega aberto num editor próprio, pra trocar texto, cortar, mexer no som e exportar de novo. A IA faz a primeira versão, e a pessoa decide o resto.",
          "O visual é um palco escuro, em que a cor funciona como luz. A estrela de vidro conduz a página, e os filmes feitos no estúdio são o destaque.",
        ],
      },
    ],
    galeria: [
      "/media/projetos/stalo-studio/editor.webp",
      "/media/projetos/stalo-studio/formatos.webp",
      "/media/projetos/stalo-studio/dirija-voce.webp",
      "/media/projetos/stalo-studio/celular.webp",
      "/media/projetos/stalo-studio/exemplos.webp",
      "/media/projetos/stalo-studio/convite.webp",
    ],
  },
  {
    slug: "site-stalo",
    titulo: "Site da Stalo",
    cliente: "Stalo Agência",
    ano: "2026",
    areas: ["Site", "Design", "Motion"],
    cor: "#a13dff",
    capa: "/media/capas/site-stalo.webp",
    loop: "/media/capas/site-stalo.mp4",
    site: "https://staloagc.com.br",
    secoes: [
      {
        titulo: "A ideia nasce na sua frente.",
        texto: [
          "O site é a primeira conversa da Stalo com quem pensa em contratar a agência. Eu não queria só dizer que ela une design e tecnologia. Queria mostrar.",
          "Por isso a abertura é uma mesa de trabalho. A estrela da marca virou vidro e gira no centro, com o painel de design de um lado e o código do outro.",
        ],
      },
      {
        titulo: "Primeiro o problema. Depois o serviço.",
        texto: [
          "Antes de listar o que a Stalo faz, o site fala do que incomoda quem chegou: a marca que não gera atenção, engajamento ou vendas. A resposta vem em letra gigante: é a estratégia.",
          "Só então entram os serviços, os trabalhos e as marcas que já confiaram. Os botões falam como o cliente. Em vez de “solicitar orçamento”, “quero fazer minha marca crescer”.",
        ],
      },
      {
        titulo: "Um site que muda com o calendário.",
        texto: [
          "O fundo claro, em lilás e pêssego, deixa o degradê da marca para o que importa. No convite final, tudo escurece e a estrela volta grande.",
          "No fim do ano, a estrela ganha gorro e cai neve na página. Passada a data, o site volta ao normal sozinho.",
        ],
      },
    ],
    galeria: [
      "/media/projetos/site-stalo/estrategia.webp",
      "/media/projetos/site-stalo/servicos.webp",
      "/media/projetos/site-stalo/trabalhos.webp",
      "/media/projetos/site-stalo/celular.webp",
      "/media/projetos/site-stalo/produtos.webp",
      "/media/projetos/site-stalo/convite.webp",
    ],
  },
  {
    slug: "banco-de-direcoes",
    titulo: "Banco de Direções",
    cliente: "Projeto próprio",
    ano: "2026",
    areas: ["Produto", "Site", "Ilustração"],
    cor: "#ff4d00",
    capa: "/media/capas/banco-de-direcoes.webp",
    loop: "/media/capas/banco-de-direcoes.mp4",
    site: "https://prompts.nathangguerrero.com.br",
    secoes: [
      {
        titulo: "IA sem direção é ruído.",
        texto: [
          "Lista de prompt tem em todo lugar. O que falta é entender por que um pedido funciona e o outro não. O Banco de Direções é um site gratuito que junta as duas coisas.",
          "Cada direção traz o prompt, o resultado e a explicação. Quando dá, mostra também o mesmo pedido sem direção, lado a lado. É aí que a pessoa aprende.",
        ],
      },
      {
        titulo: "Uma linha que se desembola.",
        texto: [
          "A frase virou desenho. Na abertura, um novelo de rabiscos se desfaz e forma um olho: primeiro o ruído, depois a direção.",
          "Daí saiu a identidade inteira. Cada direção tem um pôster feito com uma linha só sobre um recorte de papel, em laranja, preto e areia. Os desenhos são feitos em código, por isso conseguem se mover e virar outros.",
        ],
      },
      {
        titulo: "Achar, copiar e usar.",
        texto: [
          "Quem chega com pressa copia o prompt direto do pôster. Quem quer adaptar preenche os campos, e o texto muda na hora. O que ficou vazio continua marcado.",
          "A escolha é pela tarefa, como cobrar um pagamento ou fazer a foto de um produto, porque ninguém acorda pensando em qual ferramenta usar. E tem tema escuro.",
        ],
      },
    ],
    galeria: [
      "/media/projetos/banco-de-direcoes/posteres.webp",
      "/media/projetos/banco-de-direcoes/prompt.webp",
      "/media/projetos/banco-de-direcoes/tema-escuro.webp",
      "/media/projetos/banco-de-direcoes/comparacao.webp",
      "/media/projetos/banco-de-direcoes/direcao.webp",
      "/media/projetos/banco-de-direcoes/manifesto.webp",
      "/media/projetos/banco-de-direcoes/celular.webp",
    ],
  },

  // Designs
  {
    slug: "stalo",
    titulo: "Stalo",
    cliente: "Stalo Agência",
    ano: "2025",
    areas: ["Identidade Visual", "Estratégia"],
    cor: "#ffb800",
    capa: "/media/capas/stalo.webp",
    secoes: [
      {
        titulo: "Grandes ideias nascem em um estalo.",
        texto: [
          "A Stalo é a minha agência de comunicação criativa. A marca parte do próprio nome: o estalo, aquele segundo em que a ideia aparece e tudo começa a andar.",
          "Assino a estratégia, a direção e o design. O desafio era mostrar os dois lados da agência na mesma marca: a faísca criativa e a precisão técnica de quem tira a ideia do papel.",
        ],
      },
      {
        titulo: "Torta de propósito.",
        texto: [
          "O símbolo é uma estrela irregular e inclinada. Reta e simétrica, ela seria só mais uma estrela. Torta, parece que acabou de se mexer. Cada ponta representa uma parte do trabalho: insight, estratégia, tecnologia, movimento e conexão humana.",
          "No logotipo, o “S” foge do desenho das outras letras e faz o olho parar. O degradê vai do roxo ao laranja, da ideia à execução.",
        ],
      },
      {
        titulo: "Uma marca que também sabe falar.",
        texto: [
          "A Plus Jakarta Sans cuida da clareza. A DM Serif Display entra só no destaque, como na palavra “estalo”. Nas peças, a estrela cresce até sair do quadro, e linhas curvas conduzem o olhar.",
          "A voz segue a mesma ideia. No lugar de “oferecemos soluções gráficas de qualidade”, a Stalo diz “a sua marca precisa de um estalo”. Tudo isso virou um brandbook, que orienta do cartão ao outdoor, do post ao site.",
        ],
      },
    ],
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
