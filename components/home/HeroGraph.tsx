"use client";

import { useEffect, useRef } from "react";
import { synGraph } from "./synGraph";

// La largeur peut changer après le chargement (rotation, fenêtre) : on reconstruit le graphe au passage du seuil.
export function HeroGraph({ className }: { className: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const mq = window.matchMedia("(max-width: 859px)");
    let g: { destroy: () => void } | null = null;
    const build = () => {
      g?.destroy();
      g = synGraph(el, mq.matches ? { seed: 7, size: 0.55, cx: 0.5, cy: 0.5, scale: 1.0, labels: false } : { seed: 7, size: 1, cx: 0.68, cy: 0.5, scale: 1.02 });
    };
    build();
    mq.addEventListener("change", build);
    return () => { mq.removeEventListener("change", build); g?.destroy(); };
  }, []);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
