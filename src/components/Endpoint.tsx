import type { ReactNode } from "react";

export const METHOD_STYLE: Record<string, string> = {
  GET: "text-ok border-emerald-500/30 bg-emerald-500/10",
  POST: "text-warn border-amber-500/30 bg-amber-500/10",
};

export function MethodBadge({ method, className = "" }: { method: string; className?: string }) {
  return (
    <span className={`font-mono text-[10px] font-bold tracking-widest border px-1.5 py-0.5 ${METHOD_STYLE[method] ?? ""} ${className}`}>{method}</span>
  );
}

export function StatusPill({ code, text }: { code: number; text: string }) {
  const color = code < 300 ? "text-ok" : code < 500 ? "text-warn" : "text-err";
  return (
    <span className={`font-mono text-[11px] ${color}`}>
      {code} {text}
    </span>
  );
}

/** Cabeçalho de cada seção: parece a linha de request/response de uma chamada de API. */
export function Endpoint({
  method = "GET",
  path,
  status = 200,
  statusText = "OK",
  title,
  id,
  children,
  titleClassName = "",
  as: Heading = "h2",
}: {
  method?: string;
  path: string;
  status?: number;
  statusText?: string;
  title: string;
  id?: string;
  children?: ReactNode;
  titleClassName?: string;
  /** "h1" no título principal das páginas internas */
  as?: "h1" | "h2";
}) {
  return (
    <header id={id} className="mb-10 scroll-mt-24">
      <div className="ep-row flex flex-wrap items-center gap-3 mb-4 font-mono text-xs">
        <MethodBadge method={method} />
        <span className="text-muted-1">{path}</span>
        <span className="h-px flex-1 min-w-6 bg-line" />
        <StatusPill code={status} text={statusText} />
      </div>
      <Heading className="ep-title text-4xl lg:text-5xl font-black tracking-tighter text-fg">{titleClassName ? <span className={titleClassName}>{title}</span> : title}</Heading>
      {children && <p className="ep-title text-muted-4 text-sm max-w-md leading-relaxed mt-3">{children}</p>}
    </header>
  );
}
