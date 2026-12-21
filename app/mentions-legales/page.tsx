import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Toc } from "@/components/seo/Toc";
import seo from "@/components/seo/seo.module.css";
import s from "./mentions.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales et confidentialité",
  description:
    "Éditeur, hébergement, données de la liste d'attente, vos droits et fonctionnement de l'application : mentions légales et confidentialité de Synaptic.",
  path: "/mentions-legales",
  sharedImage: true,
});

const CONTACT = "bonjour@synaptic-ia.com";

const TOC = [
  { id: "editeur", h2: "Éditeur du site" },
  { id: "hebergement", h2: "Hébergement" },
  { id: "propriete", h2: "Propriété intellectuelle" },
  { id: "responsabilite", h2: "Responsabilité" },
  { id: "confidentialite", h2: "Données de la liste d'attente" },
  { id: "droits", h2: "Vos droits" },
  { id: "cookies", h2: "Cookies" },
  { id: "application", h2: "L'application et vos documents" },
  { id: "droit", h2: "Droit applicable" },
];

const Mail = () => <a href={`mailto:${CONTACT}`}>{CONTACT}</a>;

export default function Mentions() {
  return (
    <main className={seo.main}>
      <h1 className={seo.h1} style={{ marginBottom: 12 }}>Mentions légales et confidentialité</h1>
      <p className={s.intro}>Dernière mise à jour : 21 décembre 2026.</p>
      <div className={seo.lay}>
        <Toc items={TOC} />
        <div>
          <section id="editeur" className={seo.blk}>
            <h2>Éditeur du site</h2>
            <p>Le site synaptic-ia.com présente Synaptic, un projet étudiant porté sans structure juridique par Lucien Werquin, Alexis Lamonnier et Raji Rahoui.</p>
            <p>Directeur de la publication : Lucien Werquin. Contact : <Mail />.</p>
            <p>Les éditeurs sont des personnes physiques non professionnelles. Comme le permet l&apos;article 6, III, 2 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l&apos;économie numérique, leurs coordonnées personnelles ne sont pas publiées : elles sont connues de l&apos;hébergeur.</p>
          </section>
          <section id="hebergement" className={seo.blk}>
            <h2>Hébergement</h2>
            <p>Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis (vercel.com).</p>
          </section>
          <section id="propriete" className={seo.blk}>
            <h2>Propriété intellectuelle</h2>
            <p>Les textes, illustrations, captures, le logo et le personnage d&apos;Axo sont la propriété des éditeurs. Toute reproduction ou adaptation, totale ou partielle, demande leur accord écrit préalable.</p>
            <p>Les marques citées, comme celles d&apos;outils concurrents, appartiennent à leurs propriétaires et ne servent qu&apos;à la comparaison.</p>
          </section>
          <section id="responsabilite" className={seo.blk}>
            <h2>Responsabilité</h2>
            <p>Synaptic est en préparation : les fonctions décrites peuvent évoluer avant l&apos;ouverture. Les informations du site sont données à titre indicatif et mises à jour avec soin, sans garantie d&apos;exhaustivité.</p>
            <p>Les comparaisons avec d&apos;autres outils reflètent leurs pages publiques à la date de rédaction. Les liens vers des sites tiers n&apos;engagent pas la responsabilité des éditeurs.</p>
          </section>
          <section id="confidentialite" className={seo.blk}>
            <h2>Données de la liste d&apos;attente</h2>
            <p>Les éditeurs sont responsables du traitement. Nous ne collectons que votre adresse e-mail professionnelle, sur la base de votre consentement, donné en cochant la case du formulaire puis en confirmant votre adresse.</p>
            <p>Elle sert uniquement à vous écrire au sujet de l&apos;ouverture de Synaptic. Elle n&apos;est ni vendue ni louée.</p>
            <p>Elle est conservée jusqu&apos;à votre désinscription, et au plus trois ans après notre dernier échange.</p>
            <p>Prestataire d&apos;envoi : Brevo SAS, 9-17 rue Salneuve, 75017 Paris, RCS Paris 498 019 298. Votre adresse est stockée chez lui. Elle transite aussi par l&apos;hébergeur du site au moment de l&apos;inscription.</p>
          </section>
          <section id="droits" className={seo.blk}>
            <h2>Vos droits</h2>
            <p>Vous pouvez à tout moment accéder à votre adresse, la corriger, la faire supprimer, retirer votre consentement ou vous opposer à son usage. Chaque e-mail contient un lien de désinscription.</p>
            <p>Pour toute demande : <Mail />. Si notre réponse ne vous satisfait pas, vous pouvez saisir la CNIL (cnil.fr).</p>
          </section>
          <section id="cookies" className={seo.blk}>
            <h2>Cookies</h2>
            <p>Le site ne dépose aucun cookie de mesure d&apos;audience ni de publicité, et n&apos;intègre aucun traceur tiers. Aucun bandeau de consentement n&apos;est donc nécessaire.</p>
          </section>
          <section id="application" className={seo.blk}>
            <h2>L&apos;application et vos documents</h2>
            <p>L&apos;application Synaptic s&apos;installe sur vos postes. Vos fichiers, leur index et le graphe y restent. Votre clé API est rangée dans le trousseau du système.</p>
            <p>Lors d&apos;une demande, seuls les extraits utiles sont envoyés au fournisseur IA que vous avez choisi, avec votre clé. Ses propres conditions s&apos;appliquent à ces extraits.</p>
          </section>
          <section id="droit" className={`${seo.blk} ${s.last}`}>
            <h2>Droit applicable</h2>
            <p>Ces mentions sont régies par le droit français. En cas de litige, et à défaut d&apos;accord amiable, les tribunaux français sont compétents.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
