import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Carte from "@/components/Carte";
import Legal from "@/components/Legal";
import Lecture from "@/components/Lecture";
import Support from "@/components/Support";
import { ARTICLES, PAGES, dateFr } from "@/lib/contenu";
import { lireProduits } from "@/lib/produits";

/* Articles et pages légales gardent exactement les mêmes adresses que sur l'ancien site. */
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const revalidate = 300;

export function generateStaticParams() {
  return [...Object.keys(PAGES), ...ARTICLES.map((a) => a.slug)].map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  return a ? { title: a.titre, description: a.resume.slice(0, 160) } : { title: PAGES[slug]?.titre };
}

const PRODUITS_PAR_THEME: Record<string, string[]> = {
  "Protéines": ["21652", "21505", "21509", "21657"], "Créatine": ["22238", "21637", "21489", "21657"],
  "Pré-workout": ["21633", "21483", "21641", "21489"], "Minceur": ["22241", "21652", "21505", "21509"],
};

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (PAGES[slug]) {
    return slug === "support-booster-dakar" || slug === "support-en"
      ? <Support page={PAGES[slug]} anglais={slug === "support-en"} />
      : <Legal slug={slug} page={PAGES[slug]} />;
  }
  const i = ARTICLES.findIndex((a) => a.slug === slug);
  if (i < 0) notFound();
  const a = ARTICLES[i];
  const suite = [1, 2, 3].map((n) => ARTICLES[(i + n) % ARTICLES.length]);
  const produits = await lireProduits();
  const lies = (PRODUITS_PAR_THEME[a.theme] ?? ["21652", "22238", "21499", "21622"]).flatMap((id) => produits.filter((p) => p.id === id && !p.rupture));

  return (
    <main className="article">
      <Lecture />
      <header>
        {a.image && <img src={a.image} alt="" />}
        <div>
          <Link href="/conseils/">← Tous les conseils</Link>
          <p>{a.theme} · {a.minutes} min de lecture · {dateFr(a.date)}</p>
          <h1>{a.titre}</h1>
        </div>
      </header>
      <article className="redaction" dangerouslySetInnerHTML={{ __html: a.html }} />
      <section className="section teinte">
        <header className="titre" data-reveal><p className="surtitre">En rapport avec cet article</p><h2>Les produits</h2></header>
        <div className="grille">{lies.map((p) => (<Carte key={p.id} p={p} />))}</div>
      </section>
      <section className="section">
        <header className="titre" data-reveal><p className="surtitre">Continuer la lecture</p><h2>À lire aussi</h2></header>
        <div className="suite">
          {suite.map((s) => (
            <Link key={s.slug} href={`/${s.slug}/`} data-reveal>{s.image && <img src={s.image} alt="" loading="lazy" />}<span>{s.theme}</span><h3>{s.titre}</h3></Link>
          ))}
        </div>
      </section>
    </main>
  );
}
