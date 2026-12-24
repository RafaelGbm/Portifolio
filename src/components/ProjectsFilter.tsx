"use client";
import { useSearchParams } from "next/navigation";
import ProjectsHeader, { tagKey } from "./ProjectsHeader";

/**
 * /projects é estática (HTML pronto, cache e CDN); o filtro ?tag= é aplicado no navegador.
 * Os cards ficam no HTML do servidor e nunca são recriados: aqui só mudam o cabeçalho e uma regra de CSS.
 */
export function ProjectsHeaderLive({ tags, projectTags }: { tags: string[]; projectTags: string[][] }) {
  const tag = useSearchParams().get("tag") ?? undefined;
  const key = tag ? tagKey(tag) : undefined;
  const count = key ? projectTags.filter((ts) => ts.some((t) => tagKey(t) === key)).length : projectTags.length;
  return <ProjectsHeader tags={tags} tag={tag} count={count} />;
}

export function ProjectsFilterStyle() {
  const tag = useSearchParams().get("tag");
  if (!tag) return null;
  return <style>{`[data-card]:not([data-tags~="${CSS.escape(tagKey(tag))}"]) { display: none; }`}</style>;
}
