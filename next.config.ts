import type { NextConfig } from "next";

// Endereços do site antigo (estático) continuam funcionando.
const slugs = [
  "riberalves", "matriculas-crecei", "o-que-e-a-stalo", "lkc-con-anuncio", "hybrid-media", "asafe-quirino",
  "welcome-day", "acampa-lkc", "stalo", "crecei", "charlotte", "wave-agency",
];
const apelidos: Record<string, string> = {
  "lkc-con-chamada": "lkc-con-anuncio",
  "asafe-quirino-aulas": "asafe-quirino",
};

const config: NextConfig = {
  async redirects() {
    const pares = [...slugs.map((s) => [s, s]), ...Object.entries(apelidos)];
    return [
      ...pares.flatMap(([de, para]) => [
        { source: `/pages/${de}`, destination: `/projetos/${para}`, permanent: true },
        { source: `/pages/${de}.html`, destination: `/projetos/${para}`, permanent: true },
      ]),
      // A pasta de mídia mudou de lugar; imagens já compartilhadas ou indexadas seguem abrindo.
      { source: "/assets/images/projects/stalo-agencia/:arquivo", destination: "/media/projetos/o-que-e-a-stalo/:arquivo", permanent: true },
      { source: "/assets/images/projects/wave/:arquivo", destination: "/media/projetos/wave-agency/:arquivo", permanent: true },
      { source: "/assets/images/projects/:caminho*", destination: "/media/projetos/:caminho*", permanent: true },
      { source: "/assets/images/logo/og-image.jpg", destination: "/opengraph-image.jpg", permanent: false },
      { source: "/privacidade.html", destination: "/privacidade", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
};

export default config;
