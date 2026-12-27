import type { Metadata } from "next";
import Link from "next/link";
import Magazine from "@/components/Magazine";
import { ARTICLES, dateFr } from "@/lib/contenu";

export const metadata: Metadata = { title: "Conseils", description: "Protéines, créatine, pré-workout, minceur : les réponses de l'équipe Booster." };

export default function Conseils() {
  const [une, ...reste] = ARTICLES;
  return (
    <main className="magazine">
      <header className="mag-tete">
        <p className="surtitre">Le magazine Booster</p>
        <h1>Des réponses <em>claires</em> avant d&apos;acheter.</h1>
      </header>
      <Link href={`/${une.slug}/`} className="une">
        {une.image && <img src={une.image} alt="" />}
        <div><span>{une.theme} · {une.minutes} min</span><h2>{une.titre}</h2><p>{une.resume}</p><small>{dateFr(une.date)}</small></div>
      </Link>
      <Magazine articles={reste.map(({ html: _html, ...a }) => a)} />
    </main>
  );
}
