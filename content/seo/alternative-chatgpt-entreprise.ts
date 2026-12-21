import type { SeoPage } from "./types";

export const alternativeChatgpt: SeoPage = {
  slug: "alternative-chatgpt-entreprise",
  label: "Alternative à ChatGPT Entreprise",
  title: "Alternative à ChatGPT Entreprise, sur vos postes",
  description:
    "Alternative à ChatGPT Entreprise : Synaptic garde vos documents sur vos postes, utilise votre propre clé API et affiche le coût de chaque demande.",
  h1: "Une alternative à ChatGPT Entreprise",
  lead: "ChatGPT Entreprise est un service en ligne, facturé par utilisateur. Synaptic est une application de bureau qui garde vos documents sur vos postes et utilise votre propre clé API.",
  updatedAt: "2026-12-11",
  sections: [
    {
      id: "comparatif",
      h2: "Les deux approches côte à côte",
      body: [
        { note: "Comparatif établi le 11 décembre 2026, d'après les pages publiques d'OpenAI." },
        {
          table: {
            head: ["Critère", "ChatGPT Entreprise", "Synaptic"],
            rows: [
              ["Où sont vos documents", "Chez OpenAI, ou lus par ses connecteurs", "Sur vos postes"],
              ["Facturation de l'IA", "Abonnement par utilisateur", "Votre clé API, coût affiché par demande"],
              ["Modèle", "Ceux d'OpenAI", "Celui du fournisseur que vous choisissez"],
              ["Liens entre documents", "Non affichés", "Un graphe en 2D et en 3D"],
              ["Agents", "Un assistant, des GPT personnalisés", "Cinq rôles qui se passent le relais"],
              ["Format de vos notes", "Dans l'outil", "Fichiers Markdown, lisibles partout"],
            ],
          },
        },
      ],
    },
    {
      id: "choisir",
      h2: "Quand préférer l'un ou l'autre",
      body: [
        "Prenez ChatGPT Entreprise si vous voulez un service géré, sans installation, et que l'hébergement chez OpenAI convient à votre politique.",
        "Prenez Synaptic si vos documents doivent rester sur vos postes, si vous voulez voir le coût de chaque demande, ou si vous voulez relier vos documents entre eux.",
      ],
    },
    {
      id: "cout",
      h2: "Le coût",
      body: [
        "Avec Synaptic, vous payez l'IA au fournisseur, à l'usage, sans marge de notre part. Chaque réponse affiche ses tokens et son coût. Le prix de la licence n'est pas encore fixé : les inscrits le recevront avant l'ouverture.",
      ],
    },
  ],
  faq: [
    {
      q: "Peut-on utiliser les deux ?",
      a: "Oui. Rien n'empêche une équipe de garder ChatGPT pour la rédaction courante et Synaptic pour interroger ses propres documents.",
    },
    {
      q: "Faut-il un compte OpenAI ?",
      a: "Seulement si vous choisissez OpenAI comme fournisseur. Synaptic fonctionne avec la clé du fournisseur que vous retenez.",
    },
    {
      q: "Synaptic remplace-t-il ChatGPT ?",
      a: "Pas pour tout. Synaptic est fait pour travailler sur le savoir de vos équipes, pas pour remplacer un assistant généraliste.",
    },
  ],
};
