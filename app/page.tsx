import Link from "next/link";
import { Fragment } from "react";
import Carte from "@/components/Carte";
import Diaporama from "@/components/Diaporama";
import Rangee from "@/components/Rangee";
import { UNIVERS } from "@/data/univers";
import { Bouclier, Bulle, Camion, Fleche, Lieu } from "@/components/Icones";
import { APP_STORE, RESEAUX, lienWhatsApp } from "@/lib/infos";
import { lireProduits } from "@/lib/produits";

const ETAPES = [
  ["Choisis ton produit", "Touche « Commander » sur le produit qui te plaît."],
  ["Envoie le message", "WhatsApp s'ouvre avec ta commande déjà écrite."],
  ["L'équipe confirme", "Disponibilité, frais et délai de livraison, conseils."],
  ["Reçois et paie", "Tu paies en espèces, à la livraison."],
];

const QUESTIONS = [
  { theme: "Livraison", Icone: Camion, liste: [
    ["Livrez-vous hors de Dakar ?", "Oui, la livraison est disponible partout au Sénégal."],
    ["En combien de temps ?", "La livraison prend généralement 24 à 72 h. Le délai dépend de la zone."],
    ["Combien coûte la livraison ?", "Les frais sont indiqués au moment de la commande."],
  ] },
  { theme: "Paiement et retours", Icone: Bouclier, liste: [
    ["Comment je paie ?", "En espèces, à la livraison."],
    ["Puis-je retourner un produit ?", "Oui, s'il est défectueux ou non conforme. Il doit être intact et non utilisé."],
    ["Quel délai pour réclamer ?", "Fais ta demande dans les 48 h après la réception, par WhatsApp."],
  ] },
  { theme: "Bien choisir", Icone: Bulle, liste: [
    ["Whey ou gainer ?", "La whey aide à construire du muscle après l'entraînement. Le gainer apporte plus de calories, pour ceux qui ont du mal à prendre du poids."],
    ["La créatine est-elle indispensable ?", "Non, tu peux progresser sans. Elle aide surtout sur les efforts courts et intenses, comme la musculation ou le sprint."],
    ["Un pré-workout à chaque séance ?", "Non. Garde-le pour les séances les plus intenses, quelques fois par semaine."],
  ] },
];

const CONSEILS = [
  ["quel-est-le-but-de-prendre-des-proteines-en-poudre", "Protéines", "À quoi sert la protéine en poudre ?", "proteine"],
  ["creatine-mythe-ou-indispensable-pour-la-performance", "Créatine", "Créatine : mythe ou indispensable ?", "creatine"],
  ["pre-workout-faut-il-en-prendre-avant-chaque-seance", "Pré-workout", "Faut-il en prendre avant chaque séance ?", "preworkout"],
  ["comment-savoir-si-un-complement-alimentaire-est-de-qualite", "Qualité", "Reconnaître un bon complément", "qualite"],
];

const SOIREE = [["invitees", "Deux invitées à table"], ["produits", "Deux invitées avec des produits Booster"], ["buffet", "Le buffet de la soirée"], ["gateau", "Le gâteau d'anniversaire Booster"]];

