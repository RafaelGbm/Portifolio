"use client";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

/** Roda no <head> antes da primeira pintura: aplica o tema salvo sem "piscar" o escuro. */
export const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

/**
 * Alterna claro/escuro. A troca abre num círculo a partir do clique (View Transitions API);
 * sem suporte ou com "reduzir movimento", troca na hora.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      if (next === "light") root.dataset.theme = "light";
      else delete root.dataset.theme;
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* modo privado: só não lembra a escolha */
      }
      setTheme(next);
    };

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("startViewTransition" in document) || reduce) return apply();

    // origem do círculo: o ponto do clique (ou o centro do botão, via teclado)
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || r.left + r.width / 2;
    const y = e.clientY || r.top + r.height / 2;
    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    document.startViewTransition(() => flushSync(apply));
  };

  const label = theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      data-cursor={theme === "dark" ? "LIGHT" : "DARK"}
      className="grid place-items-center w-9 h-9 rounded-full text-fg hover:bg-fg/10 transition-colors"
    >
      <span key={theme} className="theme-icon grid place-items-center">
        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
      </span>
    </button>
  );
}
