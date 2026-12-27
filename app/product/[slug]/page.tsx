import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Achat from "@/components/Achat";
import Carte from "@/components/Carte";
import Onglets from "@/components/Onglets";
import { Bouclier, Bulle, Camion } from "@/components/Icones";
import { UNIVERS } from "@/data/univers";
import { FICHES } from "@/lib/contenu";
import { lireProduits } from "@/lib/produits";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 300;

export async function generateStaticParams() {
  return (await lireProduits()).map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = (await lireProduits()).find((x) => x.slug === slug);
  return p ? { title: `${p.court} ${p.marque}`, description: FICHES[p.id]?.resume.slice(0, 160) } : {};
}

export default async function FicheProduit({ params }: Props) {
  const { slug } = await params;
  const produits = await lireProduits();
  const p = produits.find((x) => x.slug === slug);
  if (!p) notFound();
  const fiche = FICHES[p.id];
  const u = UNIVERS.find((x) => x.id === p.univers[0]) ?? UNIVERS[0];
  const proches = produits.filter((x) => x.id !== p.id && !x.rupture && x.univers.some((i) => p.univers.includes(i)));
  const autres = produits.filter((x) => x.id !== p.id && !x.rupture && !proches.includes(x));
  const routine = [...proches, ...autres].slice(0, 4);

  return (
    <main className="fiche" style={{ "--c": u.couleur } as React.CSSProperties}>
      <div className="fiche-haut">
        <div className="podium">
          <p className="mot" aria-hidden="true">{p.marque}</p>
          <div className="halo" aria-hidden="true" />
          <div className="socle">{p.image && <img src={p.image} alt={p.nom} />}</div>
          <ul>{u.benefices.map((b) => (<li key={b}>{b}</li>))}</ul>
        </div>
        <div className="infos">
          <nav className="fil" aria-label="Fil d'Ariane"><Link href="/boutique/">Boutique</Link><span>/</span><Link href={`/boutique/?categorie=${u.id}`}>{u.court}</Link></nav>
          <p className="surtitre">{p.marque}</p>
          <h1>{p.court}</h1>
          <p className="sous-titre">{[p.type, p.format].filter(Boolean).join(" · ")}</p>
          {fiche?.resume && <p className="resume">{fiche.resume}</p>}
          <Achat key={p.id} p={p} />
          <ul className="garanties">
            <li><Camion /><span><b>Livraison au Sénégal</b>Frais indiqués à la commande</span></li>
            <li><Bouclier /><span><b>Retour sous 48 h</b>Si défectueux ou non conforme</span></li>
            <li><Bulle /><span><b>Paiement à la livraison</b>En espèces</span></li>
          </ul>
        </div>
      </div>

      <section className="moment-fiche">
        <div data-reveal>
          <p className="surtitre">Le bon moment</p>
          <h2>{u.moment}</h2>
          <p>{u.texte}</p>
          <Link href="/trouver/" className="bouton blanc">Pas sûr ? Trouve ton produit</Link>
        </div>
        <img src={u.photo} alt="" loading="lazy" data-reveal />
      </section>

      {fiche && fiche.sections.length > 0 && (
        <section className="section details-produit">
          <header className="titre" data-reveal><p className="surtitre">Fiche produit</p><h2>Tout savoir</h2></header>
          {fiche.intro && <div className="redaction intro-fiche" dangerouslySetInnerHTML={{ __html: fiche.intro }} />}
          <Onglets key={p.id} sections={fiche.sections} />
          <p className="avert">Les compléments alimentaires ne remplacent pas une alimentation variée et équilibrée. Demande un avis médical en cas de doute, de traitement, de grossesse ou d&apos;allaitement.</p>
        </section>
      )}

      <section className="section teinte">
        <header className="titre" data-reveal><p className="surtitre">Pour aller plus loin</p><h2>Complète ta routine</h2></header>
        <div className="grille">{routine.map((x) => (<Carte key={x.id} p={x} />))}</div>
      </section>
    </main>
  );
}
