import type { Metadata } from "next";
import { Suspense } from "react";
import ProjectCard from "@/components/ProjectCard";
import ProjectsHeader, { tagKey } from "@/components/ProjectsHeader";
import { ProjectsFilterStyle, ProjectsHeaderLive } from "@/components/ProjectsFilter";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Projetos de Rafael Gaspar: One Voice, Centimeter-X, Ford VIN Share, FireSentinel e mais.",
  alternates: { canonical: "/projects" },
};

export const revalidate = 300;

/** Página estática: todos os cards vão no HTML; o ?tag= filtra no navegador (ver ProjectsFilter). */
export default async function Projects() {
  const all = await getProjects();
  const tags = [...new Set(all.flatMap((p) => p.tags))].sort();

  return (
    <div className="px-6 lg:px-16 pt-32 pb-24 max-w-[82rem]">
      <Suspense fallback={<ProjectsHeader tags={tags} count={all.length} />}>
        <ProjectsHeaderLive tags={tags} projectTags={all.map((p) => p.tags)} />
      </Suspense>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {all.map((p, i) => (
          <div key={p.slug} data-card data-tags={p.tags.map(tagKey).join(" ")} className="flex">
            <ProjectCard project={p} preload={i === 0} />
          </div>
        ))}
      </div>
      <Suspense fallback={null}>
        <ProjectsFilterStyle />
      </Suspense>
    </div>
  );
}
