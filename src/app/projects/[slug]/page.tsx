import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Endpoint } from "@/components/Endpoint";
import { Tag } from "@/components/ProjectCard";
import { getProject, getProjects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProject((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.description.slice(0, 160), alternates: { canonical: `/projects/${p.slug}` } };
}

export default async function ProjectPage({ params }: Props) {
  const p = await getProject((await params).slug);
  if (!p) notFound();
  return (
    <article className="px-6 lg:px-16 pt-32 pb-24 max-w-[70rem]">
      <Link href="/projects" className="inline-flex items-center gap-2 font-mono text-xs text-muted-4 hover:text-accent mb-8">
        <ArrowLeft size={13} /> GET /projects
      </Link>
      <Endpoint as="h1" path={`/projects/${p.slug}`} title={p.title} />
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className={`lg:col-span-7 relative ${p.mockup ? "proj-glow" : "bg-surface-2"} border border-line`} style={{ aspectRatio: "3/2", "--pc": p.accent } as React.CSSProperties}>
          <Image src={p.image} alt={p.title} fill preload fetchPriority="high" sizes="(min-width:1024px) 55vw, 100vw" className={p.mockup ? "object-contain p-4" : "object-cover"} />
        </div>
        <div className="lg:col-span-5">
          <div className="flex flex-wrap gap-1.5 mb-5">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          <p className="text-muted-1 leading-relaxed mb-8">{p.description}</p>
          <div className="flex flex-wrap gap-3">
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 border border-line-strong hover:border-violet-500 text-muted-1 hover:text-fg text-xs font-mono py-2.5 px-4 transition-colors">
              GitHub <ArrowUpRight size={11} />
            </a>
            {p.site && (
              <a href={p.site} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-violet-600 hover:bg-violet-700 text-white text-xs font-mono py-2.5 px-4 transition-colors">
                Ver projeto <ArrowUpRight size={11} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
