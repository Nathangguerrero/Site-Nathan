"use client";

import { useRef, useState } from "react";

export function Filme({ src, poster, vertical, titulo }: { src: string; poster: string; vertical: boolean; titulo: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);

  return (
    <div className={`relative mx-auto overflow-hidden rounded-2xl bg-preto ${vertical ? "aspect-[9/16] h-[88svh] max-w-full" : "aspect-video w-full"}`}>
      <video ref={ref} src={src} poster={poster} controls={tocando} playsInline preload="none" onPlay={() => setTocando(true)} className="h-full w-full object-cover" />
      {!tocando && (
        <button
          type="button"
          onClick={() => {
            setTocando(true);
            void ref.current?.play();
          }}
          aria-label={`Assistir: ${titulo}`}
          className="group absolute inset-0 grid place-items-center"
        >
          <span className="grid size-28 place-items-center rounded-full bg-laranja text-xl font-medium text-preto transition-transform duration-500 ease-saida group-hover:scale-115 md:size-36">
            Play
          </span>
        </button>
      )}
    </div>
  );
}
