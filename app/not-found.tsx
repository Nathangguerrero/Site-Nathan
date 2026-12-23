import { Elo } from "@/components/projeto/Elo";

export default function NaoEncontrada() {
  return (
    <section className="margem flex min-h-svh flex-col items-start justify-end bg-[radial-gradient(90%_70%_at_60%_110%,#ff5a05_20%,transparent_80%)] bg-papel pt-32 pb-12">
      <h1 className="titulo foca text-[clamp(3.4rem,12vw,13rem)]">
        Página não
        <br />
        encontrada
      </h1>
      <p className="mt-6 max-w-md text-xl">O endereço mudou ou nunca existiu (404).</p>
      <Elo href="/" className="mt-8 rounded-full bg-preto px-7 py-3.5 text-lg font-medium text-white transition-colors hover:bg-white hover:text-preto">
        Voltar pro início
      </Elo>
    </section>
  );
}
