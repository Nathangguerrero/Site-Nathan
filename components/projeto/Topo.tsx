"use client";

import { useLayoutEffect } from "react";
import { rolarPara } from "@/lib/rolagem";

/** Página de projeto sempre abre do começo. */
export function Topo() {
  useLayoutEffect(() => rolarPara(0, { imediato: true }), []);
  return null;
}
