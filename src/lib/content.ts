import { hasSanity } from "@/sanity/env";
import { client, urlFor } from "@/sanity/client";
import * as seed from "./seed";
import { fillDates } from "./dates";
import type { Certification, Experience, Profile, Project, Skill } from "./types";

/**
 * Camada de dados: se o Sanity estiver configurado (NEXT_PUBLIC_SANITY_PROJECT_ID),
 * lê de lá; se estiver vazio ou falhar, cai no conteúdo local de ./seed.
 * As páginas só conhecem estas funções.
 */
const REVALIDATE = { next: { revalidate: 300, tags: ["content"] } };

async function fromSanity<T>(query: string, fallback: T, map: (raw: any) => T): Promise<T> {
  if (!hasSanity) return fallback;
  try {
    const raw = await client.fetch(query, {}, REVALIDATE);
    if (raw == null || (Array.isArray(raw) && raw.length === 0)) return fallback;
    return map(raw);
  } catch {
    return fallback;
  }
}

/** Aplica os valores calculados ({semestre}) tanto no conteúdo local quanto no que vier do Sanity. */
function withDates(p: Profile): Profile {
  return {
    ...p,
    bio: fillDates(p.bio),
    education: fillDates(p.education),
    stats: p.stats.map((s) => ({ ...s, value: fillDates(s.value) })),
  };
}

export const getProfile = async () =>
  withDates(
    await fromSanity<Profile>(`*[_type=="profile"][0]`, seed.profile, (r) => ({ ...seed.profile, ...r, stats: r.stats ?? seed.profile.stats })),
  );

export const getProjects = () =>
  fromSanity<Project[]>(
    `*[_type=="project"]|order(order asc){ "slug": slug.current, title, description, image, mockup, featured, tags, accent, github, site }`,
    seed.projects,
    (r) => r.map((p: any) => ({ ...p, image: p.image ? urlFor(p.image).width(1400).auto("format").url() : "/preview.png", tags: p.tags ?? [] })),
  );

export const getSkills = () =>
  fromSanity<Skill[]>(
    `*[_type=="skill"]|order(order asc){ title, description, icon }`,
    seed.skills,
    (r) => r.map((s: any) => ({ ...s, icon: s.icon ? urlFor(s.icon).width(64).url() : "" })),
  );

export const getCertifications = () =>
  fromSanity<Certification[]>(`*[_type=="certification"]|order(order asc){ name, institution, year, description }`, seed.certifications, (r) => r);

export const getExperiences = () =>
  fromSanity<Experience[]>(
    `*[_type=="experience"]|order(order asc){ role, company, period, place, description, current, kind }`,
    seed.experiences,
    (r) => r.map((e: any) => ({ ...e, kind: e.kind ?? "pre" })),
  );

export async function getProject(slug: string) {
  return (await getProjects()).find((p) => p.slug === slug);
}
