"use client";

/** Apaga a escolha e os cookies do Analytics; ao recarregar, o aviso aparece de novo. */
export function ReverCookies() {
  const rever = () => {
    localStorage.removeItem("cookie-consent");
    const dominio = location.hostname.replace(/^www\./, "");
    for (const c of document.cookie.split("; ")) {
      const nome = c.split("=")[0];
      if (!nome.startsWith("_ga")) continue;
      document.cookie = `${nome}=; Max-Age=0; path=/`;
      document.cookie = `${nome}=; Max-Age=0; path=/; domain=.${dominio}`;
    }
    location.reload();
  };
  return (
    <button type="button" onClick={rever} className="rounded-full bg-preto px-6 py-3 font-medium text-white transition-colors hover:bg-laranja hover:text-preto">
      Rever minha escolha de cookies
    </button>
  );
}
