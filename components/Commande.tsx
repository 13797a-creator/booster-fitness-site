"use client";
import { useState } from "react";
import { Lignes, usePanier } from "@/components/Panier";
import { lienWhatsApp } from "@/lib/infos";
import { fcfa } from "@/lib/format";

export default function Commande() {
  const { lignes, total, vider } = usePanier();
  const [nom, setNom] = useState("");
  const [lieu, setLieu] = useState("");
  const [note, setNote] = useState("");
  const [envoye, setEnvoye] = useState(false);

  const message = [
    "Bonjour Booster, je souhaite commander :",
    ...lignes.map((l) => `• ${l.qte} × ${l.p.nom}${l.saveur ? ` (${l.saveur})` : l.p.saveurs.length ? " (saveur à choisir)" : ""} : ${fcfa(l.p.prix * l.qte)}`),
    `Total produits : ${fcfa(total)} (hors livraison)`,
    nom.trim() && `Nom : ${nom.trim()}`,
    lieu.trim() && `Livraison : ${lieu.trim()}`,
    note.trim() && `Précision : ${note.trim()}`,
  ].filter(Boolean).join("\n");

  const etape = !lignes.length ? 0 : envoye ? 3 : nom || lieu ? 2 : 1;
  return (
    <>
      <header className="titre">
        <p className="surtitre">Commande</p>
        <h1>Ton panier</h1>
        <ol className="progression">
          {["Tes produits", "Tes infos", "WhatsApp"].map((t, i) => (<li key={t} className={etape > i ? "fait" : ""}>{t}</li>))}
        </ol>
      </header>
      <div className={`commande${lignes.length ? "" : " seule"}`}>
        <section className="bloc" aria-label="Produits"><Lignes /></section>
        {lignes.length > 0 && (
          <form className="bloc recap" onSubmit={(e) => { e.preventDefault(); setEnvoye(true); window.open(lienWhatsApp(message), "_blank", "noopener"); }}>
            <h2>Où livrer ?</h2>
            <label>Ton prénom et ton nom<input required value={nom} onChange={(e) => setNom(e.target.value)} autoComplete="name" /></label>
            <label>Quartier et ville<input required value={lieu} onChange={(e) => setLieu(e.target.value)} placeholder="Ex. : Point E, Dakar" /></label>
            <label>Précision (facultatif)<textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} /></label>
            <p className="total"><span>Total produits</span><strong>{fcfa(total)}</strong></p>
            <p className="petit">Les frais de livraison sont confirmés par l&apos;équipe. Paiement en espèces à la livraison.</p>
            <button className="bouton vert">Envoyer ma commande sur WhatsApp</button>
            <p className="petit">Rien n&apos;est enregistré sur le site : tes informations partent seulement dans ton message.</p>
            {envoye && <p className="envoye" role="status">WhatsApp s&apos;est ouvert : appuie sur « Envoyer » pour valider. <button type="button" onClick={vider}>C&apos;est envoyé, vider le panier</button></p>}
          </form>
        )}
      </div>
    </>
  );
}
