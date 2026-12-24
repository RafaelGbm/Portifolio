const USER = "RafaelGbm";

export type Cell = { col: number; row: number; level: number };

/**
 * Contribuições do último ano, lidas da página pública do GitHub (não precisa de token).
 * Cache de 1h no servidor; a página e a rota da imagem compartilham o mesmo fetch.
 */
export async function loadContributionCells(): Promise<{ total: number; cells: Cell[]; cols: number } | null> {
  try {
    const html = await fetch(`https://github.com/users/${USER}/contributions`, { next: { revalidate: 3600 } }).then((r) =>
      r.ok ? r.text() : Promise.reject(),
    );
    const days = [...html.matchAll(/<td[^>]*?data-date="([\d-]+)"[^>]*?data-level="(\d)"/g)]
      .map((m) => ({ date: m[1], level: Number(m[2]) }))
      .sort((a, b) => a.date.localeCompare(b.date));
    if (days.length < 7) return null;
    const total = Number(html.match(/([\d,.]+)\s+contributions?\s+in the last year/)?.[1].replace(/[,.]/g, "") ?? 0);
    const start = Date.parse(days[0].date);
    const startDow = new Date(start).getUTCDay();
    const cells = days.map(({ date, level }) => {
      const offset = Math.round((Date.parse(date) - start) / 86_400_000) + startDow;
      return { col: Math.floor(offset / 7), row: offset % 7, level };
    });
    return { total, cells, cols: Math.max(...cells.map((c) => c.col)) + 1 };
  } catch {
    return null;
  }
}

const FILLS = {
  dark: ["rgba(240,240,240,.07)", "rgba(167,139,250,.32)", "rgba(167,139,250,.58)", "rgba(167,139,250,.82)", "#8b5cf6"],
  light: ["rgba(15,15,20,.07)", "rgba(124,58,237,.28)", "rgba(124,58,237,.52)", "rgba(124,58,237,.78)", "#6d28d9"],
} as const;

export function contributionsSvg(cells: Cell[], cols: number, theme: keyof typeof FILLS) {
  const cell = 11, gap = 3, step = cell + gap;
  const w = cols * step - gap, h = 7 * step - gap;
  const fills = FILLS[theme];
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    cells.map((c) => `<rect x="${c.col * step}" y="${c.row * step}" width="${cell}" height="${cell}" rx="2" fill="${fills[c.level]}"/>`).join("") +
    `</svg>`
  );
}
