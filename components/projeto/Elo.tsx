"use client";

import { navegar } from "@/lib/navegar";

/** Link interno: abre projeto em popup na home; no resto, troca de página com as colunas descendo. */
export function Elo({ href, ...resto }: React.ComponentProps<"a"> & { href: string }) {
  return (
    <a
      {...resto}
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        navegar(href, e.currentTarget);
      }}
    />
  );
}
