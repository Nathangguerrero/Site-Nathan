import type Lenis from "lenis";

export const rolagem: { lenis: Lenis | null } = { lenis: null };

export function rolarPara(alvo: number | string | HTMLElement, { duracao = 1.6, imediato = false } = {}) {
  const { lenis } = rolagem;
  if (lenis) {
    lenis.scrollTo(alvo, { duration: duracao, immediate: imediato, force: true });
    return;
  }
  const y = typeof alvo === "number" ? alvo : ((typeof alvo === "string" ? document.querySelector(alvo) : alvo)?.getBoundingClientRect().top ?? 0) + window.scrollY;
  window.scrollTo({ top: y, behavior: "auto" });
}
