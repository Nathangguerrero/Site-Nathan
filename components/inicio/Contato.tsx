"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { whatsapp } from "@/lib/contatos";
import { Simbolo } from "../Simbolo";

const ENDPOINT = "https://resend-proxy.nathangguerrero.workers.dev";
const CHAVE_RECAPTCHA = "6LdYiBstAAAAAAtKS76XyWJne4XI8y2uLveCDTcN";
const tipos = ["Audiovisual", "Motion", "Identidade Visual", "Estratégia", "Site", "Outro"];

type Recaptcha = {
  render: (el: HTMLElement, op: Record<string, unknown>) => number;
  execute: (id: number) => void;
  reset: (id: number) => void;
};
type ComRecaptcha = Window & { grecaptcha?: Recaptcha; aoCarregarRecaptcha?: () => void };

const contatoValido = (v: string) => (v.includes("@") ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) : v.replace(/\D/g, "").length >= 10);

export function Contato() {
  const secao = useRef<HTMLElement>(null);
  const caixa = useRef<HTMLDivElement>(null);
  const widget = useRef<number | null>(null);
  const resolver = useRef<((t: string | null) => void) | null>(null);
  const [estado, setEstado] = useState<"livre" | "enviando" | "enviado">("livre");
  const [erro, setErro] = useState("");

  // O reCAPTCHA só entra quando a pessoa chega perto do formulário.
  useEffect(() => {
    const w = window as ComRecaptcha;
    const montar = () => {
      if (widget.current !== null || !caixa.current || !w.grecaptcha?.render) return;
      const alvo = document.createElement("div");
      caixa.current.replaceChildren(alvo);
      widget.current = w.grecaptcha.render(alvo, {
        sitekey: CHAVE_RECAPTCHA,
        size: "invisible",
        callback: (t: string) => resolver.current?.(t),
        "error-callback": () => resolver.current?.(null),
      });
    };
    const o = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        o.disconnect();
        if (w.grecaptcha?.render) return montar();
        w.aoCarregarRecaptcha = montar;
        const s = document.createElement("script");
        s.src = "https://www.google.com/recaptcha/api.js?onload=aoCarregarRecaptcha&render=explicit&hl=pt-BR";
        s.async = true;
        document.head.appendChild(s);
      },
      { rootMargin: "600px" },
    );
    o.observe(secao.current!);
    return () => o.disconnect();
  }, []);

  const pedirToken = () =>
    new Promise<string | null>((ok) => {
      const g = (window as ComRecaptcha).grecaptcha;
      if (!g || widget.current === null) return ok(null);
      resolver.current = ok;
      g.reset(widget.current);
      g.execute(widget.current);
    });

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado === "enviando") return;
    const d = new FormData(e.currentTarget);
    const campo = (n: string) => String(d.get(n) ?? "").trim();
    if (!campo("nome") || !campo("mensagem")) return setErro("Preenche teu nome e me conta sobre o projeto.");
    if (!contatoValido(campo("contato"))) return setErro("Confere o contato: e-mail completo ou WhatsApp com DDD.");
    if (!d.get("privacidade")) return setErro("Falta aceitar a Política de Privacidade pra enviar.");

    setErro("");
    setEstado("enviando");
    try {
      const token = await pedirToken();
      if (!token) throw new Error("A proteção anti-spam não carregou. Recarrega a página ou me chama no WhatsApp.");
      const r = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: campo("nome"),
          contato: campo("contato"),
          tipo_projeto: d.getAll("tipo").join(", "),
          mensagem: campo("mensagem"),
          website: campo("website"),
          recaptcha_token: token,
        }),
      });
      const j = (await r.json().catch(() => ({}))) as { success?: boolean; error?: string };
      if (!r.ok || !j.success) throw new Error(j.error || "Não consegui enviar agora. Tenta de novo ou me chama no WhatsApp.");
      setEstado("enviado");
    } catch (x) {
      setEstado("livre");
      setErro(x instanceof TypeError ? "Sem conexão com o servidor. Tenta de novo ou me chama no WhatsApp." : (x as Error).message);
    }
  }

  const linha = "w-full border-b border-white/35 bg-transparent py-3 text-xl text-white placeholder:text-white/60 focus:border-white focus:outline-none";

  return (
    <section id="contato" ref={secao} className="grid scroll-mt-[13svh] gap-x-[6vw] gap-y-10 lg:grid-cols-2">
      <h2 className="text-[clamp(2.7rem,5.4vw,6rem)] leading-[0.98] font-medium tracking-[-0.055em]">Tem uma ideia que merece ser contada?</h2>
      <div>
        {estado === "enviado" ? (
          <div role="status" className="max-w-md">
            <p className="text-3xl font-semibold">Chegou aqui!</p>
            <p className="mt-3 text-xl leading-snug">Tua ideia já tá na minha lista. Logo menos a gente se fala.</p>
          </div>
        ) : (
          <form onSubmit={enviar} noValidate className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="font-medium">Nome</span>
                <input name="nome" autoComplete="name" required className={linha} />
              </label>
              <label className="block">
                <span className="font-medium">E-mail ou WhatsApp</span>
                <input name="contato" required className={linha} />
              </label>
            </div>
            <fieldset>
              <legend className="font-medium">O que você precisa?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {tipos.map((t) => (
                  <label
                    key={t}
                    className="cursor-pointer rounded-full border border-white/35 px-4 py-2 transition-colors hover:border-white has-checked:border-white has-checked:bg-white has-checked:text-preto has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"
                  >
                    <input type="checkbox" name="tipo" value={t} className="sr-only" />
                    {t}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="block">
              <span className="font-medium">Me conta sobre o projeto</span>
              <textarea name="mensagem" rows={2} required className={`${linha} resize-none [field-sizing:content]`} />
            </label>
            <div aria-hidden className="absolute -left-[9999px]">
              <input name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <label className="flex cursor-pointer items-start gap-3 leading-snug">
              <input type="checkbox" name="privacidade" className="mt-0.5 size-5 shrink-0 accent-laranja" />
              <span>
                Concordo com a{" "}
                <Link href="/privacidade" target="_blank" className="underline underline-offset-4">
                  Política de Privacidade
                </Link>{" "}
                e autorizo o uso dos meus dados pra retorno.
              </span>
            </label>
            <p role="alert" className={erro ? "rounded-2xl bg-white px-4 py-3 font-medium text-[#b3130a]" : "sr-only"}>
              {erro}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={estado === "enviando"}
                className="rounded-full bg-laranja text-preto px-8 py-3.5 text-lg font-medium transition-colors hover:bg-white disabled:opacity-70"
              >
                {estado === "enviando" ? "Enviando..." : "Enviar"}
              </button>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/35 px-6 py-3.5 text-lg font-medium transition-colors hover:border-white">
                <Simbolo nome="WhatsApp" className="mr-2 size-[1.05em]" />
                Chamar no WhatsApp
              </a>
            </div>
            <div ref={caixa} />
          </form>
        )}
      </div>
    </section>
  );
}
