"use client";

import { Stalo } from "@/components/inicio/Stalo";
import { Simbolo } from "@/components/Simbolo";
import { banco, prontfolio, studio } from "@/lib/contatos";
import { usePalco, vai } from "@/lib/palco";

/** Peça solta em volta do logo: x, y e largura em % da tela (computador e celular), giro e profundidade. */
type Peca = { nome: string; pc: [number, number, number]; cel: [number, number, number]; giro: number; fundo: number };

const motions: Peca[] = [
  { nome: "voz", pc: [4, 13, 20], cel: [-8, 11, 52], giro: -7, fundo: 0.3 },
  { nome: "coragem", pc: [75, 10, 21], cel: [54, 17, 52], giro: 6, fundo: 0.5 },
  { nome: "faisca", pc: [1.5, 66, 21], cel: [-6, 74, 50], giro: 5, fundo: 0.55 },
  { nome: "atencao", pc: [77, 65, 20], cel: [56, 79, 50], giro: -6, fundo: 0.25 },
  { nome: "quadrado", pc: [40, 81, 17], cel: [24, 90, 46], giro: 3, fundo: 0.7 },
];
const artes: Peca[] = [
  { nome: "mare", pc: [3, 12, 13], cel: [-6, 11, 33], giro: -9, fundo: 0.3 },
  { nome: "biscoito", pc: [20, 5, 9.5], cel: [30, 9, 24], giro: 7, fundo: 0.6 },
  { nome: "sabado", pc: [69, 5, 10.5], cel: [57, 13, 26], giro: -6, fundo: 0.5 },
  { nome: "cobogo", pc: [83, 13, 13], cel: [81, 9, 32], giro: 8, fundo: 0.25 },
  { nome: "broa", pc: [5, 60, 12], cel: [-7, 75, 32], giro: 7, fundo: 0.5 },
  { nome: "pranchas", pc: [21, 77, 11], cel: [27, 84, 27], giro: -8, fundo: 0.7 },
  { nome: "coado", pc: [67, 78, 11], cel: [56, 86, 26], giro: 9, fundo: 0.65 },
  { nome: "dente", pc: [82, 57, 13], cel: [77, 73, 33], giro: -7, fundo: 0.35 },
];
const posteres: Peca[] = [
  { nome: "balao", pc: [3, 11, 13], cel: [-7, 10, 33], giro: -7, fundo: 0.3 },
  { nome: "perfume", pc: [20, 4, 9.5], cel: [31, 7, 24], giro: 6, fundo: 0.6 },
  { nome: "lampada", pc: [69.5, 4, 10], cel: [58, 11, 25], giro: -6, fundo: 0.5 },
  { nome: "rosto", pc: [83, 12, 13], cel: [82, 8, 32], giro: 7, fundo: 0.25 },
  { nome: "lapis", pc: [5, 58, 12], cel: [-7, 76, 32], giro: 6, fundo: 0.5 },
  { nome: "xicara", pc: [21, 76, 10.5], cel: [28, 85, 26], giro: -7, fundo: 0.7 },
  { nome: "retrato", pc: [67.5, 77, 10.5], cel: [57, 86, 25], giro: 8, fundo: 0.65 },
  { nome: "mao", pc: [82, 56, 13], cel: [78, 74, 32], giro: -6, fundo: 0.35 },
];

