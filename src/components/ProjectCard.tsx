import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[9px] uppercase tracking-widest text-violet-400 border border-violet-500/20 px-2 py-0.5">{children}</span>;
}

export default function ProjectCard({ project: p, preload = false }: { project: Project; preload?: boolean }) {
  return (
    <Link href={`/projects/${p.slug}`} data-spotlight className="group w-full flex flex-col border border-[#1e1e1e] hover:border-violet-500/40 hover:-translate-y-1 transition-[border-color,transform] duration-300">
      <div className={`relative overflow-hidden ${p.mockup ? "bg-[#0d0d0d]" : "bg-[#111]"}`} style={{ aspectRatio: "16/9" }}>
        <Image
          src={p.image}
          alt={p.title}
          fill
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className={`${p.mockup ? "object-contain p-3" : "object-cover"} opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-[opacity,transform] duration-700`}
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap gap-1.5 mb-3">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
        <h2 className="font-black text-xl tracking-tight mb-2 flex items-center gap-2">
          {p.title}
          <ArrowUpRight size={16} className="text-[#7d7d7d] group-hover:text-violet-400 group-hover:rotate-45 transition-[color,transform] duration-300" />
        </h2>
        <p className="text-[#858585] group-hover:text-[#9a9a9a] text-sm leading-relaxed line-clamp-3 transition-colors">{p.description}</p>
        <span className="mt-4 font-mono text-[10px] text-[#7d7d7d]">GET /projects/{p.slug}</span>
      </div>
    </Link>
  );
}
