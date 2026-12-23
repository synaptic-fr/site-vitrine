import Link from "next/link";
import { Logo } from "./Logo";
import s from "./Header.module.css";

const NAV = [
  ["/#apercu", "Aperçu"],
  ["/#questions", "Vos questions"],
  ["/#gouvernance", "Gouvernance"],
  ["/#secteurs", "Par secteur"],
  ["/blog", "Blog"],
] as const;

// Barre collante : le hero remonte dessous via margin-top:-73px.
export function Header() {
  return (
    <div className={s.top}>
      <div className={s.bar}>
        <Logo href="/#haut" className={s.logo} />
        <nav className={s.nav} aria-label="Sections">
          {NAV.map(([href, label]) => (
            <Link key={href} className="nl" href={href}>{label}</Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
