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

const TOC = [
  { id: "editeur", h2: "Éditeur du site" },
  { id: "hebergement", h2: "Hébergement" },
  { id: "confidentialite", h2: "Données de la liste d'attente" },
  { id: "droits", h2: "Vos droits" },
  { id: "application", h2: "L'application et vos documents" },
];

const Ph = ({ children }: { children: string }) => <span className={seo.ph}>{children}</span>;

export default function Mentions() {
  return (
    <main className={seo.main}>
      <h1 className={seo.h1} style={{ marginBottom: 12 }}>Mentions légales et confidentialité</h1>
      <p className={s.intro}>Les champs <Ph>[À COMPLÉTER]</Ph> attendent les informations officielles du projet.</p>
      <div className={seo.lay}>
        <Toc items={TOC} />
        <div>
          <section id="editeur" className={seo.blk}>
            <h2>Éditeur du site</h2>
            <p>Synaptic est un projet porté par Lucien Werquin, Alexis Lamonnier et Raji Rahoui. Statut juridique : <Ph>[À COMPLÉTER]</Ph>. Contact : <Ph>[ADRESSE DE CONTACT]</Ph>.</p>
          </section>
          <section id="hebergement" className={seo.blk}>
            <h2>Hébergement</h2>
            <p>Hébergeur du site vitrine : <Ph>[NOM ET ADRESSE DE L&apos;HÉBERGEUR]</Ph>.</p>
          </section>
          <section id="confidentialite" className={seo.blk}>
            <h2>Données de la liste d&apos;attente</h2>
            <p>Nous ne collectons que votre adresse e-mail professionnelle, avec votre accord explicite. Elle sert uniquement à vous écrire au sujet de l&apos;ouverture de Synaptic.</p>
            <p>Elle n&apos;est ni vendue ni partagée. Durée de conservation : <Ph>[À COMPLÉTER]</Ph>. Prestataire d&apos;envoi : <Ph>[À COMPLÉTER]</Ph>.</p>
          </section>
          <section id="droits" className={seo.blk}>
            <h2>Vos droits</h2>
            <p>Vous pouvez à tout moment consulter, corriger ou supprimer votre adresse. Chaque e-mail contient un lien de désinscription. Pour toute demande : <Ph>[ADRESSE DE CONTACT]</Ph>.</p>
          </section>
          <section id="application" className={`${seo.blk} ${s.last}`}>
            <h2>L&apos;application et vos documents</h2>
            <p>L&apos;application Synaptic s&apos;installe sur vos postes. Vos fichiers, leur index et le graphe y restent. Votre clé API est rangée dans le trousseau du système.</p>
            <p>Lors d&apos;une demande, seuls les extraits utiles sont envoyés au fournisseur IA que vous avez choisi, avec votre clé. Ses propres conditions s&apos;appliquent à ces extraits.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
