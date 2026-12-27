import type { Metadata } from "next";
import Ouvert from "@/components/Ouvert";
import { Fleche } from "@/components/Icones";
import { lireProduits } from "@/lib/produits";
import { RESEAUX, lienWhatsApp } from "@/lib/infos";

export const metadata: Metadata = { title: "Notre boutique au Point E", description: "Booster Dakar, Point E, Rue 1 x A, en face de la Fondation Kéba Mbaye." };
const PLAN = "https://www.google.com/maps/search/?api=1&query=Booster+Dakar+Point+E";

export default async function NotreBoutique() {
  const nombre = (await lireProduits()).length;
  return (
    <main className="lieu">
      <header>
        <img src="/img/boutique-facade.jpg" alt="La façade de la boutique Booster au Point E" />
        <div><p className="surtitre">Depuis 2021</p><h1>Pousse la porte.</h1><p>Au Point E, en face de la Fondation Kéba Mbaye.</p></div>
      </header>

      <div className="bento">
        <div className="case adresse" data-reveal>
          <h2>Adresse</h2>
          <p className="grand">Point E<br />Rue 1 x A</p>
          <p>En face de la Fondation Kéba Mbaye, Dakar</p>
          <a className="bouton blanc" href={PLAN} target="_blank" rel="noreferrer">Itinéraire <Fleche /></a>
        </div>
        <div className="case horaires" data-reveal>
          <h2>Horaires</h2>
          <p className="grand">9 h – 19 h</p>
          <Ouvert />
        </div>
        <img className="case" src="/img/boutique-salon.jpg" alt="L'espace conseil" loading="lazy" data-reveal />
        <div className="case contact" data-reveal>
          <h2>Contact</h2>
          <a href="tel:+221338688040">+221 33 868 80 40</a>
          <a href="tel:+221777731818">+221 77 773 18 18</a>
          <a href="mailto:contact@booster-dakar.com">contact@booster-dakar.com</a>
          <a className="bouton vert" href={lienWhatsApp("Bonjour Booster, je passe à la boutique.")} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
        <img className="case large" src="/img/vitrine.jpg" alt="La vitrine de la boutique éclairée le soir" loading="lazy" data-reveal />
      </div>

      <section className="section histoire">
        <div data-reveal>
          <p className="surtitre">Notre histoire</p>
          <h2>Une boutique, des conseils, une communauté.</h2>
        </div>
        <div data-reveal>
          <p>Booster Dakar est une boutique spécialisée dans les compléments alimentaires et la nutrition sportive, créée à Dakar en 2021. L&apos;objectif : offrir aux sportifs des produits de qualité et un accompagnement sérieux.</p>
          <p>Nous travaillons avec Rule One Proteins, EVL Nutrition et Redcon1, et nous accompagnons chaque client selon son objectif, son niveau et son mode de vie.</p>
        </div>
        <ul>
          <li data-reveal><b>2021</b>Création à Dakar</li>
          <li data-reveal><b>3</b>Marques internationales</li>
          <li data-reveal><b>{nombre}</b>Produits sélectionnés</li>
          <li data-reveal><b>6 j/7</b>À ton écoute</li>
        </ul>
      </section>

      <section className="section nuit film">
        <video controls playsInline preload="none" poster="/img/video-poster.jpg" src="/video/anniversaire.mp4" />
        <div data-reveal>
          <p className="surtitre">La famille Booster</p>
          <h2>La soirée anniversaire</h2>
          <div className="photos">
            {["invitees", "produits", "buffet", "gateau"].map((f) => (<img key={f} src={`/img/soiree/${f}.jpg`} alt="" loading="lazy" />))}
          </div>
          <div className="actions">{RESEAUX.map((r) => (<a key={r.nom} className="bouton verre" href={r.url} target="_blank" rel="noreferrer">{r.nom}</a>))}</div>
        </div>
      </section>
    </main>
  );
}
