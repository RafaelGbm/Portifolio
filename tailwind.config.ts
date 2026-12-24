import type { Config } from "tailwindcss";

/** Cores por função, lidas de variáveis CSS (globals.css) para trocar de tema sem duplicar classes. */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: token("bg"),
        surface: token("surface"),
        "surface-2": token("surface-2"),
        "surface-3": token("surface-3"),
        line: token("line"),
        "line-strong": token("line-strong"),
        fg: token("fg"),
        "fg-2": token("fg-2"),
        "muted-1": token("muted-1"),
        "muted-2": token("muted-2"),
        "muted-3": token("muted-3"),
        "muted-4": token("muted-4"),
        "muted-5": token("muted-5"),
        ghost: token("ghost"),
        accent: token("accent"),
        "accent-2": token("accent-2"),
        "accent-strong": token("accent-strong"),
        ok: token("ok"),
        warn: token("warn"),
        err: token("err"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
