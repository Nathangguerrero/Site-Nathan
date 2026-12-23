"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Faixa de desfoque na base da tela, mais forte quanto mais perto da borda. No fim da rolagem ela desce para fora,
 * para não borrar o rodapé. Sai por `transform`: com `opacity` no pai o desfoque dos filhos deixa de funcionar.
 */
export function Base({ popup = false }: { popup?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const rota = usePathname();

  useEffect(() => {
    const el = ref.current!;
    const caixa = popup ? el.parentElement! : document;
    const mover = () => {
      const r = popup ? el.parentElement!.querySelector("[data-lenis-prevent]") : document.scrollingElement;
      if (!r) return;
      const falta = r.scrollHeight - r.clientHeight - r.scrollTop;
      el.style.transform = `translateY(${(Math.max(0, 1 - falta / (el.offsetHeight * 1.6)) * 101).toFixed(1)}%)`;
    };
    mover();
    caixa.addEventListener("scroll", mover, { passive: true, capture: true });
    window.addEventListener("resize", mover);
    const o = new ResizeObserver(mover);
    o.observe(popup ? el.parentElement! : document.body);
    return () => {
      caixa.removeEventListener("scroll", mover, { capture: true });
      window.removeEventListener("resize", mover);
      o.disconnect();
    };
  }, [popup, rota]);

  return (
    <div ref={ref} aria-hidden className={`base pointer-events-none inset-x-0 bottom-0 ${popup ? "absolute" : "fixed z-50"}`}>
      <span />
      <span />
      <span />
    </div>
  );
}
