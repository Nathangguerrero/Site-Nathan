/** Fecha o site como ele abre: o nome gigante com a assinatura por cima. */
export function Assinado() {
  // A assinatura transborda a linha: sem pointer-events-none ela engole o clique dos links em volta.
  return (
    <p aria-hidden className="titulo pointer-events-none relative -ml-[0.04em] text-[16.4vw] whitespace-nowrap text-papel select-none lg:text-[min(16.4vw,27svh)]">
      Nathan
      <br />
      Guerrero
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/home/assinatura.webp" alt="" className="absolute top-[0.76em] left-[2.1em] w-[3.3em] max-w-none -rotate-6" />
    </p>
  );
}
