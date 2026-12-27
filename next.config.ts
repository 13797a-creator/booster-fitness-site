import type { NextConfig } from "next";

// PAGES=1 : version de démonstration en fichiers statiques pour GitHub Pages (voir scripts/pages.mjs).
const pages = process.env.PAGES === "1";

// Les adresses de l'ancien site gardent le « / » final ; les autres sont redirigées.
const config: NextConfig = {
  devIndicators: false,
  turbopack: { root: __dirname },
  trailingSlash: true,
  ...(pages ? { output: "export" as const, basePath: "/booster-fitness-site" } : {}),
  async redirects() {
    if (pages) return [];
    return [
      ...["/cart", "/checkout"].map((source) => ({ source, destination: "/panier/", permanent: false })),
      ...["/contact", "/localiser-notre-boutique", "/booster-dakar-la-nutrition-sportive-de-reference-au-senegal"].map((source) => ({ source, destination: "/notre-boutique/", permanent: false })),
      ...["/shop", "/product-category/:chemin*", "/complements-alimentaires-nutrition-sportive-a-dakar-booster-dakar"].map((source) => ({ source, destination: "/boutique/", permanent: false })),
      ...["/blog", "/blog-2"].map((source) => ({ source, destination: "/conseils/", permanent: false })),
    ];
  },
};
export default config;
