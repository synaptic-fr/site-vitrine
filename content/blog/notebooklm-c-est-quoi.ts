import type { Article } from "./types";

export const notebooklmDefinition: Article = {
  slug: "notebooklm-c-est-quoi",
  keyword: "NotebookLM, c'est quoi",
  label: "NotebookLM, c'est quoi ?",
  title: "NotebookLM, c'est quoi ? Guide simple",
  description:
    "NotebookLM, aujourd'hui Gemini Notebook, répond à partir des documents que vous lui donnez. À quoi il sert, comment l'utiliser et ses limites en entreprise.",
  h1: "NotebookLM, c'est quoi ? À quoi il sert et comment l'utiliser",
  lead: "NotebookLM est un outil de Google qui répond à vos questions à partir des documents que vous lui donnez, et non de tout le web. Il s'appelle Gemini Notebook depuis juillet 2026. Il s'ouvre dans un navigateur, avec un compte Google.",
  publishedAt: "2027-01-01",
  updatedAt: "2027-01-01",
  checkedAt: "2026-12-23",
  page: "alternative-notebooklm",
  sections: [
    {
      id: "sert",
      h2: "À quoi sert NotebookLM",
      body: [
        "Vous créez un notebook, vous y ajoutez des sources, puis vous posez des questions. L'outil peut aussi transformer ces sources en d'autres formats.",
        {
          table: {
            head: ["Vous voulez", "Ce qu'il produit"],
            rows: [
              ["Comprendre vite un dossier", "Un résumé et des réponses dans la discussion"],
              ["Réviser", "Des fiches et des quiz"],
              ["Écouter en marchant", "Un résumé audio"],
              ["Présenter", "Des diapositives, une infographie ou une vidéo"],
              ["Voir les liens entre idées", "Une carte mentale"],
              ["Comparer des documents", "Un tableau de données ou un rapport"],
            ],
          },
        },
      ],
    },
    {
      id: "sources",
      h2: "Quels documents peut-on ajouter",
      body: [
        {
          list: {
            items: [
              "Des fichiers : PDF, Word, PowerPoint, texte, Markdown, CSV, ePub et images.",
              "Des documents Google : Docs, Slides et Sheets.",
              "Des liens : pages web et vidéos YouTube publiques avec sous-titres.",
              "Des fichiers audio et du texte collé.",
            ],
          },
        },
        "Sans abonnement, la limite est de 50 sources par notebook. Le détail des offres est dans [NotebookLM gratuit](/blog/notebooklm-gratuit).",
      ],
    },
    {
      id: "utiliser",
      h2: "Comment l'utiliser, pas à pas",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Ouvrez notebook.google.com et connectez-vous avec un compte Google.",
              "Créez un notebook et ajoutez une première source.",
              "Lisez le résumé proposé : il montre ce que l'outil a compris.",
              "Posez une question précise, par exemple « Quelles échéances ce contrat fixe-t-il ? ».",
              "Vérifiez la réponse dans le document avant de la réutiliser.",
              "Dans le panneau Studio, créez un résumé audio, un quiz ou un rapport.",
            ],
          },
        },
        "Un conseil : un notebook par sujet. Des sources sans rapport donnent des réponses plus floues.",
      ],
    },
    {
      id: "limites",
      h2: "Ses limites",
      body: [
        {
          list: {
            items: [
              "**Il peut se tromper.** Une réponse tirée de vos sources reste une reformulation par un modèle.",
              "**L'application mobile est incomplète.** Les notes, cartes mentales, rapports et tableaux n'y sont pas encore créés.",
              "**Chaque notebook est séparé.** Il ne remplace pas une base de connaissances commune à l'entreprise.",
              "**Vos documents partent chez Google.** Vérifiez vos contrats et votre charte avant d'y déposer des données de clients.",
            ],
          },
        },
      ],
    },
    {
      id: "principe",
      h2: "Le principe derrière l'outil",
      body: [
        "Répondre à partir de documents choisis porte un nom : le [RAG](/rag), ou génération augmentée par récupération. D'autres outils suivent la même idée avec un autre choix d'hébergement. Synaptic, que nous préparons, garde les fichiers et l'index sur votre poste ; seuls les extraits utiles partent vers le modèle. La comparaison complète est dans [alternative à NotebookLM](/alternative-notebooklm).",
      ],
    },
  ],
  faq: [
    { q: "NotebookLM et Gemini, est-ce la même chose ?", a: "Non. Gemini est l'assistant général de Google. NotebookLM, renommé Gemini Notebook, répond à partir des sources que vous ajoutez." },
    { q: "NotebookLM est-il disponible en français ?", a: "Oui. La France figure parmi les pays pris en charge, et l'application mobile propose le français." },
    { q: "NotebookLM utilise-t-il mes documents pour s'entraîner ?", a: "Google indique que non, sauf si vous envoyez un avis sur une réponse avec un compte personnel." },
    { q: "Peut-on utiliser NotebookLM sans connexion ?", a: "L'outil fonctionne en ligne. L'application mobile permet toutefois de télécharger des résumés audio pour les écouter hors connexion." },
  ],
  sources: [
    { label: "Gemini Notebook, site officiel", url: "https://notebook.google/" },
    { label: "Aide Google, présentation", url: "https://support.google.com/gemininotebook/answer/16164461" },
    { label: "Aide Google, créer un notebook", url: "https://support.google.com/gemininotebook/answer/16206563" },
    { label: "Aide Google, types de sources", url: "https://support.google.com/gemininotebook/answer/16215270" },
    { label: "Aide Google, application mobile", url: "https://support.google.com/gemininotebook/answer/16296687" },
  ],
};
