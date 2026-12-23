"use client";

import { useEffect, useRef } from "react";

export const vai = (v: number, de: number, ate: number) => Math.min(1, Math.max(0, (v - de) / (ate - de)));
/** Entra e sai macio. */
export const macio = (k: number) => k * k * (3 - 2 * k);
export const mistura = (a: number, b: number, k: number) => a + (b - a) * k;

/** Texto que chega desfocado, como na câmera que acha o foco. */
export function foco(el: HTMLElement, k: number, forca = 16) {
  el.style.opacity = String(k);
  el.style.filter = k > 0.995 ? "none" : `blur(${((1 - k) * forca).toFixed(1)}px)`;
  el.style.visibility = k < 0.01 ? "hidden" : "visible";
}

/** Chama `fn` a cada quadro enquanto a seção está perto da tela. `u` é o quanto já rolou, em alturas de tela. */
export function usePalco<T extends HTMLElement>(fn: (u: number, el: T, t: number) => void) {
  const ref = useRef<T>(null);
  const f = useRef(fn);
  useEffect(() => {
    f.current = fn;
  });
  useEffect(() => {
    const el = ref.current!;
    let id = 0;
    const quadro = (t: number) => f.current(-el.getBoundingClientRect().top / window.innerHeight, el, t);
    quadro(0);
    const laco = (t: number) => {
      quadro(t);
      id = requestAnimationFrame(laco);
    };
    const o = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(id);
        quadro(performance.now());
        if (e.isIntersecting) id = requestAnimationFrame(laco);
      },
      { rootMargin: "20%" },
    );
    o.observe(el);
    return () => {
      o.disconnect();
      cancelAnimationFrame(id);
    };
  }, []);
  return ref;
}
