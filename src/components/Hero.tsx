import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Typing from "./Typing";
import type { Profile } from "@/lib/types";

export default function Hero({ profile }: { profile: Profile }) {
  const meta = [
    ["role", "frontend_dev"],
    ["company", "Econverse"],
    ["e-commerce", "VTEX · Shopify · Wake"],
    ["stack", "React · TypeScript"],
  ];
  return (
    <div className="after-intro relative overflow-hidden min-h-[100svh] h-full px-6 lg:px-16 pt-24">
      {/* linha de request */}
      <div className="h-top relative z-30">
        <div className="rise flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-3" style={{ ["--i" as string]: 0 }}>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            GET / → 200 OK
          </span>
          <span className="hidden sm:block">Portfólio — 2026 · {profile.location}</span>
        </div>
      </div>

      {/* brilho atrás de você: é ele que faz a camisa preta aparecer */}
      <div aria-hidden className="h-glow absolute left-1/2 bottom-[-10%] w-[150vw] sm:w-[90vw] max-w-[1100px] aspect-square rounded-full bg-[radial-gradient(closest-side,rgba(167,139,250,0.6),rgba(124,92,255,0.22)_55%,transparent)]" style={{ translate: "-50% 0" }} />

      {/* nome gigante, atrás do recorte: ao rolar, as duas palavras se abrem para os lados */}
      <h1 className="rise relative z-10 mt-[7vh] font-black tracking-tighter leading-[0.9] sm:whitespace-nowrap text-center select-none text-accent-strong text-[21vw] sm:text-[11.2vw]" style={{ ["--i" as string]: 1 }}>
        <span className="h-name-l">RAFAEL</span>
        <span className="hidden sm:inline"> </span>
        <br className="sm:hidden" />
        <span className="h-name-r">GASPAR</span>
      </h1>

      {/* recorte, na frente do nome */}
      <div className="h-photo absolute z-20 left-1/2 bottom-0" style={{ translate: "-50% 0", transformOrigin: "50% 100%" }}>
        <div className="photo-hover relative">
          <div className="photo-reveal relative">
            <Image
              src="/rafael-hero.webp"
              alt="Rafael Gaspar"
              width={1319}
              height={1803}
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 59vh, 46vh"
              className="h-[62svh] lg:h-[80svh] w-auto max-w-none"
            />
            <div aria-hidden className="photo-fx photo-rim" />
            <div aria-hidden className="photo-fx photo-shade" />
          </div>
        </div>
      </div>

      {/* escurece tudo no fim da cena */}
      <div aria-hidden className="h-shade absolute inset-0 z-[25] bg-bg opacity-0 pointer-events-none" />

      {/* celular: o texto fica por cima da foto; um degradê na cor do fundo garante a leitura (no claro, texto preto sobre camisa preta sumia) */}
      <div aria-hidden className="lg:hidden absolute inset-x-0 bottom-0 h-[48%] z-[26] pointer-events-none bg-gradient-to-t from-bg via-bg/85 to-transparent" />

      {/* copy inferior esquerda */}
      <div className="h-out-l absolute z-30 left-6 lg:left-16 bottom-8 lg:bottom-14 max-w-[15rem] sm:max-w-sm">
        <div className="rise" style={{ ["--i" as string]: 4 }}>
          <p className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter leading-[0.95] mb-4">
            Código, <em className="accent-serif text-accent">produto</em> &amp; interface.
          </p>
          <p className="hidden sm:block text-sm text-fg-2 leading-relaxed mb-4">
            Frontend Developer na Econverse, construindo e-commerces em VTEX, Shopify e Wake. Engenharia de Software na FIAP.
          </p>
          <Typing />
        </div>
      </div>

      {/* meta inferior direita */}
      <div className="h-out-r absolute z-30 right-6 lg:right-16 bottom-8 lg:bottom-14 hidden md:block w-[16rem] lg:w-[20rem]">
        <div className="rise" style={{ ["--i" as string]: 5 }}>
          <div className="flex items-center gap-4 mb-6">
            <Link href="/contact" data-magnetic className="shine inline-flex items-center gap-2 bg-fg text-bg text-sm font-semibold py-3 px-5 rounded-full hover:bg-accent-2 transition-colors">
              Vamos conversar <ArrowUpRight size={14} />
            </Link>
            <a href="/CV.pdf" download="Rafael_Gaspar_CV.pdf" data-cursor="CV" className="u-grow text-sm text-fg-2 hover:text-white">Currículo</a>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-fg/15 pt-5">
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[9px] uppercase tracking-widest text-muted-2">{k}</dt>
                <dd className="text-sm font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* aparece no centro antes de trocar de cena */}
      <div aria-hidden className="h-next hidden lg:flex absolute inset-0 z-40 items-center justify-center pointer-events-none opacity-0">
        <p className="rt__req">
          <span className="rt__typed text-fg">GET /about</span>
          <span className="text-ok">→ 200 OK</span>
        </p>
      </div>

    </div>
  );
}
