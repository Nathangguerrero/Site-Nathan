"use client";

import { useEffect, useRef, useState } from "react";
import { foco, macio, mistura, usePalco, vai } from "@/lib/palco";
import { projetos } from "@/lib/projetos";
import { navegar } from "@/lib/navegar";
import { rolarPara } from "@/lib/rolagem";

/** Tempos em alturas de tela, contados desde o topo da seção Sobre. */
/** Quanto a frase de abertura ocupa antes das outras cenas. */
export const FRASE = 0.25;
const ENCOLHE = FRASE + 4.4;
const COMECO = FRASE + 5.2;
const PASSO = 0.38;
/** Ângulo entre uma peça e a próxima, em radianos. */
const GIRO = 0.9;
/** Ponto do scroll em que o projeto `i` (a partir de 1; 0 é o reel) está de frente. */
const parada = (i: number) => COMECO + i * PASSO;
export const ALTURA = Math.round((parada(projetos.length) + 1.45) * 100);

const irPara = (i: number, el: HTMLElement) => rolarPara(el.closest("section")!.getBoundingClientRect().top + window.scrollY + parada(i) * window.innerHeight, { duracao: 1.1 });

/** Marcadores para o menu e para o botão de voltar caírem no projeto certo. */
export function Ancoras() {
  return (
    <>
      <span id="trabalhos" className="absolute" style={{ top: `${parada(1) * 100}svh` }} />
      {projetos.map((p, i) => (
        <span key={p.slug} id={`t-${p.slug}`} className="absolute" style={{ top: `${parada(i + 1) * 100}svh` }} />
      ))}
    </>
  );
}

