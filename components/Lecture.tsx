"use client";
import { useEffect, useState } from "react";

/** Barre de progression de lecture. */
export default function Lecture() {
  const [v, setV] = useState(0);
  useEffect(() => {
    const maj = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setV(max > 0 ? Math.min(1, scrollY / max) : 0);
    };
    maj();
    addEventListener("scroll", maj, { passive: true });
    return () => removeEventListener("scroll", maj);
  }, []);
  return <div className="lecture" aria-hidden="true" style={{ transform: `scaleX(${v})` }} />;
}