/** A agência e os três produtos do Nathan, cada um numa tela com a cara da própria marca. Cada tela cobre a anterior. */
export function Produtos() {
  const ref = usePalco<HTMLElement>((u, el) => {
    const h = window.innerHeight;
    [...el.querySelectorAll<HTMLElement>("article")].forEach((tela, i, telas) => {
      const t = u - i;
      const coberta = i === telas.length - 1 ? 0 : vai(t, 0.1, 1);
      tela.style.transform = coberta ? `scale(${1 - coberta * 0.08})` : "none";
      tela.querySelectorAll<HTMLElement>("[data-peca-solta]").forEach((p) => {
        const f = Number(p.dataset.pecaSolta);
        p.style.transform = `translate3d(0,${-t * f * h * 0.55}px,0) rotate(${Number(p.dataset.giro) * (1 - t * 0.9)}deg)`;
      });
      const naTela = t > -0.9 && t < 0.98;
      tela.querySelectorAll("video").forEach((v) => {
        if (naTela && v.paused) void v.play().catch(() => {});
        else if (!naTela && !v.paused) v.pause();
      });
    });
  });

  return (
    <section ref={ref} id="produtos" aria-label="O que eu criei" className="relative bg-claro">
      <Stalo />
      <Tela
        className="bg-[radial-gradient(60%_70%_at_50%_104%,#ff6a2b_0%,#d21cc0_28%,#5b16b8_52%,transparent_78%),linear-gradient(#07060f,#0d0720)] text-white"
        logo="/media/produtos/logo-studio.webp"
        larguraLogo="w-[min(76vw,46rem)] lg:w-[44vw]"
        nome="Stalo Studio"
        texto="Um estúdio de vídeo dentro do Claude Code ou do Codex. Você conta a ideia em português e recebe o vídeo pronto, com a sua marca."
        url={studio}
        botao="bg-white text-preto hover:bg-[#d21cc0] hover:text-white"
      >
        {motions.map((m) => (
          <Solta key={m.nome} {...m} className="aspect-video overflow-hidden rounded-xl ring-1 ring-white/15">
            <video src={`/media/produtos/studio-${m.nome}.mp4`} poster={`/media/produtos/studio-${m.nome}.webp`} muted loop playsInline preload="none" className="h-full w-full object-cover" />
          </Solta>
        ))}
      </Tela>
      <Tela
        className="bg-[#d2f500] text-[#1b0724]"
        logo="/media/produtos/logo-prontfolio.svg"
        larguraLogo="w-[min(80vw,46rem)] lg:w-[46vw]"
        nome="Prontfólio"
        texto="Jogue suas artes numa pasta, responda seis perguntas e saia com um site e um PDF de portfólio pra mandar pros clientes."
        url={prontfolio}
        botao="bg-[#1b10d6] text-white hover:bg-[#1b0724]"
      >
        {artes.map((a) => (
          <Solta key={a.nome} {...a} className="bg-white p-[0.55vw] shadow-[0_10px_30px_rgb(27_7_36/.18)] max-lg:p-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/media/produtos/${a.nome}.webp`} alt="" loading="lazy" className="block w-full rounded-[3px]" />
          </Solta>
        ))}
      </Tela>
      <Tela
        className="bg-[#f0ece6] text-black"
        logo="/media/produtos/logo-banco.webp"
        simbolo
        larguraLogo="w-[min(86vw,50rem)] lg:w-[49vw]"
        nome="Banco de Direções"
        texto="Prompts prontos pra copiar, com a explicação de por que funcionam. Tudo de graça."
        url={banco}
        botao="bg-black text-[#f0ece6] hover:bg-[#ff4d00] hover:text-black"
      >
        {posteres.map((p) => (
          <Solta key={p.nome} {...p} className="overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/media/produtos/banco-${p.nome}.webp`} alt="" loading="lazy" className="block w-full" />
          </Solta>
        ))}
      </Tela>
    </section>
  );
}

function Solta({ pc, cel, giro, fundo, className, children }: Peca & { className: string; children: React.ReactNode }) {
  return (
    <div
      aria-hidden
      data-peca-solta={fundo}
      data-giro={giro}
      className={`absolute top-[var(--cy)] left-[var(--cx)] w-[var(--cl)] curto:w-[calc(var(--cl)*0.74)] lg:top-[var(--y)] lg:left-[var(--x)] lg:w-[var(--l)] ${className}`}
      style={{ "--x": `${pc[0]}%`, "--y": `${pc[1]}%`, "--l": `${pc[2]}vw`, "--cx": `${cel[0]}%`, "--cy": `${cel[1]}%`, "--cl": `${cel[2]}vw` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

function Tela(t: { className: string; logo: string; simbolo?: boolean; larguraLogo: string; nome: string; texto: string; url: string; botao: string; children: React.ReactNode }) {
  return (
    <article className={`sticky top-0 grid h-svh place-items-center overflow-clip rounded-t-[2.5rem] ${t.className}`}>
      {t.children}
      <div className="relative flex flex-col items-center px-5 text-center">
        <p className="nota">Criado por mim</p>
        <h2 className={`mt-6 flex items-start gap-[2%] curto:mt-4 ${t.larguraLogo}`}>
          {t.simbolo && <Simbolo nome={t.nome} className="w-[11.5%] -translate-y-[11%]" />}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={t.logo} alt={t.nome} className="min-w-0 flex-1" />
        </h2>
        <p className="mt-7 max-w-[27em] text-lg leading-snug text-balance curto:mt-4 curto:text-base lg:mt-9 lg:text-[1.35rem]">{t.texto}</p>
        <a
          href={t.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-7 rounded-full px-7 py-3.5 text-lg curto:mt-4 curto:py-2.5 curto:text-base font-medium transition-colors lg:mt-9 ${t.botao}`}
        >
          Conhecer o {t.nome} →
        </a>
      </div>
    </article>
  );
}