export default async function Accueil() {
  const produits = await lireProduits();
  const parId = (id: string) => produits.find((p) => p.id === id);
  const stars = ["21652", "21633", "21657", "22238", "21505", "21483", "21489", "21499"].map(parId).filter((p) => p !== undefined);
  // Les ruptures passent à la fin de chaque rangée.
  const dans = (id: string) => produits.filter((p) => p.univers.includes(id)).sort((x, y) => Number(x.rupture) - Number(y.rupture) || x.univers.length - y.univers.length);

  return (
    <>
      <main id="haut">
        <Diaporama />

        <div className="bandeau" aria-label="Nos marques : Rule One, EVL Nutrition, Redcon1">
          <div aria-hidden="true">
            {[0, 1].map((n) => (
              <p key={n}>
                {["Rule One Proteins", "EVL Nutrition", "Redcon1", "Point E · Dakar", "Livraison partout au Sénégal"].map((m) => (<span key={m}>{m}</span>))}
              </p>
            ))}
          </div>
        </div>

        <ul className="atouts">
          <li data-reveal><Camion /><div><strong>Livraison au Sénégal</strong>Généralement 24 à 72 h</div></li>
          <li data-reveal><Bouclier /><div><strong>Marques internationales</strong>Rule One, EVL, Redcon1</div></li>
          <li data-reveal><Bulle /><div><strong>Conseil sur WhatsApp</strong>De 9 h à 21 h</div></li>
          <li data-reveal><Lieu /><div><strong>Boutique au Point E</strong>En face Fondation Kéba Mbaye</div></li>
        </ul>

        <section id="objectifs" className="section objectifs-zone">
          <header className="titre centre" data-reveal><p className="surtitre">Par objectif</p><h2>Que veux-tu travailler&nbsp;?</h2></header>
          <div className="objectifs">
            {UNIVERS.map((u, i) => {
              const n = dans(u.id).length;
              return (
                <a key={u.id} href={`#${u.id}`} className="objectif" data-reveal style={{ "--c": u.couleur, transitionDelay: `${i * 80}ms` } as React.CSSProperties}>
                  <div className="pot"><img src={parId(u.vedette)?.image ?? ""} alt="" loading="lazy" /></div>
                  <h3>{u.court}</h3>
                  <span>{u.benefices[0]}</span>
                  <small>{n} produit{n > 1 ? "s" : ""} <Fleche /></small>
                </a>
              );
            })}
          </div>
        </section>

        <section id="stars" className="section teinte">
          <header className="titre" data-reveal><p className="surtitre">Produits stars du moment</p><h2>Les plus demandés</h2><Link href="/boutique/" className="tout">Toute la boutique <Fleche /></Link></header>
          <div className="grille">{stars.map((p) => (<Carte key={p.id} p={p} />))}</div>
        </section>

        {UNIVERS.map((u, i) => (
          <Fragment key={u.id}>
            {u.id === "energie" && (
              <a href="#energie" className="affiche" data-reveal aria-label="Commencez fort : découvrir les pré-workouts">
                <img src="/img/univers/commencez.jpg" alt="Commencez fort avec Rule One" loading="lazy" />
              </a>
            )}
            <section id={u.id} className={`univers${i % 2 ? " inverse" : ""}`} style={{ "--c": u.couleur } as React.CSSProperties}>
              <figure className="panneau">
                <img src={u.photo} alt="" loading="lazy" />
                <figcaption>
                  <strong>{u.court}</strong>
                  <span className="promesse">{u.benefices[0]}</span>
                  <a className="bouton blanc" target="_blank" rel="noreferrer" href={lienWhatsApp(`Bonjour Booster, un conseil pour : ${u.court}.`)}>Demander conseil</a>
                </figcaption>
              </figure>
              <div className="contenu-univers">
                <div className="texte-univers" data-reveal>
                  <p className="surtitre">{u.surtitre}</p>
                  <h2>{u.titre}</h2>
                  <p className="explication">{u.texte}</p>
                  <ul>{u.benefices.map((b) => (<li key={b}>{b}</li>))}</ul>
                  <p className="moment"><strong>Quand le prendre :</strong> {u.moment}</p>
                </div>
                <Rangee nom={u.court} fleches={dans(u.id).length > 3}>{dans(u.id).map((p) => (<Carte key={p.id} p={p} />))}</Rangee>
                <details className="savoir">
                  <summary>À quoi ça sert, quand le prendre ?</summary>
                  <p>{u.texte}</p>
                  <p><strong>Quand :</strong> {u.moment}</p>
                </details>
              </div>
            </section>
          </Fragment>
        ))}
        <p className="mention">Les compléments alimentaires ne remplacent pas une alimentation variée et équilibrée. Demande un avis médical en cas de doute.</p>

        <section id="application" className="section nuit application">
          <div className="texte" data-reveal>
            <p className="surtitre">L&apos;application Booster Dakar</p>
            <h2>Ton coach sportif dans la poche.</h2>
            <Link href="/application/" className="tout">Découvrir l&apos;application <Fleche /></Link>
            <ul>
              <li><strong>Programmes</strong>Des séances adaptées à ton objectif et à ton niveau.</li>
              <li><strong>Coach</strong>Pose tes questions, par message ou à la voix.</li>
              <li><strong>Nutrition et suivi</strong>Repas, eau et progression au même endroit.</li>
              <li><strong>Boutique et salles</strong>Commande tes produits, trouve une salle près de toi.</li>
            </ul>
            <a href={APP_STORE} className="bouton blanc" target="_blank" rel="noreferrer">Télécharger sur l&apos;App Store <Fleche /></a>
          </div>
          <div className="telephones" data-reveal>
            <img src="/img/app-accueil.jpg" alt="Écran d'accueil de l'application" loading="lazy" />
            <img src="/img/app-coach.jpg" alt="Écran du coach dans l'application" loading="lazy" />
          </div>
        </section>

        <section id="magasin" className="section magasin">
          <header className="titre" data-reveal><p className="surtitre">La boutique Booster</p><h2>Viens nous voir au Point&nbsp;E</h2></header>
          <div className="mosaique" data-reveal>
            <img className="grande" src="/img/equipe-rayons.jpg" alt="Une ambassadrice devant les rayons de la boutique" loading="lazy" />
            <img src="/img/boutique-salon.jpg" alt="L'espace conseil de la boutique" loading="lazy" />
            <img src="/img/boutique-facade.jpg" alt="La façade de la boutique Booster" loading="lazy" />
          </div>
          <div className="coordonnees" data-reveal>
            <div><h3>Adresse</h3><p>Point E, Rue 1 x A<br />En face Fondation Kéba Mbaye, Dakar</p></div>
            <div><h3>Téléphone</h3><p><a href="tel:+221338688040">+221 33 868 80 40</a><br />Lundi – samedi, 9 h – 19 h</p></div>
            <div><h3>WhatsApp et e-mail</h3><p><a href="tel:+221777731818">+221 77 773 18 18</a><br /><a href="mailto:contact@booster-dakar.com">contact@booster-dakar.com</a></p></div>
            <a className="bouton" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=Booster+Dakar+Point+E">Itinéraire <Fleche /></a>
          </div>
        </section>

        <section className="section nuit soiree">
          <div className="soiree-texte" data-reveal>
            <p className="surtitre">La famille Booster</p>
            <h2>La soirée anniversaire</h2>
            <p>Clients, amis et équipe réunis pour fêter Booster. Lance la vidéo, puis suis la suite sur nos réseaux.</p>
            <div className="actions">
              {RESEAUX.map((r) => (<a key={r.nom} className="bouton verre" href={r.url} target="_blank" rel="noreferrer">{r.nom}</a>))}
            </div>
          </div>
          <video data-reveal controls playsInline preload="none" poster="/img/video-poster.jpg" src="/video/anniversaire.mp4" />
          <div className="soiree-photos" data-reveal>
            {SOIREE.map(([f, alt]) => (<img key={f} src={`/img/soiree/${f}.jpg`} alt={alt} loading="lazy" />))}
          </div>
        </section>

        <section id="questions" className="section teinte">
          <header className="titre centre" data-reveal><p className="surtitre">Avant de commander</p><h2>Commander, c&apos;est simple</h2></header>
          <ol className="etapes">
            {ETAPES.map(([t, d], i) => (<li key={t} data-reveal style={{ transitionDelay: `${i * 80}ms` }}><b>{i + 1}</b><div><h3>{t}</h3><p>{d}</p></div></li>))}
          </ol>
          <div className="themes">
            {QUESTIONS.map(({ theme, Icone, liste }) => (
              <div key={theme} className="theme" data-reveal>
                <h3><Icone />{theme}</h3>
                {liste.map(([q, r], i) => (<details key={q} name={theme} open={i === 0}><summary>{q}</summary><p>{r}</p></details>))}
              </div>
            ))}
          </div>
          <div className="aide" data-reveal>
            <img src="/img/boutique-salon.jpg" alt="L'espace conseil de la boutique" loading="lazy" />
            <div><h3>Tu hésites encore&nbsp;?</h3><p>Dis-nous ton objectif, l&apos;équipe te conseille sur WhatsApp de 9 h à 21 h.</p></div>
            <a className="bouton blanc" target="_blank" rel="noreferrer" href={lienWhatsApp("Bonjour Booster, j'ai besoin d'un conseil. Mon objectif : ")}>Poser ma question</a>
          </div>
        </section>

        <section className="section conseils-zone">
          <header className="titre" data-reveal><p className="surtitre">Conseils Booster</p><h2>Mieux comprendre pour mieux choisir</h2></header>
          <div className="conseils">
            {CONSEILS.map(([u, t, q, img]) => (
              <Link key={u} data-reveal href={`/${u}/`}>
                <img src={`/img/conseils/${img}.jpg`} alt="" loading="lazy" />
                <span>{t}</span><h3>{q}</h3><small>Lire l&apos;article <Fleche /></small>
              </Link>
            ))}
          </div>
        </section>
      </main>

    </>
  );
}
