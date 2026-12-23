import Link from "next/link";
import s from "./seo.module.css";

export const Breadcrumb = ({ label, parent }: { label: string; parent?: { href: string; label: string } }) => (
  <p className={s.crumb}><Link href="/">Accueil</Link> / {parent && <><Link href={parent.href}>{parent.label}</Link> / </>}{label}</p>
);
