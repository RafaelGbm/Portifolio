import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import RouteTransition from "@/components/RouteTransition";
import SiteChrome from "@/components/SiteChrome";
import { themeScript } from "@/components/ThemeToggle";
import { getProfile } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
// só em palavras de destaque (ex.: "produto"); itálico 400, um arquivo pequeno
// preload: false — é usada em poucas palavras e não pode disputar banda com a foto do hero (LCP)
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif", display: "swap", preload: false });
// "optional": se a fonte não chegar logo, fica a reserva monoespaçada nesta visita, sem trocar e empurrar o layout (CLS)
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "optional",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
  adjustFontFallback: false,
});

const title = "Rafael Gaspar | Frontend Developer";
const description =
  "Frontend Developer na Econverse (VTEX, Shopify, Wake). React, TypeScript, React Native, Node, Java/Spring Boot e Python. Engenharia de Software na FIAP, em São Paulo.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Rafael Gaspar" },
  description,
  authors: [{ name: "Rafael Gaspar" }],
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.png" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Rafael Gaspar",
    title,
    description: "Frontend Developer na Econverse · VTEX · Shopify · Wake · React · TypeScript · React Native. Engenharia de Software na FIAP.",
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image", title },
};

export const viewport: Viewport = { themeColor: "#080808" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    worksFor: { "@type": "Organization", name: "Econverse" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "FIAP" },
    address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressRegion: "SP", addressCountry: "BR" },
    knowsAbout: ["Front-end", "E-commerce", "VTEX", "Shopify", "Wake", "React", "TypeScript", "React Native", "Next.js", "Node.js", "Java", "Spring Boot"],
    image: `${SITE_URL}/rafael-hero.webp`,
    url: SITE_URL,
    sameAs: [profile.github, profile.linkedin],
  };
  return (
    // suppressHydrationWarning: o data-theme é aplicado pelo script antes do React hidratar
    <html lang="pt-BR" className={`${sans.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SiteChrome>
          <SmoothScroll />
          <ScrollProgress />
          <RouteTransition />
          <Cursor />
          <Navbar />
        </SiteChrome>
        <main>{children}</main>
        <SiteChrome>
          <Footer profile={profile} />
        </SiteChrome>
      </body>
    </html>
  );
}
