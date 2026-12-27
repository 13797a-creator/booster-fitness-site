import type { Metadata } from "next";
import Catalogue from "@/components/Catalogue";
import { UNIVERS } from "@/data/univers";
import { lireProduits } from "@/lib/produits";

export const metadata: Metadata = { title: "Boutique", description: "Protéines, gainers, pré-workouts, acides aminés et santé : la boutique Booster à Dakar." };

export default async function Boutique() {
  const produits = await lireProduits();
  return (
    <main>
      <header className="scene-boutique">
        <p className="mot" aria-hidden="true">BOUTIQUE</p>
        <div className="scene-texte">
          <p className="surtitre">{produits.length} produits · Rule One, EVL, Redcon1</p>
          <h1>Fais le plein.</h1>
          <p>Ajoute au panier, envoie ta commande sur WhatsApp, paie à la livraison.</p>
        </div>
        <div className="pots-flottants" aria-hidden="true">
          {["21652", "21657", "21633"].map((id) => (<span key={id}><img src={`/img/pots/${id}.jpg`} alt="" /></span>))}
        </div>
      </header>
      <Catalogue produits={produits} univers={UNIVERS.map(({ id, court, photo, couleur }) => ({ id, court, photo, couleur }))} />
    </main>
  );
}
