"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Faixa de desfoque atrás do menu, mais baixa e mais fraca que a `Base`. Começa fora da tela e desce com a rolagem;
 * na home, só depois da abertura, para não borrar o retrato.
 */
export function Topo() {
  const ref = useRef<HTMLDivElement>(null);
  const rota = usePathname();

  useEffect(() => {
    const el = ref.current!;
    const mover = () => {
      const inicio = document.getElementById("inicio") ? window.innerHeight : 0;
      const entrou = Math.min(1, Math.max(0, (window.scrollY - inicio) / el.offsetHeight));
      el.style.transform = `translateY(${((entrou - 1) * 101).toFixed(1)}%)`;
    };
    mover();
    window.addEventListener("scroll", mover, { passive: true });
    window.addEventListener("resize", mover);
    return () => {
      window.removeEventListener("scroll", mover);
      window.removeEventListener("resize", mover);
    };
  }, [rota]);

  return (
    <div ref={ref} aria-hidden className="topo pointer-events-none fixed inset-x-0 top-0 z-50" style={{ transform: "translateY(-101%)" }}>
      <span />
      <span />
    </div>
  );
}
