import type { Article } from "./types";

export const agentIa: Article = {
  slug: "qu-est-ce-qu-un-agent-ia",
  keyword: "qu'est-ce qu'un agent IA",
  label: "Qu'est-ce qu'un agent IA ?",
  title: "Qu'est-ce qu'un agent IA ? Définition simple",
  description:
    "Un agent IA reçoit un objectif, choisit ses étapes et utilise des outils pour l'atteindre. Définition, différence avec un assistant, exemples et limites.",
  h1: "Qu'est-ce qu'un agent IA ? Définition, exemples et limites",
  lead: "Un agent IA est un logiciel à qui vous confiez un objectif plutôt qu'une question. Il décide des étapes, se sert d'outils comme une recherche ou un fichier, regarde le résultat et continue jusqu'à la réponse.",
  publishedAt: "2026-12-24",
  updatedAt: "2026-12-24",
  checkedAt: "2026-12-23",
  page: "agents-ia",
  sections: [
    {
      id: "definition",
      h2: "Une définition qui tient en deux phrases",
      body: [
        "Google Cloud décrit les agents IA comme des systèmes qui poursuivent un but et accomplissent des tâches pour le compte d'un utilisateur. IBM insiste sur l'autonomie : l'agent construit lui-même son enchaînement d'actions avec les outils dont il dispose.",
        "Le point commun est la décision. Un agent choisit quoi faire ensuite. Un programme classique suit un chemin écrit d'avance.",
      ],
    },
    {
      id: "difference",
      h2: "Agent, assistant, automatisation : la différence",
      body: [
        {
          table: {
            head: ["", "Qui choisit les étapes ?", "Exemple"],
            rows: [
              ["Assistant IA", "Vous, question après question", "« Résume ce compte rendu »"],
              ["Automatisation", "La personne qui a écrit le scénario", "Chaque pièce jointe reçue est rangée dans un dossier"],
              ["Agent IA", "Le modèle, en fonction de ce qu'il trouve", "« Prépare la réponse à cet appel d'offres à partir de nos anciens dossiers »"],
            ],
          },
        },
        "Anthropic fait la même distinction entre les « workflows », dont le chemin est fixé dans le code, et les agents, où le modèle dirige lui-même son travail. Beaucoup de produits vendus comme des agents sont en réalité des automatisations. Ce n'est pas un défaut : pour une tâche répétitive, un chemin fixe est plus prévisible.",
      ],
    },
    {
      id: "fonctionnement",
      h2: "Comment travaille un agent IA",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "**Il reçoit un objectif** et des consignes : son rôle, ce qu'il a le droit de faire, la forme attendue.",
              "**Il choisit une action** : chercher dans des documents, lire un fichier, appeler un logiciel.",
              "**Il lit le résultat** et décide s'il en sait assez.",
              "**Il recommence ou il répond.** Une limite de tours ou de budget évite qu'il tourne sans fin.",
            ],
          },
        },
        "Le modèle de langage fournit le raisonnement. Les outils et les documents font le reste : sans accès à vos informations, un agent ne sait rien de votre entreprise. C'est le rôle du [RAG](/rag), qui retrouve les passages utiles avant de répondre.",
      ],
    },
    {
      id: "exemples",
      h2: "Trois exemples en entreprise",
      body: [
        {
          list: {
            items: [
              "**Répondre à un appel d'offres** : l'agent retrouve des réponses passées, signale les exigences sans réponse et prépare un brouillon.",
              "**Reprendre un projet** : il rassemble les décisions dispersées dans les comptes rendus et cite le document d'où vient chacune.",
              "**Préparer une réunion** : il liste les points restés ouverts depuis la dernière fois.",
            ],
          },
        },
        "Dans ces trois cas, une personne relit avant que le résultat ne sorte de l'équipe.",
      ],
    },
    {
      id: "limites",
      h2: "Ce qu'il faut surveiller",
      body: [
        "Un agent enchaîne plusieurs étapes. Une erreur au début se propage donc jusqu'à la réponse finale, et chaque étape consomme des tokens, c'est-à-dire de l'argent.",
        "La question des données compte autant. En juillet 2026, la CNIL et le Conseil de l'IA et du Numérique ont publié une note exploratoire sur l'IA agentique et les données personnelles. Avant de brancher un agent sur vos fichiers, écrivez ce qu'il peut lire, ce qu'il peut modifier et qui valide.",
        "Synaptic, l'application que nous préparons, suit ce principe : [cinq agents](/agents-ia) travaillent sur vos documents, citent les extraits utilisés et affichent le coût. L'application n'est pas encore sortie.",
      ],
    },
  ],
  faq: [
    { q: "Un agent IA, c'est quoi en une phrase ?", a: "C'est un logiciel qui reçoit un objectif, choisit lui-même ses étapes et utilise des outils pour l'atteindre." },
    { q: "ChatGPT est-il un agent IA ?", a: "Dans une conversation simple, il se comporte comme un assistant : il répond à votre message. Il devient agent quand il enchaîne des actions dans des outils pour finir une tâche." },
    { q: "À quoi sert un agent IA ?", a: "À prendre en charge une tâche en plusieurs étapes, comme chercher dans des documents, comparer des informations et préparer un brouillon à relire." },
    { q: "Un agent IA peut-il se tromper ?", a: "Oui. Il s'appuie sur un modèle de langage, qui peut mal lire un passage ou en oublier un. Demandez des sources et gardez une validation humaine." },
  ],
  sources: [
    { label: "Google Cloud, What are AI agents?", url: "https://cloud.google.com/discover/what-are-ai-agents" },
    { label: "IBM, What are AI agents?", url: "https://www.ibm.com/think/topics/ai-agents" },
    { label: "Anthropic, Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents" },
    { label: "CNIL, IA agentique et données personnelles", url: "https://www.cnil.fr/fr/ia-agentique-cnil-cianum-note" },
  ],
};
