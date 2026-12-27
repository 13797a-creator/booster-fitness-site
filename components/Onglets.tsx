"use client";
import { useState } from "react";

export default function Onglets({ sections }: { sections: { titre: string; html: string }[] }) {
  const [actif, setActif] = useState(0);
  return (
    <div className="onglets">
      <div role="tablist" aria-label="Détails du produit">
        {sections.map((s, i) => (
          <button key={s.titre} type="button" role="tab" id={`onglet-${i}`} aria-controls={`volet-${i}`} aria-selected={actif === i} onClick={() => setActif(i)}>
            {s.titre.replace(/\s*:\s*$/, "").replace(/\s*\(.*\)$/, "")}
          </button>
        ))}
      </div>
      {sections.map((s, i) => (
        <div key={s.titre} role="tabpanel" id={`volet-${i}`} aria-labelledby={`onglet-${i}`} hidden={actif !== i} className="volet">
          <h3>{s.titre.replace(/\s*:\s*$/, "")}</h3>
          <div className="redaction" dangerouslySetInnerHTML={{ __html: s.html }} />
        </div>
      ))}
    </div>
  );
}
