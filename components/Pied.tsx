import Link from "next/link";
import { Bulle } from "@/components/Icones";
import { RESEAUX, lienWhatsApp } from "@/lib/infos";

export default function Pied() {
  return (
    <>
      <footer className="pied">
        <div className="pied-grille">
          <div>
            <img src="/img/logo-booster.png" alt="Booster Fitness" />
            <p>Nutrition sportive à Dakar depuis 2021. Point E, Rue 1 x A, en face de la Fondation Kéba Mbaye.</p>
          </div>
          <nav aria-label="Explorer">
            <h2>Explorer</h2>
            <Link href="/boutique/">Boutique</Link><Link href="/trouver/">Trouver mon produit</Link><Link href="/conseils/">Conseils</Link><Link href="/application/">L&apos;application</Link><Link href="/notre-boutique/">Nous trouver</Link>
          </nav>
          <nav aria-label="Aide">
            <h2>Aide</h2>
            <Link href="/support-booster-dakar/">Support</Link><Link href="/support-en/">Support (English)</Link><Link href="/politique-de-livraison-et-retour/">Livraison et retours</Link><Link href="/panier/">Mon panier</Link>
          </nav>
          <nav aria-label="Informations légales">
            <h2>Légal</h2>
            <Link href="/conditions-generales-de-vente-cgv/">CGV</Link><Link href="/conditions-generales-dutilisation-cgu/">CGU</Link><Link href="/politique-de-confidentialite/">Confidentialité</Link><Link href="/privacy-policy/">Privacy Policy</Link><Link href="/mentions-legales/">Mentions légales</Link>
          </nav>
        </div>
        <div className="pied-bas">
          <p>© {new Date().getFullYear()} Booster Dakar</p>
          <p>{RESEAUX.map((r) => (<a key={r.nom} href={r.url} target="_blank" rel="noreferrer">{r.nom}</a>))}</p>
        </div>
        <p className="geant-pied" aria-hidden="true">BOOSTER</p>
      </footer>
      <a className="whatsapp" href={lienWhatsApp("Bonjour Booster !")} target="_blank" rel="noreferrer" aria-label="Écrire sur WhatsApp"><Bulle /></a>
    </>
  );
}
