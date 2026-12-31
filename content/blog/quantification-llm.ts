import type { Article } from "./types";

export const quantificationLlm: Article = {
  slug: "quantification-llm",
  keyword: "quantification LLM",
  label: "Quantification LLM : Q4, Q5, Q8",
  title: "Quantification LLM : Q4, Q5 ou Q8, que choisir ?",
  description:
    "Quantification LLM : lire un nom de fichier GGUF, calculer sa taille avant de le télécharger et tester la perte de qualité sur vos propres questions.",
  h1: "Quantification LLM : que veut dire Q4 et que perd-on ?",
  lead: "Quantifier un modèle, c'est arrondir ses nombres pour qu'il prenne moins de place. Q4 signifie environ 4 bits par nombre, au lieu de 16 dans le fichier d'origine courant. Un modèle de 8 milliards de paramètres passe ainsi d'environ 16 Go à 5 Go. Prenez Q4_K_M pour commencer, montez à Q5 ou plus si votre mémoire le permet, et évitez Q3 sauf nécessité.",
  publishedAt: "2027-02-19",
  updatedAt: "2027-02-19",
  checkedAt: "2026-12-31",
  page: "ia-locale",
  sections: [
    {
      id: "nom",
      h2: "Lire le nom du fichier",
      body: [
        "Les modèles à faire tourner chez soi sont souvent distribués au format GGUF. Sa documentation propose une convention de nommage. Voici l'un de ses exemples, découpé : « Grok-100B-v1.0-Q4_0-00003-of-00009.gguf ».",
        {
          table: {
            head: ["Morceau", "Signification", "Ce que vous en faites"],
            rows: [
              ["Grok", "Nom du modèle", "Vérifier sa licence et ses langues"],
              ["100B", "100 milliards de paramètres (B pour « billion »)", "Estimer la taille"],
              ["v1.0", "Version", "Prendre la plus récente"],
              ["Q4_0", "Encodage des poids, ici une quantification sur 4 bits", "Choisir selon la mémoire"],
              ["00003-of-00009", "Troisième fichier sur neuf", "Télécharger les neuf"],
            ],
          },
        },
        "La convention n'est pas toujours suivie : beaucoup de fichiers n'indiquent pas de version. Si le nom commence par « mmproj », il s'agit d'un complément pour les images ou le son, à charger avec le modèle principal. Seul, il ne sert à rien.",
        "Les lettres S, M et L à la fin de Q3_K, Q4_K ou Q5_K distinguent des variantes de même famille. Dans les mesures publiées par llama.cpp, S est la plus petite et L la plus grande.",
      ],
    },
    {
      id: "taille",
      h2: "Calculer la taille avant de télécharger",
      body: [
        "Multipliez le nombre de paramètres, en milliards, par le nombre de bits, puis divisez par 8. Le résultat est en Go. Il faut le nombre réel de bits, un peu supérieur au chiffre du nom. La documentation de llama.cpp le donne pour Llama 3.1 8B :",
        {
          table: {
            head: ["Format", "Bits par poids", "Taille mesurée (Gio)"],
            rows: [
              ["Q3_K_M", "4,00", "3,74"],
              ["Q4_K_M", "4,89", "4,58"],
              ["Q5_K_M", "5,70", "5,33"],
              ["Q6_K", "6,56", "6,14"],
              ["Q8_0", "8,50", "7,95"],
              ["F16", "16,00", "14,96"],
            ],
          },
        },
        "Vérifions : 8 × 4,89 ÷ 8 = 4,89 Go. La table indique 4,58 Gio, ce qui revient au même, car un Gio vaut environ 1,07 Go. La même page annonce d'ailleurs 4,9 Go pour ce modèle.",
        "Appliquons la formule à d'autres tailles, avec des arrondis au dixième :",
        {
          table: {
            head: ["Modèle", "Q4_K_M", "Q5_K_M", "Q8_0"],
            rows: [
              ["4 milliards", "2,4 Go", "2,9 Go", "4,3 Go"],
              ["8 milliards", "4,9 Go", "5,7 Go", "8,5 Go"],
              ["14 milliards", "8,6 Go", "10 Go", "14,9 Go"],
              ["24 milliards", "14,7 Go", "17,1 Go", "25,5 Go"],
            ],
          },
        },
        "Ces chiffres valent pour le fichier. En marche, ajoutez la place de la conversation, celle du système et des logiciels ouverts. Sur un ordinateur de 16 Go, un fichier de 9 Go est déjà un choix tendu. L'article [PC pour IA locale](/blog/pc-pour-ia-locale) détaille les configurations.",
      ],
    },
    {
      id: "perte",
      h2: "Ce que l'on perd vraiment",
      body: [
        "La documentation de llama.cpp prévient que l'opération peut réduire la précision du modèle. Une étude de janvier 2026 a mesuré l'effet sur Llama 3.1 8B Instruct, avec treize formats et cinq épreuves : calcul, bon sens, respect des consignes, connaissances, véracité.",
        {
          list: {
            items: [
              "La version d'origine en 16 bits obtient une moyenne de 69,47.",
              "Q5_0 obtient 69,92. L'auteur se garde d'y voir un progrès : l'écart peut venir du hasard des épreuves.",
              "Q3_K_S, la plus compressée, tombe à 65,49, soit presque 4 points de moins.",
            ],
          },
        },
        "Autrement dit, la perte est négligeable pour ce format à 5 bits et nette pour le plus compressé. Deux réserves : l'étude porte sur un seul modèle, et ses épreuves sont en grande partie en anglais. Vos contrats en français n'y figurent pas.",
        "On y gagne aussi en vitesse. Sur la machine de test de llama.cpp, le même modèle écrit environ 72 tokens par seconde en Q4_K_M, contre 29 en F16. Votre ordinateur donnera d'autres valeurs.",
      ],
    },
    {
      id: "dilemme",
      h2: "Un grand modèle en Q4 ou un petit en Q8 ?",
      body: [
        "Avec 9 Go disponibles, vous avez le choix entre 14 milliards de paramètres en Q4_K_M (8,6 Go) et 8 milliards en Q8_0 (8,5 Go). Nous essaierions le plus grand d'abord, car un modèle plus grand sait en général plus de choses. Les résultats que nous avons pu lire dans l'étude ne détaillent pas Q4_K_M : l'essai suivant tranchera pour vos questions.",
        "En revanche, un très grand modèle en Q2 ou en Q3 pour « le faire rentrer » déçoit souvent : on additionne la perte de qualité et une mémoire pleine à craquer.",
      ],
    },
    {
      id: "essai",
      h2: "L'essai à faire sur vos questions",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Choisissez un modèle et téléchargez-le en deux formats, par exemple Q4_K_M et Q8_0.",
              "Écrivez douze questions : quatre calculs ou comparaisons de dates, quatre extractions dans un texte collé, quatre consignes de forme (« réponds en trois lignes, sans liste »).",
              "Posez-les aux deux versions, chacune dans une conversation neuve, avec les mêmes réglages.",
              "Mélangez les réponses et faites-les noter par un collègue qui ne sait pas laquelle vient d'où.",
              "Si l'écart est de une ou deux réponses, gardez le petit fichier. S'il porte surtout sur les calculs, montez d'un cran.",
            ],
          },
        },
        "Les calculs et les consignes strictes sont de bons révélateurs. Dans une conversation ordinaire, les deux versions paraîtront identiques, et l'essai ne vous apprendra rien.",
      ],
    },
    {
      id: "pieges",
      h2: "Trois pièges",
      body: [
        {
          list: {
            items: [
              "**Quantifier deux fois.** Partir d'un Q8 pour fabriquer un Q4 peut dégrader fortement le résultat, selon llama.cpp. Partez du fichier en 16 bits.",
              "**Comparer deux modèles à formats différents.** Si l'un est en Q4 et l'autre en Q8, vous ne saurez pas ce que vous mesurez.",
              "**Accuser la quantification.** Une réponse fausse sur vos documents vient plus souvent du passage retrouvé que du modèle. Le tableau de pannes de notre [RAG local](/blog/rag-local) aide à faire la différence.",
            ],
          },
        },
        "Pour choisir le modèle lui-même, lisez [LLM local](/blog/llm-local). Nous ne proposons pas encore cette brique : la première version de Synaptic, en préparation, s'appuiera sur un modèle externe avec votre clé, et un modèle local est prévu plus tard. La page [IA locale](/ia-locale) dit ce qui restera sur le poste et ce qui en sortira, et permet de rejoindre la liste d'attente.",
      ],
    },
  ],
  faq: [
    { q: "Que signifie Q4_K_M ?", a: "Un encodage sur 4 bits environ, de la famille K, en variante moyenne. En pratique, ce format occupe 4,89 bits par poids sur Llama 3.1 8B, d'après la documentation de llama.cpp." },
    { q: "Quelle quantification pour 16 Go de mémoire ?", a: "Un modèle de 8 milliards de paramètres en Q4_K_M ou en Q5_K_M laisse une marge confortable. Avec 14 milliards en Q4_K_M, fermez les autres applications et surveillez la mémoire." },
    { q: "La quantification change-t-elle la confidentialité ?", a: "Non. Elle réduit la taille du modèle. Elle aide seulement à le faire tenir sur votre ordinateur, ce qui évite d'envoyer vos textes à un service en ligne." },
    { q: "Faut-il quantifier soi-même ?", a: "Rarement. Les modèles répandus existent déjà en plusieurs formats. Le faire soi-même se justifie pour un modèle récent ou modifié, en partant du fichier d'origine." },
  ],
  sources: [
    { label: "llama.cpp, documentation de l'outil de quantification", url: "https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md" },
    { label: "ggml, description du format GGUF", url: "https://raw.githubusercontent.com/ggml-org/ggml/master/docs/gguf.md" },
    { label: "Uygar Kurt, Which Quantization Should I Use? (arXiv, janvier 2026)", url: "https://arxiv.org/abs/2601.14277" },
    { label: "alphaXiv, présentation de l'étude et de ses résultats chiffrés", url: "https://www.alphaxiv.org/abs/2601.14277" },
  ],
};
