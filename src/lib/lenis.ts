import type Lenis from "lenis";

/** Instância única do Lenis, para outros componentes poderem rolar sem brigar com o scroll suave. */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

/** Pula para o topo na hora (sem animar), com ou sem Lenis ativo. */
export function jumpToTop() {
  if (instance) instance.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo({ top: 0, behavior: "instant" });
}
