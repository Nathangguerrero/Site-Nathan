export function Rolinho({ children }: { children: string }) {
  return (
    <span className="rolinho">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  );
}