/** O reel em tela cheia encolhe e vira a primeira peça de uma espiral 3D com todos os trabalhos. */
export function Espiral() {
  const [ativo, setAtivo] = useState(0);
  const [tocando, setTocando] = useState(0);
  const atual = useRef(0);
  const reel = useRef<HTMLVideoElement>(null);
  /** Último ponto em que a rolagem se mexeu, e quando. */
  const mexeu = useRef({ em: 0, t: 0 });

  const ref = usePalco<HTMLDivElement>((_, el, t) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const u = -el.closest("section")!.getBoundingClientRect().top / h;
    const largo = w >= 1024;
    const k = macio(vai(u, ENCOLHE, COMECO));
    // Cada projeto segura um pouco de frente antes de girar para o próximo.
    const bruto = Math.min(projetos.length, Math.max(0, (u - COMECO) / PASSO));
    const p = Math.floor(bruto) + macio(vai(bruto % 1, 0.15, 0.85));

    const cw = largo ? Math.min(w * 0.54, h * 1.05) : w * 0.82;
    const ch = (cw * 9) / 16;
    // Abaixo de cw / (2 * tan(GIRO / 2)) as peças vizinhas se atravessam.
    const raio = cw * 1.16;
    const degrau = h * (largo ? 0.17 : 0.15);

    const cena = el.querySelector<HTMLElement>("[data-cena]")!;
    cena.style.transform = `translate3d(0,${-h * 0.075 * k}px,0) rotateX(${-6 * k}deg)`;
    [...cena.children].forEach((c, i) => {
      const li = c as HTMLElement;
      const d = i - p;
      const some = vai(Math.abs(d), 5.4, 4.2) * (i ? vai(k, 0.25, 0.9) : 1);
      li.style.visibility = some > 0.01 ? "visible" : "hidden";
      if (some <= 0.01) return;
      const a = d * GIRO;
      const r = raio * mistura(2.4, 1, k);
      const escala = i ? 1 : mistura(Math.max(w / cw, h / ch), 1, k);
      li.style.width = `${cw}px`;
      li.style.opacity = String(some);
      li.style.borderRadius = `${i ? 16 : mistura(0, 16, k)}px`;
      li.style.transform = `translate(-50%,-50%) translate3d(${Math.sin(a) * r}px,${d * degrau}px,${(Math.cos(a) - 1) * r}px) rotateY(${a}rad) scale(${escala})`;
      // Vídeo só se mexe de frente: girando, os cortes dele fazem a tela piscar. Some aos poucos e deixa a capa.
      const video = i ? li.querySelector("video") : null;
      if (video) {
        const longe = Math.abs(d);
        const desde = Number(video.dataset.desde ?? 0);
        video.style.opacity = String(desde ? Math.min(vai(t - desde, 0, 500), vai(longe, 0.75, 0.3)) : 0);
        if (longe > 0.12) {
          if (!video.paused) video.pause();
        } else if (video.paused) void video.play().catch(() => {});
      }
      (li.lastElementChild as HTMLElement).style.opacity = String((1 - (Math.cos(a) + 1) / 2) * 0.6 + Math.min(1, Math.abs(d)) * 0.12);
    });

    const frente = Math.round(p);
    if (frente !== atual.current) {
      atual.current = frente;
      setAtivo(frente);
    }
    // Só carrega o vídeo de quem parou na frente, não de quem passou girando.
    if (Math.abs(bruto - mexeu.current.em) > 0.004) mexeu.current = { em: bruto, t };
    else if (t - mexeu.current.t > 220) setTocando(frente);
    el.querySelector<HTMLElement>("[data-luz]")!.style.opacity = String(k);
    foco(el.querySelector<HTMLElement>("[data-legenda]")!, vai(u, FRASE + 3.35, FRASE + 3.75));
    el.querySelector<HTMLElement>("[data-etiqueta]")!.style.opacity = String(k);
    el.querySelector<HTMLElement>("[data-topo]")!.style.opacity = String(k);

    const v = reel.current!;
    if (u > FRASE + 2.3 && p < 0.12) {
      if (v.paused) void v.play().catch(() => {});
    } else if (!v.paused) v.pause();
  });

  useEffect(() => {
    ref.current!.querySelectorAll("img").forEach((i) => void i.decode().catch(() => {}));
  }, [ref]);

  const p = ativo ? projetos[ativo - 1] : null;

  return (
    <div ref={ref} className="absolute inset-0 overflow-clip bg-preto text-white" style={{ "--cor": p?.cor ?? "#ff5a05" } as React.CSSProperties}>
      <div data-luz aria-hidden className="luz absolute inset-0" />
      <div className="absolute inset-0 [perspective:1400px]">
        <ul data-cena className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]">
          <li className="absolute aspect-video overflow-hidden bg-preto">
            <video ref={reel} muted loop playsInline preload="none" poster="/media/home/reel-poster.webp" aria-label="Showreel de Nathan Guerrero" className="h-full w-full object-cover">
              <source src="/media/home/reel-mobile.mp4" media="(max-width: 767px)" />
              <source src="/media/home/reel.mp4" />
            </video>
            <span aria-hidden className="pointer-events-none absolute inset-0 bg-preto" />
          </li>
          {projetos.map((x, i) => (
            <li key={x.slug} data-peca className="absolute aspect-video overflow-hidden bg-grafite">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.capa} alt="" className="absolute inset-0 h-full w-full object-cover" />
              {tocando === i + 1 && x.loop && (
                <video
                  src={x.loop}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-hidden
                  onPlaying={(e) => (e.currentTarget.dataset.desde ??= String(performance.now()))}
                  className="absolute inset-0 h-full w-full object-cover opacity-0"
                />
              )}
              <a
                href={`/projetos/${x.slug}`}
                aria-label={`${x.titulo}, ${x.cliente}`}
                className="absolute inset-0 z-10 -outline-offset-4"
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && ativo !== i + 1 && irPara(i + 1, e.currentTarget)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                  e.preventDefault();
                  if (ativo === i + 1) navegar(`/projetos/${x.slug}`, e.currentTarget);
                  else irPara(i + 1, e.currentTarget);
                }}
              />
              <span aria-hidden className="pointer-events-none absolute inset-0 bg-preto" />
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[42svh] bg-linear-to-t from-preto/85 to-transparent" />
      {/* Escurece as peças que passam atrás da logo, que senão fica trocando de preto para branco. */}
      <div data-topo aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[20svh] bg-linear-to-b from-preto/85 to-transparent" />
      <h2 data-etiqueta className="nota absolute top-5 left-[calc(clamp(1.25rem,4.2vw,4.5rem)+4.8rem)] flex h-11 items-center max-lg:hidden">
        Trabalhos
      </h2>
      <div data-legenda className="margem pointer-events-none absolute inset-x-0 bottom-(--pe) flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <p key={ativo} className="titulo troca text-[clamp(2.9rem,7.4vw,8.4rem)] !leading-[0.88]">
          {p?.titulo ?? "Showreel"}
        </p>
        {p && (
          <div className="flex shrink-0 items-end justify-between gap-8 lg:pb-2">
            <p className="nota text-white/85 lg:text-right">
              {p.cliente}, {p.ano}
              <br />
              {p.areas.join(" + ")}
              <br />
              <span className="text-white/60">
                {String(ativo).padStart(2, "0")} de {projetos.length}
              </span>
            </p>
            <button
              type="button"
              tabIndex={-1}
              aria-hidden
              onClick={() => navegar(`/projetos/${p.slug}`, ref.current!.querySelectorAll("[data-peca]")[ativo - 1])}
              className="pointer-events-auto rounded-full bg-white px-6 py-3 font-medium whitespace-nowrap text-preto transition-colors hover:bg-laranja"
            >
              Ver projeto →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
