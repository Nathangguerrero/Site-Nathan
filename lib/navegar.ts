/** Troca de página com a nova tela descendo em colunas. O componente Cortina escuta. */
let ouvinte: ((href: string) => void) | null = null;
/** Na home, o Popup atende antes os links de projeto. Devolve `true` quando cuidou do link. */
let popup: ((href: string, origem?: Element) => boolean) | null = null;

export const aoNavegar = (fn: (href: string) => void) => {
  ouvinte = fn;
  return () => {
    ouvinte = null;
  };
};

export const aoAbrirPopup = (fn: NonNullable<typeof popup>) => {
  popup = fn;
  return () => {
    popup = null;
  };
};

export function navegar(href: string, origem?: Element) {
  if (popup?.(href, origem)) return;
  if (ouvinte) ouvinte(href);
  else window.location.href = href;
}
