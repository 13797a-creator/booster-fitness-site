import Link from "next/link";
import { Bulle, Courrier, Lieu, Telephone } from "@/components/Icones";
import { PAGES, type PageLegale } from "@/lib/contenu";

/** La page support de l'ancien site, réorganisée : contacts en cartes, questions repliables. */
export default function Support({ page, anglais }: { page: PageLegale; anglais: boolean }) {
  const parties = page.html.split(/<h2>\s*(.*?)\s*<\/h2>/s);
  const blocs = [];
  for (let i = 1; i < parties.length; i += 2) blocs.push({ titre: parties[i].replace(/<[^>]+>/g, ""), html: parties[i + 1] });
  const faq = blocs.find((b) => /FAQ|Questions|Frequently/i.test(b.titre));
  // Version française : thèmes en h3, questions en gras. Version anglaise : thèmes et questions en h3.
  const themes: { titre: string; questions: { q: string; r: string }[] }[] = [];
  const morceaux = faq ? faq.html.split(/<h3>(.*?)<\/h3>/s) : [];
  for (let i = 1; i < morceaux.length; i += 2) {
    const gras = [...morceaux[i + 1].matchAll(/<p><strong>(.*?)<\/strong>(?:<br>)?(.*?)<\/p>/gs)];
    if (gras.length) themes.push({ titre: morceaux[i], questions: gras.map(([, q, r]) => ({ q, r: `<p>${r}</p>` })) });
    else if (!morceaux[i + 1].trim()) themes.push({ titre: morceaux[i], questions: [] });
    else themes.at(-1)?.questions.push({ q: morceaux[i], r: morceaux[i + 1] });
  }
  const contacts = [
    { titre: "WhatsApp", valeur: "+221 77 773 18 18", delai: anglais ? "Within 2 hours, 9am–9pm" : "Sous 2 heures, 9 h – 21 h", href: "https://wa.me/221777731818", Icone: Bulle },
    { titre: "E-mail", valeur: "contact@booster-dakar.com", delai: anglais ? "Within 24 hours" : "Sous 24 heures", href: "mailto:contact@booster-dakar.com", Icone: Courrier },
    { titre: anglais ? "Phone" : "Téléphone", valeur: "+221 33 868 80 40", delai: anglais ? "Mon–Sat, 9am–7pm" : "Lundi – samedi, 9 h – 19 h", href: "tel:+221338688040", Icone: Telephone },
    { titre: anglais ? "Shop" : "Boutique", valeur: "Point E, Rue 1 x A", delai: anglais ? "Facing Fondation Kéba Mbaye" : "En face de la Fondation Kéba Mbaye", href: "/notre-boutique/", Icone: Lieu },
  ];

  return (
    <main className="support" lang={anglais ? "en" : undefined}>
      <header>
        <p className="surtitre">Support Booster Dakar</p>
        <h1>{anglais ? "How can we help?" : "On t'aide comment ?"}</h1>
        <Link href={anglais ? "/support-booster-dakar/" : "/support-en/"} className="bouton verre">{anglais ? "Version française" : "English version"}</Link>
      </header>
      <div className="contacts">
        {contacts.map(({ titre, valeur, delai, href, Icone }) => (
          <Link key={titre} href={href}><Icone /><h2>{titre}</h2><strong>{valeur}</strong><span>{delai}</span></Link>
        ))}
      </div>
      <div className="support-corps">
        {faq && (
          <section>
            <h2>{faq.titre}</h2>
            {themes.map((t) => (
              <div key={t.titre} className="theme">
                <h3 dangerouslySetInnerHTML={{ __html: t.titre }} />
                {t.questions.map(({ q, r }) => (<details key={q}><summary dangerouslySetInnerHTML={{ __html: q }} /><div dangerouslySetInnerHTML={{ __html: r }} /></details>))}
              </div>
            ))}
          </section>
        )}
        <aside>
          {blocs.filter((b) => b !== faq && !/Contact/i.test(b.titre)).map((b) => (
            <section key={b.titre} className="bloc redaction"><h2>{b.titre}</h2><div dangerouslySetInnerHTML={{ __html: b.html }} /></section>
          ))}
        </aside>
      </div>
      <nav className="voisins">
        {["politique-de-confidentialite", "privacy-policy", "conditions-generales-dutilisation-cgu", "politique-de-livraison-et-retour"].map((s) => (<Link key={s} href={`/${s}/`}>{PAGES[s].titre}</Link>))}
      </nav>
    </main>
  );
}
