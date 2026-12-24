"use client";
import Json from "@/components/Json";
import { MethodBadge, StatusPill } from "@/components/Endpoint";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 lg:px-16 pt-28 pb-20 max-w-[60rem]">
      <div className="flex items-center gap-3 font-mono text-xs mb-6">
        <MethodBadge method="GET" /> <StatusPill code={500} text="Internal Server Error" />
      </div>
      <h1 className="font-black leading-[0.85] tracking-tighter text-stroke mb-8" style={{ fontSize: "clamp(7rem, 22vw, 16rem)" }}>500</h1>
      <div className="border border-[#1e1e1e] bg-[#0b0b0b] mb-8">
        <Json className="p-5" data={{ error: "internal_server_error", message: "algo quebrou do meu lado" }} />
      </div>
      <button onClick={reset} className="self-start bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium py-3 px-6 transition-colors">retry request</button>
    </section>
  );
}
