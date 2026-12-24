// Envia o conteúdo local (src/lib/seed.ts) e as imagens de /public para o Sanity.
// Uso: defina NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET e SANITY_WRITE_TOKEN, depois `npm run seed`.
import { createClient } from "@sanity/client";
import { createReadStream } from "node:fs";
import { join } from "node:path";
import * as seed from "../src/lib/seed.ts";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const token = process.env.SANITY_WRITE_TOKEN;
if (!projectId || !token) throw new Error("Defina NEXT_PUBLIC_SANITY_PROJECT_ID e SANITY_WRITE_TOKEN");

const client = createClient({ projectId, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production", apiVersion: "2025-01-01", token, useCdn: false });

const cache = new Map<string, string>();
async function image(publicPath: string) {
  if (!publicPath) return undefined;
  if (!cache.has(publicPath)) {
    const asset = await client.assets.upload("image", createReadStream(join(process.cwd(), "public", publicPath)), { filename: publicPath.split("/").pop() });
    cache.set(publicPath, asset._id);
  }
  return { _type: "image", asset: { _type: "reference", _ref: cache.get(publicPath)! } };
}

const tx = client.transaction();
tx.createOrReplace({ _id: "profile", _type: "profile", ...seed.profile, stats: seed.profile.stats.map((s, i) => ({ _key: String(i), ...s })) });

for (const [i, p] of seed.projects.entries()) {
  const { slug, image: img, ...rest } = p;
  tx.createOrReplace({ _id: `project-${slug}`, _type: "project", ...rest, slug: { _type: "slug", current: slug }, image: await image(img), order: i });
}
for (const [i, s] of seed.skills.entries()) {
  tx.createOrReplace({ _id: `skill-${i}`, _type: "skill", title: s.title, description: s.description, icon: await image(s.icon), order: i });
}
for (const [i, c] of seed.certifications.entries()) {
  tx.createOrReplace({ _id: `cert-${i}`, _type: "certification", ...c, order: i });
}

for (const [i, e] of seed.experiences.entries()) {
  tx.createOrReplace({ _id: `exp-${i}`, _type: "experience", ...e, order: i });
}

await tx.commit();
console.log("Seed concluído.");
