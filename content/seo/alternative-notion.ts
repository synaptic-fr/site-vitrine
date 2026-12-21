import type { SeoPage } from "./types";

export const alternativeNotion: SeoPage = {
  slug: "alternative-notion",
  label: "Alternative à Notion",
  title: "Alternative à Notion : notes Markdown locales",
  description:
    "Alternative à Notion : Synaptic range vos notes en fichiers Markdown sur votre poste, avec un graphe et des agents IA. Comparatif honnête, open source compris.",
  h1: "Une alternative à Notion en fichiers Markdown",
  lead: "Notion est un espace de travail en ligne où les pages vivent dans le service. Synaptic range vos notes en fichiers Markdown sur votre poste, les relie dans un graphe et y fait travailler des agents IA.",
  updatedAt: "2026-12-21",
  sections: [
    {
      id: "comparatif",
      h2: "Notion et Synaptic côte à côte",
      body: [
        { note: "Comparatif établi le 21 décembre 2026, d'après le site de Notion. Tarifs et offres peuvent changer." },
        {
          table: {
            head: ["Critère", "Notion", "Synaptic"],
            rows: [
              ["Où vivent vos pages", "Dans le service en ligne de Notion", "Fichiers Markdown sur votre poste"],
              ["Sortie de vos données", "Export en Markdown et CSV, HTML ou PDF", "Déjà des fichiers Markdown, lisibles partout"],
              ["Tarif", "Gratuit, puis 9,50 € (Plus) ou 19,50 € (Business) par utilisateur et par mois en facturation mensuelle", "Non annoncé"],
              ["IA", "Notion AI : essai limité en Free et Plus, crédits mensuels par utilisateur en Business", "Votre clé API, coût affiché par demande"],
              ["Liens entre pages", "Liens et bases de données", "Graphe en 2D et en 3D"],
              ["Agents", "Agents personnalisés de Notion", "Cinq rôles qui se passent le relais"],
              ["Disponibilité", "Disponible", "En préparation, liste d'attente"],
            ],
          },
        },
      ],
    },
    {
      id: "notion",
      h2: "Là où Notion est meilleur",
      body: [
        "Notion est disponible aujourd'hui et sert à bien plus que prendre des notes : bases de données, pages partagées, formulaires, publication de pages. Si votre équipe cherche un outil collaboratif prêt à l'emploi, Synaptic n'en est pas un.",
        "Synaptic cible un autre besoin : retrouver et interroger le savoir contenu dans vos documents, en gardant vos fichiers chez vous.",
      ],
    },
    {
      id: "open-source",
      h2: "Et si vous cherchez une alternative open source ?",
      body: [
        "Synaptic n'est pas présenté comme open source : ce choix n'est pas arrêté. Si l'open source est un critère, d'autres outils existent. D'après leurs dépôts publics :",
        {
          list: {
            items: [
              "**AFFiNE** : édition communautaire sous licence MIT, auto-hébergeable, conçue pour garder les données sur votre disque.",
              "**AppFlowy** : licence AGPL-3.0, auto-hébergeable.",
              "**Logseq** : licence AGPL-3.0, notes au format Markdown ou Org-mode.",
            ],
          },
        },
        "Obsidian, souvent cité dans la même catégorie, n'est pas open source, même si ses notes sont des fichiers Markdown.",
      ],
    },
  ],
  faq: [
    {
      q: "Quelle est la meilleure alternative à Notion ?",
      a: "Cela dépend de votre priorité. Pour garder vos notes en fichiers sur votre poste et les interroger avec des agents IA, Synaptic ; pour une suite collaborative en ligne, Notion reste très complet.",
    },
    {
      q: "Existe-t-il une alternative à Notion open source ?",
      a: "Oui : AFFiNE, AppFlowy et Logseq le sont. Synaptic n'est pas annoncé comme open source, ce point n'est pas décidé.",
    },
    {
      q: "Peut-on importer ses pages Notion dans Synaptic ?",
      a: "Notion exporte en Markdown, et Synaptic lit des fichiers Markdown. Il suffit d'exporter vos pages et de placer les fichiers dans le vault. La première version ne prévoit pas d'import dédié.",
    },
    {
      q: "Synaptic remplace-t-il Notion ?",
      a: "Pas pour tout. Il ne remplace ni les bases de données ni la collaboration en temps réel de Notion ; il remplace le fait de chercher à la main dans vos documents.",
    },
  ],
};
