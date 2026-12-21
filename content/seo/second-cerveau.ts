import type { SeoPage } from "./types";

export const secondCerveau: SeoPage = {
  slug: "second-cerveau",
  label: "Second cerveau et IA",
  title: "Second cerveau : méthode et IA pour l'équipe",
  description:
    "Second cerveau : la méthode pour ne plus perdre ce que vous savez, et ce que l'IA lui apporte. Synaptic l'applique au savoir d'une équipe, en local.",
  h1: "Second cerveau : la méthode, et ce que l'IA apporte",
  lead: "Un second cerveau est un système de notes qui garde ce que vous savez hors de votre tête, pour le retrouver au bon moment. Avec l'IA, il ne se contente plus de stocker : il répond. Synaptic applique cette méthode au savoir d'une équipe.",
  updatedAt: "2026-12-21",
  sections: [
    {
      id: "methode",
      h2: "La méthode du second cerveau",
      body: [
        "Le principe tient en quatre gestes : capturer ce qui compte, l'organiser, le relier à ce qui existe déjà, le retrouver quand on en a besoin.",
        {
          table: {
            head: ["Geste", "Ce que cela veut dire", "Dans Synaptic"],
            rows: [
              ["Capturer", "Noter vite, sans trier", "Éditeur Markdown, import de PDF et de Docx"],
              ["Organiser", "Garder des fichiers lisibles", "Un vault de fichiers sur votre poste"],
              ["Relier", "Rapprocher les idées voisines", "Graphe 2D et 3D des documents"],
              ["Retrouver", "Poser une question, pas fouiller", "Agents IA, réponses sourcées"],
            ],
          },
        },
      ],
    },
    {
      id: "ia",
      h2: "Un second cerveau IA : ce qui change",
      body: [
        "Sans IA, retrouver une note demande de se souvenir où on l'a rangée. Avec un second cerveau IA, vous posez la question et les extraits pertinents remontent, quel que soit le dossier.",
        "Dans Synaptic, la réponse cite ses sources, affiche un score de confiance, et un clic ouvre le document d'origine. Vous gardez la main sur ce que l'IA a lu.",
      ],
    },
    {
      id: "equipe",
      h2: "La version équipe",
      body: [
        "Le second cerveau est souvent personnel. Dans une équipe, le même problème se pose avec les comptes rendus, les retours d'expérience et les décisions : quand un expert part, son savoir part avec lui.",
        "Synaptic garde ces documents reliés entre eux, et cinq agents (CEO, Product Owner, Developer, Designer, Marketer) se passent le relais pour y répondre. L'application est en préparation, pour Windows et macOS.",
      ],
    },
  ],
  faq: [
    {
      q: "Qu'est-ce qu'un second cerveau ?",
      a: "C'est un système de notes qui conserve vos connaissances hors de votre mémoire, organisées et reliées pour être retrouvées vite.",
    },
    {
      q: "Qu'est-ce qu'un second cerveau IA ?",
      a: "C'est un second cerveau auquel on pose des questions en langage naturel : une IA cherche dans vos notes et répond en citant ses sources.",
    },
    {
      q: "Faut-il changer sa façon de noter ?",
      a: "Non. Vos notes sont des fichiers Markdown et Synaptic lit vos PDF et Docx tels quels ; le graphe se construit à partir du contenu.",
    },
    {
      q: "Mon second cerveau reste-t-il privé ?",
      a: "Vos fichiers et leur index restent sur votre poste. Seuls les extraits utiles à une question partent vers le fournisseur IA que vous avez choisi, avec votre clé.",
    },
  ],
};
