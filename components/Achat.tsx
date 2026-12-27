"use client";
import { useEffect, useRef, useState } from "react";
import { usePanier } from "@/components/Panier";
import { lienWhatsApp } from "@/lib/infos";
import { fcfa } from "@/lib/format";
import type { Produit } from "@/lib/produits";

export default function Achat({ p }: { p: Produit }) {
  const { ajouter } = usePanier();
  const [saveur, setSaveur] = useState("");
  const [qte, setQte] = useState(1);
  const [barre, setBarre] = useState(false);
  const bouton = useRef<HTMLDivElement>(null);
  const remise = p.prixBarre > p.prix ? Math.round((1 - p.prix / p.prixBarre) * 100) : 0;

  // La barre d'achat apparaît en bas quand le bouton principal est passé au-dessus de l'écran.
  useEffect(() => {
    const el = bouton.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => setBarre(!e.isIntersecting && e.boundingClientRect.top < 0));
    o.observe(el);
    return () => o.disconnect();
  }, []);

  return (
    <div className="achat">
      <p className="prix-fiche"><strong>{fcfa(p.prix)}</strong>{remise > 0 && <><s>{fcfa(p.prixBarre)}</s><em>−{remise} %</em></>}</p>
      {p.saveurs.length > 0 && (
        <fieldset>
          <legend>Saveur : <b>{saveur || "à choisir"}</b></legend>
          {p.saveurs.map((s) => (
            <button key={s} type="button" aria-pressed={saveur === s} onClick={() => setSaveur(saveur === s ? "" : s)}>{s}</button>
          ))}
        </fieldset>
      )}
      <div className="achat-actions" ref={bouton}>
        {p.rupture ? (
          <a className="bouton" target="_blank" rel="noreferrer" href={lienWhatsApp(`Bonjour, préviens-moi quand ${p.nom} revient.`)}>En rupture : me prévenir</a>
        ) : (
          <>
            <div className="quantite grande">
              <button type="button" aria-label="Retirer un" onClick={() => setQte(Math.max(1, qte - 1))}>−</button>
              <span aria-live="polite">{qte}</span>
              <button type="button" aria-label="Ajouter un" onClick={() => setQte(Math.min(20, qte + 1))}>+</button>
            </div>
            <button type="button" className="bouton" onClick={() => ajouter(p.id, saveur, qte)}>Ajouter au panier · {fcfa(p.prix * qte)}</button>
          </>
        )}
      </div>
      <a className="conseil-lien" target="_blank" rel="noreferrer" href={lienWhatsApp(`Bonjour, j'ai une question sur ${p.nom}.`)}>Une question sur ce produit ? Écris-nous</a>
      {!p.rupture && (
        <div className={`barre-achat${barre ? " visible" : ""}`} inert={!barre}>
          <img src={p.image ?? ""} alt="" />
          <div><strong>{p.court}</strong><span>{fcfa(p.prix)}</span></div>
          <button type="button" className="bouton" onClick={() => ajouter(p.id, saveur, qte)}>Ajouter</button>
        </div>
      )}
    </div>
  );
}
