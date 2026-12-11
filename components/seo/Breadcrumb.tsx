import Link from "next/link";
import s from "./seo.module.css";

export const Breadcrumb = ({ label }: { label: string }) => (
  <p className={s.crumb}><Link href="/">Accueil</Link> / {label}</p>
);
