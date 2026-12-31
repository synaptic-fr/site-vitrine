import type { Article } from "./types";

export const alternativeNotionOpenSource: Article = {
  slug: "alternative-notion-open-source",
  keyword: "alternative Notion open source",
  label: "Alternative à Notion open source",
  title: "Alternative Notion open source : que choisir ?",
  description:
    "Alternative Notion open source : Docmost, AFFiNE, AppFlowy et Outline comparés sur la licence réelle, l'hébergement et ce que l'édition gratuite ne fait pas.",
  h1: "Alternative Notion open source : laquelle installer",
  lead: "Pour un wiki d'équipe sur votre serveur, prenez Docmost : son cœur est sous licence AGPL-3.0, mais les bases de données sont payantes. AFFiNE va mieux à qui veut des pages et un tableau blanc. Méfiez-vous des étiquettes : la partie serveur d'AppFlowy n'est plus ouverte, et Outline ne l'est pas non plus au sens strict.",
  publishedAt: "2027-01-09",
  updatedAt: "2027-01-09",
  checkedAt: "2026-12-31",
  page: "alternative-notion",
  sections: [
    {
      id: "comparatif",
      h2: "Ce que disent les licences",
      body: [
        "Nous avons lu les dépôts et les fichiers de licence le 31 décembre 2026. Pour une équipe, c'est la licence du serveur qui compte, puisque c'est lui qui garde les pages communes.",
        {
          table: {
            head: ["Outil", "Application", "Serveur à héberger soi-même", "Limite à connaître"],
            rows: [
              ["Docmost", "AGPL-3.0", "AGPL-3.0, modules d'entreprise à part", "Bases, tableaux kanban et connexion unique réservés aux éditions payantes"],
              ["AFFiNE", "Éditeur sous MIT", "Licence distincte selon les composants", "Relire les conditions de la version installée avant un usage en production"],
              ["AppFlowy", "AGPL-3.0", "Code fermé dans la version maintenue", "Niveau gratuit : un utilisateur et trois invités"],
              ["Outline", "BSL 1.1", "BSL 1.1", "Usage interne permis, mais licence non open source"],
            ],
          },
        },
      ],
    },
    {
      id: "docmost",
      h2: "Docmost, le plus lisible pour un wiki",
      body: [
        "L'édition communautaire comprend l'écriture à plusieurs, les espaces, les groupes, l'historique et les commentaires. Elle importe directement un export de Notion, ce qui évite une conversion.",
        "Il faut passer à l'édition Business pour les bases de données, la double authentification, la connexion unique et l'import de Docx ou de PDF. Elle est affichée à 6 $ par personne et par mois en facturation annuelle, pour dix personnes au minimum. Si votre Notion est surtout fait de bases, comptez ce prix dès le départ.",
      ],
    },
    {
      id: "affine",
      h2: "AFFiNE, pour écrire et dessiner au même endroit",
      body: [
        "AFFiNE réunit des documents, un tableau blanc et des bases à plusieurs vues. L'application garde les données sur votre disque, et la synchronisation en ligne est facultative.",
        "L'hébergement est documenté sérieusement. Il faut faire tourner le serveur, une base Postgres, Redis et un espace de fichiers, avec au moins 4 cœurs et 2 Go de mémoire. L'éditeur du projet conseille lui-même son offre gérée à ceux qui ne veulent pas s'occuper des sauvegardes et des mises à jour.",
        "Côté droits, le dépôt applique la licence MIT sauf à quelques dossiers, dont celui du serveur. Ce dernier mêle une édition communautaire et une édition entreprise soumise à abonnement. Faites lire ce point par la personne qui valide vos logiciels.",
      ],
    },
    {
      id: "appflowy",
      h2: "AppFlowy, ouvert sur le poste seulement",
      body: [
        "AppFlowy se présente comme l'alternative open source à Notion. Pour un hébergement par vos soins, ce n'est plus exact. Le dépôt public de son serveur est archivé, et l'éditeur y explique que la version maintenue repose sur un code fermé. Le niveau gratuit de cette version se limite à un utilisateur, plus trois invités qui peuvent modifier des pages choisies.",
        "L'application reste sous AGPL-3.0. Pour une personne seule, qui travaille sur son ordinateur, elle garde son intérêt. Une équipe de dix devra passer par une offre commerciale.",
      ],
    },
    {
      id: "outline",
      h2: "Outline, ouvert dans quelques années",
      body: [
        "Outline publie son code sous Business Source License, dont le texte précise qu'elle n'est pas une licence open source. Vous pouvez l'utiliser pour votre équipe, mais pas en faire un service vendu à des tiers. Chaque version passe ensuite sous licence Apache 2.0 : pour la 1.14.1, la date fixée est le 22 décembre 2030. Si votre règle interne exige de l'open source, écartez-le. Si vous voulez surtout pouvoir lire le code et l'héberger, il convient.",
      ],
    },
    {
      id: "depart",
      h2: "Ce que vous perdez en quittant Notion",
      body: [
        "Faites un export d'essai avant de choisir l'outil. Notion produit des fichiers Markdown pour les pages et des CSV pour les bases.",
        {
          list: {
            items: [
              "Une base exportée ne garde qu'une vue, celle affichée ou celle par défaut. Filtres et tableaux kanban sont à refaire.",
              "Les formulaires ne s'exportent pas. Passez par la vue tableau pour récupérer les réponses.",
              "Les encadrés sortent en HTML, faute d'équivalent en Markdown.",
              "Sous Windows, l'archive peut refuser de s'ouvrir quand les chemins dépassent 260 caractères. Décochez la création de dossiers pour les sous-pages, ou utilisez 7-Zip.",
            ],
          },
        },
        "Faites ce test avec votre base la plus compliquée, celle qui a des relations et plusieurs vues.",
      ],
    },
    {
      id: "decider",
      h2: "Et si personne ne veut gérer un serveur ?",
      body: [
        "Un logiciel libre installé puis oublié est moins sûr qu'un service payant bien tenu. Sans personne pour les mises à jour et les sauvegardes, restez sur Notion ou prenez l'offre gérée d'un de ces éditeurs. Pour des notes personnelles, regardez plutôt nos [alternatives à Obsidian](/blog/obsidian-alternative), qui se passent de serveur.",
        "Synaptic ne figure pas dans le tableau : il n'est pas sorti, et nous n'avons pas décidé s'il sera open source. Il répond à un autre besoin, interroger des documents existants en gardant les fichiers sur le poste. Notre page [alternative à Notion](/alternative-notion) dit aussi dans quels cas Notion reste meilleur.",
      ],
    },
  ],
  faq: [
    { q: "Quelle est la meilleure alternative open source à Notion ?", a: "Docmost pour un wiki d'équipe hébergé chez vous, AFFiNE si vous tenez au tableau blanc et aux bases. Pour une personne seule sur son ordinateur, l'application AppFlowy reste un bon choix." },
    { q: "AppFlowy est-il vraiment open source ?", a: "L'application l'est, sous AGPL-3.0. Le serveur que l'éditeur maintient ne l'est plus : son ancien dépôt public est archivé et renvoie vers une version commerciale." },
    { q: "Peut-on importer ses pages Notion ?", a: "Oui dans Docmost, dont l'édition communautaire accepte un export Notion. Importez d'abord quelques pages et contrôlez les bases à la main, car l'édition gratuite n'en propose pas l'équivalent." },
    { q: "Une alternative libre est-elle gratuite ?", a: "La licence peut l'être, pas l'exploitation. Comptez un serveur, un nom de domaine, des sauvegardes testées et quelqu'un pour appliquer les mises à jour." },
  ],
  sources: [
    { label: "Docmost, dépôt GitHub", url: "https://github.com/docmost/docmost" },
    { label: "Docmost, tarifs", url: "https://docmost.com/pricing" },
    { label: "AFFiNE, licence du dépôt", url: "https://github.com/toeverything/AFFiNE/blob/canary/LICENSE" },
    { label: "AFFiNE, licence du serveur", url: "https://github.com/toeverything/AFFiNE/blob/canary/packages/backend/server/LICENSE" },
    { label: "AFFiNE, guide d'hébergement", url: "https://docs.affine.pro/self-host-affine" },
    { label: "AppFlowy, dépôt de l'application", url: "https://github.com/AppFlowy-IO/AppFlowy" },
    { label: "AppFlowy, dépôt archivé du serveur", url: "https://github.com/AppFlowy-IO/AppFlowy-Cloud" },
    { label: "Outline, licence", url: "https://github.com/outline/outline/blob/main/LICENSE" },
    { label: "Aide Notion, exporter son contenu", url: "https://www.notion.com/help/export-your-content" },
  ],
};
