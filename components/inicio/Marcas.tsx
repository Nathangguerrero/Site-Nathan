"use client";

import { usePalco } from "@/lib/palco";

const marcas = [
  { nome: "Stalo", logo: "/media/home/logo-stalo.webp", largura: "w-[9.5em]" },
  { nome: "Riberalves", logo: "/media/marcas/riberalves.svg", largura: "w-[10em]" },
  { nome: "CCRP", logo: "/media/marcas/ccrp.svg", largura: "w-[10.5em]" },
  { nome: "Charlotte", logo: "/media/marcas/charlotte.svg", largura: "w-[11em]" },
  { nome: "Effective", logo: "/media/marcas/effective.svg", largura: "w-[10.5em]" },
  { nome: "LKC", logo: "/media/home/logo-lkc.webp", largura: "w-[5.4em]" },
  { nome: "CRECEI", logo: "/media/marcas/crecei.svg", largura: "w-[11em]" },
  { nome: "ASP Transporte", logo: "/media/marcas/asp-transporte.svg", largura: "w-[12em]" },
  { nome: "Wave", logo: "/media/marcas/wave.svg", largura: "w-[9.5em]" },
];

/** Anel 3D de clientes: os da frente nítidos, os de trás espelhados e apagados. */
export function Marcas() {
  const ref = usePalco<HTMLDivElement>((_, el, t) => {
    const itens = el.querySelectorAll<HTMLElement>("[data-marca]");
    const raio = window.innerWidth < 1024 ? window.innerWidth * 0.76 : Math.min(window.innerWidth * 0.42, 640);
    const giro = t / 5200;
    itens.forEach((m, i) => {
      const a = (i / itens.length) * Math.PI * 2 + giro;
      const frente = (Math.cos(a) + 1) / 2;
      m.style.transform = `translate(-50%,-50%) translate3d(${Math.sin(a) * raio}px,0,${Math.cos(a) * raio}px) rotateY(${a}rad)`;
      m.style.opacity = String(0.14 + 0.86 * frente ** 1.6);
    });
  });

  return (
    <div className="margem flex h-full flex-col justify-end pt-20 pb-(--pe)">
      <div ref={ref} className="relative min-h-0 flex-1 [perspective:1300px]">
        <ul
          aria-label="Marcas com quem já trabalhei"
          className="absolute top-[42%] left-1/2 text-[clamp(1rem,1.55vw,1.7rem)] [transform:rotateX(-24deg)] lg:[transform:rotateX(-14deg)] [transform-style:preserve-3d]"
        >
          {marcas.map((m) => (
            <li key={m.nome} data-marca className="absolute">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.logo} alt={m.nome} className={`max-w-none ${m.largura}`} />
            </li>
          ))}
        </ul>
      </div>
      <h2 className="titulo text-[clamp(4.2rem,min(11vw,17svh),12rem)]">Marcas</h2>
    </div>
  );
}
