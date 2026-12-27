"use client";
import Link from "next/link";
import { useState } from "react";
import Carte from "@/components/Carte";
import { lienWhatsApp } from "@/lib/infos";
import type { Produit } from "@/lib/produits";

/* Orientation simple à partir des catégories de la boutique : ce n'est pas un avis médical. */
interface Choix { valeur: string; titre: string; aide: string; photo: string }
const QUESTIONS: { question: string; choix: Choix[] }[] = [
  { question: "Quel est ton objectif ?", choix: [
    { valeur: "masse", titre: "Prendre du poids", aide: "Plus de calories", photo: "/img/univers/masse.jpg" },
    { valeur: "muscle", titre: "Construire du muscle", aide: "Protéines et force", photo: "/img/univers/proteines.jpg" },
    { valeur: "seche", titre: "M'affiner", aide: "Sèche et silhouette", photo: "/img/app/booster-run-start.jpg" },
    { valeur: "forme", titre: "Me sentir bien", aide: "Sommeil, articulations, vitalité", photo: "/img/app/booster-recovery.jpg" },
  ] },
  { question: "Quand veux-tu un coup de pouce ?", choix: [
    { valeur: "avant", titre: "Avant la séance", aide: "Énergie et concentration", photo: "/img/univers/energie.jpg" },
    { valeur: "apres", titre: "Pendant ou après", aide: "Récupération", photo: "/img/univers/recuperation.jpg" },
    { valeur: "jour", titre: "Dans la journée", aide: "Au quotidien", photo: "/img/univers/sante.jpg" },
  ] },
  { question: "Et la caféine ?", choix: [
    { valeur: "oui", titre: "Aucun souci", aide: "Je la supporte bien", photo: "/img/app/booster-training-pair.jpg" },
    { valeur: "non", titre: "Je préfère éviter", aide: "Sensible ou séances le soir", photo: "/img/app/community-training-team.jpg" },
  ] },
];
const BASE: Record<string, string[]> = {
  masse: ["21657", "22238", "21648"], muscle: ["21652", "22238", "21648"],
  seche: ["21652", "22241", "21505"], forme: ["21499", "21622", "21513"],
};
const MOMENT: Record<string, string[]> = { avant: ["21633", "21483"], apres: ["21637", "21489"], jour: ["21499", "21505"] };
const SANS_CAFEINE: Record<string, string> = { "21633": "21641", "21483": "21641", "21489": "21637" };

export default function Guide({ produits }: { produits: Produit[] }) {
  const [reponses, setReponses] = useState<string[]>([]);
  const etape = reponses.length;
  const [objectif, moment, cafeine] = reponses;
  const ids = etape === QUESTIONS.length
    ? [...new Set([...BASE[objectif], ...MOMENT[moment]].map((id) => (cafeine === "non" ? SANS_CAFEINE[id] ?? id : id)))]
    : [];
  const resultats = ids.flatMap((id) => produits.filter((p) => p.id === id && !p.rupture)).slice(0, 4);

  return (
    <div className="guide-boite">
      <div className="jauge" role="progressbar" aria-valuemin={0} aria-valuemax={3} aria-valuenow={etape}><span style={{ width: `${(etape / 3) * 100}%` }} /></div>
      {etape < QUESTIONS.length ? (
        <div key={etape} className="question">
          <p className="surtitre">Question {etape + 1} sur 3</p>
          <h1>{QUESTIONS[etape].question}</h1>
          <div className="choix" data-n={QUESTIONS[etape].choix.length}>
            {QUESTIONS[etape].choix.map((c) => (
              <button key={c.valeur} type="button" onClick={() => setReponses([...reponses, c.valeur])}>
                <img src={c.photo} alt="" />
                <span><strong>{c.titre}</strong>{c.aide}</span>
              </button>
            ))}
          </div>
          {etape > 0 && <button type="button" className="retour" onClick={() => setReponses(reponses.slice(0, -1))}>← Question précédente</button>}
        </div>
      ) : (
        <div className="question resultat">
          <p className="surtitre">Ta sélection</p>
          <h1>Voici par où commencer.</h1>
          <p>Une piste selon tes réponses, pas un avis médical. L&apos;équipe peut l&apos;ajuster avec toi.</p>
          <div className="grille">{resultats.map((p) => (<Carte key={p.id} p={p} />))}</div>
          <div className="actions">
            <a className="bouton vert" target="_blank" rel="noreferrer" href={lienWhatsApp(`Bonjour Booster, le guide m'a proposé : ${resultats.map((p) => p.court).join(", ")}. Tu me conseilles quoi ?`)}>Valider avec l&apos;équipe</a>
            <button type="button" className="bouton verre" onClick={() => setReponses([])}>Recommencer</button>
            <Link className="bouton verre" href="/boutique/">Toute la boutique</Link>
          </div>
        </div>
      )}
    </div>
  );
}
