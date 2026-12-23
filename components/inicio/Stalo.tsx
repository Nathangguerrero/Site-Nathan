"use client";

import { useRef } from "react";
import { stalo } from "@/lib/contatos";
import { criarEstrela } from "@/lib/estrela";
import { macio, mistura, usePalco, vai } from "@/lib/palco";

const vivo = "bg-[linear-gradient(95deg,#b25bff,#ff45ee_38%,#ff5b3a_72%,#ffb22e)] bg-clip-text text-transparent";
const perola = "bg-[linear-gradient(100deg,#0a0712,#2c1752_45%,#6a2bc4)] bg-clip-text text-transparent";
const cores = ["#AA00FF", "#FF00D6", "#FF3300", "#FFB800"];

/** A tela da agência, com o KV do site dela: fundo lilás e pêssego, grade, estrela de vidro e os painéis de design e código. */
export function Stalo() {
  const tela = useRef<HTMLCanvasElement>(null);
  const estrela = useRef<ReturnType<typeof criarEstrela>>(undefined);

  // A âncora não gruda: dela sai o quanto a tela já rolou, inclusive depois de coberta pela próxima.
  const ancora = usePalco<HTMLSpanElement>((u, el, tempo) => {
    if (u > 1.02) return;
    const caixa = el.parentElement!.querySelector<HTMLElement>("[data-caixa]")!;
    const k = macio(vai(u, -0.75, 0));
    const escala = mistura(0.6, 1, k);
    caixa.style.transform = `scale(${escala.toFixed(4)})`;
    const lado = Math.round(caixa.offsetWidth * escala);
    caixa.querySelector("[data-medida]")!.textContent = `${lado} × ${lado}`;
    if (estrela.current === undefined) {
      estrela.current = criarEstrela(tela.current!);
      if (estrela.current) (tela.current!.previousElementSibling as HTMLElement).hidden = true;
    }
    const s = tempo / 1000;
    estrela.current?.(s, (1 - k) * 1.6 - Math.max(0, u) * 0.9 + Math.sin(s * 0.4) * 0.05, 0.3 + Math.sin(s * 0.55) * 0.22);
  });

  return (
    <>
      <span ref={ancora} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[200svh]" />
      <article className="sticky top-0 flex h-svh flex-col items-center overflow-clip rounded-t-[2.5rem] bg-[linear-gradient(100deg,#f6f3f1,#ebddf6_35%,#dcc0f5_60%,#f7d6cb_85%,#f6efea)] px-5 pt-[11.5svh] text-center font-[family-name:var(--fonte-stalo)] text-[#0a0712] lg:items-start lg:justify-center lg:px-[5vw] lg:pt-[2svh] lg:text-left">
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(#0a07120f_1px,transparent_1px),linear-gradient(90deg,#0a07120f_1px,transparent_1px)] bg-[size:64px_64px] bg-center [mask-image:radial-gradient(75%_75%_at_62%_52%,#000_20%,transparent)]"
        />
        <p className="nota relative text-[#3a3448]">Fundada por mim</p>
        <h2 className="relative mt-3 lg:mt-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/produtos/logo-stalo.svg" alt="Stalo" className="w-32 curto:w-24 lg:-ml-[0.55vw] lg:w-[max(9rem,11.5vw)]" />
        </h2>
        <p className="relative mt-4 text-[min(11.2vw,5.6svh)] leading-[1.02] font-medium tracking-[-0.055em] curto:mt-2 lg:mt-[3.4svh] lg:text-[min(6.1vw,11.4svh)]">
          Grandes <span className={`${vivo} pr-[0.06em]`}>ideias</span>
          <br />
          <span className={`${perola} pr-[0.06em]`}>nascem em um</span>
          <br />
          <span className={`${vivo} pr-[0.06em] pb-[0.1em]`}>estalo.</span>
        </p>

        {/* Mesa de trabalho: a estrela selecionada, com os painéis e os cursores em volta */}
        <div
          aria-hidden
          className="relative mt-7 size-[min(56vw,27svh)] shrink-0 curto:mt-6 curto:size-[21svh] lg:absolute lg:top-[47%] lg:right-[15.5vw] lg:mt-0 lg:size-[min(27.5vw,52svh)] lg:-translate-y-1/2"
        >
          <div className="absolute -inset-[45%] bg-[radial-gradient(closest-side,rgb(161_61_255/.42),rgb(255_69_238/.16)_50%,transparent)]" />
          <div data-caixa className="absolute inset-0 border border-[#d633f2]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/produtos/stalo-estrela.webp" alt="" loading="lazy" className="absolute inset-0 size-full" />
            <canvas ref={tela} className="absolute inset-0 size-full" />
            {[0, 50, 100].flatMap((x) =>
              [0, 50, 100].map((y) =>
                x === 50 && y === 50 ? null : (
                  <i key={`${x}${y}`} style={{ left: `${x}%`, top: `${y}%` }} className="absolute size-2.5 -translate-1/2 rounded-[2px] border-[1.5px] border-[#d633f2] bg-white" />
                ),
              ),
            )}
            <span className="absolute bottom-full left-0 mb-2 font-mono text-xs text-[#a615c0]">Estrela</span>
            <span data-medida className="absolute top-full left-1/2 mt-3 -translate-x-1/2 rounded-md bg-[#d633f2] px-2 py-1 font-mono text-[11px] whitespace-nowrap text-white" />
            <Cursor nome="design" cor="#d633f2" className="top-full left-full" />
          </div>
          <Cursor nome="código" cor="#7b2bff" className="top-[58%] -left-[14%] animate-[vaga_7s_ease-in-out_infinite] xl:hidden" />
        </div>
        <Camadas />
        <Codigo />

        <p className="relative mt-11 max-w-[24em] text-[1.05rem] leading-snug text-balance text-[#3a3448] curto:mt-11 curto:text-[0.95rem] lg:mt-[2.6svh] lg:text-[1.25rem]">
          Minha agência de comunicação criativa: marca, conteúdo e tecnologia juntos, pra construir presença de verdade.
        </p>
        <a
          href={stalo}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-5 rounded-full bg-[#0a0712] px-7 py-3.5 text-lg font-medium text-white transition-colors hover:bg-[#6a2bc4] curto:mt-3 curto:py-2.5 curto:text-base lg:mt-[3.4svh]"
        >
          Conhecer a Stalo →
        </a>
      </article>
    </>
  );
}

function Cursor({ nome, cor, className }: { nome: string; cor: string; className: string }) {
  return (
    <span className={`absolute z-10 flex items-start ${className}`}>
      <svg viewBox="0 0 24 24" width="22" fill={cor} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M4 4.7a.5.5 0 0 1 .7-.7l16 6.5a.5.5 0 0 1-.1 1l-6.1 1.5a2 2 0 0 0-1.4 1.5L11.500 20.600a.5.5 0 0 1-1 0z" />
      </svg>
      <span className="mt-4 -ml-0.5 rounded-lg rounded-tl-[2px] px-2 py-1 text-[11px] leading-tight font-semibold text-white" style={{ background: cor }}>
        {nome}
      </span>
    </span>
  );
}

function Camadas() {
  return (
    <div
      aria-hidden
      data-peca-solta="0.35"
      data-giro="0"
      className="absolute top-[15%] right-[2.6vw] hidden w-[max(12.5rem,15.5vw)] rounded-2xl border border-white bg-[#fdf9ff] p-4 text-left text-[13px] text-[#3a3448] shadow-[0_30px_70px_-26px_rgb(43_10_90/.45)] lg:block"
    >
      <p className="mb-3 flex items-center justify-between font-semibold text-[#0a0712]">
        Camadas <span className="font-mono text-[10px] font-normal uppercase">Design</span>
      </p>
      {["Estrela", "Luz", "Vidro"].map((c, i) => (
        <p key={c} className={`rounded-md px-2.5 py-1.5 ${i ? "" : "bg-[#d633f2]/12 font-semibold text-[#0a0712]"}`}>
          {c}
        </p>
      ))}
      <p className="mt-3 flex items-center justify-between gap-4 border-t border-[#0a0712]/10 pt-3">
        Cor <i className="h-3 w-24 rounded bg-[linear-gradient(90deg,#aa00ff,#ff00d6,#ff3300,#ffb800)]" />
      </p>
      <p className="mt-3 grid grid-cols-2 gap-y-1.5 font-mono text-[11px]">
        {cores.map((c) => (
          <span key={c} className="flex items-center gap-1.5">
            <i className="size-3 rounded-[3px]" style={{ background: c }} />
            {c}
          </span>
        ))}
      </p>
    </div>
  );
}

function Codigo() {
  const linhas: [string, string][][] = [
    [
      ["export const", "#d58bff"],
      [" Stalo = () => (", "#fff"],
    ],
    [["  <Estrela", "#ff7ad9"]],
    [
      ["    material=", "#9fb8ff"],
      ['"vidro"', "#ffc07a"],
    ],
    [
      ["    luz=", "#9fb8ff"],
      ['"estalo"', "#ffc07a"],
    ],
    [["  />", "#cdc7da"]],
    [[");", "#cdc7da"]],
  ];
  return (
    <div
      aria-hidden
      data-peca-solta="0.6"
      data-giro="0"
      className="absolute right-[36vw] bottom-[16%] hidden w-[max(15.5rem,18vw)] rounded-2xl border border-white/10 bg-[#0d0a18] p-4 text-left text-[#cdc7da] shadow-[0_30px_70px_-26px_rgb(43_10_90/.6)] xl:block"
    >
      <p className="mb-3 flex items-center gap-1.5 text-[13px] font-semibold text-white">
        {["#ff3300", "#ffb800", "#aa00ff"].map((c) => (
          <i key={c} className="size-2 rounded-full" style={{ background: c }} />
        ))}
        <span className="ml-2">estrela.tsx</span>
      </p>
      <pre className="font-mono text-[11.5px] leading-[1.8]">
        {linhas.map((l, i) => (
          <span key={i} className="block">
            <span className="mr-3 text-white/30">{i + 1}</span>
            {l.map(([t, c]) => (
              <span key={t} style={{ color: c }}>
                {t}
              </span>
            ))}
          </span>
        ))}
      </pre>
      <Cursor nome="código" cor="#7b2bff" className="right-3 bottom-4 animate-[vaga_7s_ease-in-out_infinite]" />
    </div>
  );
}
