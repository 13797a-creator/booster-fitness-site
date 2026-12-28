"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { usePanier } from "@/components/Panier";
import { APP_STORE } from "@/lib/infos";

const LIENS = [
  ["/boutique/", "Boutique"],
  ["/trouver/", "Trouver mon produit"],
  ["/conseils/", "Conseils"],
  ["/application/", "L'application"],
  ["/notre-boutique/", "Nous trouver"],
];

export default function Entete() {
  const [ouvert, setOuvert] = useState(false);
  const chemin = usePathname();
  const { nombre, ouvrir } = usePanier();
  useEffect(() => setOuvert(false), [chemin]);
  return (
    <header className={`entete${ouvert ? " ouverte" : ""}${chemin === "/" ? "" : " fixe"}`}>
      <Link href="/" className="marque" aria-label="Booster Fitness, accueil">
        <img src="/img/logo-booster.png" alt="Booster Fitness" />
      </Link>
      <nav id="menu">
        {LIENS.map(([h, t]) => (<Link key={h} href={h} aria-current={chemin === h ? "page" : undefined}>{t}</Link>))}
        <a href={APP_STORE} className="menu-app" target="_blank" rel="noreferrer">Télécharger l&apos;app</a>
      </nav>
      <button type="button" className="panier-bouton" aria-label={`Panier, ${nombre} article${nombre > 1 ? "s" : ""}`} onClick={ouvrir}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8h12l-1 12H7zM9 8V6a3 3 0 0 1 6 0v2" /></svg>
        {nombre > 0 && <b key={nombre}>{nombre}</b>}
      </button>
      <button type="button" className="burger" aria-label="Menu" aria-expanded={ouvert} aria-controls="menu" onClick={() => setOuvert(!ouvert)}>
        <span /><span /><span />
      </button>
    </header>
  );
}
