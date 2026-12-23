import type { Article } from "./types";

export const llmLocal: Article = {
  slug: "llm-local",
  keyword: "LLM local",
  label: "LLM local : lequel choisir",
  title: "LLM local : quel modèle et quel logiciel ?",
  description:
    "Installer un LLM local sur votre ordinateur : Ollama ou LM Studio, taille des modèles, mémoire nécessaire, avantages et limites face à une IA en ligne.",
  h1: "LLM local : quel modèle installer, et avec quel logiciel",
  lead: "Un LLM local est un modèle de langage qui tourne sur votre propre ordinateur. Vos questions ne partent pas chez un fournisseur. Avec 16 Go de mémoire, commencez par un modèle de 4 à 8 milliards de paramètres, lancé avec Ollama ou LM Studio.",
  publishedAt: "2026-12-27",
  updatedAt: "2026-12-27",
  checkedAt: "2026-12-23",
  page: "ia-locale",
  sections: [
    {
      id: "logiciels",
      h2: "Ollama ou LM Studio ?",
      body: [
        {
          table: {
            head: ["", "Ollama", "LM Studio"],
            rows: [
              ["Pour qui", "À l'aise avec un terminal, ou pour brancher d'autres logiciels", "Qui préfère une application avec une fenêtre de discussion"],
              ["Systèmes", "Windows, macOS, Linux", "Windows, Linux, macOS sur puce Apple (Mac Intel exclus)"],
              ["Prix", "Logiciel sous licence MIT", "Gratuit, y compris au travail depuis juillet 2025"],
              ["À savoir", "Propose aussi des modèles en ligne, désactivables", "16 Go de mémoire recommandés"],
            ],
          },
        },
        "Le détail sur Ollama compte : un modèle « cloud » ne tourne pas chez vous. Si vous voulez rester en local, l'aide officielle décrit un réglage qui coupe ces fonctions.",
      ],
    },
    {
      id: "modeles",
      h2: "Quel modèle selon votre machine",
      body: [
        "Le modèle doit tenir en mémoire, avec de la place pour le système et la conversation. La taille du téléchargement donne donc un bon ordre de grandeur. Les tailles viennent de la bibliothèque Ollama ; la colonne « Pour démarrer » est notre estimation.",
        {
          table: {
            head: ["Modèle", "Téléchargement", "Pour démarrer"],
            rows: [
              ["qwen3 4b", "2,5 Go", "8 Go de mémoire"],
              ["gemma3 4b", "3,4 Go", "8 Go de mémoire"],
              ["qwen3 8b", "5,2 Go", "16 Go de mémoire"],
              ["ministral-3 8b", "6 Go", "16 Go de mémoire"],
              ["gpt-oss 20b", "14 Go", "16 Go au minimum selon la fiche, 24 à 32 Go pour être à l'aise"],
              ["mistral-small 24b", "14 Go", "32 Go, ou une carte graphique de 24 Go"],
            ],
          },
        },
        "Des familles plus récentes sortent régulièrement. Regardez la bibliothèque avant de télécharger et gardez la même règle de taille.",
      ],
    },
    {
      id: "installation",
      h2: "Installer un premier modèle",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Téléchargez Ollama ou LM Studio sur le site officiel.",
              "Choisissez un petit modèle, de 4 milliards de paramètres environ.",
              "Posez-lui cinq questions tirées de votre travail, en français.",
              "Si la réponse arrive vite mais manque de qualité, passez à la taille au-dessus.",
              "Coupez le Wi-Fi et recommencez : si tout fonctionne, vous êtes bien en local.",
            ],
          },
        },
      ],
    },
    {
      id: "limites",
      h2: "Ce qu'un LLM local fait moins bien",
      body: [
        {
          list: {
            items: [
              "**La qualité** : un petit modèle suit moins bien des consignes longues qu'un grand modèle en ligne.",
              "**La vitesse** : sans carte graphique adaptée, la réponse s'affiche lentement.",
              "**La mémoire de conversation** : Ollama règle par défaut la fenêtre à 4 096 tokens, soit quelques pages. Elle s'augmente, au prix de plus de mémoire.",
              "**Vos documents** : le modèle ne les connaît pas. Il faut un [RAG](/rag) pour les lui faire lire.",
            ],
          },
        },
      ],
    },
    {
      id: "synaptic",
      h2: "Et dans Synaptic ?",
      body: [
        "Soyons précis : la première version de Synaptic n'embarque pas de modèle local. Vos fichiers, l'index et le graphe restent sur votre poste, mais les extraits utiles à une question partent chez le fournisseur de modèle que vous choisissez. Un modèle local est prévu plus tard. La page [IA locale](/ia-locale) détaille ce qui reste et ce qui part.",
      ],
    },
  ],
  faq: [
    { q: "Quel est le meilleur LLM local ?", a: "Celui qui tient à l'aise dans votre mémoire. Avec 16 Go, essayez un modèle d'environ 8 milliards de paramètres, comme qwen3 8b ou ministral-3 8b, et comparez-les sur vos propres questions." },
    { q: "Un LLM local est-il gratuit ?", a: "Le téléchargement l'est pour les modèles ouverts cités ici. Restent le matériel et l'électricité. Lisez la licence du modèle avant un usage commercial." },
    { q: "Peut-on utiliser un LLM local sans carte graphique ?", a: "Oui, avec un petit modèle. Le processeur suffit pour essayer, mais les réponses seront plus lentes." },
    { q: "Un LLM local est-il conforme au RGPD ?", a: "Il évite l'envoi des données à un fournisseur, ce qui simplifie l'analyse. La conformité dépend aussi de vos usages, de vos droits d'accès et de vos durées de conservation." },
  ],
  sources: [
    { label: "Ollama, bibliothèque de modèles", url: "https://ollama.com/library" },
    { label: "Ollama, questions fréquentes", url: "https://docs.ollama.com/faq" },
    { label: "Ollama, fiche de gpt-oss", url: "https://ollama.com/library/gpt-oss" },
    { label: "LM Studio, configuration requise", url: "https://lmstudio.ai/docs/app/system-requirements" },
    { label: "LM Studio, gratuit au travail", url: "https://lmstudio.ai/blog/free-for-work" },
  ],
};
