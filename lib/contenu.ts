import articles from "@/data/site/articles.json";
import pages from "@/data/site/pages.json";
import fiches from "@/data/site/fiches.json";

export interface Article { slug: string; titre: string; date: string; theme: string; resume: string; image: string | null; minutes: number; html: string }
export interface PageLegale { titre: string; html: string; modifie: string }
export interface Fiche { slug: string; saveurs: string[]; resume: string; intro: string; sections: { titre: string; html: string }[] }

export const ARTICLES = articles as Article[];
export const PAGES = pages as Record<string, PageLegale>;
export const FICHES = fiches as Record<string, Fiche>;
export const dateFr = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
