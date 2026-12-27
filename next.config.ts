import type { NextConfig } from "next";

// Les adresses de l'ancien site gardent le « / » final ; les autres sont redirigées.
const config: NextConfig = {
  devIndicators: false,
  turbopack: { root: __dirname },
  trailingSlash: true,
  async redirects() {
    return [
      ...["/cart", "/checkout"].map((source) => ({ source, destination: "/panier/", permanent: false })),
      ...["/contact", "/localiser-notre-boutique", "/booster-dakar-la-nutrition-sportive-de-reference-au-senegal"].map((source) => ({ source, destination: "/notre-boutique/", permanent: false })),
      ...["/shop", "/product-category/:chemin*", "/complements-alimentaires-nutrition-sportive-a-dakar-booster-dakar"].map((source) => ({ source, destination: "/boutique/", permanent: false })),
      ...["/blog", "/blog-2"].map((source) => ({ source, destination: "/conseils/", permanent: false })),
    ];
  },
};
export default config;
