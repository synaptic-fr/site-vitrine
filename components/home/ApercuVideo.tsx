"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import s from "./home.module.css";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

export function ApercuVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [refused, setRefused] = useState(false);
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  const native = reduced || refused;

  useEffect(() => {
    // autoplay refusé par le navigateur : repli sur les commandes natives
    if (!reduced) ref.current?.play().catch(() => setRefused(true));
  }, [reduced]);

  const toggle = () => {
    const v = ref.current;
    if (v) void (v.paused ? v.play() : v.pause());
  };

  return (
    <div className={s.videoFrame}>
      <video
        ref={ref}
        className={s.video}
        muted={muted}
        loop
        playsInline
        controls={native}
        preload="metadata"
        poster="/video/synaptic-presentation-poster.jpg"
        aria-label="Présentation de Synaptic en 56 secondes"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/video/synaptic-presentation.mp4" type="video/mp4" />
      </video>
      {!native && (
        <div className={s.videoBtns}>
          <button type="button" className={s.soundBtn} onClick={toggle}>
            {playing ? "Mettre en pause" : "Lire"}
          </button>
          <button type="button" className={s.soundBtn} onClick={() => setMuted((m) => !m)}>
            {muted ? "Activer le son" : "Couper le son"}
          </button>
        </div>
      )}
    </div>
  );
}
