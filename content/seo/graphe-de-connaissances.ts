import type { SeoPage } from "./types";

export const grapheDeConnaissances: SeoPage = {
  slug: "graphe-de-connaissances",
  label: "Graphe de connaissances",
  title: "Graphe de connaissances : définition et usages",
  description:
    "Graphe de connaissances : des nœuds reliés par des liens qui montrent comment vos documents se rapportent entre eux. Définition, exemple et usages avec l'IA.",
  h1: "Qu'est-ce qu'un graphe de connaissances ?",
  lead: "Un graphe de connaissances représente l'information sous forme de nœuds (documents, personnes, notions) reliés par des liens. Il montre ce qui est connecté, là où un dossier ne montre que ce qui est rangé ensemble. Synaptic en construit un à partir de vos documents et l'affiche en 2D et en 3D.",
  updatedAt: "2026-12-21",
  sections: [
    {
      id: "definition",
      h2: "Nœuds et liens",
      body: [
        "Un nœud est un élément : un document, un auteur, un client, une notion. Un lien dit que deux nœuds ont quelque chose en commun : un document cite l'autre, une notion apparaît dans les deux, une personne a rédigé la note.",
        {
          table: {
            head: ["Élément", "Exemple dans une entreprise"],
            rows: [
              ["Nœud", "Un compte rendu de comité, un plan de reprise, un nom de client"],
              ["Lien", "« Cite », « traite du même sujet », « rédigé par »"],
              ["Voisinage", "Tous les documents reliés à une même mission"],
            ],
          },
        },
      ],
    },
    {
      id: "exemple",
      h2: "Un exemple avec des documents d'entreprise",
      body: [
        "Trois documents d'une même mission : un retour d'expérience, un compte rendu et un plan de reprise de données. Un classeur les range dans trois dossiers. Un graphe les relie par la notion « reprise de données » et par leur auteur. Quand quelqu'un cherche ce sujet, il voit les trois, et la personne qui sait.",
      ],
    },
    {
      id: "interet",
      h2: "À quoi sert-il pour la recherche et l'IA ?",
      body: [
        {
          list: {
            items: [
              "Retrouver des documents proches sans connaître leur titre.",
              "Voir quelles notions reviennent, et quels sujets restent isolés.",
              "Donner du contexte à une IA : en suivant les liens, elle retrouve les passages voisins d'un extrait. C'est le principe du Graph-RAG (voir la page sur le RAG).",
              "Garder le savoir d'un expert qui quitte l'équipe, relié au reste.",
            ],
          },
        },
      ],
    },
    {
      id: "synaptic",
      h2: "Le graphe 2D et 3D de Synaptic",
      body: [
        "Chaque document importé devient un point, chaque lien une notion partagée. Un clic sur un nœud ouvre la fiche : notes reliées et auteurs. Vous basculez entre la vue 2D et la vue 3D selon la taille du corpus.",
        "Le graphe est construit et conservé sur votre poste. Les agents s'en servent pour répondre, en citant leurs sources.",
      ],
    },
  ],
  faq: [
    {
      q: "Quelle différence entre un graphe de connaissances et une base de connaissances ?",
      a: "Une base de connaissances range des contenus. Le graphe de connaissances ajoute les liens entre eux, ce qui permet de naviguer et de chercher par relation.",
    },
    {
      q: "Faut-il construire le graphe à la main ?",
      a: "Non. Dans Synaptic, le graphe se construit à partir des documents importés ; vous pouvez ensuite le parcourir et ouvrir chaque source.",
    },
    {
      q: "Un graphe de connaissances sert-il à une IA ?",
      a: "Oui. Il donne à l'IA le contexte voisin d'un passage et la relie à ses sources, ce qui rend les réponses plus faciles à vérifier.",
    },
    {
      q: "Le graphe est-il hébergé chez vous ?",
      a: "Non. Il reste sur votre poste, avec vos fichiers et l'index.",
    },
  ],
};
