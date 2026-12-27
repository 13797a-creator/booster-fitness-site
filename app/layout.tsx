import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";
import "./pages.css";
import Animations from "@/components/Animations";
import Entete from "@/components/Entete";
import Pied from "@/components/Pied";
import { PanierProvider } from "@/components/Panier";
import { lireProduits } from "@/lib/produits";

const titres = Bricolage_Grotesque({ subsets: ["latin"], variable: "--titres" });
const texte = Manrope({ subsets: ["latin"], variable: "--texte" });

export const metadata: Metadata = {
  title: { default: "Booster Fitness — Nutrition sportive à Dakar", template: "%s · Booster Fitness" },
  description: "Compléments alimentaires et nutrition sportive à Dakar. Boutique au Point E, livraison partout au Sénégal, application de coaching.",
  robots: { index: false }, // maquette locale
};

export default async function Racine({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${titres.variable} ${texte.variable}`}>
      <body>
        <PanierProvider produits={await lireProduits()}>
          <Animations />
          <Entete />
          {children}
          <Pied />
        </PanierProvider>
      </body>
    </html>
  );
}
