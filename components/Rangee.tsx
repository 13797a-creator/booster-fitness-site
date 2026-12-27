"use client";
import { useRef } from "react";

export default function Rangee({ children, nom, fleches }: { children: React.ReactNode; nom: string; fleches: boolean }) {
  const piste = useRef<HTMLDivElement>(null);
  const avancer = (sens: number) => piste.current?.scrollBy({ left: sens * piste.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div className="rangee">
      <div className="piste" ref={piste}>{children}</div>
      {fleches && <div className="fleches">
        <button type="button" className="rond" aria-label={`${nom} : précédents`} onClick={() => avancer(-1)}>‹</button>
        <button type="button" className="rond" aria-label={`${nom} : suivants`} onClick={() => avancer(1)}>›</button>
      </div>}
    </div>
  );
}
