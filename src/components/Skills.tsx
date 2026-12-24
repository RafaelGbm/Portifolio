import { Endpoint } from "./Endpoint";
import type { Skill } from "@/lib/types";

function Row({ items, reverse, speed, scrollClass }: { items: Skill[]; reverse?: boolean; speed: number; scrollClass: string }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden relative" aria-hidden>
      <div className="absolute left-0 inset-y-0 w-20 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 inset-y-0 w-20 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />
      {/* fora: anda com o scroll (CSS) · dentro: marquee contínuo, pausa no hover */}
      <div className={scrollClass}>
        <div className={`marquee ${reverse ? "reverse" : ""} flex gap-3 w-max py-1 hover:[animation-play-state:paused]`} style={{ ["--speed" as string]: `${speed}s` }}>
          {doubled.map((s, i) => (
            <div key={i} className="chip flex items-center gap-2.5 bg-[#111] border border-[#1e1e1e] px-4 py-2.5 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {s.icon && <img src={s.icon} alt="" width={16} height={16} loading="lazy" className="w-4 h-4 object-contain" />}
              <span className="text-sm text-[#8f8f8f] font-medium whitespace-nowrap transition-colors">{s.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills({ skills }: { skills: Skill[] }) {
  const rev = [...skills].reverse();
  return (
    <div className="h-full flex flex-col justify-center lg:pt-16">
      <div className="px-6 lg:px-16">
        <Endpoint path="/stack" title="Tecnologias">
          No dia a dia: VTEX, Shopify e Wake na Econverse. Nos projetos: React, React Native, TypeScript, Node e Spring Boot.
        </Endpoint>
      </div>
      <p className="sr-only">{skills.map((s) => s.title).join(", ")}</p>
      <div className="flex flex-col gap-3">
        <Row items={skills} speed={45} scrollClass="row-a" />
        <Row items={rev} reverse speed={38} scrollClass="row-b" />
      </div>
    </div>
  );
}
