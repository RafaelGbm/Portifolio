/**
 * Dados que mudam com o tempo são calculados, não escritos à mão (o site revalida a cada 5 min).
 * FIAP: fev/2024 – dez/2027, 8 semestres (fev–jul e ago–dez; janeiro conta como o semestre anterior).
 * Atenção: getMonth() é 0-based aqui; em todaySP() o mês é 1-based.
 */
export function fiapSemester(now = new Date()): number | "formado" | null {
  const months = (now.getFullYear() - 2024) * 12 + (now.getMonth() - 1); // fev/2024 = 0
  if (months < 0) return null;
  const sem = Math.floor(months / 6) + 1;
  return sem > 8 ? "formado" : sem;
}

/** Data de hoje no fuso de São Paulo (o servidor pode estar em UTC). */
function todaySP(now: Date) {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(now).split("-").map(Number);
  return { y, m, d };
}

/** Idade a partir do aniversário: 25/04/1996. */
export function age(now = new Date()) {
  const birth = { y: 1996, m: 4, d: 25 };
  const t = todaySP(now);
  return t.y - birth.y - (t.m < birth.m || (t.m === birth.m && t.d < birth.d) ? 1 : 0);
}

/** Troca {semestre} e {idade} nos textos pelo valor de hoje. */
export function fillDates(text: string, now = new Date()) {
  const sem = fiapSemester(now);
  const semText = sem === "formado" ? "formado" : sem ? `${sem}º` : "";
  return text.replaceAll("{semestre}", semText).replaceAll("{idade}", String(age(now)));
}
