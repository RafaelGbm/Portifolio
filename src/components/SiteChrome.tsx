"use client";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Esconde navbar, rodapé e efeitos dentro do Sanity Studio (/studio). */
export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/studio")) return null;
  return <>{children}</>;
}
