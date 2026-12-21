import type { SeoPage } from "./types";

export const iaRgpd: SeoPage = {
  slug: "ia-rgpd",
  label: "IA et RGPD",
  title: "IA RGPD : conformité de l'IA en entreprise",
  description:
    "IA RGPD : base légale, minimisation, sous-traitant, transferts hors UE. Les points à vérifier avant d'utiliser l'IA, et ce que change une architecture locale.",
  h1: "IA RGPD : les points à vérifier avant d'utiliser l'IA",
  lead: "Dès qu'un outil d'IA reçoit des données personnelles, le RGPD s'applique : base légale, minimisation, encadrement du fournisseur, transferts. Cette page liste les points à vérifier et montre ce que change une architecture locale avec votre propre clé. Elle ne constitue pas un avis juridique.",
  updatedAt: "2026-12-21",
  sections: [
    {
      id: "points",
      h2: "Les points à vérifier",
      body: [
        {
          table: {
            head: ["Point", "Ce qu'il faut établir"],
            rows: [
              ["Base légale", "Fixer la base légale de chaque usage avant de traiter les données (consentement, intérêt légitime, contrat…)"],
              ["Minimisation", "N'envoyer que les données adéquates, pertinentes et limitées à ce qui est nécessaire"],
              ["Sous-traitant", "Si le fournisseur traite des données pour vous, un contrat de sous-traitance encadre son rôle"],
              ["Transferts hors UE", "Vérifier où les données sont traitées et sur quel mécanisme repose un éventuel transfert"],
              ["Information et droits", "Informer les personnes et pouvoir répondre à leurs demandes"],
              ["Registre et analyse d'impact", "Inscrire le traitement au registre ; évaluer si une analyse d'impact est nécessaire"],
            ],
          },
        },
        "La CNIL publie des recommandations sur l'IA et le RGPD, en particulier sur la base légale et la minimisation : consultez ses fiches officielles pour le détail. Le règlement européen sur l'IA (AI Act) s'ajoute au RGPD sans le remplacer.",
      ],
    },
    {
      id: "architecture",
      h2: "Ce que change une architecture locale avec votre propre clé",
      body: [
        "Synaptic garde sur votre poste les fichiers, l'index et le graphe. Seuls les extraits utiles à une question partent vers le fournisseur IA que vous avez choisi, avec votre clé.",
        {
          list: {
            items: [
              "**Minimisation** : seuls des extraits sont envoyés, jamais le corpus entier ; vous voyez lesquels, avec les tokens et le coût.",
              "**Choix du fournisseur** : vous choisissez celui dont l'hébergement et le contrat conviennent à votre politique.",
              "**Contrat** : c'est vous qui concluez le contrat avec le fournisseur, avec votre clé, sans intermédiaire de plus.",
              "**Maîtrise** : les documents ne sont hébergés nulle part chez Synaptic.",
            ],
          },
        },
      ],
    },
    {
      id: "limites",
      h2: "Ce que cela ne règle pas",
      body: [
        "Les extraits envoyés au fournisseur restent soumis à ses conditions. La base légale, l'information des personnes, le registre et le choix du fournisseur restent à votre charge. En première version, le modèle est externe ; un modèle local est prévu plus tard pour les cas où rien ne doit sortir.",
      ],
    },
  ],
  faq: [
    {
      q: "L'IA est-elle compatible avec le RGPD ?",
      a: "Oui, si vous respectez ses principes : base légale, minimisation, information des personnes, encadrement du fournisseur. L'outil seul ne suffit pas, il faut aussi un cadre d'usage.",
    },
    {
      q: "Peut-on envoyer des données personnelles à une IA ?",
      a: "Seulement si le traitement a une base légale et se limite au nécessaire, avec un fournisseur encadré par contrat. En cas de doute, n'envoyez pas la donnée ou anonymisez-la.",
    },
    {
      q: "Que change le fait d'utiliser sa propre clé API ?",
      a: "Vous choisissez le fournisseur et contractez directement avec lui. Synaptic n'héberge pas vos documents et affiche chaque extrait envoyé.",
    },
    {
      q: "Synaptic remplace-t-il l'avis de mon DPO ?",
      a: "Non. Synaptic réduit ce qui sort de vos postes, mais l'analyse de conformité reste la vôtre ; faites-la valider par votre DPO.",
    },
  ],
};
