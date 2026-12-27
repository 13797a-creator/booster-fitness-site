import catalogue from "@/data/catalogue.json";
import { FICHES } from "@/lib/contenu";
import secours from "@/data/produits-secours.json";

const API = "https://backend-production-1983.up.railway.app/api/products?limit=50";

export interface Produit {
  id: string;
  nom: string;
  court: string;
  type: string;
  format: string;
  marque: string;
  prix: number;
  prixBarre: number;
  rupture: boolean;
  image: string | null;
  univers: string[];
  slug: string;
  saveurs: string[];
}

interface ProduitApi {
  id: string; externalId?: string | null; name: string; brand: string | null;
  price: number; originalPrice: number | null; stock: number; imageUrl: string | null;
}

async function lireApplication(): Promise<ProduitApi[]> {
  try {
    const reponse = await fetch(API, { next: { revalidate: 300 }, signal: AbortSignal.timeout(8000) });
    if (!reponse.ok) throw new Error(String(reponse.status));
    return ((await reponse.json()) as { data: ProduitApi[] }).data;
  } catch {
    return secours as ProduitApi[];
  }
}

const simple = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * Le catalogue vient de l'ancien site (photos sur fond blanc).
 * Quand le produit existe aussi dans l'application, son prix et son stock l'emportent.
 * Lecture seule ; aucun champ privé (prix grossiste) n'est repris.
 */
export async function lireProduits(): Promise<Produit[]> {
  const app = await lireApplication();
  const pris = new Set<ProduitApi>();
  const liste: Produit[] = catalogue.map((c) => {
    const a = app.find((p) => p.externalId === String(c.id) || simple(p.name) === simple(c.nom));
    if (a) pris.add(a);
    const prix = a?.price ?? c.prix;
    return {
      id: String(c.id), nom: c.nom, court: c.court, type: c.type, format: c.format, marque: c.marque, prix,
      prixBarre: (a ? a.originalPrice : c.prixBarre) ?? prix,
      rupture: a ? a.stock <= 0 : c.rupture,
      image: c.image, univers: c.univers,
      slug: FICHES[String(c.id)]?.slug ?? String(c.id), saveurs: FICHES[String(c.id)]?.saveurs ?? [],
    };
  });
  // Nouveautés ajoutées seulement dans l'application.
  for (const p of app) {
    if (pris.has(p) || !simple(p.name).includes("massgainer")) continue;
    liste.push({
      id: p.id, nom: "EVL Stacked Protein Gainer", court: "Protein Gainer", type: "Gainer", format: "", marque: "EVL", prix: p.price,
      prixBarre: p.originalPrice ?? p.price, rupture: p.stock <= 0,
      image: "/img/pots/evl-gainer.jpg", univers: ["masse"], slug: "evl-stacked-protein-gainer", saveurs: [],
    });
  }
  return liste;
}

export { fcfa } from "@/lib/format";
