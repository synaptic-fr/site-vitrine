import type { Article } from "./types";

export const pcIaLocale: Article = {
  slug: "pc-pour-ia-locale",
  keyword: "PC pour IA locale",
  label: "Quel PC pour IA locale ?",
  title: "PC pour IA locale : quelle configuration ?",
  description:
    "PC pour IA locale : combien de mémoire, quelle carte graphique, PC ou Mac ? Les configurations utiles selon la taille du modèle, avant d'acheter du matériel.",
  h1: "Quel PC pour IA locale ? La configuration selon vos besoins",
  lead: "Pour une IA locale, la mémoire compte plus que le processeur. Visez 16 Go pour essayer, 32 Go pour travailler. Sur un PC, une carte graphique avec beaucoup de mémoire dédiée change la vitesse. Avant d'acheter, testez un petit modèle sur votre machine actuelle.",
  publishedAt: "2027-01-02",
  updatedAt: "2027-01-02",
  checkedAt: "2026-12-23",
  page: "ia-locale",
  sections: [
    {
      id: "regle",
      h2: "La règle : le modèle doit tenir en mémoire",
      body: [
        "Un modèle se charge en entier. S'il tient dans la mémoire de la carte graphique, la réponse est rapide. S'il déborde dans la mémoire de l'ordinateur, il ralentit. S'il ne tient nulle part, il ne démarre pas.",
        "Regardez donc la taille du modèle et ajoutez une marge pour le système et la conversation. Les tailles ci-dessous viennent de la bibliothèque Ollama, les configurations sont nos estimations.",
        {
          table: {
            head: ["Usage", "Modèles, avec leur taille", "Configuration à viser"],
            rows: [
              ["Essayer", "qwen3 4b (2,5 Go), gemma3 4b (3,4 Go)", "8 à 16 Go de mémoire, sans carte graphique dédiée"],
              ["Rédiger et résumer", "qwen3 8b (5,2 Go), gemma3 12b (8,2 Go)", "16 à 32 Go, ou une carte graphique de 8 à 12 Go"],
              ["Travailler chaque jour", "gpt-oss 20b (14 Go), mistral-small 24b (14 Go)", "32 Go, ou une carte graphique de 16 à 24 Go"],
              ["Très grands modèles", "gpt-oss 120b (65 Go)", "Une station de travail : au moins 80 Go de mémoire accessible au modèle"],
            ],
          },
        },
      ],
    },
    {
      id: "composants",
      h2: "Ce qui compte, dans l'ordre",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "**La mémoire de la carte graphique**, ou VRAM. À budget égal, prenez la carte qui en a le plus.",
              "**La mémoire vive.** Avec 32 Go, vous gardez vos autres logiciels ouverts.",
              "**Le disque.** Quelques modèles occupent vite 50 Go. Un SSD raccourcit leur chargement.",
              "**Le processeur.** Il compte surtout si vous n'avez pas de carte graphique adaptée.",
            ],
          },
        },
      ],
    },
    {
      id: "mac",
      h2: "PC ou Mac ?",
      body: [
        "Sur un Mac à puce Apple, le processeur et la partie graphique partagent la même mémoire. Un Mac de 32 Go peut donc charger des modèles qui demanderaient une carte coûteuse sur PC. En échange, cette mémoire ne s'ajoute pas après l'achat.",
        "Un PC de bureau évolue plus facilement : vous pouvez changer la carte plus tard. Vérifiez la compatibilité avec le logiciel choisi. Ollama prend en charge les cartes Nvidia et AMD récentes ainsi que les Mac. LM Studio recommande 16 Go de mémoire et, sous Windows, au moins 4 Go de VRAM ; il ne fonctionne pas sur les Mac Intel.",
      ],
    },
    {
      id: "tester",
      h2: "Testez avant d'acheter",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Installez Ollama ou LM Studio sur votre machine actuelle.",
              "Essayez un modèle de 4 milliards de paramètres sur vos vraies questions.",
              "Notez ce qui bloque : la qualité ou la vitesse.",
              "Si la qualité manque, il faudra un modèle plus grand, donc plus de mémoire. Si la vitesse manque, il faudra une carte graphique.",
            ],
          },
        },
        "Pour choisir le modèle de départ, voyez [quel LLM local installer](/blog/llm-local).",
      ],
    },
    {
      id: "alternative",
      h2: "Et si votre PC ne suffit pas ?",
      body: [
        "Il existe un entre-deux : garder les documents et leur index sur le poste, et n'envoyer au modèle en ligne que les extraits utiles à une question. Un ordinateur de bureau courant suffit, puisque le modèle tourne ailleurs. Ce n'est pas du tout local, et il faut le savoir. Synaptic fait ce choix pour sa première version ; la page [IA locale](/ia-locale) explique ce qui sort du poste.",
      ],
    },
  ],
  faq: [
    { q: "Combien de RAM faut-il pour une IA locale ?", a: "16 Go pour des modèles d'environ 8 milliards de paramètres, 32 Go pour des modèles de 20 à 24 milliards. Avec 8 Go, restez sur les plus petits." },
    { q: "Peut-on faire tourner une IA locale sans carte graphique ?", a: "Oui, avec un petit modèle. La réponse sera plus lente, mais cela suffit pour essayer." },
    { q: "Un mini PC convient-il à une IA locale ?", a: "Oui pour les petits modèles, s'il a 16 Go de mémoire ou plus. Pour les modèles plus grands, l'absence de carte graphique dédiée se fera sentir." },
    { q: "Un PC portable suffit-il ?", a: "Oui, avec 16 Go de mémoire et un modèle de taille modeste. Attendez-vous à du bruit et à une batterie qui baisse vite." },
  ],
  sources: [
    { label: "Ollama, bibliothèque de modèles", url: "https://ollama.com/library" },
    { label: "Ollama, cartes graphiques prises en charge", url: "https://docs.ollama.com/gpu" },
    { label: "Ollama, fiche de gpt-oss", url: "https://ollama.com/library/gpt-oss" },
    { label: "Ollama, fiche de mistral-small", url: "https://ollama.com/library/mistral-small" },
    { label: "LM Studio, configuration requise", url: "https://lmstudio.ai/docs/app/system-requirements" },
  ],
};
