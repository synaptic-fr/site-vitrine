"use client";

import { useState } from "react";
import s from "./merci.module.css";

export function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Presse-papiers refusé : on sélectionne le lien pour un Ctrl+C manuel.
      (document.getElementById("partage") as HTMLInputElement | null)?.select();
    }
  };
  return (
    <div className={s.row}>
      <label htmlFor="partage" className={s.sr}>Lien de Synaptic</label>
      <input id="partage" className={s.input} readOnly value={url} />
      <button type="button" className="btn" onClick={copy}>Copier le lien</button>
      <span role="status" className={s.sr}>{copied ? "Lien copié" : ""}</span>
    </div>
  );
}
