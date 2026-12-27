import Link from "next/link";

export default function Introuvable() {
  return (
    <main className="perdu">
      <p className="quatre" aria-hidden="true">4<img src="/img/pots/21657.jpg" alt="" />4</p>
      <h1>Cette page a sauté sa séance.</h1>
      <p>L&apos;adresse n&apos;existe pas ou a changé.</p>
      <div className="actions">
        <Link className="bouton blanc" href="/">Retour à l&apos;accueil</Link>
        <Link className="bouton verre" href="/boutique/">Voir la boutique</Link>
      </div>
    </main>
  );
}
