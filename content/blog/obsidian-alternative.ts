import type { Article } from "./types";

export const obsidianAlternative: Article = {
  slug: "obsidian-alternative",
  keyword: "alternative à Obsidian",
  label: "Alternatives à Obsidian",
  title: "Alternative à Obsidian : 5 outils comparés",
  description:
    "Alternative à Obsidian : Logseq, Joplin, Anytype, AppFlowy ou Notion ? Licence, format des notes, synchronisation et prix, pour choisir selon votre besoin.",
  h1: "Quelle alternative à Obsidian choisir ? 5 outils comparés",
  lead: "Joplin est l'alternative à Obsidian la plus simple si vous voulez de l'open source avec synchronisation. Logseq convient à qui pense en listes, Notion à une équipe, AppFlowy à qui cherche un Notion open source, et Anytype à qui veut du local chiffré.",
  publishedAt: "2027-01-03",
  updatedAt: "2027-01-03",
  checkedAt: "2026-12-23",
  page: "logiciel-prise-de-notes",
  sections: [
    {
      id: "comparatif",
      h2: "Les 5 alternatives en un tableau",
      body: [
        {
          table: {
            head: ["Outil", "Licence", "Notes", "Synchronisation"],
            rows: [
              ["Joplin", "Open source", "Markdown", "Joplin Cloud dès 2,40 € par mois en annuel, Dropbox ou OneDrive"],
              ["Logseq", "Open source (AGPL-3.0)", "Fichiers Markdown ou Org-mode", "En développement avec la nouvelle version à base de données"],
              ["Anytype", "Code consultable, licence propre à l'éditeur", "Stockage local", "Chiffrée, de pair à pair, facultative"],
              ["AppFlowy", "Open source (AGPL-3.0)", "Pages et bases, proches de Notion", "Incluse ; gratuit jusqu'à 100 Mo"],
              ["Notion", "Propriétaire", "Pages en ligne", "Incluse, le service est en ligne"],
            ],
          },
        },
        "Pour comparaison, Obsidian est gratuit, y compris au travail, et range vos notes en fichiers Markdown. Sa licence réserve toutefois les droits sur le code de l'application.",
      ],
    },
    {
      id: "pourquoi",
      h2: "Pourquoi quitter Obsidian ?",
      body: [
        "La bonne alternative dépend de ce qui vous gêne.",
        {
          list: {
            items: [
              "**Vous voulez un logiciel open source** : Joplin, Logseq ou AppFlowy.",
              "**La synchronisation vous coûte ou vous complique la vie** : regardez d'abord [les méthodes de synchronisation d'Obsidian](/blog/obsidian-synchronisation), certaines sont gratuites. Sinon, Joplin.",
              "**Vous écrivez à plusieurs** : Notion ou AppFlowy.",
              "**Vous trouvez Obsidian trop libre** : Notion impose davantage de structure.",
            ],
          },
        },
      ],
    },
    {
      id: "detail",
      h2: "Ce qu'il faut savoir sur chacun",
      body: [
        "**Joplin** existe sur Windows, macOS, Linux, Android et iOS. Il chiffre de bout en bout. Partager un carnet avec d'autres demande l'offre Pro, et les données de Joplin Cloud sont hébergées à Paris.",
        "**Logseq** organise tout en puces reliées entre elles. Une version à base de données est en bêta : le projet prévient lui-même d'un risque de perte de données. Restez sur les fichiers pour des notes importantes.",
        "**Anytype** fonctionne d'abord sur votre appareil, avec chiffrement. Sa licence rend le code consultable sans être une licence open source classique.",
        "**AppFlowy** reprend l'esprit de Notion, avec la possibilité d'héberger soi-même. L'offre Pro est affichée à 12 $ par membre et par mois en facturation annuelle.",
        "**Notion** reste le plus complet pour une équipe. Nous l'avons comparé en détail dans [Obsidian vs Notion](/blog/obsidian-vs-notion).",
      ],
    },
    {
      id: "partir",
      h2: "Partir sans perdre ses notes",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Copiez votre coffre : ce sont des fichiers, un simple copier-coller suffit.",
              "Importez un seul dossier dans le nouvel outil.",
              "Contrôlez les liens entre notes, les images et les propriétés : c'est là que les outils diffèrent.",
              "Travaillez deux semaines avec les deux avant de basculer.",
            ],
          },
        },
      ],
    },
    {
      id: "equipe",
      h2: "Le cas d'une équipe avec beaucoup de documents",
      body: [
        "Ces outils servent d'abord à écrire des notes. Si votre problème est de retrouver une information dans des années de PDF et de Docx, changer d'éditeur n'y fera pas grand-chose. Il faut une [base de connaissances](/base-de-connaissances) capable d'interroger ces fichiers. C'est ce que nous préparons avec Synaptic, qui n'est pas encore disponible et garde des notes en Markdown, lisibles sans lui.",
      ],
    },
  ],
  faq: [
    { q: "Quelle est la meilleure alternative open source à Obsidian ?", a: "Joplin pour des notes classiques synchronisées, Logseq pour une prise de notes en listes reliées. Les deux travaillent avec le Markdown." },
    { q: "Existe-t-il une alternative gratuite à Obsidian ?", a: "Oui. Joplin et Logseq sont gratuits et open source, AppFlowy a une offre gratuite limitée à 100 Mo. Obsidian lui-même est gratuit." },
    { q: "Peut-on ouvrir un coffre Obsidian dans un autre logiciel ?", a: "Oui, les notes sont des fichiers Markdown. Certains éléments propres à Obsidian, comme les encadrés ou les Canvas, peuvent s'afficher différemment." },
    { q: "Logseq ou Obsidian ?", a: "Logseq si vous notez surtout en puces datées, Obsidian si vous écrivez des pages. Les deux peuvent garder vos notes en fichiers locaux." },
  ],
  sources: [
    { label: "Joplin, site officiel", url: "https://joplinapp.org/" },
    { label: "Joplin Cloud, offres", url: "https://joplinapp.org/plans/" },
    { label: "Logseq, dépôt GitHub", url: "https://github.com/logseq/logseq" },
    { label: "Anytype, dépôt GitHub", url: "https://github.com/anyproto/anytype-ts" },
    { label: "AppFlowy, tarifs", url: "https://appflowy.com/pricing" },
    { label: "AppFlowy, dépôt GitHub", url: "https://github.com/AppFlowy-IO/AppFlowy" },
    { label: "Obsidian, licence", url: "https://obsidian.md/license" },
  ],
};
