"use client";
import { useEffect, useState } from "react";
import Carte from "@/components/Carte";
import type { Produit } from "@/lib/produits";

interface Categorie { id: string; court: string; photo: string; couleur: string }
const simple = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function Catalogue({ produits, univers }: { produits: Produit[]; univers: Categorie[] }) {
  const [cat, setCat] = useState("");
  const [marque, setMarque] = useState("");
  const [cherche, setCherche] = useState("");
  const [tri, setTri] = useState("");
  const [stock, setStock] = useState(false);
  useEffect(() => {
    const c = new URLSearchParams(location.search).get("categorie");
    if (c && univers.some((u) => u.id === c)) setCat(c);
  }, [univers]);

  const choisir = (id: string) => {
    setCat(id);
    history.replaceState(null, "", id ? `?categorie=${id}` : location.pathname);
  };
  const liste = produits
    .filter((p) => (!cat || p.univers.includes(cat)) && (!marque || p.marque === marque) && (!stock || !p.rupture) && simple(`${p.nom} ${p.type} ${p.marque}`).includes(simple(cherche.trim())))
    .sort((a, b) => Number(a.rupture) - Number(b.rupture) || (tri === "bas" ? a.prix - b.prix : tri === "haut" ? b.prix - a.prix : 0));
  const effacer = () => { choisir(""); setMarque(""); setCherche(""); setStock(false); };

  return (
    <div className="catalogue">
      <div className="tuiles">
        {[{ id: "", court: "Tout voir", photo: "/img/equipe-rayons.jpg", couleur: "#2F5BEA" }, ...univers].map((u) => (
          <button key={u.id} type="button" aria-pressed={cat === u.id} onClick={() => choisir(u.id)} style={{ "--c": u.couleur } as React.CSSProperties}>
            <img src={u.photo} alt="" />
            <span>{u.court}<small>{u.id ? produits.filter((p) => p.univers.includes(u.id)).length : produits.length}</small></span>
          </button>
        ))}
      </div>
      <div className="filtres">
        <input type="search" placeholder="Chercher un produit" aria-label="Chercher un produit" value={cherche} onChange={(e) => setCherche(e.target.value)} />
        <select aria-label="Marque" value={marque} onChange={(e) => setMarque(e.target.value)}>
          <option value="">Marques</option>
          {[...new Set(produits.map((p) => p.marque))].map((m) => (<option key={m}>{m}</option>))}
        </select>
        <select aria-label="Trier" value={tri} onChange={(e) => setTri(e.target.value)}>
          <option value="">Trier</option><option value="bas">Prix croissant</option><option value="haut">Prix décroissant</option>
        </select>
        <label><input type="checkbox" checked={stock} onChange={(e) => setStock(e.target.checked)} /> En stock</label>
      </div>
      <p className="compte" role="status">{liste.length} produit{liste.length > 1 ? "s" : ""}</p>
      {liste.length ? (
        <div className="grille">{liste.map((p) => (<Carte key={p.id} p={p} />))}</div>
      ) : (
        <div className="rien"><p>Aucun produit ne correspond.</p><button type="button" className="bouton" onClick={effacer}>Effacer les filtres</button></div>
      )}
    </div>
  );
}
