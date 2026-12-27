"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { fcfa } from "@/lib/format";
import type { Produit } from "@/lib/produits";

interface Ligne { id: string; saveur: string; qte: number }
export interface Article extends Ligne { p: Produit }

/* Le panier ne garde que l'identifiant, la saveur et la quantité : les prix viennent toujours du catalogue. */
const CLE = "booster-panier";
const VIDE: Ligne[] = [];
let brut = "";
let cache: Ligne[] = VIDE;
const abonnes = new Set<() => void>();

function lire(): Ligne[] {
  let v = "";
  try { v = localStorage.getItem(CLE) ?? ""; } catch { return cache; }
  if (v !== brut) {
    brut = v;
    try { const x = JSON.parse(v || "[]"); cache = Array.isArray(x) ? x : VIDE; } catch { cache = VIDE; }
  }
  return cache;
}
function ecrire(l: Ligne[]) {
  cache = l; brut = JSON.stringify(l);
  try { localStorage.setItem(CLE, brut); } catch { /* navigation privée : le panier reste en mémoire */ }
  abonnes.forEach((f) => f());
}
function abonner(f: () => void) {
  abonnes.add(f);
  window.addEventListener("storage", f);
  return () => { abonnes.delete(f); window.removeEventListener("storage", f); };
}

interface Contexte {
  lignes: Article[]; nombre: number; total: number;
  ajouter: (id: string, saveur?: string, qte?: number) => void;
  changer: (id: string, saveur: string, qte: number) => void;
  choisirSaveur: (id: string, ancienne: string, nouvelle: string) => void;
  vider: () => void; ouvrir: () => void;
}
const Ctx = createContext<Contexte | null>(null);
export const usePanier = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("PanierProvider manquant");
  return c;
};

export function PanierProvider({ produits, children }: { produits: Produit[]; children: React.ReactNode }) {
  const brutes = useSyncExternalStore(abonner, lire, () => VIDE);
  const [ouvert, setOuvert] = useState(false);
  const chemin = usePathname();
  const lignes = useMemo(() => brutes.flatMap((l) => {
    const p = produits.find((x) => x.id === l.id);
    return p && !p.rupture ? [{ ...l, p }] : [];
  }), [brutes, produits]);

  useEffect(() => setOuvert(false), [chemin]);
  useEffect(() => {
    if (!ouvert) return;
    const echap = (e: KeyboardEvent) => e.key === "Escape" && setOuvert(false);
    document.addEventListener("keydown", echap);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", echap); document.body.style.overflow = ""; };
  }, [ouvert]);

  const meme = (l: Ligne, id: string, s: string) => l.id === id && l.saveur === s;
  const ajouter = (id: string, saveur = "", qte = 1) => {
    const l = lire();
    ecrire(l.some((x) => meme(x, id, saveur))
      ? l.map((x) => (meme(x, id, saveur) ? { ...x, qte: Math.min(20, x.qte + qte) } : x))
      : [...l, { id, saveur, qte }]);
    setOuvert(true);
  };
  const changer = (id: string, saveur: string, qte: number) =>
    ecrire(lire().flatMap((x) => (!meme(x, id, saveur) ? [x] : qte > 0 ? [{ ...x, qte: Math.min(20, qte) }] : [])));
  const choisirSaveur = (id: string, ancienne: string, nouvelle: string) => {
    const l = lire(); const source = l.find((x) => meme(x, id, ancienne));
    if (!source || ancienne === nouvelle) return;
    const fusion = l.some((x) => meme(x, id, nouvelle));
    ecrire(l.flatMap((x) => meme(x, id, ancienne) ? (fusion ? [] : [{ ...x, saveur: nouvelle }])
      : meme(x, id, nouvelle) ? [{ ...x, qte: Math.min(20, x.qte + source.qte) }] : [x]));
  };

  const valeur: Contexte = {
    lignes, ajouter, changer, choisirSaveur,
    nombre: lignes.reduce((n, l) => n + l.qte, 0),
    total: lignes.reduce((n, l) => n + l.qte * l.p.prix, 0),
    vider: () => ecrire([]), ouvrir: () => setOuvert(true),
  };

  return (
    <Ctx.Provider value={valeur}>
      {children}
      <div className={`tiroir-fond${ouvert ? " ouvert" : ""}`} onClick={() => setOuvert(false)} />
      <aside className={`tiroir${ouvert ? " ouvert" : ""}`} inert={!ouvert} aria-label="Ton panier">
        <header><h2>Ton panier</h2><button type="button" className="fermer" aria-label="Fermer" onClick={() => setOuvert(false)}>×</button></header>
        <Lignes />
        {lignes.length > 0 && (
          <footer>
            <p className="total"><span>Total produits</span><strong>{fcfa(valeur.total)}</strong></p>
            <Link href="/panier/" className="bouton">Commander</Link>
            <small>Paiement en espèces à la livraison</small>
          </footer>
        )}
      </aside>
    </Ctx.Provider>
  );
}

export function Lignes() {
  const { lignes, changer, choisirSaveur } = usePanier();
  if (!lignes.length) return (
    <div className="panier-vide">
      <img src="/img/pots/21657.jpg" alt="" />
      <p>Ton panier est vide.</p>
      <Link href="/boutique/" className="bouton">Voir la boutique</Link>
    </div>
  );
  return (
    <ul className="lignes">
      {lignes.map((l) => (
        <li key={l.id + l.saveur}>
          <img src={l.p.image ?? ""} alt="" />
          <div>
            <Link href={`/product/${l.p.slug}/`}>{l.p.court}</Link>
            <small>{l.p.marque}</small>
            {l.p.saveurs.length > 0 && (
              <select aria-label={`Saveur de ${l.p.court}`} value={l.saveur} onChange={(e) => choisirSaveur(l.id, l.saveur, e.target.value)}>
                <option value="">Saveur à choisir</option>
                {l.p.saveurs.map((s) => (<option key={s}>{s}</option>))}
              </select>
            )}
            <div className="quantite">
              <button type="button" aria-label="Retirer un" onClick={() => changer(l.id, l.saveur, l.qte - 1)}>−</button>
              <span>{l.qte}</span>
              <button type="button" aria-label="Ajouter un" onClick={() => changer(l.id, l.saveur, l.qte + 1)}>+</button>
              <strong>{fcfa(l.p.prix * l.qte)}</strong>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
