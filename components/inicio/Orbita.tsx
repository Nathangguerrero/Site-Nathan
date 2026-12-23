import { projetos } from "@/lib/projetos";
import { macio, vai } from "@/lib/palco";

/** Trabalhos com vídeo curto, na ordem em que passam atrás do retrato. */
const itens = projetos.filter((p) => p.loop).map((p) => p.slug);

/** Em volta da cabeça, e só atrás dela. É enfeite: os trabalhos de verdade estão na espiral. */
export function Orbita() {
  return (
    <div data-orbita aria-hidden className="foca pointer-events-none absolute inset-0 [animation-delay:.5s]">
      {itens.map((slug) => (
        <video
          key={slug}
          data-orbe
          src={`/media/orbita/${slug}.mp4`}
          poster={`/media/orbita/${slug}.webp`}
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          className="invisible absolute top-0 left-0 aspect-video w-[34vw] rounded-[0.7rem] object-cover will-change-transform lg:w-[15.5vw] lg:rounded-[0.9rem]"
        />
      ))}
    </div>
  );
}

/** Graus entre um trabalho e o seguinte, e quanto andam por segundo. */
const PASSO = 45;
const RITMO = 4;

/** Sai de trás do ombro, passa por cima do boné e some antes de chegar no nome. */
export function moverOrbita(el: HTMLElement, t: number, mx: number, my: number, s: number) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const orbes = el.querySelectorAll<HTMLVideoElement>("[data-orbe]");
  const [mw, mh] = [orbes[0].offsetWidth / 2, orbes[0].offsetHeight / 2];
  let cx: number, cy: number, rx: number, ry: number;
  if (w >= 1024) {
    // Acompanha a cabeça, que cresce com a altura da tela; à direita, para antes das notas.
    const cabeca = w * 0.33 + h * 0.457;
    const esq = cabeca - h * 0.39;
    const dir = Math.min(cabeca + h * 0.39, w * 0.9 - mw);
    [cx, rx, cy, ry] = [(esq + dir) / 2, (dir - esq) / 2, h * 0.55, h * 0.42];
  } else {
    // No celular, nunca sobe até os links embaixo do nome.
    const nome = el.querySelector<HTMLElement>("[data-nome]")!;
    [cx, rx, cy] = [w * 0.62, w * 0.5, h * 0.68];
    ry = Math.min(h * 0.25, cy - (nome.offsetTop + nome.offsetHeight + mh + 18));
  }
  const total = orbes.length * PASSO;
  const anda = (t / 1000) * RITMO + s * 40;
  orbes.forEach((v, i) => {
    // 0 é o topo; positivo é o lado direito. Anda da direita para a esquerda.
    const a = ((((i * PASSO - anda + 70) % total) + total) % total) - 70;
    const some = macio(vai(a, -66, -38)) * (1 - macio(vai(a, 112, 140)));
    v.style.visibility = some && s < 1 ? "visible" : "hidden";
    if (!some || s === 1) {
      if (!v.paused) v.pause();
      return;
    }
    if (v.paused && document.readyState === "complete") v.play().catch(() => {});
    const r = (a * Math.PI) / 180;
    const x = cx + Math.sin(r) * rx + mx * 22;
    const y = cy - Math.cos(r) * ry + my * 14;
    v.style.opacity = String(some);
    v.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%) rotate(${(a * 0.11).toFixed(2)}deg) scale(${(0.82 + 0.18 * some).toFixed(3)})`;
  });
}
