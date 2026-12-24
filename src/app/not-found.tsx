import Link from "next/link";
import Json from "@/components/Json";
import RequestedPath from "@/components/RequestedPath";
import { MethodBadge, StatusPill } from "@/components/Endpoint";
import { ROUTES } from "@/lib/site";

export const metadata = { title: "404 Not Found" };

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 lg:px-16 pt-28 pb-20">
      <div className="grid lg:grid-cols-12 gap-12 items-center max-w-[78rem]">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3 font-mono text-xs mb-6">
            <MethodBadge method="GET" />
            <span className="text-[#a6a6a6]"><RequestedPath /></span>
            <StatusPill code={404} text="Not Found" />
          </div>
          <h1 className="font-black leading-[0.85] tracking-tighter text-stroke select-none" style={{ fontSize: "clamp(7rem, 22vw, 16rem)" }}>404</h1>
          <p className="text-[#8f8f8f] mt-6 mb-8 max-w-sm">Esse endpoint não existe. Nenhum recurso foi encontrado para essa rota.</p>
          <Link href="/" className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium py-3 px-6 transition-colors">
            retry GET /
          </Link>
        </div>
        <div className="lg:col-span-6 border border-[#1e1e1e] bg-[#0b0b0b]">
          <div className="border-b border-[#1e1e1e] px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest text-[#858585]">response body · application/json</div>
          <Json
            className="p-5"
            data={{
              error: "not_found",
              message: "resource does not exist",
              available_endpoints: ROUTES.map((r) => `${r.method} ${r.path}`),
            }}
          />
        </div>
      </div>
    </section>
  );
}
