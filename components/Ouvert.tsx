"use client";
import { useEffect, useState } from "react";

/** Horaires du téléphone fixe et de la boutique : lundi à samedi, 9 h – 19 h (Dakar = UTC). */
export default function Ouvert() {
  const [etat, setEtat] = useState<boolean | null>(null);
  useEffect(() => {
    const d = new Date();
    setEtat(d.getUTCDay() !== 0 && d.getUTCHours() >= 9 && d.getUTCHours() < 19);
  }, []);
  if (etat === null) return <p className="etat">Lundi – samedi</p>;
  return <p className={`etat ${etat ? "oui" : "non"}`}>{etat ? "Ouvert en ce moment" : "Fermé en ce moment"}</p>;
}
