/** Logo do Nathan: a volta da assinatura dele num traço só, que se redesenha com o mouse em cima. Arquivos para usar fora do site em public/media/logo. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="4 -3 103 80" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
      <path
        pathLength="1"
        className="group-hover:animate-[risca_900ms_cubic-bezier(0.6,0,0.2,1)]"
        d="M14 64C24 60 37 42 46 29C42 40 40 47 40 54C40 61 44 64 50 63.5C66 62 103 40 103 18C103 6 91 1 74 1C40 1 12 24 12 52C12 66 20 73 36 73C62 73 95 63 95 50C95 44 87 41 74 41C52 41 24 48 8 57"
      />
    </svg>
  );
}
