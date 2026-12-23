import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter_Tight, Plus_Jakarta_Sans } from "next/font/google";
import { Base } from "@/components/Base";
import { Cookies } from "@/components/Cookies";
import { Cortina } from "@/components/Cortina";
import { Navegacao } from "@/components/Navegacao";
import { Rolagem } from "@/components/Rolagem";
import "./globals.css";
import { Topo } from "@/components/Topo";

const texto = Inter_Tight({ subsets: ["latin"], variable: "--fonte-texto" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--fonte-mono" });
/** Fonte da Stalo, só na tela da agência. */
const fonteStalo = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--fonte-stalo", preload: false });

const titulo = "Nathan Guerrero · Diretor de Criação, IA com Direção";
const descricao = "Diretor de criação e fundador da Stalo. Estratégia, audiovisual, motion e IA com direção criativa, do conceito à entrega. Criador do Stalo Studio, do Prontfólio e do Banco de Direções.";

export const metadata: Metadata = {
  metadataBase: new URL("https://nathangguerrero.com.br"),
  title: { default: titulo, template: "%s · Nathan Guerrero" },
  description: descricao,
  authors: [{ name: "Nathan Guerrero" }],
  openGraph: { type: "website", locale: "pt_BR", url: "/", siteName: "Nathan Guerrero", title: titulo, description: descricao },
  twitter: { card: "summary_large_image", title: titulo, description: descricao },
};

export const viewport: Viewport = { themeColor: "#e9e6e0" };

/**
 * Atualizar a home (com ou sem popup aberto) volta para a abertura. Roda antes da página aparecer para não piscar.
 * Link direto e botão de voltar não passam por aqui.
 */
const aoAtualizar = `(function(){
  var n = performance.getEntriesByType("navigation")[0];
  if (!n || n.type !== "reload") return;
  if (history.state && history.state.popup) return location.replace("/");
  if (location.pathname !== "/") return;
  history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(history.state, "", "/");
})()`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${texto.variable} ${mono.variable} ${fonteStalo.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: aoAtualizar }} />
        <a href="#conteudo" className="sr-only z-[100] rounded-full bg-preto px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
          Pular para o conteúdo
        </a>
        <Navegacao />
        <main id="conteudo" className="relative z-10">
          {children}
        </main>
        <Topo />
        <Base />
        <Cookies />
        <Cortina />
        <Rolagem />
        {/* Visitas e velocidade no painel da Vercel. Os arquivos só existem lá. */}
        {process.env.VERCEL && (
          <>
            <script defer src="/_vercel/insights/script.js" />
            <script defer src="/_vercel/speed-insights/script.js" />
          </>
        )}
      </body>
    </html>
  );
}
