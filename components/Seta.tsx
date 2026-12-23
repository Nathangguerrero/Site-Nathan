/** Avisa que o link abre em outra aba. Desenhada, porque o caractere vira emoji no iPhone quando a fonte não tem. */
export function Seta({ className = "" }: { className?: string }) {
  return (
    <>
      <svg aria-hidden viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4" className={`inline-block size-[0.62em] shrink-0 ${className}`}>
        <path d="M1.5 8.5 8 2M2.8 1.7h5.5v5.5" />
      </svg>
      <span className="sr-only"> (abre em outra aba)</span>
    </>
  );
}
