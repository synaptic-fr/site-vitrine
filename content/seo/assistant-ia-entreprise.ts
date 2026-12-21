import type { SeoPage } from "./types";

export const assistantIaEntreprise: SeoPage = {
  slug: "assistant-ia-entreprise",
  label: "Assistant IA d'entreprise",
  title: "Assistant IA entreprise branché sur vos documents",
  description:
    "Assistant IA entreprise : comment choisir selon vos données, les sources citées, le coût et le contrôle. Synaptic répond depuis vos documents internes.",
  h1: "Un assistant IA pour l'entreprise, sur vos documents internes",
  lead: "Un assistant IA est un logiciel qui répond à vos questions en langage naturel. Pour une entreprise, le meilleur assistant IA est celui qui répond à partir de ses propres documents, en citant ses sources. C'est ce que fait Synaptic : un assistant branché sur vos PDF, vos Docx et vos notes.",
  updatedAt: "2026-12-21",
  sections: [
    {
      id: "criteres",
      h2: "Quatre critères pour choisir un assistant IA d'entreprise",
      body: [
        "Un assistant généraliste répond avec ce qu'il a appris. Un assistant d'entreprise doit répondre avec ce que vous savez. Quatre questions aident à trancher.",
        {
          table: {
            head: ["Critère", "La question à poser", "Dans Synaptic"],
            rows: [
              ["Données", "Où sont stockés vos documents, qui y accède ?", "Sur vos postes ; seuls les extraits utiles partent vers le fournisseur choisi"],
              ["Sources", "La réponse indique-t-elle d'où elle vient ?", "Chaque réponse cite les extraits, avec un score de confiance"],
              ["Coût", "Que paie-t-on, et sait-on combien coûte chaque demande ?", "Votre clé API ; tokens et coût affichés par demande"],
              ["Contrôle", "Peut-on changer de fournisseur, récupérer ses fichiers ?", "Fournisseur au choix ; fichiers Markdown lisibles sans Synaptic"],
            ],
          },
        },
      ],
    },
    {
      id: "documents",
      h2: "Un assistant qui connaît vos documents",
      body: [
        "Synaptic découpe vos PDF et vos Docx, les indexe sur votre poste et les relie dans un graphe. Quand vous posez une question, l'assistant cherche d'abord dans ce graphe, puis rédige sa réponse à partir des passages retrouvés.",
        {
          list: {
            items: [
              "Vous voyez les extraits utilisés et vous ouvrez le document source en un clic.",
              "Cinq agents (CEO, Product Owner, Developer, Designer, Marketer) se passent le relais selon la demande.",
              "Le modèle qui rédige est celui du fournisseur que vous choisissez, avec votre clé. Un modèle local est prévu plus tard.",
            ],
          },
        },
      ],
    },
    {
      id: "limites",
      h2: "Ce qu'il faut savoir avant de vous décider",
      body: [
        "Synaptic est en préparation : la première version n'est pas encore disponible, et vous pouvez vous inscrire sur la liste d'attente. Le prix n'est pas annoncé. Dans cette première version, le modèle reste chez un fournisseur externe : choisissez-le selon votre politique de données. Pour un service en ligne déjà disponible, voir la page alternative à ChatGPT Entreprise.",
      ],
    },
  ],
  faq: [
    {
      q: "Quel est le meilleur assistant IA pour une entreprise ?",
      a: "Il n'y en a pas un seul : cela dépend de vos données, de votre budget et de votre besoin de contrôle. Si vos questions portent sur vos propres documents, choisissez un assistant qui cite ses sources.",
    },
    {
      q: "Qu'est-ce qu'un assistant IA d'entreprise ?",
      a: "C'est un assistant qui répond à partir des documents et des règles de l'entreprise, plutôt qu'avec des connaissances générales seulement. Il doit indiquer ses sources pour que l'on puisse vérifier.",
    },
    {
      q: "L'assistant IA lit-il tous nos fichiers ?",
      a: "Seulement ceux que vous importez dans le vault. PDF, Docx et Markdown sont pris en charge dans la première version.",
    },
    {
      q: "Combien coûte un assistant IA avec Synaptic ?",
      a: "Le prix de Synaptic n'est pas annoncé. L'IA elle-même est payée au fournisseur avec votre clé, et le coût de chaque demande est affiché.",
    },
  ],
};
