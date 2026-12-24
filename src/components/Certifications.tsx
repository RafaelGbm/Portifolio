import { Endpoint } from "./Endpoint";
import { range } from "./Scene";
import type { Certification } from "@/lib/types";

export default function Certifications({ items }: { items: Certification[] }) {
  const span = 50 / items.length;
  return (
    <div className="h-full flex flex-col justify-center px-6 lg:px-16 lg:pt-16">
      <Endpoint path="/certifications" title="Certificações" />
      <div className="grid lg:grid-cols-2 gap-x-16">
        {items.map((c, i) => (
          <div key={c.name} className="s-item" style={range(14 + i * span, 14 + i * span + span)}>
            <div className="group row-fill border-t border-[#1e1e1e] py-6 flex gap-4 hover:border-violet-500/40 transition-colors">
              <span className="font-mono text-[#2a2a2a] group-hover:text-violet-500 text-3xl font-black leading-none w-12 shrink-0 select-none transition-colors">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex-1 min-w-0">
                <h3 className="font-black text-lg tracking-tight mb-1">{c.name}</h3>
                <p className="text-[#858585] group-hover:text-[#a6a6a6] text-sm leading-relaxed transition-colors">{c.description}</p>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="font-mono text-[10px] uppercase tracking-widest text-violet-400 border border-violet-500/20 px-2 py-0.5">{c.institution}</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#7d7d7d]">{c.year}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
