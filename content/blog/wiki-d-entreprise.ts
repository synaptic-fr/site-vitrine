import type { Article } from "./types";

export const wikiDEntreprise: Article = {
  slug: "wiki-d-entreprise",
  keyword: "wiki d'entreprise",
  label: "Wiki d'entreprise : le tenir à jour",
  title: "Wiki d'entreprise : le garder à jour",
  description:
    "Wiki d'entreprise : pourquoi il finit abandonné, les dix premières pages à écrire et une règle de péremption pour qu'il serve encore dans un an.",
  h1: "Wiki d'entreprise : pourquoi il meurt, et comment le tenir à jour",
  lead: "Un wiki meurt quand ses lecteurs cessent d'y croire. Il suffit de deux ou trois pages fausses pour que chacun recommence à demander à son voisin. Pour l'éviter, commencez par dix pages, donnez à chacune un responsable et une date de relecture, et supprimez ce que personne ne relit.",
  publishedAt: "2027-01-31",
  updatedAt: "2027-01-31",
  checkedAt: "2026-12-31",
  page: "gestion-des-connaissances",
  sections: [
    {
      id: "google",
      h2: "Même chez Google, le wiki s'est dégradé",
      body: [
        "Dans un livre sur leurs méthodes, des ingénieurs de Google racontent l'histoire de leur wiki interne, GooWiki. Il a bien fonctionné tant que l'entreprise était petite. Puis, faute de vrais responsables, beaucoup de pages sont devenues obsolètes, et des doublons sont apparus. À un moment, il existait entre sept et dix documents pour expliquer la mise en route du même système. Quelques-uns seulement semblaient entretenus.",
        "Le plus intéressant est la cause qu'ils décrivent. Ceux qui pouvaient corriger une page n'étaient pas ceux qui s'en servaient. Le nouveau venu voyait que la procédure ne marchait pas, sans pouvoir la réparer. L'expert, lui, n'avait souvent plus besoin de la consulter une fois qu'elle était écrite.",
        "Une équipe de vingt personnes connaît le même décalage, en plus petit.",
      ],
    },
    {
      id: "causes",
      h2: "Cinq causes d'abandon, et le premier signe de chacune",
      body: [
        {
          table: {
            head: ["Cause", "Premier signe", "Parade"],
            rows: [
              ["Personne n'est responsable", "« Je crois que c'était à jour »", "Un nom en haut de chaque page"],
              ["Trop de pages au départ", "Des rubriques vides avec un titre", "Dix pages, puis on attend les demandes"],
              ["Le wiki double un autre outil", "Deux procédures de congés différentes", "Un seul endroit fait foi, l'autre y renvoie"],
              ["On n'y trouve rien", "Les questions reviennent dans la messagerie", "Des titres écrits comme des questions"],
              ["Corriger est compliqué", "Des erreurs signalées à l'oral, jamais réparées", "Tout le monde peut modifier, le responsable est prévenu"],
            ],
          },
        },
      ],
    },
    {
      id: "dix-pages",
      h2: "Les dix premières pages",
      body: [
        "Ne partez pas d'une arborescence. Relevez les questions posées dans la messagerie depuis un mois : elles donnent presque toute la liste. À défaut, celle-ci convient à une société de services.",
        {
          list: {
            ordered: true,
            items: [
              "Qui fait quoi, et à qui s'adresser.",
              "Mon premier jour : accès, matériel, rendez-vous.",
              "Où ranger un document, et comment le nommer.",
              "Comment poser un congé ou déclarer une absence.",
              "Comment faire une note de frais.",
              "Comment démarrer une mission.",
              "Comment clore une mission.",
              "Que faire quand un client signale un incident.",
              "Quels outils sont autorisés, IA comprise.",
              "Les mots de la maison : sigles, noms de projets, surnoms de logiciels.",
            ],
          },
        },
        "Une page par question, un écran de long. Écrivez le résultat d'abord, les cas particuliers ensuite. La dixième paraît accessoire, et c'est souvent celle que les arrivants ouvrent le plus.",
      ],
    },
    {
      id: "peremption",
      h2: "La règle de péremption",
      body: [
        "Chaque page porte trois lignes en tête : responsable, dernière relecture, prochaine relecture. Google a adopté un procédé voisin, avec une date de fraîcheur et un rappel envoyé quand un document n'a pas été revu depuis, par exemple, trois mois.",
        "Un délai unique ne tient pas longtemps, parce que toutes les pages ne vieillissent pas à la même vitesse.",
        {
          table: {
            head: ["Type de page", "Relire tous les", "Sans relecture, on"],
            rows: [
              ["Accès, outils, contacts", "3 mois", "Affiche un avertissement en haut de la page"],
              ["Procédure courante", "6 mois", "Affiche un avertissement, puis archive au bout de 3 mois"],
              ["Règle interne, sécurité, droit", "12 mois, et à chaque changement de texte", "Prévient la direction"],
              ["Récit de projet, décision passée", "Jamais", "Garde la date bien visible : la page décrit un moment"],
            ],
          },
        },
        "Relire prend deux minutes : la page est juste, on change la date ; elle est fausse, on corrige ; personne ne s'en sert, on la supprime. Une date dépassée est aussi une information honnête pour le lecteur, qui sait alors qu'il doit vérifier.",
      ],
    },
    {
      id: "outil",
      h2: "Ce que l'outil peut faire pour vous",
      body: [
        "Certains wikis gèrent cette péremption. Dans Notion, une page peut être marquée comme vérifiée pour une durée choisie, et son propriétaire reçoit un rappel à l'échéance. Hors d'un wiki Notion, cette fonction demande une offre Business ou Enterprise. Docmost propose une vérification périodique et un circuit d'approbation, avec une licence Enterprise.",
        "Sans cette fonction, un tableau à quatre colonnes fait l'affaire : page, responsable, prochaine relecture, lien. Une personne le parcourt le premier lundi du mois et relance. C'est moins élégant, et cela marche aussi longtemps que quelqu'un s'en charge.",
        "Pour comparer les logiciels eux-mêmes, voyez nos articles sur les [alternatives open source à Notion](/blog/alternative-notion-open-source) et le [choix d'un logiciel de base de connaissances](/blog/logiciel-base-de-connaissances).",
      ],
    },
    {
      id: "an",
      h2: "Tenir un an : quatre rendez-vous",
      body: [
        {
          list: {
            items: [
              "**Semaine 1.** Dix pages, dix responsables. Annoncez que le wiki est la réponse officielle à ces dix questions, et à rien d'autre pour l'instant.",
              "**Mois 1.** Quand une question revient dans la messagerie, répondez par un lien. Si la page n'existe pas, celui qui a la réponse l'écrit.",
              "**Mois 3.** Première relecture. Supprimez sans hésiter : moins il y a de pages, plus on leur fait confiance.",
              "**Mois 12.** Demandez à la dernière personne arrivée de suivre trois procédures sans aide. Ses blocages sont votre liste de travaux.",
            ],
          },
        },
        "Un chiffre suffit pour suivre l'état du wiki : la part des pages dont la relecture est en retard. Au-dessus d'un tiers, arrêtez d'en ajouter et rattrapez.",
      ],
    },
    {
      id: "limite",
      h2: "Tout n'a pas sa place dans un wiki",
      body: [
        "Un wiki contient ce que quelqu'un a pris le temps d'écrire. Les comptes rendus, les propositions et les rapports de mission resteront dans des fichiers, et personne ne les recopiera. Pour décider où va quoi, relisez [GED ou base de connaissances](/blog/ged-ou-base-de-connaissances).",
        "Dans Synaptic, notre projet, nous essayons de traiter les deux à la fois : des notes en Markdown d'un côté, les PDF et les Docx existants de l'autre, reliés dans le même graphe. Une note rédigée par un agent n'entre dans le socle commun qu'après la validation d'une personne de l'équipe, pour la raison exposée plus haut : sans relecture, la confiance s'en va. La démarche complète est dans [gestion des connaissances](/gestion-des-connaissances), et la liste d'attente y est ouverte à ceux qui voudront l'essayer.",
      ],
    },
  ],
  faq: [
    { q: "À quoi sert un wiki d'entreprise ?", a: "À donner une réponse unique et modifiable aux questions qui reviennent : comment faire, où trouver, à qui demander. Il évite de solliciter toujours les mêmes personnes et aide les nouveaux à démarrer." },
    { q: "Qui doit pouvoir modifier le wiki ?", a: "Tout le monde, sauf pour quelques pages sensibles comme la sécurité ou les règles RH. Un responsable par page est prévenu des changements. Une validation préalable sur chaque virgule décourage les corrections." },
    { q: "Combien de pages faut-il au lancement ?", a: "Une dizaine, complètes et justes. Un wiki de dix pages fiables peut servir dès la première semaine. Cinquante pages à moitié remplies découragent les lecteurs, et ils reviennent rarement voir si le contenu s'est amélioré." },
    { q: "Quelle différence entre un wiki et une base de connaissances ?", a: "Le wiki est une manière de faire une base de connaissances : des pages écrites et corrigées par l'équipe. Une base peut aussi reposer sur des documents existants que l'on interroge, sans les réécrire." },
  ],
  sources: [
    { label: "Software Engineering at Google, chapitre 10, documentation", url: "https://abseil.io/resources/swe-book/html/ch10.html" },
    { label: "Aide Notion, wikis et pages vérifiées", url: "https://www.notion.com/help/wikis-and-verified-pages" },
    { label: "Docmost, vérification des pages", url: "https://docmost.com/docs/user-guide/pages/verification" },
  ],
};
