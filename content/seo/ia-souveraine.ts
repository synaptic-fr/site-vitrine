import type { SeoPage } from "./types";

export const iaSouveraine: SeoPage = {
  slug: "ia-souveraine",
  label: "IA souveraine et RGPD",
  title: "IA souveraine et RGPD pour vos données",
  description:
    "IA souveraine et RGPD : avec Synaptic, vos documents ne quittent pas vos postes et vous choisissez le fournisseur IA qui reçoit chaque extrait.",
  h1: "IA souveraine : gardez la main sur vos données",
  lead: "Une IA souveraine, c'est une IA dont vous contrôlez les données, l'hébergement et le fournisseur. Avec Synaptic, vos documents ne quittent pas vos postes et vous choisissez à qui part chaque extrait.",
  updatedAt: "2026-12-11",
  sections: [
    {
      id: "donnees",
      h2: "Où vont vos données",
      body: [
        {
          table: {
            head: ["Étape", "Où", "Qui y accède"],
            rows: [
              ["Import d'un document", "Votre poste", "Vous"],
              ["Découpage et indexation", "Votre poste", "Vous"],
              ["Question à un agent", "Extraits envoyés au fournisseur choisi", "Le fournisseur, sous ses conditions"],
              ["Réponse et historique", "Votre poste", "Vous"],
              ["Clé API", "Trousseau du système", "Votre session"],
            ],
          },
        },
      ],
    },
    {
      id: "dpo",
      h2: "Ce que vous pouvez répondre à votre DPO",
      body: [
        {
          list: {
            items: [
              "Synaptic n'héberge aucun document de l'entreprise.",
              "Chaque envoi vers un fournisseur IA est visible : extraits, tokens, coût.",
              "Le choix du fournisseur reste le vôtre. Prenez celui dont l'hébergement et le contrat conviennent à votre politique.",
              "La clé n'apparaît ni dans un fichier, ni dans un journal.",
            ],
          },
        },
      ],
    },
    {
      id: "limites",
      h2: "Ce que Synaptic ne fait pas à votre place",
      body: [
        "Synaptic ne remplace pas votre analyse RGPD. Les extraits envoyés relèvent des conditions du fournisseur IA ; le registre des traitements et le choix de ce fournisseur restent à votre charge.",
      ],
    },
  ],
  faq: [
    {
      q: "Synaptic est-il conforme au RGPD ?",
      a: "Synaptic ne collecte pas vos documents : ils restent sur vos postes. La conformité des envois dépend du fournisseur IA que vous choisissez et du contrat que vous avez avec lui.",
    },
    {
      q: "Peut-on choisir un fournisseur européen ?",
      a: "La première version fonctionne avec votre propre clé API. Le fournisseur par défaut est Anthropic (Claude). L'adresse de l'API est modifiable, ce qui permet de passer par un relais compatible, par exemple hébergé par votre entreprise.",
    },
    {
      q: "Et sans aucun envoi externe ?",
      a: "C'est le rôle du modèle local, prévu après la première version.",
    },
  ],
};
