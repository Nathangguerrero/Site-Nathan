"use client";

import { banco, prontfolio, studio } from "@/lib/contatos";
import { useRef, useState } from "react";
import { foco, macio, mistura, usePalco, vai } from "@/lib/palco";
import { projetos } from "@/lib/projetos";
import { rolarPara } from "@/lib/rolagem";
import { Elo } from "../projeto/Elo";
import { Seta } from "../Seta";
import { Marcas } from "./Marcas";

const servicos: { nome: string; texto: string; ver: (string | { nome: string; url: string })[] }[] = [
  {
    nome: "IA com direção",
    texto: "Imagem, vídeo e produto criados com IA e direção criativa, pra ferramenta seguir a ideia. E ensino a criar assim, sem complicar.",
    ver: [
      { nome: "Stalo Studio", url: studio },
      { nome: "Prontfólio", url: prontfolio },
      { nome: "Banco de Direções", url: banco },
    ],
  },
  {
    nome: "Tecnologia",
    texto: "Sites, plataformas e ferramentas próprias, do desenho da tela até o ar. Bonito de ver e fácil de usar.",
    ver: ["site-stalo", "stalo-studio", "prontfolio"],
  },
  { nome: "Estratégia", texto: "Posicionamento, percepção e direção definidos para construir marcas com clareza, consistência e valor.", ver: ["stalo", "wave-agency", "crecei"] },
  { nome: "Direção Criativa", texto: "Conceito, narrativa e direção visual para campanhas, identidades e experiências com impacto real.", ver: ["hybrid-media", "acampa-lkc", "charlotte"] },
  { nome: "Audiovisual", texto: "Produção e direção audiovisual para conteúdos que conectam estética, narrativa e intenção.", ver: ["riberalves", "lkc-con-anuncio", "asafe-quirino"] },
  { nome: "Motion Design", texto: "Motion graphics e animações desenvolvidas para dar ritmo, profundidade e vida à comunicação.", ver: ["o-que-e-a-stalo", "welcome-day", "matriculas-crecei"] },
  { nome: "Identidade Visual", texto: "Sistemas visuais completos, com personalidade, consistência e presença em cada detalhe da marca.", ver: ["charlotte", "stalo", "wave-agency"] },
];
/** Imagens que se revezam enquanto o quadro cresce; a última é o vídeo que vira fundo. */
const troca = [
  { src: "/media/capas/troca-stalo.webp" },
  { src: "/media/capas/riberalves.webp" },
  // Em pé, no celular, a primeira cortaria a logo.
  { src: "/media/capas/troca-crecei.webp", cel: "/media/capas/troca-crecei-cel.webp" },
];

