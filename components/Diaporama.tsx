"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { lienWhatsApp } from "@/lib/infos";

const DIAPOS = [
  { img: 1, surtitre: "Nutrition sportive · Dakar, depuis 2021", titre: "Plus fort,", fort: "chaque jour.", texte: "Les compléments Rule One, EVL et Redcon1, avec les conseils de l'équipe Booster.", cta: "Voir la boutique", lien: "/boutique/", pos: "50% 0" },
  { img: 2, mobile: "/img/enseigne.jpg", surtitre: "La boutique du Point E", titre: "Passe nous voir", fort: "au Point E.", texte: "En face de la Fondation Kéba Mbaye : viens choisir tes produits sur place.", cta: "Nous trouver", lien: "/notre-boutique/", pos: "50% 55%" },
  { img: 3, surtitre: "Conseils personnalisés", titre: "Le bon produit,", fort: "pour ton objectif.", texte: "Prise de masse, sèche, force ou bien-être : dis-nous où tu veux aller.", cta: "Demander conseil", lien: "whatsapp", pos: "50% 20%" },
  { img: 4, surtitre: "Tout un rayon pour toi", titre: "Fais le plein,", fort: "à ta façon.", texte: "Parcours les univers Booster et trouve ce qu'il te faut.", cta: "Choisir mon objectif", lien: "#objectifs", pos: "50% 30%" },
  { img: 5, surtitre: "La communauté Booster", titre: "Montre", fort: "ta force.", texte: "Des sportifs de tous horizons passent chez nous. Et toi ?", cta: "Découvrir l'app", lien: "/application/", pos: "50% 25%" },
];
const DUREE = 6000;

export default function Diaporama() {
  const [actif, setActif] = useState(0);
  const [pause, setPause] = useState(false);
  const toucher = useRef(0);
  const aller = (i: number) => setActif((i + DIAPOS.length) % DIAPOS.length);

  useEffect(() => {
    if (pause || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActif((a) => (a + 1) % DIAPOS.length), DUREE);
    return () => clearTimeout(t);
  }, [actif, pause]);

  return (
    <section
      className={`hero${pause ? " en-pause" : ""}`}
      aria-roledescription="diaporama"
      onTouchStart={(e) => (toucher.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - toucher.current;
        if (Math.abs(d) > 50) aller(actif + (d < 0 ? 1 : -1));
      }}
    >
      {DIAPOS.map((d, i) => (
        <div key={d.img} className={`diapo${i === actif ? " active" : ""}`} inert={i !== actif}>
          <picture>
            {d.mobile && <source media="(max-width: 700px)" srcSet={d.mobile} />}
            <img className="fond" src={`/img/slides/${d.img}.jpg`} alt="" style={{ objectPosition: d.pos }} />
          </picture>
          <div className="voile" />
          <div className="contenu">
            <p className="surtitre">{d.surtitre}</p>
            {i === 0 ? <h1>{d.titre}<br /><em>{d.fort}</em></h1> : <h2 className="geant">{d.titre}<br /><em>{d.fort}</em></h2>}
            <p className="chapo">{d.texte}</p>
            <div className="actions">
              {d.lien === "whatsapp"
                ? <a className="bouton" href={lienWhatsApp("Bonjour Booster, je souhaite un conseil.")}>{d.cta}</a>
                : <Link className="bouton" href={d.lien}>{d.cta}</Link>}
              <a className="bouton verre" href="#objectifs">Mes objectifs</a>
            </div>
          </div>
        </div>
      ))}
      <div className="commandes">
        <button type="button" className="rond" aria-label="Image précédente" onClick={() => aller(actif - 1)}>‹</button>
        {DIAPOS.map((d, i) => (
          <button key={d.img} type="button" className={`barre${i === actif ? " active" : ""}`} aria-label={`Image ${i + 1}`} aria-current={i === actif} onClick={() => aller(i)}><span /></button>
        ))}
        <button type="button" className="rond" aria-label="Image suivante" onClick={() => aller(actif + 1)}>›</button>
        <button type="button" className="rond" aria-label={pause ? "Reprendre le défilement" : "Mettre en pause"} onClick={() => setPause(!pause)}>{pause ? "▶" : "❚❚"}</button>
      </div>
    </section>
  );
}
