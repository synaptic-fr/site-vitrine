import Link from "next/link";
import { SEO_PAGES } from "@/content/seo";
import s from "./seo.module.css";

export const Related = ({ slug }: { slug: string }) => (
  <div className={s.relBox}>
    <p className={s.relTitle}>À lire aussi</p>
    <nav className={s.rel} aria-label="Pages liées">
      {SEO_PAGES.filter((p) => p.slug !== slug).map((p) => <Link key={p.slug} href={`/${p.slug}`}>{p.label}</Link>)}
    </nav>
  </div>
);
