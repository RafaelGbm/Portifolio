import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Endpoint } from "./Endpoint";
import { Tag } from "./ProjectCard";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/types";

/** Destaques: os cards ficam empilhados no mesmo lugar e se substituem conforme o scroll. */
export default function Featured({ projects, total }: { projects: Project[]; total: number }) {
  const n = projects.length;
  return (
    <div className="h-full flex flex-col justify-center px-6 lg:px-16 lg:pt-16 max-w-[90rem]" style={{ "--n": n } as CSSProperties}>
      <div className="flex items-end justify-between gap-6">
        <div className="flex-1"><Endpoint path="/projects?featured=true" title="Destaques" /></div>
        <div className="fc-ui mb-10 items-center gap-4 font-mono text-xs text-[#858585]">
          <span className="text-[#f0f0f0] text-2xl font-black tabular-nums"><span className="fc-count" /></span>
          <span>/ {String(n).padStart(2, "0")}</span>
          <span className="relative block w-28 h-px bg-[#222]"><span className="fc-bar absolute inset-0 bg-violet-500" /></span>
        </div>
      </div>

      <div className="fc-box relative flex flex-col gap-6">
        {projects.map((p, i) => (
          <div key={p.slug} className={`fc ${i === n - 1 ? "is-last" : ""}`} style={{ "--i": i } as CSSProperties}>
            <Link
              href={`/projects/${p.slug}`}
              data-spotlight
              className="group relative grid lg:grid-cols-12 h-full overflow-hidden rounded-3xl border border-[#1e1e1e] hover:border-violet-500/50 bg-[#0b0b0b] transition-colors duration-500"
            >
              <div className={`relative lg:col-span-7 overflow-hidden min-h-[16rem] ${p.mockup ? "bg-[radial-gradient(circle_at_50%_60%,#1c1530,#0d0d0d_70%)]" : "bg-[#111]"}`}>
                <div className="fc-img absolute inset-0">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width:1024px) 55vw, 100vw"
                    className={`${p.mockup ? "object-contain p-6" : "object-cover"} transition-transform duration-[900ms] ease-out group-hover:scale-105`}
                  />
                </div>
              </div>
              <div className="lg:col-span-5 p-6 lg:p-10 flex flex-col justify-center">
                <span className="font-mono text-[10px] text-[#858585] mb-4">{String(i + 1).padStart(2, "0")} · GET /projects/{p.slug}</span>
                <div className="flex flex-wrap gap-1.5 mb-4">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                <h3 className="font-black text-3xl tracking-tight mb-3 flex items-center gap-2">
                  {p.title}
                  <ArrowUpRight size={20} className="text-[#7d7d7d] group-hover:text-violet-400 group-hover:rotate-45 transition-[color,transform] duration-300" />
                </h3>
                <p className="text-[#9a9a9a] text-sm leading-relaxed line-clamp-5">{p.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] text-violet-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  ver detalhes →
                </span>
              </div>
              {/* escurece quando o próximo card entra por cima */}
              <div aria-hidden className="fc-shade absolute inset-0 bg-[#080808] opacity-0 pointer-events-none" />
            </Link>
          </div>
        ))}
      </div>

      <Link href="/projects" className="u-grow self-start mt-6 font-mono text-xs text-violet-400 hover:text-violet-300">
        GET /projects → ver todos ({total})
      </Link>
    </div>
  );
}
