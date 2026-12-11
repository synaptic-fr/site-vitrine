import type { SeoPage } from "./types";

export const iaLocale: SeoPage = {
  slug: "ia-locale",
  label: "IA locale",
  title: "Une IA locale pour vos documents d'entreprise",
  description:
    "IA locale pour vos documents d'entreprise : fichiers, index et graphe restent sur vos postes, seuls les extraits utiles partent vers le fournisseur choisi.",
  h1: "Une IA locale pour vos documents d'entreprise",
  lead: "Synaptic est une application de bureau. Vos fichiers, leur index et le graphe qui les relie restent sur vos postes ; seuls les extraits utiles à une question partent vers le fournisseur IA que vous avez choisi.",
  updatedAt: "2026-12-11",
  sections: [
    {
      id: "local",
      h2: "Ce qui reste sur le poste",
      body: [
        "Une IA locale, au sens de Synaptic, c'est d'abord un savoir local : rien de vos documents n'est hébergé chez nous. Voici où vit chaque élément dans la première version.",
        {
          table: {
            head: ["Élément", "Où il vit", "Version 1"],
            rows: [
              ["Vos fichiers (PDF, Docx, Markdown)", "Sur votre poste, dans un vault", "Oui"],
              ["L'index vectoriel", "Sur votre poste", "Oui"],
              ["Le graphe des documents", "Sur votre poste", "Oui"],
              ["Votre clé API", "Dans le trousseau du système", "Oui"],
              ["Le modèle qui rédige les réponses", "Chez le fournisseur choisi, avec votre clé", "Externe"],
              ["Un modèle installé sur le poste", "Sur votre poste", "Prévu plus tard"],
            ],
          },
        },
      ],
    },
    {
      id: "sortie",
      h2: "Ce qui sort, et quand",
      body: [
        "Rien ne part tant que vous ne posez pas de question. Quand vous en posez une, Synaptic choisit les extraits utiles et les envoie au fournisseur, avec votre clé.",
        "La réponse affiche ces extraits, le nombre de tokens et le coût. Vous voyez ce qui est sorti, demande par demande.",
      ],
    },
    {
      id: "poste",
      h2: "Ce qu'il faut sur le poste",
      body: [
        "Windows ou macOS. Configuration minimale : [À COMPLÉTER]. Pas de carte graphique dédiée dans la première version, puisque le modèle reste chez le fournisseur.",
      ],
    },
  ],
  faq: [
    {
      q: "Peut-on utiliser Synaptic hors ligne ?",
      a: "Oui pour lire, écrire et parcourir le graphe. Les questions posées aux agents demandent une connexion dans la première version, le temps qu'arrive le modèle local.",
    },
    {
      q: "Quelle différence avec Ollama ou LM Studio ?",
      a: "Ces outils font tourner un modèle sur votre machine. Synaptic organise vos documents en graphe et y fait travailler des agents. Les deux se complètent : un modèle local est prévu dans une version suivante.",
    },
    {
      q: "Mes documents servent-ils à entraîner un modèle ?",
      a: "Synaptic n'entraîne aucun modèle. Pour les extraits envoyés, ce sont les conditions de votre fournisseur IA qui s'appliquent : choisissez-le selon votre politique.",
    },
  ],
};
