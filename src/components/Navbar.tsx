"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/lib/site";
import { MethodBadge } from "./Endpoint";

export default function Navbar() {
  const pathname = usePathname();
  const isActive = (p: string) => (p === "/" ? pathname === "/" : pathname.startsWith(p));
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-[#080808]/85 backdrop-blur border-b border-[#161616]">
      <div className="flex items-center justify-between px-6 lg:px-16 h-16">
        <Link href="/" className="font-mono text-lg font-bold select-none">
          <span className="text-violet-500">/</span>GASPAR<span className="text-violet-500">_</span>
        </Link>
        <ul className="flex items-center sm:gap-3">
          {ROUTES.map((r) => (
            <li key={r.path}>
              <Link
                href={r.path}
                aria-current={isActive(r.path) ? "page" : undefined}
                className={`flex items-center justify-center min-w-6 gap-2 px-1.5 sm:px-3 py-2 font-mono text-[11px] sm:text-xs transition-colors ${
                  isActive(r.path) ? "text-[#f0f0f0]" : "text-[#858585] hover:text-[#f0f0f0]"
                }`}
              >
                <span className="hidden sm:inline"><MethodBadge method={r.method} /></span>
                <span>{r.path}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
