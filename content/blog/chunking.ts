import type { Article } from "./types";

export const chunking: Article = {
  slug: "chunking",
  keyword: "chunking",
  label: "Chunking",
  title: "Chunking : découper ses documents pour un RAG",
  description:
    "Chunking : le même article de contrat découpé de trois façons, l'erreur que produit chacune, et un réglage de départ pour contrats, notes et rapports.",
  h1: "Chunking : bien découper ses documents pour un RAG",
  lead: "Le chunking est le découpage des documents en passages, avant de les ranger dans l'index d'un RAG. Suivez d'abord la structure du texte (article, titre, tour de parole), puis limitez la taille. Un bon point de départ : environ 500 tokens par passage, avec le titre du document répété dans chacun. Le réglage qui compte le plus dépend du type de document, et un exemple suffit à le voir.",
  publishedAt: "2027-02-06",
  updatedAt: "2027-02-06",
  checkedAt: "2026-12-31",
  page: "rag",
  sections: [
    {
      id: "extrait",
      h2: "L'extrait et la question",
      body: [
        "Voici un article de contrat inventé, en trois phrases :",
        {
          note: "Article 12. Résiliation. Chaque partie peut résilier le contrat avec un préavis de 60 jours. Par exception, ce préavis est porté à 120 jours pendant la première année. Les commandes en cours restent dues jusqu'à leur terme.",
        },
        "La question : « Le contrat Novalia a six mois. Quel préavis devons-nous respecter ? » La bonne réponse est 120 jours. Regardons ce que chaque découpage permet de trouver, si l'outil ne transmet au modèle que le passage le mieux classé.",
      ],
    },
    {
      id: "trois",
      h2: "Trois découpages, trois réponses",
      body: [
        {
          table: {
            head: ["Méthode", "Passages obtenus", "Réponse probable"],
            rows: [
              ["Tous les 20 mots", "1. « Article 12. Résiliation. [...] un préavis de 60 jours. Par exception, ce préavis est » / 2. « porté à 120 jours pendant la première année. [...] »", "60 jours : le passage 1 contient le mot « préavis », le passage 2 a perdu son sujet"],
              ["Une phrase par passage", "Trois passages, dont « Par exception, ce préavis est porté à 120 jours pendant la première année »", "Incertaine : la règle et l'exception sont séparées, et aucune phrase ne nomme Novalia"],
              ["L'article entier, avec son titre", "« Contrat Novalia, article 12, résiliation : » suivi des trois phrases", "120 jours, avec la règle et l'exception sous les yeux"],
            ],
          },
        },
        "Le premier cas est le plus gênant, car la réponse « 60 jours » cite un vrai passage du vrai contrat. Celui qui vérifie la citation la trouvera exacte. Il faut ouvrir l'article pour voir l'exception.",
        "Dans la pratique, un outil transmet plusieurs passages, ce qui rattrape une partie de ces coupures. Mais il faut que le bon passage soit retrouvé, et un morceau de phrase sans sujet se classe mal.",
      ],
    },
    {
      id: "chiffres",
      h2: "D'où vient le chiffre de 500 tokens",
      body: [
        "Microsoft conseille, pour son moteur de recherche, de commencer avec 512 tokens par passage, soit environ 2 000 caractères en anglais, et un recouvrement de 25 %, soit 128 tokens. Le recouvrement répète la fin d'un passage au début du suivant, pour qu'une idée coupée reste entière quelque part.",
        "La même page cite ailleurs des morceaux de 200 mots avec 10 à 15 % de recouvrement. Ces deux conseils ne se contredisent pas : ils rappellent qu'aucune valeur ne convient à tout. Microsoft précise que des données très structurées demandent moins de recouvrement, et un texte narratif davantage.",
        "Trop petit, un passage perd son contexte. Trop grand, il mélange plusieurs sujets : son embedding devient une moyenne floue, et le modèle lit beaucoup de texte inutile. Si ce mot vous est inconnu, l'article [embedding](/blog/embedding) l'explique sans formule.",
      ],
    },
    {
      id: "types",
      h2: "Un réglage de départ par type de document",
      body: [
        "Ces valeurs sont les nôtres, à corriger d'après vos essais.",
        {
          table: {
            head: ["Document", "Où couper", "Taille maximale", "À répéter dans chaque passage"],
            rows: [
              ["Contrat", "À chaque article, sans séparer règle et exception", "800 tokens", "Nom du contrat, numéro et titre de l'article"],
              ["Compte rendu", "À chaque point de l'ordre du jour", "400 tokens", "Réunion, date, participants"],
              ["Rapport long", "À chaque sous-titre, puis par paragraphes", "500 tokens, recouvrement de 15 %", "Titre du rapport et du chapitre"],
              ["Procédure", "Par étape complète, avec ses avertissements", "500 tokens", "Nom de la procédure et version"],
              ["Questions fréquentes", "Une question et sa réponse, toujours ensemble", "Sans découpage", "Thème"],
              ["Tableau", "Par groupe de lignes, jamais au milieu d'une ligne", "500 tokens", "La ligne d'en-têtes"],
            ],
          },
        },
        "La dernière ligne du tableau explique bien des erreurs de chiffres. Une ligne « 2025 ; 14 ; 3,2 » sans ses en-têtes ne veut plus rien dire. Si votre outil ne sait pas répéter les en-têtes, transformez les petits tableaux en phrases avant l'import.",
      ],
    },
    {
      id: "contexte",
      h2: "Écrire le contexte dans le passage",
      body: [
        "Répéter le titre est la version simple d'une idée mesurée par Anthropic en 2024. Leur exemple : une phrase comme « le chiffre d'affaires a augmenté de 3 % » ne dit ni l'entreprise ni la période. Ils font donc écrire par un modèle, pour chaque passage, 50 à 100 tokens qui le situent dans le document.",
        "Dans leurs essais, ce procédé réduit de 49 % les recherches qui manquent le bon passage, quand il est ajouté à la fois à l'index par le sens et à l'index par mots. Avec un reclassement des résultats en plus, la baisse atteint 67 %. Ces mesures viennent d'un éditeur qui vend des modèles et datent de 2024 : refaites l'essai sur vos fichiers avant d'en attendre autant.",
        "Commencez par le titre et la section, qui ne coûtent rien. Passez aux phrases écrites par un modèle si vos passages restent orphelins, par exemple dans des échanges d'e-mails ou des notes sans titres.",
      ],
    },
    {
      id: "controle",
      h2: "Lisez trente passages au hasard",
      body: [
        "Avant de changer de modèle ou d'outil, affichez trente passages et lisez-les sans ouvrir le document. Pour chacun, posez-vous une question : est-ce que je comprends de quoi et de qui il s'agit ? Si la réponse est non pour plus de cinq d'entre eux, le découpage est à revoir.",
        {
          list: {
            items: [
              "« Celui-ci », « ce préavis », « comme indiqué plus haut » en début de passage : la coupure tombe trop tôt.",
              "Un numéro de page ou un pied de page au milieu d'une phrase : le document a été mal extrait. Voyez [convertir un PDF en Markdown](/blog/convertir-pdf-en-markdown).",
              "Trois sujets dans le même passage : baissez la taille ou coupez aux sous-titres.",
              "Le même texte dix fois : un en-tête répété remplit l'index. Retirez-le.",
            ],
          },
        },
        "Vérifiez aussi si vous avez besoin de découper. Anthropic conseille de donner tout le fonds au modèle quand il fait moins de 200 000 tokens, soit environ 500 pages selon eux. C'est plus simple, mais plus cher à chaque question.",
        "Beaucoup d'applications font ce travail sans vous montrer le résultat. Synaptic, en préparation, découpera lui aussi les documents sur votre poste ; il affichera les extraits derrière chaque réponse, ce qui permet de repérer une coupure malheureuse. Les autres étapes sont décrites dans [IA RAG](/rag).",
      ],
    },
  ],
  faq: [
    { q: "Que veut dire chunking ?", a: "C'est un mot anglais pour « découpage en morceaux ». Dans un RAG, chaque morceau, ou chunk, est indexé séparément et peut être transmis au modèle pour répondre à une question." },
    { q: "Quelle est la meilleure taille de chunk ?", a: "Il n'y en a pas une seule. Partez d'environ 500 tokens en respectant les titres et les paragraphes, puis ajustez selon les erreurs constatées sur vos documents." },
    { q: "À quoi sert le recouvrement ?", a: "Il répète quelques phrases entre deux passages voisins, pour éviter qu'une idée soit coupée en deux. Il devient peu utile si vous coupez à chaque article ou à chaque titre." },
    { q: "Faut-il tout réindexer quand on change le découpage ?", a: "Oui, pour les documents concernés : les passages changent, donc leurs embeddings aussi. Faites vos essais sur un petit ensemble avant de traiter tout le fonds." },
  ],
  sources: [
    { label: "Microsoft Learn, découper des documents pour la recherche", url: "https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents" },
    { label: "Anthropic, recherche contextuelle (2024)", url: "https://www.anthropic.com/engineering/contextual-retrieval" },
  ],
};
