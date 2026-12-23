import { foco, vai } from "@/lib/palco";

/** A frase de abertura ocupa a tela; a vaga ao lado de "IA sem" é onde a foto mora antes de crescer. */
export function Frase() {
  return (
    <>
      <div data-luz-frase aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_50%_at_82%_112%,rgb(255_90_5/.6),rgb(255_90_5/.14)_55%,transparent)] opacity-0" />
      <div data-frase className="margem absolute inset-0 flex flex-col justify-center pt-14">
        <p className="titulo text-[min(22vw,17svh)] !leading-none lg:text-[min(15vw,25.5svh)]">
          <span data-linha="esq" className="relative flex items-center gap-[0.16em]">
            IA sem
            <span data-vaga className="h-[0.74em] flex-1" />
          </span>{" "}
          <span data-linha="baixo" className="block">
            direção
          </span>{" "}
          <span data-linha="baixo" className="block">
            é ruído<span className="text-laranja">.</span>
          </span>
        </p>
        <p
          data-linha="baixo"
          className="mt-8 max-w-[19em] text-[1.15rem] leading-snug text-balance text-white/85 lg:absolute lg:right-[clamp(1.25rem,4.2vw,4.5rem)] lg:bottom-[calc(50%_-_min(22.5vw,38.25svh)_-_1.75rem_+_min(2.6vw,4.4svh))] lg:mt-0 lg:w-[16em] lg:text-[clamp(1.05rem,1.45vw,1.6rem)]"
        >
          Junto estratégia, audiovisual e IA com direção criativa de ponta a ponta.
        </p>
      </div>
    </>
  );
}

/** Chega em foco, linha a linha; quando a foto cresce, empurra cada linha para fora da tela. */
export function moverFrase(el: HTMLElement, u: number, cresce: number, empurra: { esq: number; baixo: number }) {
  const some = 1 - vai(cresce, 0.4, 0.8);
  el.querySelectorAll<HTMLElement>("[data-linha]").forEach((l, i) => {
    foco(l, vai(u, -0.12 + i * 0.05, 0.16 + i * 0.05) * some, 12);
    l.style.transform = l.dataset.linha === "esq" ? `translateX(${empurra.esq}px)` : `translateY(${empurra.baixo}px)`;
  });
  el.querySelector<HTMLElement>("[data-luz-frase]")!.style.opacity = String(vai(u, 0, 0.35) * some);
}
