import type { CSSProperties, ReactNode } from "react";

/**
 * Uma "cena": a seção é alta (h) e o painel interno fica fixo na tela.
 * O scroll só avança as animações de dentro (CSS animation-timeline: --scene).
 * Fallback (sem suporte, celular, reduzir movimento): vira uma seção normal.
 */
export default function Scene({
  h = "240vh",
  first,
  last,
  className = "",
  paneClassName = "",
  label,
  children,
}: {
  h?: string;
  first?: boolean;
  last?: boolean;
  className?: string;
  paneClassName?: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <section aria-label={label} className={`scene ${first ? "is-first" : ""} ${last ? "is-last" : ""} ${className}`} style={{ "--h": h } as CSSProperties}>
      <div className={`scene-pane ${paneClassName}`}>{children}</div>
    </section>
  );
}

/** Atalho para as variáveis de faixa (--a/--b) usadas pelas classes s-* no CSS. */
export const range = (a: number, b: number, extra?: Record<string, string | number>) =>
  ({ "--a": `${a}%`, "--b": `${b}%`, ...extra }) as CSSProperties;
