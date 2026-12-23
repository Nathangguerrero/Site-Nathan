import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Elo } from "@/components/projeto/Elo";
import { Projeto } from "@/components/projeto/Projeto";
import { Topo } from "@/components/projeto/Topo";
import { Rodape } from "@/components/Rodape";
import { projetoPorSlug, projetos } from "@/lib/projetos";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projetos.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = projetoPorSlug((await params).slug);
  if (!p) return {};
  const title = p.titulo === p.cliente ? p.titulo : `${p.titulo}, ${p.cliente}`;
  const description = p.secoes[0]?.texto[0] ?? `${p.areas.join(" e ")} para ${p.cliente}, por Nathan Guerrero.`;
  return {
    title,
    description,
    alternates: { canonical: `/projetos/${p.slug}` },
    openGraph: { title, description, images: [p.capa], url: `/projetos/${p.slug}` },
  };
}

export default async function PaginaProjeto({ params }: Props) {
  const { slug } = await params;
  const p = projetoPorSlug(slug);
  if (!p) notFound();

  return (
    <>
      <Topo />
      <Projeto p={p} />
      <Rodape>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-[11em] text-[clamp(2.4rem,4.8vw,5.4rem)] leading-[0.98] font-medium tracking-[-0.055em]">Tem uma ideia que merece ser contada?</p>
          <div className="flex flex-wrap gap-3 text-lg font-medium">
            <Elo href="/#contato" className="rounded-full bg-laranja text-preto px-7 py-3.5 transition-colors hover:bg-white">
              Bora criar
            </Elo>
            <Elo href="/#trabalhos" className="rounded-full border border-white/35 px-7 py-3.5 transition-colors hover:border-white">
              Todos os trabalhos
            </Elo>
          </div>
        </div>
      </Rodape>
    </>
  );
}
