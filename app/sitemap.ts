import type { MetadataRoute } from "next";
import { ARTICLES, PAGES } from "@/lib/contenu";
import { lireProduits } from "@/lib/produits";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const chemins = ["", "boutique", "trouver", "conseils", "application", "notre-boutique",
    ...(await lireProduits()).map((p) => `product/${p.slug}`), ...ARTICLES.map((a) => a.slug), ...Object.keys(PAGES)];
  return chemins.map((c) => ({ url: `https://booster-dakar.com/${c}${c ? "/" : ""}` }));
}
