"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const GA = "G-7X8TG5R5E4";
const CHAVE = "cookie-consent";

type ComGtag = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };

/** O Google Analytics só é baixado depois do aceite. */
function ligarAnalytics() {
  const w = window as ComGtag;
  if (w.gtag) return;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () {
    // O gtag exige o objeto `arguments`, não um array.
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  w.gtag("js", new Date());
  w.gtag("config", GA);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`;
  document.head.appendChild(s);
}

export function Cookies() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const v = localStorage.getItem(CHAVE);
    if (v === "accepted") ligarAnalytics();
    if (v) return;
    const id = setTimeout(() => setVisivel(true), 3500);
    return () => clearTimeout(id);
  }, []);

  if (!visivel) return null;
  const responder = (v: "accepted" | "declined") => {
    localStorage.setItem(CHAVE, v);
    if (v === "accepted") ligarAnalytics();
    setVisivel(false);
  };

  return (
    <div role="region" aria-label="Aviso de cookies" className="foca fixed right-4 bottom-4 left-4 z-[60] rounded-3xl bg-white p-5 text-preto shadow-2xl sm:left-auto sm:w-[22rem]">
      <p className="text-[0.95rem] leading-snug">
        Uso cookies só pra entender as visitas.{" "}
        <Link href="/privacidade" className="underline underline-offset-4">
          Política de Privacidade
        </Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => responder("accepted")} className="flex-1 rounded-full bg-preto px-4 py-2.5 font-medium text-white hover:bg-laranja hover:text-preto">
          Aceitar
        </button>
        <button type="button" onClick={() => responder("declined")} className="flex-1 rounded-full border border-preto/25 px-4 py-2.5 font-medium hover:border-preto">
          Recusar
        </button>
      </div>
    </div>
  );
}
