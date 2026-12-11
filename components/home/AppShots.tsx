"use client";

import Image from "next/image";
import { useState } from "react";
import { SHOTS } from "@/content/home";
import s from "./home.module.css";

export function AppShots({ intro }: { intro: React.ReactNode }) {
  const [id, setId] = useState("chat");
  const shot = SHOTS.find(t => t.id === id) ?? SHOTS[0];
  return (
    <>
      <div className={s.shotHead}>
        {intro}
        <div role="group" aria-label="Écran affiché" className={s.shotTabs}>
          {SHOTS.map(t => (
            <button key={t.id} className={s.tab} type="button" aria-pressed={t.id === shot.id} onClick={() => setId(t.id)}>{t.label}</button>
          ))}
        </div>
      </div>
      <figure className={s.shotFig}>
        <div className={s.axo2} aria-hidden="true">
          {SHOTS.map(t => (
            <Image key={t.id} src={t.axo} alt="" width={300} height={263} sizes="108px" className={s.axo2Clip} style={{ opacity: t.id === shot.id ? 1 : 0 }} />
          ))}
        </div>
        <div className={s.shotFrame}>
          <Image key={shot.id} src={shot.src} alt={shot.alt} width={2880} height={1800} sizes="(max-width: 860px) 100vw, 1184px" className={s.shotImg} />
        </div>
        <figcaption className={s.shotCap}>
          <span>{shot.title}</span>
          <span>{shot.text}</span>
        </figcaption>
      </figure>
    </>
  );
}
