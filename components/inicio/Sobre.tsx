"use client";

import { useEffect } from "react";
import { banco, prontfolio, redesPrincipais, stalo, studio } from "@/lib/contatos";
import { foco, macio, mistura, usePalco, vai } from "@/lib/palco";
import { Seta } from "../Seta";
import { Simbolo } from "../Simbolo";
import { Frase, moverFrase } from "./Frase";
import { ALTURA, Ancoras, Espiral, FRASE } from "./Espiral";

const elos = [{ nome: "Stalo", url: stalo }, { nome: "Stalo Studio", url: studio }, { nome: "Prontfólio", url: prontfolio }, { nome: "Banco de Direções", url: banco }, ...redesPrincipais];

/** Onde a tela racha ao meio, em fração da largura. */
const CORTE = 0.55;

/**
 * Um palco só para três cenas: a frase, cuja miniatura cresce até virar o "Sobre mim";
 * a tela que racha ao meio; e o reel que estava atrás, que abre a espiral de trabalhos.
 */
export function Sobre() {
  const ref = usePalco<HTMLElement>((bruto, el) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    // A frase usa o começo do palco; as cenas seguintes contam a partir do fim dela.
    const u = bruto - FRASE;
    const cresce = macio(vai(u, 0.45, 1.5));
    const texto = vai(u, 1.6, 2.05);
    const racha = macio(vai(u, 2.8, 3.7));

    const vaga = el.querySelector<HTMLElement>("[data-vaga]")!;
    const linha = vaga.parentElement!;
    const [x, y, vw, vh] = [linha.offsetLeft + vaga.offsetLeft, linha.offsetTop + vaga.offsetTop, vaga.offsetWidth, vaga.offsetHeight];
    const fw = mistura(vw, w, cresce);
    const fh = mistura(vh, w < 1024 ? h * 0.68 : h, cresce);
    const fx = mistura(x, 0, cresce);
    const fy = mistura(y, 0, cresce);
    moverFrase(el, bruto, cresce, { esq: fx - x, baixo: fy + fh - y - vh });

    for (const lado of el.querySelectorAll<HTMLElement>("[data-lado]")) {
      const esq = lado.dataset.lado === "esq";
      lado.style.transform = `translate3d(${(esq ? -racha * (CORTE + 0.02) : racha * (1.02 - CORTE)) * w}px,0,0)`;
      lado.style.visibility = racha >= 1 || (esq && racha === 0) ? "hidden" : "visible";
      lado.style.clipPath = racha === 0 ? "none" : esq ? `inset(0 ${(1 - CORTE) * 100}% 0 0)` : `inset(0 0 0 ${CORTE * 100}%)`;

      const foto = lado.querySelector<HTMLElement>("[data-foto]")!;
      foto.style.width = `${fw}px`;
      foto.style.height = `${fh}px`;
      foto.style.transform = `translate(${fx}px, ${fy}px)`;
      foto.style.borderRadius = `${mistura(vh * 0.1, 0, cresce)}px`;
      foto.style.opacity = String(vai(bruto, -0.08, 0.22));
      // Na faixa estreita do computador, sobe o corte para o boné entrar.
      if (w >= 1024) foto.querySelector("img")!.style.objectPosition = `50% ${mistura(40, 50, cresce)}%`;
      lado.querySelector<HTMLElement>("[data-sombra]")!.style.opacity = String(vai(u, 1.45, 1.9));
      lado.querySelectorAll<HTMLElement>("[data-texto]").forEach((d, i) => foco(d, vai(texto, i * 0.15, 0.5 + i * 0.15)));
    }
  });

  // Decodifica antes: a foto grande não pode engasgar o primeiro quadro em que cresce.
  useEffect(() => {
    ref.current!.querySelectorAll<HTMLImageElement>("[data-foto] img").forEach((i) => void i.decode().catch(() => {}));
  }, [ref]);

  return (
    <section ref={ref} className="relative -mt-[100svh] bg-preto" style={{ height: `${ALTURA}svh` }}>
      <span id="sobre" className="absolute top-[260svh]" />
      <Ancoras />
      <div className="sticky top-0 h-svh overflow-clip bg-preto">
        <Espiral />
        <Lado lado="esq" />
        <Lado lado="dir" />
      </div>
    </section>
  );
}

