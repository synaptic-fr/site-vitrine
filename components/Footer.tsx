import Link from "next/link";
import { Logo } from "./Logo";
import { FooterGraph } from "./FooterGraph";
import s from "./Footer.module.css";

const COLS = [
  ["Le produit", [["/#apercu", "Aperçu"], ["/#version", "Première version"], ["/#secteurs", "Par secteur"]]],
  ["La confiance", [["/#gouvernance", "Gouvernance"], ["/#questions", "Vos questions"], ["/mentions-legales", "Confidentialité"]]],
] as const;

const RESSOURCES = [
  ["/ia-locale", "IA locale"],
  ["/ia-souveraine", "IA souveraine"],
  ["/alternative-chatgpt-entreprise", "Alternative à ChatGPT"],
  ["/base-de-connaissances", "Base de connaissances"],
  ["/agents-ia", "Agents IA"],
] as const;

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.foot}>
        <FooterGraph />
        <div className={s.top}>
          <div className={s.brand}>
            <Logo href="/#haut" className={s.logo} />
            <p>Le savoir de vos équipes, relié et sous contrôle. Application de bureau en préparation, pour Windows et macOS.</p>
            <Link className="fbtn" href="/#liste">Rejoindre la liste d&apos;attente</Link>
          </div>
          <nav aria-label="Pied de page" className={s.cols}>
            {COLS.map(([title, links]) => (
              <div key={title} className={s.col}>
                <p>{title}</p>
                <ul>
                  {links.map(([href, label]) => (
                    <li key={href + label}><Link className="fl" href={href}>{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className={s.res}>
          <p>Ressources</p>
          <ul>
            {RESSOURCES.map(([href, label]) => (
              <li key={href}><Link className="fl" href={href}>{label}</Link></li>
            ))}
          </ul>
        </div>
        <div className={s.legal}>
          <span>© 2026 Synaptic</span>
          <Link className="fl" href="/mentions-legales">Mentions légales</Link>
        </div>
      </div>
    </footer>
  );
}
