import { Endpoint } from "./Endpoint";
import { range } from "./Scene";
import type { Experience as Exp } from "@/lib/types";

export default function Experience({ items }: { items: Exp[] }) {
  const span = 56 / items.length;
  return (
    <div className="h-full flex flex-col justify-center px-6 lg:px-16 lg:pt-16">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-4">
          <Endpoint path="/experience" title="Trajetória">
            Hoje no front-end de e-commerce. Antes da tecnologia, anos liderando operações e equipes, no Brasil e nos EUA.
          </Endpoint>
        </div>

        <ol className="lg:col-span-8 relative pl-8">
          {/* trilho: cinza de fundo + violeta que se preenche com o scroll */}
          <span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-[#1e1e1e]" />
          <span aria-hidden className="t-rail absolute left-[7px] top-2 bottom-2 w-px bg-violet-500" />
          {items.map((e, i) => {
            const r = range(12 + i * span, 12 + i * span + span * 0.8);
            return (
              <li key={`${e.company}-${e.period}`} className="relative pb-6 last:pb-0">
                <span
                  aria-hidden
                  className={`t-dot absolute -left-8 top-1.5 w-[15px] h-[15px] rounded-full border-2 ${e.kind === "tech" ? "border-violet-400 bg-violet-500/30" : "border-[#444] bg-[#111]"}`}
                  style={r}
                />
                <div className="s-item row-fill -ml-3 pl-3 py-2 pr-4" style={r}>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                    <h3 className="font-black text-lg tracking-tight">{e.role}</h3>
                    <span className="text-violet-300 text-sm font-semibold">{e.company}</span>
                    {e.current && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> atual
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#858585] mb-1.5">
                    {e.period}
                    {e.place ? ` · ${e.place}` : ""}
                  </p>
                  <p className="text-[#9a9a9a] text-sm leading-relaxed max-w-2xl">{e.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
