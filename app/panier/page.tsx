import type { Metadata } from "next";
import Commande from "@/components/Commande";

export const metadata: Metadata = { title: "Mon panier" };

export default function Page() {
  return <main className="page-panier"><Commande /></main>;
}
