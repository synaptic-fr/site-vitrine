import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import s from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: false },
};

const LINKS = [
  ["Les questions avant un pilote", "/#questions"],
  ["La gouvernance des documents", "/#gouvernance"],
  ["Les agents par secteur", "/#secteurs"],
];

export default function NotFound() {
  return (
    <main className={s.main}>
      <div className={s.two}>
        <div>
          <p className={s.code}>Erreur 404</p>
          <h1 className={s.h1}>Ce lien ne mène à aucune page.</h1>
          <p className={s.lead}>L&apos;adresse a peut-être changé, ou la page n&apos;existe plus. Voici les pages qui, elles, sont bien reliées.</p>
          <nav aria-label="Pages du site" className={s.list}>
            {LINKS.map(([t, href]) => (
              <Link key={href} className={s.go} href={href}>
                {t}
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
              </Link>
            ))}
          </nav>
          <Link className="btn" href="/">Retour à l&apos;accueil</Link>
        </div>
        <div className={s.art}>
          <svg viewBox="0 0 520 380" role="img" aria-label="Un graphe dont un lien pointe vers une page absente">
            <g stroke="#1C1917" strokeOpacity=".22" strokeWidth="1" fill="none">
              <path d="M150 190L70 100M150 190L60 270M150 190L250 120M250 120L330 60M250 120L200 40M150 190L230 300M230 300L170 350" />
            </g>
            <path d="M250 120L420 210" stroke="#CC7C5E" strokeWidth="1.6" strokeDasharray="5 6" fill="none" />
            <circle cx="430" cy="216" r="20" fill="none" stroke="#CC7C5E" strokeWidth="1.6" strokeDasharray="4 5" />
            <circle cx="150" cy="190" r="10" fill="#CC7C5E" /><circle cx="250" cy="120" r="8" fill="#8F8984" />
            <g fill="#B8B2AD"><circle cx="70" cy="100" r="4.5" /><circle cx="60" cy="270" r="4.5" /><circle cx="330" cy="60" r="4" /><circle cx="200" cy="40" r="4" /><circle cx="170" cy="350" r="4" /></g>
            <circle cx="230" cy="300" r="6" fill="#CC7C5E" />
            <text x="452" y="166" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="13" fill="#57514c" stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke">[[page absente]]</text>
          </svg>
          <Image src="/axo/28-ne-trouve-pas.png" alt="" aria-hidden="true" width={300} height={263} sizes="120px" className={s.axo} />
          <div aria-hidden="true" className={s.rule} />
        </div>
      </div>
    </main>
  );
}