/** A cena inteira existe duas vezes, cada uma recortada de um lado: é isso que deixa a tela rachar. */
function Lado({ lado }: { lado: "esq" | "dir" }) {
  const copia = lado === "esq";
  const tab = copia ? -1 : undefined;
  return (
    <div data-lado={lado} aria-hidden={copia} className="absolute inset-0 z-30 overflow-hidden bg-preto text-white">
      {!copia && <Frase />}
      <div data-foto className="absolute top-0 left-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/home/foto.webp" alt={copia ? "" : "Nathan ao ar livre, de boné preto e óculos espelhado"} className="h-full w-full object-cover object-[40%_40%] lg:object-center" />
      </div>
      <div
        data-sombra
        className="absolute inset-0 bg-[linear-gradient(to_top,#0b0b0d_33%,rgb(11_11_13/.85)_50%,transparent_72%)] opacity-0 lg:bg-[linear-gradient(to_left,rgb(11_11_13/.95)_22%,rgb(11_11_13/.72)_46%,transparent_66%)]"
      />
      <div className="absolute inset-x-[clamp(1.25rem,4.2vw,4.5rem)] bottom-(--pe) lg:inset-x-auto lg:top-[20svh] lg:bottom-auto lg:left-[59vw] lg:w-[36vw]">
        <h2 data-texto className="titulo text-[clamp(2.6rem,4.6vw,5.2rem)] curto:text-[2.2rem]">
          Sobre mim
        </h2>
        <div data-texto className="mt-5 space-y-3 leading-snug text-pretty curto:mt-3 curto:space-y-2 curto:text-[0.88rem] lg:mt-7 lg:space-y-4 lg:text-[1.15rem] lg:leading-normal">
          <p>Sou o Nathan, diretor de criação e fundador da Stalo. Estratégia, audiovisual, motion, tecnologia e IA na mesma cabeça: cuido do processo inteiro, do conceito à entrega.</p>
          <p>Também ensino IA pra criar sem complicar. Pra isso criei o Stalo Studio, o Prontfólio e o Banco de Direções, que é de graça.</p>
        </div>
        <dl data-texto className="mt-5 flex gap-10 curto:mt-4 lg:mt-8 lg:gap-14">
          {[
            ["100", "projetos entregues"],
            ["30", "clientes atendidos"],
          ].map(([n, rotulo]) => (
            <div key={rotulo} className="flex flex-col-reverse">
              <dt className="mt-1.5 text-[0.95rem] text-white/75 curto:mt-1 curto:text-[0.85rem] lg:mt-2.5 lg:text-[1.05rem]">{rotulo}</dt>
              <dd className="text-[clamp(2.9rem,5.4vw,6rem)] curto:text-[2.3rem] leading-[0.85] font-medium tracking-[-0.06em]">
                <span className="-ml-[0.07em] text-laranja">+</span>
                {n}
              </dd>
            </div>
          ))}
        </dl>
        <ul data-texto className="mt-5 flex flex-wrap gap-2 curto:mt-4 lg:mt-8">
          {elos.map((r) => (
            <li key={r.nome}>
              <a
                href={r.url}
                tabIndex={tab}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-full bg-white/12 px-3.5 py-2 text-[0.92rem] transition-colors curto:px-3 curto:py-1.5 curto:text-[0.85rem] hover:bg-laranja hover:text-preto"
              >
                <Simbolo nome={r.nome} className="mr-1 size-[1.05em]" /> {r.nome} <Seta className="opacity-70" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
