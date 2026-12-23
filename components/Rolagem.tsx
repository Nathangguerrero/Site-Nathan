"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { rolagem, rolarPara } from "@/lib/rolagem";

export function Rolagem() {
  const rota = usePathname();

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, respectReducedMotion: false });
    rolagem.lenis = lenis;
    let id = requestAnimationFrame(function laco(t) {
      lenis.raf(t);
      id = requestAnimationFrame(laco);
    });
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      rolagem.lenis = null;
    };
  }, []);

  useEffect(() => {
    // Com o popup aberto (ou fechando) só o endereço mudou: a home fica onde está.
    if (document.querySelector("dialog[open]")) return;
    rolagem.lenis?.resize();
    rolagem.lenis?.start();
    // Chegada por âncora: vai direto, sem atravessar as cenas.
    const alvo = decodeURIComponent(location.hash.slice(1));
    if (rota !== "/" || !alvo || !document.getElementById(alvo)) return;
    history.scrollRestoration = "manual";
    rolarPara(`#${alvo}`, { imediato: true });
  }, [rota]);

  return null;
}
