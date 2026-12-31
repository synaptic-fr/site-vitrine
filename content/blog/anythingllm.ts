import type { Article } from "./types";

export const anythingllm: Article = {
  slug: "anythingllm",
  keyword: "AnythingLLM",
  label: "AnythingLLM : prise en main",
  title: "AnythingLLM : l'essayer sur vos documents",
  description:
    "AnythingLLM : version de bureau ou serveur, réglage à changer pour des documents en français, connexions sortantes à connaître et limites pour une équipe.",
  h1: "AnythingLLM : interroger ses documents, prise en main et limites",
  lead: "AnythingLLM convient bien à une personne qui veut interroger ses fichiers sur son ordinateur, gratuitement. Pour une petite équipe, il faut la version serveur, avec quelqu'un pour l'installer et l'entretenir. Dans les deux cas, changez un réglage avant de juger le résultat : le modèle d'index fourni par défaut a surtout été entraîné sur des textes en anglais.",
  publishedAt: "2027-02-25",
  updatedAt: "2027-02-25",
  checkedAt: "2026-12-31",
  page: "ia-locale",
  sections: [
    {
      id: "avant",
      h2: "Sur quoi repose cet article",
      body: [
        "Nous avons lu la documentation et le dépôt officiel le 31 décembre 2026. Nous n'avons pas testé l'application pour cet article, ni audité sa sécurité. Nous préparons par ailleurs un logiciel qui répond à un besoin voisin : lisez-nous avec cela en tête.",
        "Le code est publié sous licence MIT, qui permet l'usage en entreprise. L'éditeur, Mintplex Labs, propose aussi une version hébergée, que nous laissons de côté ici.",
      ],
    },
    {
      id: "versions",
      h2: "Bureau ou serveur : le choix qui décide de tout",
      body: [
        {
          table: {
            head: ["", "Application de bureau", "Version serveur (Docker)"],
            rows: [
              ["Installation", "Un installateur pour Mac, Windows ou Linux", "Un conteneur à déployer"],
              ["Utilisateurs", "Un seul", "Plusieurs, avec des rôles"],
              ["Droits par espace de travail", "Non", "Oui"],
              ["Mot de passe", "Non", "Oui"],
              ["Accès par le navigateur", "Non", "Oui"],
              ["Modèle local intégré", "Oui", "Oui, à activer"],
            ],
          },
        },
        "L'absence de mot de passe sur la version de bureau n'est pas un défaut caché : l'application compte sur la session de votre ordinateur. Verrouillez-la et chiffrez le disque.",
        "Ne cherchez pas à partager une application de bureau entre collègues. Un réglage nommé « Enable network discovery » ouvre son interface technique au réseau local, sans compte ni authentification. Il est désactivé au départ. Laissez-le ainsi, sauf besoin précis.",
      ],
    },
    {
      id: "demarrer",
      h2: "Une première heure utile",
      body: [
        "Les menus sont cités en anglais, tels que dans la documentation.",
        {
          list: {
            ordered: true,
            items: [
              "Installez l'application, puis choisissez le modèle qui rédige : le moteur intégré, Ollama, ou un service en ligne avec votre clé.",
              "Changez le modèle d'index avant d'importer quoi que ce soit. La section suivante explique pourquoi.",
              "Créez un espace de travail pour un seul sujet, avec dix à vingt fichiers.",
              "Importez les fichiers dans l'espace, pas seulement dans la discussion. Un document joint à une discussion n'est pas disponible dans les autres.",
              "Posez cinq questions dont vous connaissez la réponse. Ouvrez les sources affichées avant de lire le texte.",
            ],
          },
        },
        "Un document joint à une discussion est transmis en entier au modèle, s'il tient dans sa mémoire de travail. Un document importé dans l'espace est découpé, et seuls quelques passages sont transmis. Pour résumer un contrat, joignez-le. Pour chercher dans quarante contrats, importez-les.",
      ],
    },
    {
      id: "francais",
      h2: "Le réglage à changer pour des documents en français",
      body: [
        "AnythingLLM fournit un petit modèle d'index, all-MiniLM-L6-v2, de 25 Mo. Sa documentation précise qu'il a surtout été entraîné sur des documents en anglais. Avec des fichiers en français, la recherche risque donc de passer à côté de bons passages, et vous accuserez à tort le modèle qui rédige.",
        "L'application accepte d'autres modèles, par exemple à travers Ollama ou LM Studio. Prenez-en un qui annonce le français ; l'article [embedding](/blog/embedding) en cite deux. Faites-le au début, car changer de modèle oblige à recalculer l'index de tous les documents.",
      ],
    },
    {
      id: "pannes",
      h2: "Si les réponses sont mauvaises",
      body: [
        "La documentation donne un ordre d'essai. Nous l'avons résumé, du plus simple au plus coûteux.",
        {
          table: {
            head: ["Réglage de l'espace", "Valeur de départ", "Ce que conseille l'éditeur"],
            rows: [
              ["« Document similarity threshold »", "Score minimal de 20 %", "Passer à « No Restriction » si de bons passages sont écartés"],
              ["« Search Preference »", "Recherche simple", "Essayer « Accuracy Optimized », un peu plus lent"],
              ["« Max Context Snippets »", "Non précisée dans la page lue", "Rester entre 4 et 6 pour la plupart des modèles"],
              ["Épingler un document", "Désactivé", "Le donner en entier au modèle, en dernier recours"],
            ],
          },
        },
        "Changez un réglage à la fois, puis reposez les cinq mêmes questions. Si le texte extrait d'un PDF est illisible, aucun de ces réglages n'y fera rien : il s'agit sans doute d'un scan.",
      ],
    },
    {
      id: "sorties",
      h2: "Ce qui peut sortir de votre ordinateur",
      body: [
        "« Local » décrit le réglage de départ, pas une garantie. Le dépôt officiel liste les connexions possibles :",
        {
          table: {
            head: ["Connexion", "Ce qui part", "Comment l'éviter"],
            rows: [
              ["Modèle en ligne (OpenAI, Mistral, Anthropic et autres)", "La question et les passages transmis", "Choisir un modèle local"],
              ["Modèle d'index en ligne", "Le texte de vos documents, à l'import", "Garder un modèle d'index local"],
              ["Base vectorielle en ligne", "Les vecteurs et les données rangées avec", "Garder LanceDB, la base par défaut"],
              ["Statistiques d'usage", "Des événements anonymes : type d'installation, modèle employé, envoi d'un message sans son contenu", "Menu « Privacy », ou variable DISABLE_TELEMETRY réglée sur « true »"],
              ["Téléchargement de modèles et de fichiers techniques", "Une requête vers le serveur de l'éditeur ou GitHub", "Préparer l'application en ligne, puis couper le réseau"],
            ],
          },
        },
        "La deuxième ligne est la plus trompeuse. Une question envoie quelques passages. Un import avec un modèle d'index en ligne envoie tout le dossier. Et les agents intégrés peuvent aller sur le web : désactivez ce dont vous n'avez pas l'usage.",
        "Pour effacer un document, le retirer de l'espace ne suffit pas. La documentation indique qu'il reste dans « My Documents », avec son texte extrait. Supprimez-le à cet endroit pour qu'il disparaisse de l'application.",
      ],
    },
    {
      id: "equipe",
      h2: "Suffit-il pour une petite équipe ?",
      body: [
        {
          table: {
            head: ["Votre situation", "Notre avis"],
            rows: [
              ["Une personne, des documents à garder chez soi", "Oui, avec la version de bureau"],
              ["Trois à dix personnes, et un collègue à l'aise avec Docker", "Oui, avec la version serveur, après un essai d'un mois"],
              ["Une équipe sans administrateur", "Plutôt non : mises à jour, sauvegardes et comptes n'attendront pas"],
              ["Un besoin de réponses exactes sur des tableaux", "À tester d'abord, comme avec tout outil de ce type"],
            ],
          },
        },
        "Sur le principe général et les pannes communes à ces outils, lisez [RAG local](/blog/rag-local).",
        "Notre projet, Synaptic, fait des choix différents. Il reliera les documents dans un graphe, avec cinq agents aux rôles définis, et affichera le coût de chaque réponse. Il ne remplacera pas AnythingLLM pour un usage entièrement hors ligne : sa première version enverra les extraits utiles à un fournisseur d'IA externe. Et AnythingLLM a un avantage évident, il existe déjà. La page [IA locale](/ia-locale) détaille notre partage entre poste et fournisseur, et donne accès à la liste d'attente.",
      ],
    },
  ],
  faq: [
    { q: "AnythingLLM est-il gratuit ?", a: "Oui pour l'application de bureau et la version à installer soi-même, sous licence MIT. Vous payez à part un éventuel modèle en ligne ou un serveur. L'éditeur propose aussi une offre hébergée, dont nous n'avons pas relevé le prix." },
    { q: "Quelle différence entre AnythingLLM et Ollama ?", a: "Ollama fait tourner des modèles. AnythingLLM ajoute l'interface, les espaces de travail et la recherche dans vos documents. Les deux se combinent, et AnythingLLM possède aussi son propre moteur." },
    { q: "AnythingLLM fonctionne-t-il sans internet ?", a: "Une fois l'application, le modèle qui rédige et le modèle d'index téléchargés, les réponses peuvent être produites sur le poste. Coupez le réseau et posez une question pour le vérifier dans votre configuration." },
    { q: "Peut-on limiter l'accès à certains documents ?", a: "Seulement avec la version serveur, qui gère des utilisateurs, des rôles et l'accès aux espaces de travail. L'application de bureau s'adresse à une seule personne." },
  ],
  sources: [
    { label: "AnythingLLM, dépôt GitHub (licence, fonctions, connexions sortantes)", url: "https://github.com/Mintplex-Labs/anything-llm" },
    { label: "AnythingLLM, version de bureau ou Docker", url: "https://docs.anythingllm.com/installation-desktop/overview" },
    { label: "AnythingLLM, modèle d'index par défaut", url: "https://docs.anythingllm.com/setup/embedder-configuration/local/built-in" },
    { label: "AnythingLLM, utiliser des documents", url: "https://docs.anythingllm.com/chatting-with-documents/introduction" },
    { label: "AnythingLLM, confidentialité et suppression", url: "https://docs.anythingllm.com/features/privacy-and-data-handling" },
  ],
};
