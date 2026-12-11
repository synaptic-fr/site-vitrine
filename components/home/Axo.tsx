"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AXO_EVENT, type AxoState } from "./axoBus";
import s from "./Axo.module.css";

const SRC: Record<AxoState, string> = { salue: "/axo/03-salue.png", pret: "/axo/02-pret.png", ecoute: "/axo/04-ecoute.png", reflechit: "/axo/06-reflechit.png", passe: "/axo/18-passe-la-main.png", hesite: "/axo/09-hesite.png" };
const LAB: Record<AxoState, string> = { salue: "vous salue", pret: "prêt", ecoute: "vous écoute", reflechit: "réfléchit", passe: "transmet", hesite: "hésite" };

export function Axo() {
  const [axo, set] = useState<AxoState>("pret");
  useEffect(() => {
    const on = (e: Event) => set((e as CustomEvent<AxoState>).detail);
    window.addEventListener(AXO_EVENT, on);
    return () => window.removeEventListener(AXO_EVENT, on);
  }, []);
  return (
    <div className={s.axC}>
      <div role="img" aria-label={`Axo, ${LAB[axo]}`} data-axo-state={axo} className={s.axo}>
        {(Object.keys(SRC) as AxoState[]).map(k => (
          <Image key={k} src={SRC[k]} alt="" aria-hidden="true" width={300} height={263} loading="eager" sizes="170px" className={s.clip} style={{ opacity: axo === k ? 1 : 0 }} />
        ))}
      </div>
    </div>
  );
}
