"use client";
import Link from "next/link";
import { useState } from "react";
import type { Article } from "@/lib/contenu";

export default function Magazine({ articles }: { articles: Omit<Article, "html">[] }) {
  const [theme, setTheme] = useState("");
  const liste = articles.filter((a) => !theme || a.theme === theme);
  return (
    <>
      <div className="themes-barre">
        {["", ...new Set(articles.map((a) => a.theme))].map((t) => (
          <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}>{t || "Tous les sujets"}</button>
        ))}
      </div>
      <ul className="articles">
        {liste.map((a) => (
          <li key={a.slug}>
            <Link href={`/${a.slug}/`}>
              <figure>{a.image && <img src={a.image} alt="" loading="lazy" />}</figure>
              <div><span>{a.theme} · {a.minutes} min</span><h2>{a.titre}</h2><p>{a.resume}</p></div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
