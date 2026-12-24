import { contributionsSvg, loadContributionCells } from "@/lib/contributions";

export const revalidate = 3600;
export const generateStaticParams = () => [{ theme: "dark" }, { theme: "light" }];

/** GET /github/contributions/dark|light → gráfico de contribuições em SVG (uma imagem, cacheável). */
export async function GET(_: Request, { params }: { params: Promise<{ theme: string }> }) {
  const { theme } = await params;
  if (theme !== "dark" && theme !== "light") return new Response("not found", { status: 404 });
  const data = await loadContributionCells();
  if (!data) return new Response("unavailable", { status: 503 });
  return new Response(contributionsSvg(data.cells, data.cols, theme), {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=3600, s-maxage=3600" },
  });
}
