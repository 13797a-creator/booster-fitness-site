import Link from "next/link";
import { PAGES, dateFr, type PageLegale } from "@/lib/contenu";

const GROUPES = [
  ["support-booster-dakar", "support-en"],
  ["politique-de-confidentialite", "privacy-policy"],
  ["conditions-generales-de-vente-cgv", "conditions-generales-dutilisation-cgu", "politique-de-livraison-et-retour", "mentions-legales"],
];
const ancre = (i: number) => `partie-${i + 1}`;

export default function Legal({ slug, page }: { slug: string; page: PageLegale }) {
  let n = 0;
  const titres: string[] = [];
  const html = page.html
    .replace(/<h2>\s*(.*?)\s*<\/h2>/gs, (_m, t: string) => { titres.push(t.replace(/<[^>]+>/g, "").replace(/^\d+\.\s*/, "")); return `<h2 id="${ancre(n++)}">${t}</h2>`; })
    .replace(/<table>/g, '<div class="defile"><table>').replace(/<\/table>/g, "</table></div>");
  const anglais = slug === "support-en" || slug === "privacy-policy";
  const voisins = GROUPES.flat().filter((s) => s !== slug);

  return (
    <main className="legal" lang={anglais ? "en" : undefined}>
      <header>
        <p className="surtitre">{anglais ? "Help & legal" : "Aide et informations"}</p>
        <h1>{page.titre}</h1>
        {!/Dernière mise à jour|Last updated/i.test(page.html) && (
          <p>{anglais ? "Last updated: " : "Mis à jour le "}{anglais ? new Date(page.modifie + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : dateFr(page.modifie)}</p>
        )}
      </header>
      <div className="legal-corps">
        {titres.length > 1 && (
          <nav className="sommaire" aria-label={anglais ? "Contents" : "Sommaire"}>
            <details open>
              <summary>{anglais ? "Contents" : "Sommaire"}</summary>
              <ol>{titres.map((t, i) => (<li key={t}><a href={`#${ancre(i)}`} dangerouslySetInnerHTML={{ __html: t }} /></li>))}</ol>
            </details>
          </nav>
        )}
        <article className="redaction" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
      <nav className="voisins" aria-label="Autres pages">
        {voisins.map((s) => (<Link key={s} href={`/${s}/`}>{PAGES[s].titre}</Link>))}
      </nav>
    </main>
  );
}
