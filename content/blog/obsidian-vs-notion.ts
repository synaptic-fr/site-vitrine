import type { Article } from "./types";

export const obsidianVsNotion: Article = {
  slug: "obsidian-vs-notion",
  keyword: "Obsidian vs Notion",
  label: "Obsidian vs Notion",
  title: "Obsidian vs Notion : lequel choisir ?",
  description:
    "Obsidian vs Notion : fichiers locaux contre espace en ligne, prix, hors ligne, travail à plusieurs, export et hébergement des données. Comparatif sourcé.",
  h1: "Obsidian vs Notion : le comparatif pour choisir",
  lead: "Choisissez Obsidian si vous écrivez surtout seul et voulez garder vos notes en fichiers sur votre ordinateur. Choisissez Notion si une équipe doit remplir et modifier les mêmes pages. Le reste découle de cette différence.",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  checkedAt: "2026-12-23",
  page: "alternative-notion",
  sections: [
    {
      id: "comparatif",
      h2: "Le comparatif en un tableau",
      body: [
        {
          table: {
            head: ["Critère", "Obsidian", "Notion"],
            rows: [
              ["Où sont les notes", "Dans un dossier de votre ordinateur", "Sur les serveurs de Notion, aux États-Unis par défaut"],
              ["Format", "Fichiers Markdown", "Pages en ligne, export en HTML, Markdown et CSV"],
              ["Prix de base", "Gratuit, usage professionnel compris", "Offre gratuite, puis à partir de 9,50 € par membre et par mois affichés"],
              ["Hors ligne", "Oui, par nature", "Oui dans l'application, page par page"],
              ["À plusieurs", "Coffre partagé avec Obsidian Sync, payant", "Au cœur du produit"],
              ["Bases de données", "Bases, à partir des propriétés des notes", "Très complètes, avec formulaires et vues"],
              ["IA", "Par extensions ou outils externes", "Notion AI, inclus à partir de l'offre Business, à l'essai avec Plus"],
            ],
          },
        },
        "Le prix de Notion dépend du rythme de facturation, mensuel ou annuel : vérifiez-le sur sa page de tarifs.",
      ],
    },
    {
      id: "obsidian",
      h2: "Là où Obsidian est meilleur",
      body: [
        {
          list: {
            items: [
              "**Vos fichiers vous restent.** Un éditeur de texte suffit pour les ouvrir, même si l'application disparaît.",
              "**Le hors ligne ne demande rien.** Les notes sont déjà sur la machine.",
              "**Les liens entre notes** se voient dans un graphe, utile pour un [second cerveau](/second-cerveau).",
              "**Le coût.** L'application est gratuite, y compris au travail ; la licence commerciale est facultative.",
            ],
          },
        },
      ],
    },
    {
      id: "notion",
      h2: "Là où Notion est meilleur",
      body: [
        {
          list: {
            items: [
              "**Le travail à plusieurs.** Commentaires, droits et modification simultanée sont prévus dès le départ.",
              "**Les bases de données.** Suivre des projets ou des candidatures y est plus simple.",
              "**La prise en main.** Un collègue ouvre un lien, rien à installer.",
            ],
          },
        },
      ],
    },
    {
      id: "limites",
      h2: "Les limites à connaître avant de choisir",
      body: [
        "Côté Notion, le mode hors ligne existe pour tous, mais chaque page doit être marquée comme disponible, sur chaque appareil. Une base de données ne télécharge que ses 50 premières lignes. L'hébergement en Europe est réservé à l'offre Enterprise, sur demande. L'offre gratuite limite les fichiers à 5 Mo et l'historique à 7 jours.",
        "Côté Obsidian, la synchronisation entre appareils est à organiser vous-même ou à payer. Une équipe doit se mettre d'accord sur le rangement, faute de cadre imposé.",
      ],
    },
    {
      id: "choix",
      h2: "Et si vous hésitez encore",
      body: [
        "Posez-vous une question : dans cinq ans, qui devra pouvoir relire ces notes ? Si c'est vous, les fichiers locaux sont un choix sûr. Si c'est une équipe qui change, un espace partagé évite les copies perdues.",
        "Certaines équipes veulent les deux : des fichiers Markdown sur leurs postes et une IA qui répond à partir d'eux. C'est la voie que suit Synaptic, encore en préparation, présentée dans notre page [alternative à Notion](/alternative-notion).",
      ],
    },
  ],
  faq: [
    { q: "Obsidian est-il gratuit ?", a: "Oui, y compris pour un usage professionnel. Seuls les services Sync et Publish sont payants ; la licence commerciale est facultative." },
    { q: "Notion fonctionne-t-il hors ligne ?", a: "Oui, dans l'application de bureau et l'application mobile. Il faut activer la disponibilité hors ligne page par page, et certains blocs ne fonctionnent pas." },
    { q: "Peut-on passer de Notion à Obsidian ?", a: "Oui. Notion exporte les pages en Markdown et les bases en CSV. Prévoyez un nettoyage des liens et des bases après l'import." },
    { q: "Lequel est le meilleur pour une équipe ?", a: "Notion, si tout le monde écrit en même temps. Obsidian convient à une petite équipe à l'aise avec des fichiers partagés." },
  ],
  sources: [
    { label: "Obsidian, licence", url: "https://obsidian.md/license" },
    { label: "Obsidian, tarifs", url: "https://obsidian.md/pricing" },
    { label: "Obsidian, Bases", url: "https://obsidian.md/help/bases" },
    { label: "Notion, tarifs", url: "https://www.notion.com/pricing" },
    { label: "Notion, travail hors ligne", url: "https://www.notion.com/help/guides/working-offline-in-notion-everything-you-need-to-know" },
    { label: "Notion, lieu d'hébergement", url: "https://www.notion.com/help/data-residency" },
    { label: "Notion, export", url: "https://www.notion.com/help/export-your-content" },
  ],
};
