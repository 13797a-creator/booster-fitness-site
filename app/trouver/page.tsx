import type { Metadata } from "next";
import Guide from "@/components/Guide";
import { lireProduits } from "@/lib/produits";

export const metadata: Metadata = { title: "Trouver mon produit", description: "Trois questions pour repérer les produits adaptés à ton objectif." };

export default async function Page() {
  return <main className="guide"><Guide produits={await lireProduits()} /></main>;
}
