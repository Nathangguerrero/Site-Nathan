"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { secoes } from "@/lib/contatos";
import { aoNavegar } from "@/lib/navegar";
import { rolagem } from "@/lib/rolagem";

/** Três colunas de cantos arredondados descendo fora de compasso: centro, direita e esquerda. */
function recorte(k: number, w: number, h: number) {
  const mola = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
  const cols =
    w < 700
      ? [
          [0, 0.5, 0.16],
          [0.5, 1, 0],
        ]
      : [
          [0, 0.28, 0.24],
          [0.28, 0.7, 0],
          [0.7, 1, 0.12],
        ];
  return cols
    .map(([a, b, atraso]) => {
      const y = mola((k - atraso) / 0.76) * (h + 60);
      const r = Math.min(34, y / 2);
      const x0 = a * w - (a ? 1 : 0);
      const x1 = b * w;
      return `M${x0} 0H${x1}V${y - r}Q${x1} ${y} ${x1 - r} ${y}H${x0 + r}Q${x0} ${y} ${x0} ${y - r}Z`;
    })
    .join("");
}

export function Cortina() {
  const router = useRouter();
  const rota = usePathname();
  const chegou = useRef<(() => void) | null>(null);

  useEffect(
    () =>
      aoNavegar((href) => {
        // Ao voltar pelo navegador, cai na mesma cena de onde saiu.
        if (location.pathname === "/") {
          const marcos = [...document.querySelectorAll(`${secoes.map((s) => `#${s.alvo}`).join()},[id^="t-"]`)];
          const s = marcos.findLast((m) => m.getBoundingClientRect().top < window.innerHeight * (m.id.startsWith("t-") ? 0.19 : 0.6));
          if (s) history.replaceState(history.state, "", `/#${s.id}`);
        }
        if (!document.startViewTransition || chegou.current) return router.push(href);
        rolagem.lenis?.stop();
        const t = document.startViewTransition(
          () =>
            new Promise<void>((ok) => {
              const fim = () => {
                chegou.current = null;
                ok();
              };
              chegou.current = () => setTimeout(fim, 60);
              setTimeout(fim, 2500);
              router.push(href);
            }),
        );
        t.ready.then(
          () => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            document.documentElement.animate(
              { clipPath: Array.from({ length: 41 }, (_, i) => `path("${recorte(i / 40, w, h)}")`) },
              { duration: 1150, fill: "both", pseudoElement: "::view-transition-new(root)" },
            );
          },
          () => {},
        );
        t.finished.finally(() => rolagem.lenis?.start());
      }),
    [router],
  );

  useEffect(() => {
    chegou.current?.();
  }, [rota]);

  return null;
}
