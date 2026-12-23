import Image from "next/image";
import { type Projeto as Dados, projetos } from "@/lib/projetos";
import { Seta } from "../Seta";
import { Elo } from "./Elo";
import { Filme } from "./Filme";

/** O conteúdo de um projeto: o mesmo na página própria e no popup da home. Medidas em cqw para caber nos dois. */
export function Projeto({ p, popup = false }: { p: Dados; popup?: boolean }) {
  const proximo = projetos[(projetos.indexOf(p) + 1) % projetos.length];
  const Titulo = popup ? "h2" : "h1";

  return (
    <article className={`@container bg-claro ${popup ? "" : "rounded-b-[2.5rem]"}`}>
      <header className={`margem ${popup ? "pt-20" : "pt-28 lg:pt-32"}`}>
        <Titulo className="titulo foca text-[clamp(3.1rem,9.4cqw,10.5rem)] text-balance">{p.titulo}</Titulo>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-x-12 gap-y-5 border-t border-preto/15 pt-4">
          <dl className="nota flex flex-wrap gap-x-12 gap-y-3">
            {[
              ["Cliente", p.cliente],
              ["Áreas", p.areas.join(", ")],
              ["Ano", p.ano],
            ].map(
              ([nome, valor]) =>
                valor && (
                  <div key={nome} className="flex gap-3">
                    <dt className="text-preto/60">{nome}</dt>
                    <dd>{valor}</dd>
                  </div>
                ),
            )}
          </dl>
          {p.site && (
            <a href={p.site} target="_blank" rel="noopener noreferrer" className="rounded-full bg-preto px-6 py-3 font-medium text-white transition-colors hover:bg-laranja hover:text-preto">
              Visitar o site <Seta />
            </a>
          )}
        </div>
        <div className="mt-8 aspect-video max-h-[86svh] w-full overflow-hidden rounded-2xl bg-preto">
          {p.loop ? (
            <video src={p.loop} poster={p.capa} autoPlay muted loop playsInline aria-hidden className="h-full w-full object-cover" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.capa} alt="" className="h-full w-full object-cover" />
          )}
        </div>
      </header>

      {p.secoes.map((s, i) => (
        <section key={s.titulo} className="margem grid grid-cols-1 gap-8 py-[11svh] md:grid-cols-12">
          <h2 className="text-[clamp(2.1rem,4.4cqw,4.8rem)] leading-[1] font-medium tracking-[-0.055em] text-balance md:col-span-7">{s.titulo}</h2>
          <div className="max-w-[36em] space-y-5 text-lg leading-relaxed md:col-span-5">
            {s.texto.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          {i === 0 && p.video && (
            <div className="mt-6 md:col-span-12">
              <Filme {...p.video} titulo={p.titulo} />
            </div>
          )}
        </section>
      ))}

      {p.galeria.length > 0 && (
        <div className={`margem grid gap-3 md:grid-cols-2 ${p.secoes.length ? "" : "pt-10"}`}>
          {p.galeria.map((src, i) => {
            const cheia = i % 3 === 0 || (i === p.galeria.length - 1 && i % 3 === 1);
            return (
              <Image
                key={src}
                src={src}
                alt={`${p.titulo}, imagem ${i + 1} de ${p.galeria.length}`}
                width={1920}
                height={1080}
                sizes={cheia ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                className={`h-auto w-full rounded-2xl ${cheia ? "md:col-span-2" : ""}`}
              />
            );
          })}
        </div>
      )}

      <Elo href={`/projetos/${proximo.slug}`} className="margem group flex flex-col gap-8 py-[13svh] lg:flex-row lg:items-end lg:justify-between">
        <span>
          <span className="nota block">Próximo projeto</span>
          <span className="titulo mt-4 block text-[clamp(2.7rem,6.6cqw,7.4rem)] transition-colors group-hover:text-laranja">{proximo.titulo}</span>
        </span>
        <span className="block aspect-video w-full overflow-hidden rounded-2xl lg:w-[32cqw]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={proximo.capa} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 ease-saida group-hover:scale-105" />
        </span>
      </Elo>
    </article>
  );
}
