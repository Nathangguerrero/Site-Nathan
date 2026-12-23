"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { aoAbrirPopup } from "@/lib/navegar";
import { projetoPorSlug } from "@/lib/projetos";
import { rolagem, rolarPara } from "@/lib/rolagem";
import { Base } from "../Base";
import { Rolinho } from "../Rolinho";
import { Elo } from "./Elo";
import { Projeto } from "./Projeto";

/**
 * Projeto aberto por cima da home. Quem manda é o endereço: a home continua montada e só a URL muda para
 * `/projetos/<slug>`, então o voltar do navegador fecha e o link compartilhado abre a página inteira.
 */
export function Popup() {
  const slug = usePathname().match(/^\/projetos\/([\w-]+)/)?.[1] ?? null;
  // Continua desenhado enquanto a animação de saída roda.
  const [visto, setVisto] = useState<string | null>(null);
  if (slug && slug !== visto) setVisto(slug);

  const caixa = useRef<HTMLDialogElement>(null);
  const folha = useRef<HTMLDivElement>(null);
  const origem = useRef<DOMRect | null>(null);
  const depois = useRef<string | null>(null);
  const saindo = useRef(false);

  const fechar = useCallback(() => {
    if (saindo.current) return;
    saindo.current = true;
    history.back();
  }, []);

  useEffect(
    () =>
      aoAbrirPopup((href, el) => {
        const aberto = caixa.current!.open;
        if (href.startsWith("/projetos/")) {
          if (aberto) history.replaceState({ popup: true }, "", href);
          else {
            origem.current = el?.getBoundingClientRect() ?? null;
            history.pushState({ popup: true }, "", href);
          }
          return true;
        }
        if (!aberto || !href.startsWith("/#")) return false;
        depois.current = href.slice(1);
        fechar();
        return true;
      }),
    [fechar],
  );

  const aberto = slug !== null;
  useEffect(() => {
    const d = caixa.current!;
    const f = folha.current!;
    if (aberto) {
      saindo.current = false;
      if (!d.open) d.showModal();
      rolagem.lenis?.stop();
      const p = f.getBoundingClientRect();
      const o = origem.current;
      // Abre a partir do card clicado; sem card (avançar do navegador), sobe de baixo.
      const de = o
        ? `inset(${Math.max(0, o.top - p.top)}px ${Math.max(0, p.right - o.right)}px ${Math.max(0, p.bottom - o.bottom)}px ${Math.max(0, o.left - p.left)}px round 16px)`
        : "inset(100% 0 0 0 round 32px)";
      const tempo = { duration: 750, easing: "cubic-bezier(0.16, 1, 0.3, 1)" };
      f.animate({ clipPath: [de, "inset(0 0 0 0 round 32px)"] }, tempo);
      d.animate({ backgroundColor: ["rgb(11 11 13 / 0)", "rgb(11 11 13 / 0.78)"] }, tempo);
      return;
    }
    if (!d.open) return;
    const tempo = { duration: 380, easing: "cubic-bezier(0.5, 0, 0.75, 0)", fill: "forwards" as const };
    const anima = [f.animate({ transform: ["none", "translateY(105svh)"] }, tempo), d.animate({ backgroundColor: "rgb(11 11 13 / 0)" }, tempo)];
    anima[0].onfinish = () => {
      d.close();
      anima.forEach((a) => a.cancel());
      setVisto(null);
      rolagem.lenis?.start();
      if (depois.current) rolarPara(depois.current, { duracao: 1.6 });
      depois.current = null;
    };
    // Reabriu no meio da saída.
    return () => anima.forEach((a) => a.cancel());
  }, [aberto]);

  const p = visto ? projetoPorSlug(visto) : null;

  useEffect(() => {
    if (!p) return;
    const antes = document.title;
    document.title = `${p.titulo} · Nathan Guerrero`;
    return () => {
      document.title = antes;
    };
  }, [p]);

  // Se a home sair de cena com o popup aberto, a rolagem não pode ficar travada.
  useEffect(() => () => rolagem.lenis?.start(), []);

  return (
    <dialog
      ref={caixa}
      aria-label={p ? `Projeto ${p.titulo}` : undefined}
      onCancel={(e) => {
        e.preventDefault();
        fechar();
      }}
      onClick={(e) => e.target === e.currentTarget && fechar()}
      className="fixed inset-0 m-0 h-svh max-h-none w-screen max-w-none bg-preto/78 p-0 text-preto backdrop:bg-transparent"
    >
      <div
        ref={folha}
        className="absolute inset-x-0 top-[5svh] bottom-0 mx-auto overflow-hidden rounded-t-[2rem] bg-claro sm:inset-x-3 lg:top-[4svh] lg:bottom-[4svh] lg:w-[min(86vw,92rem)] lg:rounded-[2rem]"
      >
        {p && (
          <div key={p.slug} data-lenis-prevent tabIndex={-1} className="h-full overflow-y-auto overscroll-contain">
            <Projeto p={p} popup />
            <div className="margem flex flex-wrap items-center justify-between gap-6 bg-preto py-10 text-white lg:py-14">
              <p className="max-w-[14em] text-[clamp(1.7rem,2.8vw,3rem)] leading-[1.02] font-medium tracking-[-0.05em]">Tem uma ideia que merece ser contada?</p>
              <Elo href="/#contato" className="rounded-full bg-laranja text-preto px-7 py-3.5 text-lg font-medium transition-colors hover:bg-white">
                Bora criar
              </Elo>
            </div>
          </div>
        )}
        <Base popup />
        <button
          type="button"
          autoFocus
          onClick={fechar}
          className="absolute top-4 right-4 flex h-11 items-center gap-3 rounded-full bg-grafite pr-4 pl-5 text-[0.95rem] font-medium text-white lg:top-5 lg:right-5"
        >
          <Rolinho>Fechar</Rolinho>
          <svg viewBox="0 0 12 12" aria-hidden className="size-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M1.5 1.5l9 9M10.5 1.5l-9 9" />
          </svg>
        </button>
      </div>
    </dialog>
  );
}
