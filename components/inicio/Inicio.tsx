"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { criarBrilho } from "@/lib/brilho";
import { prontfolio, redesPrincipais, stalo, studio } from "@/lib/contatos";
import { usePalco, vai } from "@/lib/palco";
import { rolarPara } from "@/lib/rolagem";
import { Seta } from "../Seta";
import { Simbolo } from "../Simbolo";
import { moverOrbita, Orbita } from "./Orbita";

const casas = [
  { nome: "Stalo", url: stalo, logo: "/media/home/logo-stalo.webp", altura: "h-[min(5.8vw,2.6rem)] lg:h-[2.4vw]" },
  { nome: "Stalo Studio", url: studio, logo: "/media/produtos/logo-studio-preto.webp", altura: "h-[min(5.4vw,2.4rem)] lg:h-[2.22vw]" },
  { nome: "Prontfólio", url: prontfolio, logo: "/media/produtos/logo-prontfolio.svg", altura: "h-[min(5.45vw,2.4rem)] lg:h-[2.25vw] brightness-0" },
];

export function Inicio() {
  const tela = useRef<HTMLCanvasElement>(null);
  const foto = useRef<HTMLDivElement>(null);
  const logos = useRef<HTMLDivElement>(null);
  const brilho = useRef<ReturnType<typeof criarBrilho>>(null);
  const mouse = useRef({ x: 0, y: 0, sx: 0, sy: 0 });

  useEffect(() => {
    brilho.current = criarBrilho(tela.current!);
    if (!brilho.current) tela.current!.dataset.simples = "";
    const mover = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", mover, { passive: true });
    return () => window.removeEventListener("pointermove", mover);
  }, []);

  const ref = usePalco<HTMLElement>((u, el, t) => {
    const m = mouse.current;
    m.sx += (m.x - m.sx) * 0.05;
    m.sy += (m.y - m.sy) * 0.05;
    const s = vai(u, 0.03, 0.96);
    // Tudo preto: sai da frente e deixa a próxima cena, que já estava atrás.
    (el.firstElementChild as HTMLElement).style.visibility = s === 1 ? "hidden" : "visible";
    brilho.current?.(s, t / 1000, m.sx);
    tela.current!.style.setProperty("--s", String(s));
    foto.current!.style.transform = `translate(${(-m.sx * 14).toFixed(1)}px, ${(-m.sy * 8 + s * 30).toFixed(1)}px)`;
    moverOrbita(el, t, m.sx, m.sy, s);
    const some = 1 - vai(s, 0.02, 0.2);
    logos.current!.style.opacity = String(some);
    logos.current!.style.visibility = some ? "visible" : "hidden";
  });

  return (
    <section id="inicio" ref={ref} className="pointer-events-none relative z-10 h-[200svh]">
      <div className="pointer-events-auto sticky top-0 h-svh overflow-hidden bg-[radial-gradient(120%_100%_at_70%_35%,#f3f1ec,#dcd8d1)]">
        <Orbita />
        <div ref={foto} className="absolute bottom-[-7svh] left-1/2 aspect-[1800/1470] h-[64svh] -translate-x-1/2 max-lg:ml-[13svh] lg:translate-x-0 lg:bottom-[-9svh] lg:left-[33vw] lg:h-[104svh]">
          <Image src="/media/home/nathan.webp" alt="Retrato de Nathan Guerrero em preto e branco, de boné e óculos espelhado" fill priority unoptimized className="foca object-contain object-bottom" />
        </div>
        <div data-nome className="absolute top-[13svh] left-[clamp(1.25rem,4.2vw,4.5rem)] lg:top-[26svh]">
          <h1 className="titulo foca relative text-[clamp(3.1rem,15.5vw,5.4rem)] lg:text-[5.7vw]">
            Nathan
            <br />
            Guerrero
            <Image
              src="/media/home/assinatura.webp"
              alt=""
              width={1619}
              height={808}
              priority
              unoptimized
              className="pointer-events-none absolute top-[0.7em] left-[2.2em] lg:top-[0.8em] lg:left-[2.1em] h-auto w-[3.3em] max-w-none -rotate-6"
            />
          </h1>
          <p className="nota foca mt-5 text-preto/75 [animation-delay:.15s]">
            Diretor de criação
            <br />
            IA com direção
          </p>
          <ul className="nota foca mt-4 flex gap-5 [animation-delay:.25s]">
            {redesPrincipais.map((r) => (
              <li key={r.nome}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="hover:text-laranja">
                  <Simbolo nome={r.nome} className="-mr-0.5 size-[1.1em]" /> {r.nome} <Seta />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="nota foca absolute top-[26svh] right-[clamp(1.25rem,4.2vw,4.5rem)] hidden text-right [animation-delay:.3s] lg:block">
          Portfólio
          <br />
          2027
        </p>
        <button
          type="button"
          onClick={() => rolarPara("#sobre", { duracao: 3 })}
          className="nota foca absolute top-[48svh] right-[clamp(1.25rem,4.2vw,4.5rem)] hidden [animation-delay:.35s] hover:text-laranja lg:block"
        >
          Desliza ↓
        </button>
        <canvas
          ref={tela}
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full data-simples:bg-[linear-gradient(to_top,#0b0b0d_calc(var(--s)*150%_-_22%),#ff5a05_calc(var(--s)*150%_-_4%),transparent_calc(var(--s)*150%_+_38%))]"
        />
        {/* No celular fica na base, sobre o laranja; no computador, embaixo do nome. */}
        <div
          ref={logos}
          className="absolute inset-x-0 bottom-0 bg-linear-to-t from-laranja from-40% to-transparent px-[clamp(1.25rem,4.2vw,4.5rem)] pt-[9svh] pb-(--pe) lg:top-[calc(26svh+10.83vw+8.4rem)] lg:right-auto lg:bottom-auto lg:bg-none lg:py-0"
        >
          <p className="nota foca [animation-delay:.35s] text-preto lg:text-preto/75">Fundador e criador</p>
          <ul className="foca mt-2 flex items-center justify-between [animation-delay:.4s] lg:mt-4 lg:justify-start lg:gap-x-[2.7vw]">
            {casas.map((c) => (
              <li key={c.nome}>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="relative block py-1.5 transition-opacity hover:opacity-55">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.logo} alt={c.nome} className={`w-auto ${c.altura}`} />
                  <Seta className="absolute top-0.5 left-full ml-px text-[0.7rem] lg:ml-[0.25vw] lg:text-[max(0.85rem,1vw)]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
