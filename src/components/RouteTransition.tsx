"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { jumpToTop } from "@/lib/lenis";

type Phase = "idle" | "cover" | "done";

const KNOWN = [/^\/$/, /^\/projects(\/[\w-]+)?$/, /^\/contact$/];
const methodFor = (path: string) => (path.startsWith("/contact") ? "POST" : "GET");

/**
 * Entre páginas, uma tela sobe com o request digitado ("GET /projects"), a navegação acontece por trás
 * e a tela sai mostrando "→ 200 OK". Na primeira carga roda uma intro só com CSS.
 */
export default function RouteTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [req, setReq] = useState("");
  const from = useRef(pathname);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname.startsWith("/studio") || url.pathname.startsWith("/api")) return;
      const samePage = url.pathname === location.pathname;
      // mesma página mudando só ?tag= ou #âncora: deixa o Next cuidar, sem cortina
      if (samePage && (url.search !== location.search || url.hash)) return;
      // mesma página, já no topo: nada a fazer
      if (samePage && window.scrollY < 4) { e.preventDefault(); return; }

      // captura: impede o <Link> de agir agora; a ação acontece quando a cortina cobrir a tela
      e.preventDefault();
      const href = url.pathname + url.search + url.hash;
      setReq(`${methodFor(url.pathname)} ${url.pathname}`);
      setPhase("cover");
      timers.current.forEach(clearTimeout);
      timers.current = samePage
        ? // ex.: logo na home → volta ao topo por trás da cortina e revela de novo
          [setTimeout(() => { jumpToTop(); setPhase("done"); }, 420)]
        : [
            setTimeout(() => router.push(href), 420),
            // rede lenta ou erro: não deixa a cortina presa
            setTimeout(() => setPhase((p) => (p === "cover" ? "done" : p)), 4000),
          ];
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // a rota trocou: a cortina sai
  useEffect(() => {
    if (pathname === from.current) return;
    from.current = pathname;
    setPhase((p) => (p === "cover" ? "done" : p));
  }, [pathname]);

  useEffect(() => {
    if (phase !== "done") return;
    const t = setTimeout(() => setPhase("idle"), 750);
    return () => clearTimeout(t);
  }, [phase]);

  const openReq = `${methodFor(pathname)} ${pathname}`;
  const known = KNOWN.some((r) => r.test(pathname));

  return (
    <>
      {/* intro da primeira carga: CSS puro, roda uma vez */}
      <div className="rt-open" aria-hidden>
        <p className="rt__req">
          <span className="rt__typed" style={{ ["--n" as string]: openReq.length }}>{openReq}</span>
          <span className="rt__ok" style={!known ? { color: "#fda4af" } : undefined}>{known ? "→ 200 OK" : "→ 404 Not Found"}</span>
        </p>
      </div>
      {/* cortina entre páginas */}
      <div className="rt" data-phase={phase} aria-hidden>
        <p className="rt__req">
          <span key={req + phase} className="rt__typed" style={{ ["--n" as string]: req.length || 8 }}>{req}</span>
          <span className="rt__ok">→ 200 OK</span>
        </p>
      </div>
    </>
  );
}
