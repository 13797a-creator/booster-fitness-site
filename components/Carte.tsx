"use client";
import Link from "next/link";
import { usePanier } from "@/components/Panier";
import { lienWhatsApp } from "@/lib/infos";
import { fcfa } from "@/lib/format";
import type { Produit } from "@/lib/produits";

/** Chaque ligne a une hauteur fixe : toutes les cartes font exactement la même taille. */
export default function Carte({ p }: { p: Produit }) {
  const { ajouter } = usePanier();
  const remise = p.prixBarre > p.prix ? Math.round((1 - p.prix / p.prixBarre) * 100) : 0;
  const lien = `/product/${p.slug}/`;
  return (
    <article className="produit">
      <Link href={lien} className="visuel" tabIndex={-1} aria-hidden="true">
        {p.image && <img src={p.image} alt="" loading="lazy" />}
        {p.rupture ? <span className="etiquette grise">Rupture</span> : remise > 0 && <span className="etiquette">−{remise} %</span>}
      </Link>
      <p className="marque-produit">{p.marque}</p>
      <h3><Link href={lien}>{p.court}</Link></h3>
      <p className="detail">{p.type}{p.format && <span> · {p.format}</span>}</p>
      <p className="prix"><strong>{fcfa(p.prix)}</strong>{remise > 0 && <s>{fcfa(p.prixBarre)}</s>}</p>
      {p.rupture
        ? <a className="bouton contour" target="_blank" rel="noreferrer" aria-label={`Me prévenir du retour de ${p.court}`} href={lienWhatsApp(`Bonjour, préviens-moi quand ${p.nom} revient.`)}>Me prévenir</a>
        : <button type="button" className="bouton" aria-label={`Ajouter ${p.court} au panier`} onClick={() => ajouter(p.id)}>Ajouter</button>}
    </article>
  );
}
