import type { ReactNode } from "react";
import s from "./seo.module.css";

const TOKEN = /(\[À COMPLÉTER\]|\[À CONFIRMER AVEC L'ÉQUIPE\]|\*\*[^*]+\*\*)/;

export function Inline({ text }: { text: string }): ReactNode {
  return text.split(TOKEN).map((part, i) =>
    part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong>
    : part.startsWith("[") ? <span key={i} className={s.ph}>{part}</span>
    : part,
  );
}
