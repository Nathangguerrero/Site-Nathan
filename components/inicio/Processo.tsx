"use client";

import { foco, usePalco, vai } from "@/lib/palco";

const etapas = [
  { nome: "Imersão", texto: "Entendimento profundo da marca, do contexto e da direção do projeto." },
  { nome: "Definição", texto: "Percepção, posicionamento e direção criativa da marca, decididos antes de criar." },
  { nome: "Execução", texto: "Desenvolvimento visual e execução guiados por intenção e consistência." },
  { nome: "Lançamento", texto: "Organização final dos ativos e suporte para aplicar a identidade." },
];

export function Processo() {
  const ref = usePalco<HTMLElement>((_, el) => {
    const h = window.innerHeight;
    el.querySelectorAll<HTMLElement>("[data-linha]").forEach((l) => foco(l, vai(h - l.parentElement!.getBoundingClientRect().top, h * 0.06, h * 0.3), 12));
  });
  return (
    <section id="processo" ref={ref} className="margem relative bg-claro pt-[14svh] pb-[18svh]">
      <h2 className="titulo text-[clamp(2.7rem,6.6vw,7.4rem)]">Como eu faço</h2>
      <ol className="mt-[7svh]">
        {etapas.map((e, i) => (
          <li key={e.nome} className="border-t border-preto/15">
            <div data-linha className="grid gap-x-8 gap-y-3 py-7 lg:grid-cols-[8%_1fr_38%] lg:items-baseline lg:py-9">
              <span className="nota">{i + 1}</span>
              <h3 className="text-[clamp(2.1rem,4.4vw,4.8rem)] leading-none font-medium tracking-[-0.055em]">{e.nome}</h3>
              <p className="text-lg leading-snug text-preto/80">{e.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