export function Servicos() {
  const [ativo, setAtivo] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const abas = useRef<HTMLDivElement>(null);
  const s = servicos[ativo];

  const ref = usePalco<HTMLElement>((u, el) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const q = (n: string) => el.querySelector<HTMLElement>(`[data-${n}]`)!;
    const k = vai(u, 0.1, 1.5);
    const g = macio(k);
    const caixa = q("caixa");
    caixa.style.width = `${mistura(Math.max(w * 0.1, 92), w + 2, g)}px`;
    caixa.style.height = `${mistura(Math.max(w * 0.12, 116), h, g ** 1.15)}px`;
    caixa.style.borderRadius = `${mistura(10, 0, g)}px`;
    el.querySelectorAll<HTMLElement>("[data-palavra]").forEach((p) => (p.style.opacity = String(1 - vai(k, 0.1, 0.8))));
    const qual = k < 0.12 ? 0 : k < 0.26 ? 1 : k < 0.42 ? 2 : 3;
    [...caixa.children].forEach((c, i) => ((c as HTMLElement).style.visibility = i === qual ? "visible" : "hidden"));
    const v = video.current!;
    if (u > -0.5 && u < 4.2) {
      if (v.paused) void v.play().catch(() => {});
    } else if (!v.paused) v.pause();
    foco(q("painel"), vai(u, 1.6, 2.05), 22);

    // Folha branca de cantos redondos descendo por cima.
    const d = macio(vai(u, 3.1, 3.95));
    const folha = q("folha");
    folha.style.visibility = d ? "visible" : "hidden";
    folha.style.clipPath = d === 1 ? "none" : `inset(0 0 ${(1 - d) * 100}% 0 round 0 0 ${mistura(48, 20, d)}px ${mistura(48, 20, d)}px)`;
  });

  const teclar = (e: React.KeyboardEvent) => {
    const passo = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    const i = (ativo + passo + servicos.length) % servicos.length;
    setAtivo(i);
    (abas.current!.children[i] as HTMLElement).focus();
  };

  return (
    <section ref={ref} className="relative h-[530svh] rounded-t-[2.5rem] bg-claro">
      <span id="servicos" className="absolute top-[245svh]" />
      <span id="marcas" className="absolute top-[415svh]" />
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0 grid place-content-center">
          <div className="relative flex items-center">
            <p data-palavra aria-hidden className="titulo absolute right-full mr-[1.6vw] text-[clamp(1.9rem,4.4vw,5rem)] whitespace-nowrap">
              <Aspas className="right-[calc(100%-0.15em)] bottom-[calc(100%+0.12em)] lg:right-[calc(100%+0.12em)] lg:bottom-[calc(100%+0.3em)]" />
              O que
            </p>
            <div data-caixa className="relative shrink-0 overflow-hidden bg-preto">
              {troca.map(({ src, cel }) => (
                <picture key={src}>
                  {cel && <source srcSet={cel} media="(max-width: 767px)" />}
                  <img src={src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </picture>
              ))}
              <video ref={video} poster="/media/home/hibrido.webp" muted loop playsInline preload="none" aria-hidden className="absolute inset-0 h-full w-full object-cover">
                <source src="/media/home/hibrido-720.mp4" media="(max-width: 767px)" />
                <source src="/media/home/hibrido.mp4" />
              </video>
            </div>
            <p data-palavra aria-hidden className="titulo absolute left-full ml-[1.6vw] text-[clamp(1.9rem,4.4vw,5rem)] whitespace-nowrap">
              faço
              <Aspas className="top-[calc(100%+0.18em)] left-[calc(100%-0.15em)] rotate-180 lg:top-[calc(100%+0.36em)] lg:left-[calc(100%+0.12em)]" />
            </p>
          </div>
        </div>

        <div data-painel className="margem absolute inset-0 flex flex-col justify-center bg-black/45 pt-16 text-white">
          <div className="mx-auto w-full max-w-[74rem]">
            <h2 className="titulo text-[clamp(2.8rem,5vw,5.6rem)]">Serviços</h2>
            <div ref={abas} role="tablist" aria-label="Serviços" onKeyDown={teclar} className="sem-barra mt-5 flex overflow-x-auto lg:mt-8">
              {servicos.map((x, i) => (
                <button
                  key={x.nome}
                  type="button"
                  role="tab"
                  id={`aba-${i}`}
                  aria-selected={i === ativo}
                  aria-controls="servico"
                  tabIndex={i === ativo ? 0 : -1}
                  onClick={() => setAtivo(i)}
                  className={`nota shrink-0 rounded-t-2xl px-5 py-3.5 -outline-offset-4 transition-colors lg:px-6 ${i === ativo ? "bg-[rgb(22_14_18/.82)]" : "text-white/85 hover:text-white"}`}
                >
                  {x.nome}
                </button>
              ))}
            </div>
            <div
              id="servico"
              role="tabpanel"
              aria-labelledby={`aba-${ativo}`}
              className={`grid gap-7 bg-[rgb(22_14_18/.82)] p-6 curto:gap-4 curto:p-5 lg:grid-cols-2 lg:gap-14 lg:p-10 ${ativo ? "rounded-3xl" : "rounded-3xl rounded-tl-none"}`}
            >
              <div key={s.nome} className="foca flex flex-col items-start">
                <h3 className="text-[clamp(2.1rem,3.9vw,4.2rem)] curto:text-[1.8rem] leading-none font-medium tracking-[-0.055em]">{s.nome}</h3>
                <p className="mt-5 max-w-[30em] text-lg leading-snug curto:mt-3 curto:text-base text-white/85 lg:min-h-[7.5rem]">{s.texto}</p>
                <button
                  type="button"
                  onClick={() => rolarPara("#contato", { duracao: 1.8 })}
                  className="mt-6 rounded-full bg-white px-6 py-3 curto:mt-4 curto:py-2.5 font-medium text-preto transition-colors hover:bg-laranja"
                >
                  Pedir orçamento →
                </button>
              </div>
              <div key={ativo} className="foca lg:border-l lg:border-white/15 lg:pl-14">
                <p className="nota text-white/65">Já fiz</p>
                <ul className="mt-2 lg:mt-3">
                  {s.ver.map((v) => {
                    const p = typeof v === "string" ? projetos.find((x) => x.slug === v)! : null;
                    const nome = p ? (p.cliente.includes(p.titulo) ? p.cliente : `${p.titulo}, ${p.cliente}`) : (v as { nome: string }).nome;
                    const estilo = "nota flex items-center gap-3 py-3.5 transition-colors curto:py-2.5 hover:text-laranja lg:py-4.5";
                    const marca = (
                      <svg viewBox="0 0 20 20" aria-hidden className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.3">
                        <circle cx="10" cy="10" r="8.5" />
                        <path d="M6.5 10.2l2.4 2.4 4.6-5" />
                      </svg>
                    );
                    return (
                      <li key={nome} className="border-b border-white/15 last:border-0">
                        {typeof v === "string" ? (
                          <Elo href={`/projetos/${v}`} className={estilo}>
                            {marca}
                            {nome}
                          </Elo>
                        ) : (
                          <a href={v.url} target="_blank" rel="noopener noreferrer" className={estilo}>
                            {marca}
                            {nome} <Seta />
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div data-folha className="invisible absolute inset-0 bg-claro">
          <Marcas />
        </div>
      </div>
    </section>
  );
}

/** Aspas de abrir, medidas pelo tamanho do título. Giradas, viram as de fechar. */
function Aspas({ className }: { className: string }) {
  const marca = "M44 0C17 6 0 25 0 49c0 14 9 23 21 23s21-9 21-20-8-19-19-19c-2 0-4 0-5 1C21 22 31 13 47 9Z";
  return (
    <svg viewBox="0 0 102 72" fill="currentColor" className={`absolute w-[1.75em] text-laranja ${className}`}>
      <path d={marca} />
      <path d={marca} transform="translate(55)" />
    </svg>
  );
}
