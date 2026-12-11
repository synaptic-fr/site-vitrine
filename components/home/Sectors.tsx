"use client";

import { useState } from "react";
import { ROLES, SECTORS } from "@/content/home";
import s from "./home.module.css";

export function Sectors() {
  const [id, setId] = useState("esn");
  const sec = SECTORS.find(x => x.id === id) ?? SECTORS[0];
  return (
    <>
      <div role="group" aria-label="Choisir un secteur" className={s.sectorTabs}>
        {SECTORS.map(x => (
          <button key={x.id} className={s.tab} type="button" aria-pressed={x.id === sec.id} onClick={() => setId(x.id)}>{x.label}</button>
        ))}
      </div>
      <p className={s.ask}>Demande type : <span>{sec.ask}</span></p>
      <div aria-live="polite">
        {ROLES.map(([role, c], i) => (
          <div key={role} className={s.ag}>
            <span className={s.role}><span aria-hidden="true" className={s.dot} style={{ background: c }} />{role}</span>
            <span className={s.task}>{sec.tasks[i]}</span>
          </div>
        ))}
      </div>
    </>
  );
}
