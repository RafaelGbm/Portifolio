import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MethodBadge, StatusPill } from "./Endpoint";
import { range } from "./Scene";

const TOPICS = ["freelas", "front-end", "e-commerce", "VTEX", "Shopify", "Wake", "React", "TypeScript", "colaborações"];

/** Fechamento da home: a pergunta ocupa a tela e se "pinta" conforme o scroll. */
export default function Cta({ email }: { email: string }) {
  const strip = [...TOPICS, ...TOPICS];
  return (
    <div className="relative h-full flex flex-col justify-center px-6 lg:px-16 lg:pt-16 overflow-hidden">
      <div className="ep-row flex flex-wrap items-center gap-3 mb-6 font-mono text-xs">
        <MethodBadge method="POST" />
        <span className="text-muted-1">/contact</span>
        <span className="h-px flex-1 min-w-6 bg-line" />
        <StatusPill code={201} text="Created" />
      </div>

      <h2 className="font-black tracking-tighter leading-[0.86] text-[15vw] lg:text-[min(7vw,12.5vh)] mb-8">
        <span className="s-fill block" style={range(6, 26)}>Vamos</span>
        <em className="s-fill s-fill-accent accent-serif block -mt-[0.04em]" style={range(18, 40)}>conversar?</em>
      </h2>

      <div className="s-pop flex flex-wrap items-center gap-x-8 gap-y-4" style={range(36, 50)}>
        <p className="text-muted-2 text-sm max-w-xs leading-relaxed">Freelas, colaborações ou só trocar uma ideia sobre front-end e e-commerce.</p>
        <Link href="/contact" data-magnetic className="shine inline-flex items-center gap-3 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium py-3.5 px-7 rounded-full transition-colors">
          POST /contact <ArrowUpRight size={15} />
        </Link>
        <a href={`mailto:${email}`} data-cursor="MAIL" className="u-grow font-mono text-xs text-muted-1 hover:text-fg">
          {email}
        </a>
      </div>

      {/* faixa correndo com os assuntos */}
      <div aria-hidden className="cta-strip mt-14 -mx-6 lg:-mx-16 overflow-hidden border-y border-line py-3">
        <div className="marquee flex w-max gap-10 font-mono text-xs uppercase tracking-widest text-muted-4" style={{ ["--speed" as string]: "40s" }}>
          {strip.map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
