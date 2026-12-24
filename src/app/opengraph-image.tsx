import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getProfile } from "@/lib/content";

/** Imagem de compartilhamento (LinkedIn, WhatsApp, X): gerada a partir dos dados do site, nunca fica velha. */
export const alt = "Rafael Gaspar — Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 86400;

async function font(url: string) {
  try {
    const r = await fetch(url);
    return r.ok ? await r.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OgImage() {
  const [profile, photo, black, mono] = await Promise.all([
    getProfile(),
    readFile(join(process.cwd(), "src/app/og-photo.png")),
    font("https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-900-normal.woff"),
    font("https://cdn.jsdelivr.net/fontsource/fonts/jetbrains-mono@latest/latin-500-normal.woff"),
  ]);
  const src = `data:image/png;base64,${photo.toString("base64")}`;
  const fonts = [
    ...(black ? [{ name: "Inter", data: black, weight: 900 as const, style: "normal" as const }] : []),
    ...(mono ? [{ name: "Mono", data: mono, weight: 500 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#080808", color: "#f0f0f0", fontFamily: "Inter" }}>
        {/* brilho violeta atrás da foto */}
        <div style={{ position: "absolute", right: -120, bottom: -260, width: 820, height: 820, borderRadius: 9999, display: "flex",
          background: "radial-gradient(closest-side, rgba(167,139,250,0.65), rgba(124,92,255,0.22) 55%, rgba(8,8,8,0))" }} />
        <div style={{ position: "absolute", left: 64, top: 56, display: "flex", alignItems: "center", gap: 12, fontFamily: "Mono", fontSize: 22, color: "#8a8a8a", letterSpacing: 2 }}>
          <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#10b981" }} />
          GET / → 200 OK
        </div>
        <div style={{ position: "absolute", left: 64, top: 150, display: "flex", flexDirection: "column", fontSize: 120, lineHeight: 0.9, letterSpacing: -6, color: "#8b5cf6" }}>
          <span>RAFAEL</span>
          <span>GASPAR</span>
        </div>
        <div style={{ position: "absolute", left: 64, bottom: 64, display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ fontSize: 44, letterSpacing: -1.5 }}>{profile.role}</div>
          <div style={{ fontFamily: "Mono", fontSize: 22, color: "#a1a1aa" }}>Econverse · VTEX · Shopify · Wake · React</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={439} height={600} style={{ position: "absolute", right: 70, bottom: -40 }} alt="" />
      </div>
    ),
    { ...size, fonts },
  );
}
