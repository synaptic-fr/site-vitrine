import type { SeoPage } from "./types";

export const rag: SeoPage = {
  slug: "rag",
  label: "IA RAG",
  title: "IA RAG : définition, étapes et limites",
  description:
    "IA RAG : le RAG (génération augmentée par récupération) fait répondre un modèle à partir de vos documents. Définition, étapes, Graph-RAG et RAG agentique.",
  h1: "IA RAG : qu'est-ce que le RAG et comment fonctionne-t-il ?",
  lead: "Le RAG, ou génération augmentée par récupération, consiste à chercher les passages utiles dans vos documents avant de demander au modèle de répondre. La réponse s'appuie alors sur des sources, et non sur la seule mémoire du modèle. Synaptic applique cette méthode sur vos documents, avec un index qui reste sur votre poste.",
  updatedAt: "2026-12-21",
  sections: [
    {
      id: "definition",
      h2: "RAG, c'est quoi ?",
      body: [
        "RAG signifie Retrieval-Augmented Generation. Un modèle de langage seul ne connaît ni vos contrats, ni vos comptes rendus, ni vos notes de mission. Le RAG comble ce manque : il retrouve les extraits pertinents, les ajoute à la question, puis demande au modèle de rédiger à partir d'eux.",
        "Voici le déroulé, étape par étape.",
        {
          list: {
            ordered: true,
            items: [
              "**Ingestion** : les documents (PDF, Docx, notes) sont lus et découpés en passages.",
              "**Indexation** : chaque passage est transformé en vecteur (un embedding) et rangé dans un index.",
              "**Récupération** : la question est transformée de la même façon, et les passages les plus proches sont retrouvés.",
              "**Génération** : le modèle reçoit la question et ces passages, et rédige la réponse.",
              "**Citation** : la réponse indique les passages utilisés, pour que vous puissiez les vérifier.",
            ],
          },
        },
      ],
    },
    {
      id: "variantes",
      h2: "Graph-RAG et RAG agentique",
      body: [
        "Le RAG de base compare une question à des passages isolés. Deux variantes vont plus loin.",
        {
          table: {
            head: ["Variante", "Principe", "Ce qu'elle apporte"],
            rows: [
              ["RAG classique", "Recherche par similarité sur des passages découpés", "Simple à mettre en place"],
              ["Graph-RAG", "La recherche suit aussi les liens entre documents, dans un graphe", "Retrouve le contexte voisin et les notions partagées"],
              ["RAG agentique", "Un agent décide quoi chercher, relance la recherche et passe la main", "Traite les demandes en plusieurs étapes"],
            ],
          },
        },
        "Synaptic combine les deux dernières : un Graph-RAG sur le graphe de vos documents, et cinq agents qui se passent le relais.",
      ],
    },
    {
      id: "limites",
      h2: "Les limites du RAG",
      body: [
        {
          list: {
            items: [
              "Si le bon passage n'est pas retrouvé, la réponse est faible, même avec un bon modèle.",
              "Un découpage maladroit coupe une idée en deux.",
              "Des documents périmés ou contradictoires donnent des réponses périmées ou contradictoires.",
              "Le modèle peut mal reformuler un passage : d'où l'intérêt de citer les sources et d'afficher un score de confiance.",
            ],
          },
        },
      ],
    },
    {
      id: "synaptic",
      h2: "Comment Synaptic applique le RAG en local",
      body: [
        {
          table: {
            head: ["Étape", "Dans Synaptic", "Où"],
            rows: [
              ["Ingestion", "Import des PDF et des Docx, découpage", "Votre poste"],
              ["Indexation", "Embeddings dans un index SQLite", "Votre poste"],
              ["Récupération", "Graph-RAG sur le graphe des documents", "Votre poste"],
              ["Génération", "Modèle du fournisseur que vous choisissez, avec votre clé", "Chez le fournisseur (version 1)"],
              ["Contrôle", "Extraits utilisés, score de confiance, tokens et coût", "Affiché à chaque réponse"],
            ],
          },
        },
        "Seuls les extraits utiles à une question partent vers le fournisseur. Un modèle local est prévu plus tard.",
      ],
    },
  ],
  faq: [
    {
      q: "Qu'est-ce qu'un RAG ?",
      a: "Un RAG est un système qui retrouve des passages dans vos documents, puis les donne à un modèle de langage pour qu'il rédige sa réponse à partir d'eux.",
    },
    {
      q: "IA RAG, RAG c'est quoi de plus qu'un chatbot ?",
      a: "Un chatbot seul répond avec ce que le modèle a appris. Avec un RAG, il répond à partir de vos documents et peut citer ses sources.",
    },
    {
      q: "Qu'est-ce que l'agentic RAG ?",
      a: "L'agentic RAG, ou RAG agentique, confie la recherche à un agent qui décide quoi chercher, relance au besoin et peut passer la main à un autre rôle.",
    },
    {
      q: "Le RAG supprime-t-il les erreurs de l'IA ?",
      a: "Non. Il les réduit en donnant des sources au modèle, mais il peut encore se tromper. Vérifiez les extraits cités, d'où le score de confiance affiché par Synaptic.",
    },
  ],
};
