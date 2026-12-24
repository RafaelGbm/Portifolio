import type { ReactNode } from "react";

type V = string | number | boolean | null | V[] | { [k: string]: V };

const pad = (n: number) => "  ".repeat(n);

function render(v: V, depth: number): ReactNode {
  if (v === null) return <span className="text-rose-400">null</span>;
  if (typeof v === "string") return <span className="text-emerald-300">&quot;{v}&quot;</span>;
  if (typeof v === "number") return <span className="text-amber-300">{v}</span>;
  if (typeof v === "boolean") return <span className="text-rose-400">{String(v)}</span>;
  if (Array.isArray(v)) {
    if (v.every((x) => typeof x !== "object")) {
      return (
        <>
          [
          {v.map((x, i) => (
            <span key={i}>
              {render(x, depth)}
              {i < v.length - 1 && <span className="text-[#858585]">, </span>}
            </span>
          ))}
          ]
        </>
      );
    }
    return (
      <>
        {"[\n"}
        {v.map((x, i) => (
          <span key={i}>
            {pad(depth + 1)}
            {render(x, depth + 1)}
            {i < v.length - 1 ? ",\n" : "\n"}
          </span>
        ))}
        {pad(depth)}]
      </>
    );
  }
  const entries = Object.entries(v);
  return (
    <>
      {"{\n"}
      {entries.map(([k, x], i) => (
        <span key={k}>
          {pad(depth + 1)}
          <span className="text-violet-300">&quot;{k}&quot;</span>
          <span className="text-[#858585]">: </span>
          {render(x, depth + 1)}
          {i < entries.length - 1 ? ",\n" : "\n"}
        </span>
      ))}
      {pad(depth)}
      {"}"}
    </>
  );
}

export default function Json({ data, className = "" }: { data: V; className?: string }) {
  return (
    <pre className={`font-mono text-[12px] sm:text-[13px] leading-relaxed text-[#9a9a9a] whitespace-pre-wrap break-words ${className}`}>
      {render(data, 0)}
    </pre>
  );
}
