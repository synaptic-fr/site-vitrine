import type { Article } from "./types";

export const obsidianGraph: Article = {
  slug: "obsidian-graph",
  keyword: "Obsidian Graph",
  label: "Obsidian Graph : à quoi il sert",
  title: "Obsidian Graph : trois usages de la vue graphique",
  description:
    "Obsidian Graph, au-delà du joli dessin : repérer les notes orphelines, trouver les sujets centraux, relire avec le graphe local. Réglages et limites.",
  h1: "Obsidian Graph : lire la vue graphique et s'en servir",
  lead: "La vue graphique d'Obsidian dessine vos notes sous forme de cercles et vos liens sous forme de traits. Regardée en entier, elle ne sert pas à grand-chose dès que le coffre grossit. Elle devient utile avec un filtre et une question : quelles notes sont isolées, lesquelles sont au centre, qu'y a-t-il autour de celle que j'écris ?",
  publishedAt: "2027-01-19",
  updatedAt: "2027-01-19",
  checkedAt: "2026-12-31",
  page: "graphe-de-connaissances",
  sections: [
    {
      id: "lire",
      h2: "Ce que montrent les cercles et les traits",
      body: [
        "Pour l'ouvrir, lancez la palette de commandes et choisissez l'ouverture de la vue graphique. Un cercle est une note. Un trait est un lien interne, celui que vous créez en tapant deux crochets ouvrants. Plus une note est citée par d'autres, plus son cercle est gros.",
        "Survolez un cercle pour voir ses voisins, cliquez pour ouvrir la note. L'icône d'engrenage donne accès aux réglages, rangés en quatre groupes.",
        {
          table: {
            head: ["Groupe", "Ce qu'il change", "À essayer d'abord"],
            rows: [
              ["Filtres", "Les notes affichées : recherche, étiquettes, pièces jointes, orphelines", "Masquer les notes qui n'existent pas encore"],
              ["Groupes", "La couleur des notes qui répondent à une recherche", "Une couleur par client ou par projet"],
              ["Affichage", "Flèches, taille des cercles, épaisseur des traits", "Activer les flèches pour voir le sens des liens"],
              ["Forces", "L'écartement et le regroupement des cercles", "Augmenter la répulsion si tout se chevauche"],
            ],
          },
        },
        "Les forces ne modifient que le dessin. Deux notes proches à l'écran ne sont pas forcément proches par le sujet : seul le trait veut dire quelque chose.",
      ],
    },
    {
      id: "orphelines",
      h2: "Usage 1 : rattraper les notes orphelines",
      body: [
        "Une note orpheline n'a aucun lien. Vous ne la retrouverez que par la recherche, à condition de vous souvenir de ses mots.",
        {
          list: {
            ordered: true,
            items: [
              "Ouvrez la vue graphique et activez l'affichage des orphelines. Elles flottent à l'écart, sans trait.",
              "Prenez-en dix, pas plus.",
              "Pour chacune, choisissez : la relier à une note existante, la fusionner, ou la supprimer.",
              "Recommencez la semaine suivante.",
            ],
          },
        },
        "Toutes les orphelines ne sont pas un problème. Une liste de courses ou un brouillon n'ont pas besoin de liens. Le signal intéressant est une note de travail longue et soignée que rien ne cite.",
      ],
    },
    {
      id: "centres",
      h2: "Usage 2 : trouver les sujets qui comptent vraiment",
      body: [
        "Les plus gros cercles sont les notes les plus citées. Comparez-les à ce que vous pensiez être vos sujets principaux. L'écart est souvent instructif : une petite note sur une méthode peut se retrouver citée dans toutes vos missions.",
        "Prenons un coffre fictif de consultant. Il s'attend à voir au centre ses trois gros clients. Il découvre « reprise de données », une note de dix lignes citée par onze missions. Elle mérite d'être complétée, puisque tout le monde y passe. À l'inverse, la note « Stratégie 2026 » qu'il croyait centrale n'est citée nulle part.",
        "Méfiez-vous d'un faux centre : une note d'accueil ou un index qui pointe vers tout relie des sujets sans rapport. Excluez-la par le filtre de recherche avant de lire le graphe.",
      ],
    },
    {
      id: "local",
      h2: "Usage 3 : le graphe local, à côté de la note ouverte",
      body: [
        "C'est la version la plus pratique au quotidien. La commande d'ouverture du graphe local affiche seulement les notes liées à celle que vous lisez. Un curseur règle la profondeur : au niveau 1, les voisines directes ; au niveau 2, les voisines des voisines.",
        "Avant une réunion, ouvrez la note du client avec son graphe local en profondeur 2. Vous voyez les missions, les personnes et les méthodes rattachées, sans lancer de recherche. Au-delà de 2, l'image redevient vite illisible.",
      ],
    },
    {
      id: "manque",
      h2: "Ce qu'un lien manuel ne montre pas",
      body: [
        "Le graphe d'Obsidian ne connaît que les liens que vous avez tracés. Cela laisse trois angles morts.",
        {
          list: {
            items: [
              "**Les liens oubliés.** Deux notes peuvent parler du même sujet sans se citer. Le panneau des rétroliens aide un peu : il liste les mentions non liées, c'est-à-dire les endroits où le nom de la note apparaît sans lien. Il ne voit pas les synonymes.",
              "**Le sens du lien.** Un trait ne dit pas si une note confirme, contredit ou remplace l'autre. Écrivez-le dans la phrase qui porte le lien.",
              "**Le contenu des fichiers joints.** Un PDF peut apparaître comme un cercle si vous affichez les pièces jointes. Ce qu'il contient ne crée aucun trait.",
            ],
          },
        },
        "Pour le premier point, une extension qui rapproche les notes par le sens complète bien la vue graphique. Nous les comparons dans [Obsidian AI](/blog/obsidian-ai).",
        "Un graphe peut aussi être construit à partir du contenu, sans lien tracé à la main. C'est le choix fait pour Synaptic, notre application en préparation : chaque PDF, Docx ou note importé devient un point, et les documents qui partagent une notion sont reliés. L'avantage est de partir de fichiers existants. La contrepartie est qu'un rapprochement calculé demande à être vérifié, alors qu'un lien écrit par vous a une raison. La page [graphe de connaissances](/graphe-de-connaissances) détaille le principe et mène à la liste d'attente.",
      ],
    },
    {
      id: "routine",
      h2: "Une routine de dix minutes par semaine",
      body: [
        {
          list: {
            items: [
              "Traiter dix orphelines.",
              "Ouvrir la note la plus citée et vérifier qu'elle est à jour.",
              "Ouvrir le graphe local d'un projet en cours et ajouter les liens qui manquent.",
            ],
          },
        },
        "Si au bout d'un mois le graphe ne vous a rien appris, laissez-le fermé : des notes bien titrées et la recherche suffisent à beaucoup de gens.",
      ],
    },
  ],
  faq: [
    { q: "Comment ouvrir la vue graphique dans Obsidian ?", a: "Par la palette de commandes, avec la commande d'ouverture de la vue graphique. Il s'agit d'une extension principale, fournie avec Obsidian : vérifiez qu'elle est activée dans les réglages si la commande n'apparaît pas." },
    { q: "Pourquoi certaines notes n'apparaissent-elles pas ?", a: "Un filtre est peut-être actif, ou les orphelines sont masquées. Les fichiers qui correspondent aux exclusions définies dans les réglages d'Obsidian n'apparaissent pas non plus dans le graphe." },
    { q: "Peut-on colorer les notes du graphe ?", a: "Oui, avec les groupes. Créez un groupe, tapez un terme de recherche, puis choisissez une couleur. Trois ou quatre groupes restent lisibles, dix ne le sont plus." },
    { q: "Le graphe d'Obsidian est-il un graphe de connaissances ?", a: "Il en est une forme simple : des notes et des liens, sans indiquer la nature de chaque lien. Un graphe de connaissances peut aussi contenir des personnes, des notions et des relations nommées." },
  ],
  sources: [
    { label: "Aide Obsidian, vue graphique", url: "https://help.obsidian.md/plugins/graph" },
    { label: "Aide Obsidian, rétroliens", url: "https://help.obsidian.md/plugins/backlinks" },
    { label: "Aide Obsidian, liens internes", url: "https://help.obsidian.md/links" },
  ],
};
