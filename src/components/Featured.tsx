import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Endpoint } from "./Endpoint";
import { Tag } from "./ProjectCard";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/types";

/**
 * Destaques em fileira horizontal.
 * Desktop (cena fixa): o scroll vertical faz a fileira andar para a esquerda (CSS animation-timeline, sem JS).
 * Celular / sem suporte: carrossel de arrastar com o dedo, parando em cada card (scroll-snap).
 */
export default function Featured({ projects, total }: { projects: Project[]; total: number }) {
  const n = projects.length;
  return (
    <div className="h-full flex flex-col justify-center lg:pt-16" style={{ "--n": n } as CSSProperties}>
      <div className="px-6 lg:px-16 flex items-end justify-between gap-6">
        <div className="flex-1"><Endpoint path="/projects?featured=true" title="Destaques" /></div>
        <div className="fc-ui mb-10 items-center gap-4 font-mono text-xs text-muted-4">
          <span className="text-fg text-2xl font-black tabular-nums"><span className="fc-count" /></span>
          <span>/ {String(n).padStart(2, "0")}</span>
          <span className="relative block w-28 h-px bg-line"><span className="fc-bar absolute inset-0 bg-violet-500" /></span>
        </div>
      </div>

      <ol className="fc-track" aria-label="Projetos em destaque">
        {projects.map((p, i) => (
          <li key={p.slug} className="fc-card">
            <Link
              href={`/projects/${p.slug}`}
              data-spotlight
              data-tilt
              style={{ "--pc": p.accent } as CSSProperties}
              className="proj-card group relative grid lg:grid-cols-12 h-full overflow-hidden rounded-3xl border border-line bg-surface"
            >
              <div className={`relative lg:col-span-7 overflow-hidden min-h-[15rem] ${p.mockup ? "proj-glow" : "bg-surface-2"}`}>
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width:1024px) 40vw, 85vw"
                  className={`${p.mockup ? "object-contain p-6" : "object-cover"} transition-transform duration-[900ms] ease-out group-hover:scale-105`}
                />
              </div>
              <div className="lg:col-span-5 p-6 lg:p-9 flex flex-col justify-center">
                <span className="font-mono text-[10px] text-muted-4 mb-4">{String(i + 1).padStart(2, "0")} · GET /projects/{p.slug}</span>
                <div className="flex flex-wrap gap-1.5 mb-4">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                <h3 className="font-black text-3xl tracking-tight mb-3 flex items-center gap-2">
                  {p.title}
                  <ArrowUpRight size={20} className="text-muted-5 group-hover:text-accent group-hover:rotate-45 transition-[color,transform] duration-300" />
                </h3>
                <p className="text-muted-2 text-sm leading-relaxed line-clamp-5">{p.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] text-accent opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  ver detalhes →
                </span>
              </div>
            </Link>
          </li>
        ))}

        {/* fim da fileira: todos os projetos */}
        <li className="fc-card fc-more">
          <Link
            href="/projects"
            data-tilt
            className="proj-card group h-full flex flex-col justify-between rounded-3xl border border-dashed border-line-strong p-8 lg:p-10 hover:bg-surface transition-colors"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-4">GET /projects → 200 OK</span>
            <span>
              <span className="block font-black text-4xl lg:text-5xl tracking-tighter leading-[0.95] mb-3">
                Ver todos os <em className="accent-serif text-accent">projetos</em>
              </span>
              <span className="font-mono text-xs text-muted-2">{total} projetos · filtre por ?tag=</span>
            </span>
            <span className="self-end grid place-items-center w-14 h-14 rounded-full border border-line-strong group-hover:bg-violet-600 group-hover:border-violet-600 group-hover:text-white transition-colors">
              <ArrowRight size={22} className="group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>
        </li>
      </ol>
    </div>
  );
}
