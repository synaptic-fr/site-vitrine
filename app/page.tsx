import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata, softwareLd, faqLd, videoLd, VIDEO_LINES, jsonLd } from "@/lib/seo";
import { CONTEXTE, GOUVERNANCE, HOME_FAQ, V1 } from "@/content/home";
import { HeroGraph } from "@/components/home/HeroGraph";
import { Axo } from "@/components/home/Axo";
import { WaitlistForm } from "@/components/home/WaitlistForm";
import { ApercuVideo } from "@/components/home/ApercuVideo";
import { Sectors } from "@/components/home/Sectors";
import { EXPERTISE_SVG } from "@/components/home/expertise-svg";
import s from "@/components/home/home.module.css";

const TITLE = "Synaptic · base de connaissances et agents IA";

export const metadata: Metadata = {
  ...pageMetadata({
    title: TITLE,
    description:
      "Application de bureau pour Windows et macOS : vos documents reliés en graphe, une équipe d'agents IA, et vos fichiers qui restent sur vos postes.",
    path: "/",
  }),
  title: { absolute: TITLE },
};

function Band({ bg, tick, children }: { bg: string; tick: string; children: ReactNode }) {
  return (
    <div className={s.band} style={{ background: bg }}>
      <div className={s.tick}><span aria-hidden="true" style={{ background: tick }} /></div>
      {children}
    </div>
  );
}

const Check = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
    <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#8764A9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Home() {
  return (
    <>
      <header id="haut" className={s.haut}>
        <HeroGraph className={s.cv} />
        <div className={s.hero}>
          <div id="liste" className={s.liste}>
            <h1 className={s.h1}>Le savoir de vos équipes, relié et sous contrôle.</h1>
            <p className={s.lead}>Vos documents forment un graphe. Des agents IA y travaillent, et vos fichiers restent sur vos postes.</p>
            <WaitlistForm inputId="email" hero />
          </div>
        </div>
        <Axo />
      </header>

      <main>
        <Band bg="#FFFFFF" tick="#CC7C5E">
          <section id="apercu" className={`${s.sec} ${s.apercu}`}>
            <div className={s.shotIntro}>
              <h2 className={s.h2}>Une demande, suivie de bout en bout.</h2>
              <p className={s.p}>Synaptic en 56 secondes. Les écrans montrent une mission d&apos;ESN fictive ; les données sont des exemples.</p>
            </div>
            <ApercuVideo />
            <details className={s.transcript}>
              <summary>Texte de la vidéo</summary>
              <ul>{VIDEO_LINES.map((l) => <li key={l}>{l}</li>)}</ul>
            </details>
          </section>
        </Band>

        <Band bg="#F9F9F8" tick="#597992">
          <section id="gouvernance" className={s.sec}>
            <div className={s.two}>
              <div>
                <h2 className={s.h2}>Vous savez ce qui reste et ce qui sort.</h2>
                <p className={`${s.p} ${s.gouvLead}`}>Chaque réponse montre le contexte qu&apos;elle a utilisé. Rien ne part sans laisser de trace à l&apos;écran.</p>
                <ul className={s.gl}>
                  {GOUVERNANCE.map(([k, v]) => <li key={k}><span>{k}</span><span>{v}</span></li>)}
                </ul>
              </div>
              <figure className={s.card}>
                <figcaption className={s.cardCap}>
                  <span className={s.who}><span aria-hidden="true" />Product Owner répond</span>
                  <span className={s.tag}>exemple</span>
                </figcaption>
                <p className={s.q}>« Quels risques avions-nous relevés sur la dernière migration de données ? »</p>
                <p className={s.a}>Trois risques revenaient : la reprise des historiques, les doublons clients et la fenêtre d&apos;arrêt trop courte. Le retour d&apos;expérience recommande une répétition à blanc.</p>
                <p className={s.ctxTitle}>Contexte utilisé</p>
                <ul className={s.ctx}>
                  {CONTEXTE.map(([f, ref]) => <li key={f}><span>{f}</span><span>{ref}</span></li>)}
                </ul>
                <div className={s.meta}><span>3 extraits envoyés</span><span>2 140 tokens</span><span>0,012 €</span></div>
              </figure>
            </div>
          </section>
        </Band>

        <Band bg="#FFFFFF" tick="#61998B">
          <section id="expertise" className={s.sec}>
            <div className={`${s.two} ${s.rev}`}>
              <div dangerouslySetInnerHTML={{ __html: EXPERTISE_SVG }} />
              <div>
                <h2 className={s.h2}>L&apos;expertise reste quand les gens partent.</h2>
                <p className={`${s.p} ${s.expertP}`}>Synaptic relie les documents qui parlent de la même chose, d&apos;un projet à l&apos;autre. Un savoir dispersé dans dix dossiers devient un nœud qu&apos;on peut interroger.</p>
                <p className={s.p}>Un nouvel arrivant pose sa question au graphe et repart avec les bons documents, et les noms de ceux qui les ont écrits.</p>
              </div>
            </div>
          </section>
        </Band>

        <Band bg="#F9F9F8" tick="#C99D47">
          <section id="secteurs" className={s.sec}>
            <h2 className={`${s.h2} ${s.sectorsH2}`}>Une équipe d&apos;agents réglée sur votre métier.</h2>
            <p className={`${s.p} ${s.sectorsP}`}>Cinq rôles se passent le relais sur chaque demande. Leurs consignes s&apos;adaptent à votre secteur. Voici des exemples de réglage.</p>
            <Sectors />
          </section>
        </Band>

        <Band bg="#FFFFFF" tick="#8764A9">
          <section id="version" className={s.sec}>
            <div className={`${s.two} ${s.start}`}>
              <div>
                <h2 className={s.h2}>Ce que contient la première version.</h2>
                <p className={`${s.p} ${s.versionP}`}>Nous préférons annoncer peu et livrer ce qui est annoncé. Voici le périmètre de la version 1.</p>
                <p className={s.later}>Plus tard</p>
                <p className={s.laterP}>Un modèle local, pour travailler sans fournisseur IA externe.</p>
              </div>
              <ul className={s.v1}>
                {V1.map(t => <li key={t}><Check /><span>{t}</span></li>)}
              </ul>
            </div>
          </section>
        </Band>

        <Band bg="#F0EEEA" tick="#597992">
          <section id="questions" className={`${s.sec} ${s.questions}`}>
            <h2 className={`${s.h2} ${s.qH2}`}>Ce qu&apos;on nous demande avant un pilote.</h2>
            <dl className={s.dl}>
              {HOME_FAQ.map(({ q, a }) => <div key={q} className={s.qa}><dt>{q}</dt><dd>{a}</dd></div>)}
            </dl>
          </section>
        </Band>

        <Band bg="#FFFFFF" tick="#CC7C5E">
          <section className={`${s.sec} ${s.cta}`}>
            <div className={`${s.two} ${s.end}`}>
              <div>
                <h2 className={`${s.h2} ${s.ctaH2}`}>Essayez-le sur vos propres documents.</h2>
                <p className={s.p}>Nous écrirons d&apos;abord aux équipes inscrites, avec la date d&apos;ouverture et les conditions de licence.</p>
              </div>
              <WaitlistForm inputId="email2" />
            </div>
          </section>
        </Band>
      </main>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(softwareLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqLd(HOME_FAQ)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(videoLd()) }} />
    </>
  );
}
