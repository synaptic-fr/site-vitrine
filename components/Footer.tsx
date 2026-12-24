import Link from "next/link";
import { publishedArticles } from "@/content/blog";
import { SEO_GROUPS } from "@/content/seo";
import { SITE } from "@/lib/site";
import { Logo } from "./Logo";
import { FooterGraph } from "./FooterGraph";
import s from "./Footer.module.css";

const PRODUIT = [
  ["/#apercu", "Aperçu"], ["/#version", "Première version"], ["/#secteurs", "Par secteur"],
  ["/#gouvernance", "Gouvernance"], ["/#questions", "Vos questions"], ["/mentions-legales", "Confidentialité"],
];

// Plan du site : chaque page est à un clic de toutes les autres.
export function Footer() {
  const cols: [string, string[][]][] = [
    ["Produit", PRODUIT],
    ...SEO_GROUPS.map((g): [string, string[][]] => [g.title, g.pages.map((p) => [`/${p.slug}`, p.label])]),
    ["Blog", [...publishedArticles().slice(0, 3).map((a) => [`/blog/${a.slug}`, a.label]), ["/blog", "Tous les articles"]]],
  ];
  return (
    <footer className={s.footer}>
      <div className={s.foot}>
        <div className={s.top}>
          <FooterGraph />
          <div className={s.brand}>
            <Logo href="/#haut" className={s.logo} />
            <p>Le savoir de vos équipes, relié et sous contrôle. Application de bureau en préparation, pour Windows et macOS.</p>
            <Link className="fbtn" href="/#liste">Rejoindre la liste d&apos;attente</Link>
          </div>
        </div>
        <nav aria-label="Plan du site" className={s.cols}>
          {cols.map(([title, links]) => (
            <div key={title} className={s.col}>
              <p>{title}</p>
              <ul>
                {links.map(([href, label]) => (
                  <li key={href}><Link className="fl" href={href}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className={s.legal}>
          <span>© 2026 Synaptic</span>
          <a className="fl" href={SITE.linkedin}>LinkedIn</a>
          <Link className="fl" href="/mentions-legales">Mentions légales</Link>
        </div>
      </div>
    </footer>
  );
}
