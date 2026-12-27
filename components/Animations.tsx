"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Fait apparaître les blocs [data-reveal] au défilement et assombrit l'en-tête. */
export default function Animations() {
  const chemin = usePathname();
  useEffect(() => {
    const entete = document.querySelector(".entete");
    const surDefilement = () => entete?.classList.toggle("pleine", window.scrollY > 40 || entete.classList.contains("fixe"));
    surDefilement();
    window.addEventListener("scroll", surDefilement, { passive: true });

    const observateur = new IntersectionObserver(
      (entrees) => entrees.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visible");
        observateur.unobserve(e.target);
      }),
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      // Ce qui est déjà à l'écran reste affiché : on ne cache que ce qui est plus bas.
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("cache");
      observateur.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", surDefilement);
      observateur.disconnect();
    };
  }, [chemin]);
  return null;
}
