import type { Article } from "./types";

export const exporterNotionEnMarkdown: Article = {
  slug: "exporter-notion-en-markdown",
  keyword: "exporter Notion en Markdown",
  label: "Exporter Notion en Markdown",
  title: "Exporter Notion en Markdown sans tout perdre",
  description:
    "Exporter Notion en Markdown : les clics exacts, ce que deviennent bases, commentaires et encadrés, puis le nettoyage à faire avant d'utiliser vos fichiers.",
  h1: "Exporter Notion en Markdown : la marche à suivre",
  lead: "Ouvrez le menu « ••• » de la page, choisissez « Export », puis « Markdown & CSV », et activez les sous-pages. Vos pages deviennent des fichiers Markdown, vos bases de données des fichiers CSV. Les vues, les formulaires et les commentaires ne suivent pas. Si vous partez vers Obsidian, évitez ce format : son outil d'import demande un export HTML ou une connexion directe.",
  publishedAt: "2027-02-14",
  updatedAt: "2027-02-14",
  checkedAt: "2026-12-31",
  page: "alternative-notion",
  sections: [
    {
      id: "format",
      h2: "Choisissez le format selon la destination",
      body: [
        "Une erreur ici oblige à tout refaire. Demandez-vous d'abord où iront les fichiers.",
        {
          table: {
            head: ["Vous voulez", "Format à prendre", "Pourquoi"],
            rows: [
              ["Des fichiers lisibles partout, ou une base pour une IA", "Markdown & CSV", "Texte simple, facile à chercher et à traiter"],
              ["Passer à Obsidian avec vos bases de données", "Import par l'API de Notion", "Les bases et les formules sont converties"],
              ["Passer à Obsidian sans clé d'accès", "HTML", "Obsidian déconseille l'export Markdown, qui omet des données"],
              ["Garder les commentaires", "HTML", "Notion les propose dans ce format"],
              ["Archiver une page à l'identique", "PDF", "Bon pour la lecture, mauvais pour la réutilisation"],
            ],
          },
        },
        "Rien n'empêche d'en faire deux. Un export HTML complet, rangé à part, sert de filet si vous découvrez un manque trois mois plus tard.",
      ],
    },
    {
      id: "page",
      h2: "Exporter une page et ses sous-pages",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Ouvrez la page et cliquez sur « ••• », en haut à droite.",
              "Cliquez sur « Export ».",
              "Dans la liste des formats, prenez « Markdown & CSV ».",
              "Activez « Include subpages » si vous voulez aussi les pages contenues dans celle-ci.",
              "Cliquez sur « Export » : un fichier ZIP se télécharge. Pour un gros volume, Notion peut envoyer un lien par e-mail.",
            ],
          },
        },
        "Nous donnons les libellés anglais de la documentation ; votre interface peut les afficher en français. Si l'option n'apparaît pas, un administrateur l'a peut-être désactivée. Un invité a besoin d'un accès complet à la page.",
      ],
    },
    {
      id: "espace",
      h2: "Exporter tout l'espace de travail",
      body: [
        "Sur ordinateur, allez dans « Settings », puis « General » sous « Workspace », et cliquez sur « Export all workspace content ». Le lien arrive par e-mail. Notion prévoit jusqu'à 30 heures de traitement, et le lien expire au bout de 7 jours. Lancez l'export un jour où quelqu'un pourra le récupérer.",
        "Pour le propriétaire de l'espace, l'export comprend tous les espaces d'équipe, même ceux qu'il n'a pas rejoints. Prévenez l'équipe, et rangez le fichier dans un endroit protégé : il réunit tout au même endroit.",
        "Les pages privées des autres membres n'y sont pas par défaut. Si un collègue garde des notes de projet dans son espace privé, il doit les déplacer ou les exporter lui-même. C'est l'oubli le plus probable avant un départ de Notion.",
      ],
    },
    {
      id: "pertes",
      h2: "Ce qui passe, ce qui change, ce qui disparaît",
      body: [
        {
          table: {
            head: ["Élément dans Notion", "Après l'export Markdown & CSV"],
            rows: [
              ["Page de texte", "Un fichier .md"],
              ["Base de données en pleine page", "Un fichier .csv, plus un fichier .md par page de la base"],
              ["Encadré (callout)", "Du code HTML dans le fichier, faute d'équivalent en Markdown"],
              ["Vues d'une base", "Une seule : la vue en cours ou la vue par défaut"],
              ["Vue de formulaire", "Non exportable ; passez par la vue en tableau"],
              ["Commentaires", "À récupérer par un export HTML"],
              ["Droits d'accès", "Perdus : un fichier n'a pas les réglages de partage de Notion"],
            ],
          },
        },
        "Le fichier CSV garde les valeurs et perd le comportement : une relation entre deux bases n'est plus qu'un texte dans une colonne. Avant de fermer Notion, notez sur une page les bases importantes, leurs relations et le calcul des formules. Notion prévient aussi qu'on ne peut pas recréer l'espace d'un clic à partir de son export.",
      ],
    },
    {
      id: "windows",
      h2: "Le ZIP qui refuse de s'ouvrir sous Windows",
      body: [
        "Des pages dans des pages donnent des dossiers dans des dossiers. Au-delà de 260 caractères de chemin, Windows peut refuser d'ouvrir ou d'extraire l'archive. Notion propose deux solutions : décocher « Create folders for subpages » au moment de l'export, ou extraire avec 7-Zip.",
        "Nous préférons la seconde, car la première met tous les fichiers dans un seul dossier et vous perdez la hiérarchie. Extrayez dans un dossier au chemin court, par exemple « C:\\export ».",
      ],
    },
    {
      id: "nettoyage",
      h2: "Le nettoyage, dans l'ordre",
      body: [
        "Travaillez sur une copie. Gardez le ZIP d'origine intact jusqu'à la fin.",
        {
          list: {
            ordered: true,
            items: [
              "**Comptez.** Comparez le nombre de lignes de vos trois bases principales avec les fichiers CSV.",
              "**Ouvrez cinq pages difficiles** : une avec un tableau, une avec des images, une avec un encadré, une page de base de données et la plus longue.",
              "**Testez dix liens internes.** S'ils mènent encore à une adresse Notion, ils cesseront de servir le jour où l'espace fermera.",
              "**Regardez les noms de fichiers.** S'ils contiennent un identifiant technique, ne les renommez pas à la main : vous casseriez les liens. Utilisez un outil qui corrige les deux en même temps.",
              "**Cherchez les restes de HTML** dans les fichiers, en particulier les encadrés, et remplacez-les par une citation ou un paragraphe.",
              "**Triez.** Les pages vides et les vieux brouillons n'ont pas besoin de déménager.",
            ],
          },
        },
        "Finissez par la question qui compte : demandez à deux collègues de retrouver dans les fichiers une information qu'ils cherchent d'habitude dans Notion. Tant qu'ils n'y arrivent pas, gardez l'espace ouvert en lecture.",
      ],
    },
    {
      id: "apres",
      h2: "Que faire de ces fichiers ensuite ?",
      body: [
        "Du Markdown se lit dans n'importe quel éditeur de texte, et dans des outils comme Obsidian. Si vous cherchez encore la destination, voyez les [alternatives à Notion open source](/blog/alternative-notion-open-source) ou notre page [alternative à Notion](/alternative-notion).",
        "Synaptic, en préparation, importera les fichiers Markdown, PDF et Docx d'une équipe. Il n'a pas d'import Notion dédié : l'export décrit ici serait l'étape à faire avant, et vos bases de données n'y garderaient ni vues ni relations.",
      ],
    },
  ],
  faq: [
    { q: "Peut-on exporter tout Notion en une fois ?", a: "Oui, depuis les réglages de l'espace, sur ordinateur ou dans le navigateur. L'export peut prendre jusqu'à 30 heures, et le lien reçu par e-mail reste valable 7 jours." },
    { q: "Les bases de données Notion sont-elles conservées ?", a: "Les valeurs le sont, en CSV, avec un fichier Markdown pour chaque page de la base. Les vues multiples ne sont pas exportées ensemble, et les relations deviennent du texte." },
    { q: "Quel format choisir pour passer de Notion à Obsidian ?", a: "L'aide d'Obsidian recommande la connexion par l'API, qui convertit les bases. À défaut, prenez l'export HTML, et non l'export Markdown." },
    { q: "Peut-on réimporter l'export dans Notion ?", a: "Notion indique qu'on ne peut pas recréer aussitôt son espace en renvoyant les fichiers exportés. Ne supprimez donc rien avant d'avoir vérifié vos copies." },
  ],
  sources: [
    { label: "Aide Notion, exporter son contenu", url: "https://www.notion.com/help/export-your-content" },
    { label: "Aide Obsidian, importer depuis Notion", url: "https://obsidian.md/help/import/notion" },
  ],
};
