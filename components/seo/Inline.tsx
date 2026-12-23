import Link from "next/link";
import type { ReactNode } from "react";
import s from "./seo.module.css";

const TOKEN = /(\[À COMPLÉTER\]|\[À CONFIRMER AVEC L'ÉQUIPE\]|\*\*[^*]+\*\*|\[[^\]]+\]\(\/[^)]+\))/;
const LINK = /^\[([^\]]+)\]\((\/[^)]+)\)$/;

export function Inline({ text }: { text: string }): ReactNode {
  return text.split(TOKEN).map((part, i) => {
    const link = part.match(LINK);
    return link ? <Link key={i} href={link[2]}>{link[1]}</Link>
      : part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong>
      : part.startsWith("[") ? <span key={i} className={s.ph}>{part}</span>
      : part;
  });
}
