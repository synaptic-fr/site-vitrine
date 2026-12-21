import type { SeoPage } from "./types";

export const logicielPriseDeNotes: SeoPage = {
  slug: "logiciel-prise-de-notes",
  label: "Logiciel de prise de notes",
  title: "Logiciel prise de notes en équipe, en Markdown",
  description:
    "Logiciel prise de notes pour équipes : Synaptic garde vos notes en Markdown sur votre poste, les relie en graphe et laisse des agents IA les interroger.",
  h1: "Logiciel prise de notes : écrivez, reliez, interrogez",
  lead: "Un logiciel de prise de notes sert à écrire, ranger et retrouver ses notes. Synaptic y ajoute ce qui manque aux équipes : vos notes Markdown sont reliées dans un graphe, et des agents IA les interrogent en citant leurs sources.",
  updatedAt: "2026-12-21",
  sections: [
    {
      id: "equipe",
      h2: "La prise de notes d'équipe, en Markdown",
      body: [
        "Dans Synaptic, une note est un fichier Markdown dans un dossier à vous. L'éditeur est intégré, et vos PDF et Docx vivent au même endroit que vos notes.",
        {
          list: {
            items: [
              "Les notes restent des fichiers : vous pouvez les ouvrir avec n'importe quel éditeur de texte.",
              "Le graphe 2D et 3D montre quelles notes parlent du même sujet.",
              "Une question posée aux agents renvoie une réponse qui cite les extraits utilisés.",
            ],
          },
        },
      ],
    },
    {
      id: "criteres",
      h2: "Les critères pour choisir un logiciel de prise de notes en entreprise",
      body: [
        "Cinq questions suffisent à écarter la plupart des outils qui ne conviennent pas à une équipe.",
        {
          table: {
            head: ["Critère", "La question à poser", "Synaptic"],
            rows: [
              ["Format des notes", "Pouvez-vous les récupérer sans l'outil ?", "Fichiers Markdown sur votre poste"],
              ["Lieu de stockage", "Où vivent les notes et leur index ?", "Sur vos postes, rien hébergé chez nous"],
              ["Liens entre notes", "Voit-on ce qui se rapproche ?", "Graphe en 2D et en 3D"],
              ["Recherche", "Peut-on poser une question en langage naturel ?", "Agents IA, réponses sourcées"],
              ["Coût de l'IA", "Sait-on ce que chaque demande coûte ?", "Votre clé API, tokens et coût affichés"],
            ],
          },
        },
      ],
    },
    {
      id: "limites",
      h2: "Ce que Synaptic n'est pas",
      body: [
        "Synaptic est une application de bureau pour Windows et macOS, en préparation : rejoignez la liste d'attente. Dans la première version, le modèle qui rédige les réponses est celui d'un fournisseur externe, avec votre propre clé ; un modèle local est prévu plus tard. Pour travailler à plusieurs, chaque note porte dans son en-tête son propriétaire, son statut et qui l'a validée.",
      ],
    },
  ],
  faq: [
    {
      q: "Quel est le meilleur logiciel de prise de notes pour une entreprise ?",
      a: "Celui dont vous pouvez récupérer les notes, qui respecte votre politique de données et que l'équipe utilise vraiment. Le tableau ci-dessus donne les critères à vérifier.",
    },
    {
      q: "Peut-on prendre des notes en Markdown dans Synaptic ?",
      a: "Oui. L'éditeur est en Markdown et chaque note est un fichier lisible sans Synaptic.",
    },
    {
      q: "Un logiciel de prise de notes peut-il être relié à l'IA ?",
      a: "Oui. Dans Synaptic, des agents IA cherchent dans vos notes et répondent en citant les extraits utilisés, avec le coût de chaque demande.",
    },
    {
      q: "Mes notes quittent-elles mon poste ?",
      a: "Non, elles restent sur votre poste. Seuls les extraits utiles à une question partent vers le fournisseur IA que vous avez choisi.",
    },
  ],
};
