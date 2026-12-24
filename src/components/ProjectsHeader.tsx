import Link from "next/link";
import { Endpoint } from "./Endpoint";
import Json from "./Json";

export const tagKey = (t: string) => t.toLowerCase().replace(/\s+/g, "-");

/** Cabeçalho de /projects: linha de request, filtros e estado vazio. Sem hooks, serve no servidor e no cliente. */
export default function ProjectsHeader({ tags, tag, count }: { tags: string[]; tag?: string; count: number }) {
  const active = tag ? tagKey(tag) : undefined;
  const chip = "font-mono text-[11px] border px-2.5 py-1 transition-colors";
  return (
    <>
      <Endpoint
        as="h1"
        path={tag ? `/projects?tag=${tag}` : "/projects"}
        status={count ? 200 : 404}
        statusText={count ? "OK" : "Not Found"}
        title="Trabalhos"
      >
        {count} {count === 1 ? "resultado" : "resultados"}. Filtre pela query string, como em qualquer API.
      </Endpoint>

      <div className="flex flex-wrap gap-2 mb-10">
        <Link href="/projects" scroll={false} className={`${chip} ${!active ? "border-violet-500 text-violet-300" : "border-[#222] text-[#8f8f8f] hover:border-violet-500/50"}`}>all</Link>
        {tags.map((t) => (
          <Link
            key={t}
            href={`/projects?tag=${encodeURIComponent(t)}`}
            scroll={false}
            className={`${chip} ${active === tagKey(t) ? "border-violet-500 text-violet-300" : "border-[#222] text-[#8f8f8f] hover:border-violet-500/50"}`}
          >
            ?tag={t}
          </Link>
        ))}
      </div>

      {!count && (
        <div className="border border-[#1e1e1e] bg-[#0b0b0b] mb-10">
          <Json data={{ error: "not_found", message: `nenhum projeto com a tag "${tag}"`, hint: "GET /projects" }} className="p-5" />
        </div>
      )}
    </>
  );
}
