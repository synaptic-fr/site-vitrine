"use client";

import { useEffect, useRef } from "react";
import { synGraph } from "@/components/home/synGraph";

// L'inscrit rejoint le graphe, nommé d'après son adresse (gardée dans l'onglet par le formulaire) ; sinon « Vous ».
export function MerciGraph({ className }: { className: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let name = "Vous";
    try { name = sessionStorage.getItem("syn-inscrit") || "Vous"; } catch {}
    const g = synGraph(ref.current!, { seed: 7, size: 0.55, cx: 0.4, cy: 0.5, scale: 0.95, labels: false });
    const id = setTimeout(() => g.addVisitor(name), 500);
    return () => { clearTimeout(id); g.destroy(); };
  }, []);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
