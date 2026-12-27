import type { Metadata } from "next";
import Link from "next/link";
import { Fleche } from "@/components/Icones";
import { APP_STORE } from "@/lib/infos";

export const metadata: Metadata = { title: "L'application", description: "Booster Dakar sur iPhone : programmes, coach, nutrition, suivi et boutique." };

const CHAPITRES = [
  ["booster-training-pair", "Programmes", "Des séances en vidéo", "Des programmes gratuits ou payants, créés par Booster Dakar et ses coachs partenaires."],
  ["booster-coach-session", "Coaching", "Un coach, rien que pour toi", "Réserve un rendez-vous individuel, en vidéo ou en présentiel. La demande se confirme par WhatsApp."],
  ["booster-meal-scan", "Nutrition", "Ton assiette, en un scan", "Recettes, scan de repas, hydratation et macros au même endroit."],
  ["community-training-team", "Suivi", "Vois-toi progresser", "Séances, mensurations, photos avant / après et badges. Apple Santé peut remonter tes pas et ton sommeil, si tu l'autorises."],
];

export default function Application() {
  return (
    <main className="appli">
      <header>
        <div>
          <p className="surtitre">Booster Dakar pour iPhone</p>
          <h1>Ta salle,<br /><em>dans ta poche.</em></h1>
          <p>Programmes, coach, nutrition et boutique dans une seule application.</p>
          <div className="actions">
            <a className="bouton blanc" href={APP_STORE} target="_blank" rel="noreferrer">Télécharger sur l&apos;App Store <Fleche /></a>
          </div>
        </div>
        <div className="telephones">
          <img src="/img/app-accueil.jpg" alt="Écran d'accueil de l'application" />
          <img src="/img/app-coach.jpg" alt="Écran du coach dans l'application" />
        </div>
      </header>

      <div className="chapitres">
        {CHAPITRES.map(([img, t, h, d], i) => (
          <section key={t} style={{ "--i": i } as React.CSSProperties}>
            <img src={`/img/app/${img}.jpg`} alt="" loading="lazy" />
            <div><span>0{i + 1} · {t}</span><h2>{h}</h2><p>{d}</p></div>
          </section>
        ))}
      </div>

      <section className="section demarrer">
        <header className="titre centre" data-reveal><p className="surtitre">Pour bien démarrer</p><h2>Prêt en quatre gestes</h2></header>
        <ol className="etapes">
          {[["Crée ton compte", "Par e-mail, avec Apple ou Google."], ["Choisis ton objectif", "Masse, perte de poids, fitness ou endurance."], ["Lance un programme", "Commence par un programme gratuit."], ["Suis tes missions", "De petits objectifs chaque jour."]].map(([t, d], i) => (
            <li key={t} data-reveal><b>{i + 1}</b><div><h3>{t}</h3><p>{d}</p></div></li>
          ))}
        </ol>
        <div className="actions centre">
          <a className="bouton" href={APP_STORE} target="_blank" rel="noreferrer">Télécharger l&apos;application</a>
          <Link className="bouton contour" href="/support-booster-dakar/">Besoin d&apos;aide ?</Link>
        </div>
      </section>
    </main>
  );
}
