"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { redes, secoes, whatsapp } from "@/lib/contatos";
import { Seta } from "./Seta";
import { Simbolo } from "./Simbolo";
import { navegar } from "@/lib/navegar";
import { rolagem, rolarPara } from "@/lib/rolagem";
import { Logo } from "./Logo";
import { Rolinho } from "./Rolinho";

export function Navegacao() {
  const rota = usePathname();
  const [aberto, setAberto] = useState(false);
  const caixa = useRef<HTMLElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;
    rolagem.lenis?.stop();
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      botao.current?.focus();
    };
    const fora = (e: PointerEvent) => !caixa.current?.contains(e.target as Node) && setAberto(false);
    window.addEventListener("keydown", tecla);
    window.addEventListener("pointerdown", fora);
    return () => {
      window.removeEventListener("keydown", tecla);
      window.removeEventListener("pointerdown", fora);
      rolagem.lenis?.start();
    };
  }, [aberto]);

  const ir = (alvo: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    setAberto(false);
    if (rota !== "/") return navegar(alvo ? `/#${alvo}` : "/");
    requestAnimationFrame(() => rolarPara(alvo ? `#${alvo}` : 0, { duracao: 1.8 }));
  };

  return (
    <>
      {/* Fora do header: a logo enxerga o fundo da página para trocar de cor, e o nome de transição do header isolaria ela. */}
      <Link
        href="/"
        onClick={ir("")}
        aria-label="Nathan Guerrero, início"
        className="group fixed top-4 left-3 z-[80] flex h-11 items-center max-[359px]:left-2 sm:left-5 md:top-5 lg:left-[clamp(1.25rem,4.2vw,4.5rem)]"
      >
        <span aria-hidden className="logo-viva block aspect-[103/80] w-11 max-[359px]:w-9 lg:w-[3.6rem]" />
        <Logo className="absolute w-11 text-laranja opacity-0 transition-opacity duration-200 group-hover:opacity-100 max-[359px]:w-9 lg:w-[3.6rem]" />
      </Link>
      <header ref={caixa} className="nav-fixa pointer-events-none fixed inset-x-0 top-0 z-[80] flex justify-center pt-4 md:pt-5">
        <div className="pointer-events-auto relative flex gap-1.5 text-[0.95rem] font-medium text-white">
          <button
            ref={botao}
            type="button"
            aria-expanded={aberto}
            aria-controls="menu"
            onClick={() => setAberto((a) => !a)}
            className="flex h-11 items-center gap-6 rounded-full bg-grafite pr-4 pl-5 max-[359px]:gap-3 max-[359px]:px-3.5"
          >
            <Rolinho>{aberto ? "Fechar" : "Menu"}</Rolinho>
            <span aria-hidden className={`size-1.5 rounded-full transition-[background-color,scale] duration-500 ${aberto ? "scale-160 bg-laranja" : "bg-white"}`} />
          </button>
          <Link
            href="/#contato"
            onClick={ir("contato")}
            className="group relative flex h-11 items-center gap-3 transition-colors duration-300 hover:text-preto focus-visible:text-preto overflow-hidden rounded-full bg-grafite pr-1.5 pl-5"
          >
            <span aria-hidden className="absolute top-1.5 right-1.5 size-8 rounded-full bg-laranja transition-transform duration-600 ease-saida group-hover:scale-[9] group-focus-visible:scale-[9]" />
            <span className="rolinho relative">
              <span>Contato</span>
              <span aria-hidden>Contato</span>
            </span>
            <svg
              viewBox="0 0 32 32"
              aria-hidden
              className="relative size-8 text-preto transition-transform duration-500 ease-saida group-hover:-translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 16h12M17 11l5 5-5 5" />
            </svg>
          </Link>

          <div
            id="menu"
            inert={!aberto}
            className="absolute top-[3.25rem] left-1/2 w-[min(23rem,calc(100vw-2rem))] origin-top -translate-x-1/2 rounded-[1.75rem] bg-grafite p-6 transition-[opacity,transform,visibility] duration-500 ease-saida"
            style={aberto ? {} : { opacity: 0, visibility: "hidden", transform: "translate(0,-12px) perspective(700px) rotateX(-35deg)" }}
          >
            <nav aria-label="Principal">
              <ul>
                {[{ alvo: "", nome: "Início" }, ...secoes].map((s) => (
                  <li key={s.alvo}>
                    <Link href={s.alvo ? `/#${s.alvo}` : "/"} onClick={ir(s.alvo)} className="titulo block py-1.5 text-[2.1rem] transition-colors hover:text-laranja">
                      {s.nome}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <ul className="nota mt-6 flex flex-wrap gap-x-5 gap-y-2 text-white/75">
              {redes.map((r) => (
                <li key={r.nome}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    <Simbolo nome={r.nome} className="-mr-0.5 size-[1.1em]" /> {r.nome} <Seta />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chamar no WhatsApp (abre em outra aba)"
          title="Chamar no WhatsApp"
          className="pointer-events-auto absolute top-3.5 right-3 grid text-white size-12 md:size-14 max-[374px]:top-4 max-[374px]:size-11 place-items-center max-[359px]:right-2 max-[359px]:size-10 sm:right-5 lg:right-[clamp(1.25rem,4.2vw,4.5rem)] rounded-full bg-grafite transition-colors duration-300 hover:bg-laranja hover:text-preto focus-visible:bg-laranja focus-visible:text-preto"
        >
          <Simbolo nome="WhatsApp" className="size-6 md:size-7" />
        </a>
      </header>
    </>
  );
}
