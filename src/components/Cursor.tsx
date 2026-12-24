"use client";
import { useEffect, useRef } from "react";

/** Rótulo do anel: o "método" do link, no espírito do portfólio-API. */
function labelFor(el: HTMLElement): string {
  if (el.dataset.cursor) return el.dataset.cursor;
  if (el instanceof HTMLButtonElement) return el.type === "submit" ? "POST" : "CLICK";
  if (el instanceof HTMLAnchorElement) {
    if (el.hasAttribute("download")) return "GET .pdf";
    const url = new URL(el.href, location.href);
    if (url.origin !== location.origin) return "GET ↗";
    if (url.pathname.startsWith("/contact")) return "POST";
    return "GET";
  }
  return "";
}

/**
 * Cursor próprio + brilho violeta que segue o mouse no site todo + botões magnéticos + spotlight nos cards.
 * Um único listener de pointermove; o anel segue com atraso (lerp) num rAF que dorme quando para.
 * Só liga com mouse; no touch nada disso existe.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, shown = false;
    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;
    const untilt = (el: HTMLElement | null) => { el?.style.setProperty("--rx", "0deg"); el?.style.setProperty("--ry", "0deg"); };

    const frame = () => {
      rx += (x - rx) * (reduce ? 1 : 0.2);
      ry += (y - ry) * (reduce ? 1 : 0.2);
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (glow.current) glow.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(frame) : 0;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      if (!shown) { root.classList.add("has-cursor"); shown = true; rx = x; ry = y; }
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!raf) raf = requestAnimationFrame(frame);

      const t = e.target as Element | null;
      const hit = t?.closest?.("a, button, [data-cursor]") as HTMLElement | null;
      if (ring.current) ring.current.dataset.state = hit ? "link" : "";
      if (label.current) label.current.textContent = hit ? labelFor(hit) : "";

      const sp = t?.closest?.("[data-spotlight]") as HTMLElement | null;
      if (sp) {
        const r = sp.getBoundingClientRect();
        sp.style.setProperty("--sx", `${x - r.left}px`);
        sp.style.setProperty("--sy", `${y - r.top}px`);
      }

      const m = reduce ? null : (t?.closest?.("[data-magnetic]") as HTMLElement | null);
      if (magnet && magnet !== m) magnet.style.translate = "";
      magnet = m;
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.translate = `${(x - (r.left + r.width / 2)) * 0.3}px ${(y - (r.top + r.height / 2)) * 0.4}px`;
      }

      // cards inclinam até 5° na direção do mouse
      const tl = reduce ? null : (t?.closest?.("[data-tilt]") as HTMLElement | null);
      if (tilt && tilt !== tl) untilt(tilt);
      tilt = tl;
      if (tl) {
        const r = tl.getBoundingClientRect();
        tl.style.setProperty("--ry", `${((x - r.left) / r.width - 0.5) * 10}deg`);
        tl.style.setProperty("--rx", `${-((y - r.top) / r.height - 0.5) * 10}deg`);
      }
    };
    const leave = () => { root.classList.remove("has-cursor"); shown = false; untilt(tilt); tilt = null; };

    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      document.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={glow} aria-hidden className="cur-glow" />
      <div ref={ring} aria-hidden className="cur-ring"><span ref={label} /></div>
      <div ref={dot} aria-hidden className="cur-dot" />
    </>
  );
}
