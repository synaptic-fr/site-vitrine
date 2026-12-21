"use client";

import { useEffect, useRef, useState } from "react";
import s from "./home.module.css";

export function ApercuVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.controls = true;
    // autoplay refusé par le navigateur : la vidéo reste sur le poster
    else v.play().catch(() => {});
  }, []);

  return (
    <div className={s.videoFrame}>
      <video
        ref={ref}
        className={s.video}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        poster="/video/synaptic-presentation-poster.jpg"
        aria-label="Présentation de Synaptic en 56 secondes"
      >
        <source src="/video/synaptic-presentation.mp4" type="video/mp4" />
      </video>
      <button type="button" className={s.soundBtn} aria-pressed={!muted} onClick={() => setMuted((m) => !m)}>
        {muted ? "Activer le son" : "Couper le son"}
      </button>
    </div>
  );
}
