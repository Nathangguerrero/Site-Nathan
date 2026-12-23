import { redes } from "@/lib/contatos";
import { Assinado } from "./Assinado";
import { Elo } from "./projeto/Elo";
import { Seta } from "./Seta";
import { Simbolo } from "./Simbolo";

export function Rodape({ children }: { children?: React.ReactNode }) {
  return (
    <footer className="margem relative overflow-clip bg-preto pt-[13svh] pb-6 text-white">
      {/* No celular o formulário some num degradê antes de passar por trás do menu. */}
      <div aria-hidden className="pointer-events-none sticky top-0 z-10 -mx-6 -mt-[13svh] mb-[calc(13svh-5.75rem)] h-23 bg-linear-to-b from-preto from-65% to-transparent lg:hidden" />
      {children}
      {/* No computador o fecho ocupa a tela toda, então nada do formulário para atrás da logo e do menu. */}
      <div className="mt-16 flex flex-col lg:min-h-[calc(100svh-1.5rem)] lg:justify-end lg:pt-20">
        <ul className="mb-[4svh] flex flex-wrap gap-x-7 gap-y-2 text-lg">
          {redes.map((r) => (
            <li key={r.nome}>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-laranja">
                <Simbolo nome={r.nome} className="mr-1.5 size-[1.05em]" />
                {r.nome} <Seta className="ml-0.5 opacity-60" />
              </a>
            </li>
          ))}
          <li>
            <a href="mailto:nathangguerrero@gmail.com" className="transition-colors hover:text-laranja">
              <Simbolo nome="E-mail" className="mr-1.5 size-[1.05em]" />
              nathangguerrero@gmail.com
            </a>
          </li>
        </ul>
        <Assinado />
        <div className="nota mt-[11vw] lg:mt-[min(11vw,17svh)] flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-white/75">
          <p>© 2026 Nathan Guerrero</p>
          <Elo href="/privacidade" className="hover:text-white">
            Privacidade
          </Elo>
          <p className="normal-case">
            Protegido pelo reCAPTCHA:{" "}
            <a className="underline underline-offset-4 hover:text-white" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              Privacidade
            </a>{" "}
            e{" "}
            <a className="underline underline-offset-4 hover:text-white" href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
              Termos
            </a>{" "}
            do Google.
          </p>
        </div>
      </div>
    </footer>
  );
}
