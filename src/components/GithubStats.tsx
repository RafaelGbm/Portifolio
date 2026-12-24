import { Endpoint } from "./Endpoint";
import { range } from "./Scene";
import { loadContributionCells } from "@/lib/contributions";

export const GITHUB_USER = "RafaelGbm";

export type Contributions = { total: number };

export type GithubData = {
  repos: number;
  followers: number;
  stars: number;
  commits: number | null;
  /** true = contagem completa via token (inclui repos privados que o token enxerga); false = só commits públicos */
  commitsIncludePrivate: boolean;
  contributions: Contributions | null;
};

const ISR = { next: { revalidate: 3600 } };
const json = (r: Response) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))));

/**
 * Com GITHUB_TOKEN: soma os commits de cada ano desde a criação da conta (GraphQL contributionsCollection,
 * que aceita no máximo 1 ano por consulta). Inclui commits em repos privados que o token consegue ver.
 */
async function commitsWithToken(token: string, createdAt: string): Promise<number> {
  const start = new Date(createdAt);
  const now = new Date();
  const parts: string[] = [];
  for (let y = start.getUTCFullYear(); y <= now.getUTCFullYear(); y++) {
    const from = y === start.getUTCFullYear() ? start.toISOString() : `${y}-01-01T00:00:00Z`;
    const to = y === now.getUTCFullYear() ? now.toISOString() : `${y}-12-31T23:59:59Z`;
    parts.push(`y${y}: contributionsCollection(from: "${from}", to: "${to}") { totalCommitContributions }`);
  }
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: `query { user(login: "${GITHUB_USER}") { ${parts.join("\n")} } }` }),
    ...ISR,
  }).then(json);
  if (res.errors || !res.data?.user) throw new Error("graphql");
  return Object.values(res.data.user as Record<string, { totalCommitContributions: number }>).reduce((n, c) => n + c.totalCommitContributions, 0);
}

/** Sem token: busca de commits do GitHub (só repositórios públicos). */
async function publicCommits(): Promise<number> {
  const r = await fetch(`https://api.github.com/search/commits?q=author:${GITHUB_USER}&per_page=1`, {
    headers: { Accept: "application/vnd.github+json" },
    ...ISR,
  }).then(json);
  return r.total_count as number;
}

/** Total de contribuições do último ano (o gráfico em si é servido como imagem por /github/contributions/[tema]). */
async function loadContributions(): Promise<Contributions | null> {
  const c = await loadContributionCells();
  return c ? { total: c.total } : null;
}

/** Server-side com ISR: nenhum fetch ao GitHub no navegador do visitante. */
export async function loadGithub(): Promise<GithubData | null> {
  try {
    const [u, r, contributions] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`, ISR).then(json),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`, ISR).then(json),
      loadContributions(),
    ]);
    const stars = (r as { stargazers_count: number }[]).reduce((n, x) => n + x.stargazers_count, 0);

    let commits: number | null = null;
    let commitsIncludePrivate = false;
    const token = process.env.GITHUB_TOKEN;
    if (token) {
      try {
        commits = await commitsWithToken(token, u.created_at);
        commitsIncludePrivate = true;
      } catch {
        /* token inválido ou sem permissão: cai para a contagem pública */
      }
    }
    if (commits === null) commits = await publicCommits().catch(() => null);

    return { repos: u.public_repos as number, followers: u.followers as number, stars, commits, commitsIncludePrivate, contributions };
  } catch {
    return null;
  }
}

export default function GithubStats({ data }: { data: GithubData }) {
  const items: [string, number][] = [
    ...(data.commits !== null ? [[data.commitsIncludePrivate ? "Commits" : "Commits públicos", data.commits] as [string, number]] : []),
    ["Repositórios", data.repos],
    ["Seguidores", data.followers],
    ["Estrelas", data.stars],
  ];
  return (
    <div className="h-full flex flex-col justify-center px-6 lg:px-16 lg:pt-16">
      <Endpoint path={`/github/${GITHUB_USER}`} title="Atividade" />
      {/* cada card mantém a largura de antes (max-w-2xl ÷ 3); a grade só ganha uma coluna */}
      <div className={`grid gap-4 ${items.length === 4 ? "grid-cols-2 sm:grid-cols-4 max-w-[901px]" : "grid-cols-3 max-w-2xl"}`}>
        {items.map(([label, v], i) => (
          <a
            key={label}
            href={`https://github.com/${GITHUB_USER}`}
            target="_blank"
            rel="noopener noreferrer"
            data-spotlight
            className="s-pop block border border-line hover:border-violet-500/50 p-6 transition-colors"
            style={range(14 + i * 7, 28 + i * 7)}
            aria-label={`${v} ${label} no GitHub`}
          >
            <div aria-hidden className="text-4xl font-black text-accent leading-none mb-2 tabular-nums">
              <span className="count s-count" data-to={v} style={range(14 + i * 7, 52, { "--to-n": v })} />
            </div>
            <div aria-hidden className="font-mono text-[10px] uppercase tracking-widest text-muted-4">{label}</div>
          </a>
        ))}
      </div>

      {data.contributions && (
        <figure className={`mt-8 ${items.length === 4 ? "max-w-[901px]" : "max-w-2xl"}`}>
          {/* imagens separadas e lazy: não pesam no HTML nem disputam banda com a foto do hero */}
          <div className="s-wipe" style={range(30, 60)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/github/contributions/dark" alt="" width={739} height={95} loading="lazy" decoding="async" className="theme-dark-only w-full h-auto" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/github/contributions/light" alt="" width={739} height={95} loading="lazy" decoding="async" className="theme-light-only w-full h-auto" />
          </div>
          <figcaption className="s-up mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-widest text-muted-4" style={range(50, 62)}>
            <span>{data.contributions.total} contribuições no último ano</span>
            <span aria-hidden className="flex items-center gap-1.5">
              menos
              {[0, 1, 2, 3, 4].map((l) => <span key={l} className={`contrib-l${l} inline-block w-[11px] h-[11px] rounded-[2px]`} />)}
              mais
            </span>
          </figcaption>
        </figure>
      )}
    </div>
  );
}
