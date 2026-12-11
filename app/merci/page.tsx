import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { CopyLink } from "./CopyLink";
import { MerciGraph } from "./MerciGraph";
import s from "./merci.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Merci, votre inscription est prise en compte",
  description:
    "Votre inscription à la liste d'attente de Synaptic est enregistrée. Voici ce qui va se passer, sans surprise : confirmation, ouverture, désinscription.",
  path: "/merci",
  noindex: true,
  sharedImage: true,
});

const STEPS = [
  ["Avant l'ouverture", "Nous écrivons d'abord aux équipes inscrites, avec la date d'ouverture et les conditions de licence."],
  ["À tout moment", "Chaque e-mail contient un lien de désinscription. Votre adresse sert à cette liste et à rien d'autre."],
];

export default async function Merci({ searchParams }: { searchParams: Promise<{ confirme?: string }> }) {
  const confirmed = (await searchParams).confirme === "1";
  return (
    <main className={s.main}>
      <div className={s.col}>
        <div className={s.hd}>
          <h1 className={s.h1}>{confirmed ? "Votre adresse est confirmée." : "C'est noté. Vous êtes sur la liste."}</h1>
        </div>
        <p className={s.intro}>Merci de votre intérêt pour Synaptic. Voici ce qui va se passer, sans surprise.</p>
        <MerciGraph className={s.graph} />

        <div className={s.wrap}>
          <Image src="/axo/03-salue.png" alt="" aria-hidden="true" width={300} height={263} sizes="124px" className={s.axo} />
          <ul className={s.steps}>
            <li className={s.step}>
              <b>{confirmed ? "C'est fait" : "Dans quelques minutes"}</b>
              <span>
                {confirmed
                  ? "Votre adresse est confirmée. Vous recevrez bientôt des nouvelles de l'équipe."
                  : "Un e-mail vous demande de confirmer votre adresse. Sans ce clic, nous ne vous écrirons pas."}
              </span>
            </li>
            {STEPS.map(([t, d]) => (
              <li key={t} className={s.step}><b>{t}</b><span>{d}</span></li>
            ))}
          </ul>
        </div>

        <section className={s.share} aria-labelledby="partage-titre">
          <h2 id="partage-titre">Partagez Synaptic avec un collègue</h2>
          <p>Un collègue ou une autre équipe pourrait être intéressé : voici le lien vers le site.</p>
          <CopyLink url={siteUrl()} />
        </section>

        <div className={s.links}>
          <Link className="btn" href="/#secteurs">Voir les agents par secteur</Link>
          <Link className="nl ul" href="/#gouvernance" style={{ padding: "12px 0" }}>Relire la gouvernance des documents</Link>
        </div>
      </div>
    </main>
  );
}
