"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import "lenis/dist/lenis.css";
import { jumpToTop, setLenis } from "@/lib/lenis";

/**
 * Scroll suave com inércia (Lenis): a página desliza em vez de pular a cada giro da roda.
 * Carregado sob demanda e só com mouse; touch e "reduzir movimento" ficam com o scroll nativo.
 * Como o Lenis move o scroll real da janela, as animações de CSS (animation-timeline) continuam funcionando.
 */
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let cancelled = false;
    import("lenis").then(({ default: L }) => {
      if (cancelled) return;
      lenis.current = new L({ lerp: 0.1, smoothWheel: true, autoRaf: true });
      setLenis(lenis.current);
    });
    return () => {
      cancelled = true;
      lenis.current?.destroy();
      lenis.current = null;
      setLenis(null);
    };
  }, []);

  // troca de página: começa do topo, mesmo se o clique veio no meio de uma rolagem suave
  useEffect(() => {
    if (lenis.current) jumpToTop();
  }, [pathname]);

  return null;
}
