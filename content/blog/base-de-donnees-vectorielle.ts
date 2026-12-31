import type { Article } from "./types";

export const baseDeDonneesVectorielle: Article = {
  slug: "base-de-donnees-vectorielle",
  keyword: "base de données vectorielle",
  label: "Base de données vectorielle",
  title: "Base de données vectorielle : quand s'en passer",
  description:
    "Base de données vectorielle : SQLite, PostgreSQL ou moteur dédié, à choisir selon le volume et le nombre d'utilisateurs, avec le calcul de taille à refaire.",
  h1: "Base de données vectorielle : en avez-vous besoin ?",
  lead: "Pour une application utilisée par une personne sur son poste, un fichier SQLite avec une extension suffit. Si vous avez déjà PostgreSQL et plusieurs utilisateurs, ajoutez-lui pgvector. Un moteur dédié se justifie avec des millions de passages, une charge continue et quelqu'un pour l'administrer. Faites le calcul de volume ci-dessous avant de choisir : il écarte souvent cette troisième option.",
  publishedAt: "2027-02-22",
  updatedAt: "2027-02-22",
  checkedAt: "2026-12-31",
  page: "rag",
  sections: [
    {
      id: "role",
      h2: "Ce que fait cette base",
      body: [
        "Pour chercher par le sens, on transforme chaque passage de texte en une liste de nombres, un vecteur. L'article [embedding](/blog/embedding) montre comment sur trois phrases. Une base vectorielle range ces listes et retrouve les plus proches de celle de votre question.",
        "Une base classique répond à « quels contrats finissent en juin ? ». Une base vectorielle répond à « quels passages ressemblent à cette phrase ? ». Dans un projet réel, vous aurez besoin des deux : chercher par le sens, puis filtrer par client, par date ou par droit d'accès.",
      ],
    },
    {
      id: "calcul",
      h2: "Calculez votre volume, il est sans doute petit",
      body: [
        "Un vecteur de 1 024 nombres, à 4 octets chacun, pèse 4 096 octets, soit environ 4 Ko. Supposons vingt passages par document, une hypothèse à remplacer par la vôtre.",
        {
          table: {
            head: ["Documents", "Passages", "Vecteurs seuls", "Situation typique"],
            rows: [
              ["500", "10 000", "Environ 41 Mo", "Les dossiers d'une personne"],
              ["5 000", "100 000", "Environ 410 Mo", "Une petite entreprise"],
              ["50 000", "1 000 000", "Environ 4,1 Go", "Un groupe, ou des archives de plusieurs années"],
              ["500 000", "10 000 000", "Environ 41 Go", "Un service en ligne"],
            ],
          },
        },
        "Ajoutez le texte des passages et l'index de recherche, qui prennent aussi de la place. Même en doublant, les deux premières lignes tiennent sur n'importe quel ordinateur. À ce stade, le choix de la base compte moins que la qualité du [découpage des documents](/blog/chunking).",
      ],
    },
    {
      id: "comparer",
      h2: "Trois familles, comparées par ce qu'elles vous demandent",
      body: [
        {
          table: {
            head: ["", "SQLite et sqlite-vec", "PostgreSQL et pgvector", "Moteur dédié, exemple Qdrant"],
            rows: [
              ["Forme", "Un fichier sur le disque", "Un serveur de base de données", "Un serveur spécialisé"],
              ["Utilisateurs", "Une application à la fois", "Plusieurs", "Plusieurs, charge soutenue"],
              ["Écritures simultanées", "Une à la fois", "Oui", "Oui"],
              ["À administrer", "Presque rien", "Sauvegardes, mises à jour, comptes", "La même chose, plus la mémoire et la sécurité"],
              ["Point faible", "sqlite-vec n'a pas atteint sa version 1", "Il faut savoir gérer PostgreSQL", "Un système de plus à côté de votre base"],
            ],
          },
        },
      ],
    },
    {
      id: "sqlite",
      h2: "SQLite : un seul fichier à gérer",
      body: [
        "Les auteurs de SQLite le recommandent pour un stockage local, avec peu d'écritures simultanées et moins d'un téraoctet de contenu. Une application de bureau entre exactement dans ce cadre. La sauvegarde consiste à copier le fichier, application fermée.",
        "La même page fixe la limite. Évitez SQLite quand plusieurs ordinateurs ouvrent directement la même base à travers le réseau : les verrous de certains systèmes de fichiers partagés fonctionnent mal, et la base peut être corrompue. Poser le fichier sur le lecteur commun de l'équipe est donc une mauvaise idée, même si cela semble marcher la première semaine.",
        "L'extension sqlite-vec ajoute la recherche de vecteurs. Son auteur la décrit comme « assez rapide » et prévient que des changements incompatibles sont à attendre avant la version 1. Notez la version installée, et gardez de quoi reconstruire l'index.",
      ],
    },
    {
      id: "postgres",
      h2: "PostgreSQL : le choix par défaut d'une équipe",
      body: [
        "Avec pgvector, les vecteurs vivent à côté de vos autres données. Un seul système garde le passage, son document, son client et les droits. L'extension demande PostgreSQL 15 ou plus récent, et s'active dans chaque base avec la commande « CREATE EXTENSION vector; ».",
        "Par défaut, la recherche est exacte : tous les vecteurs sont comparés, et aucun bon résultat n'est manqué. Un index approché accélère les choses en acceptant d'en rater quelques-uns. Commencez sans index. Ajoutez-le le jour où l'attente gêne, puis comparez les réponses avant et après, car elles ne seront plus tout à fait les mêmes.",
        "Vérifiez une dernière chose avant de choisir votre modèle : l'index de type HNSW accepte des vecteurs ordinaires jusqu'à 2 000 dimensions. Au-delà, il faut un format plus compact.",
      ],
    },
    {
      id: "dedie",
      h2: "Moteur dédié : ce qu'il ajoute, et ce qu'il réclame",
      body: [
        "Qdrant, un moteur open source, tourne comme un serveur que vos applications interrogent. Il garde par défaut les vecteurs en mémoire vive pour aller vite, et sa documentation reconnaît que cela devient coûteux avec des millions de vecteurs. On peut alors les placer sur disque.",
        "Lisez aussi la page d'installation jusqu'au bout. L'éditeur y prévient que la configuration de départ peut ne pas être assez sûre selon votre situation. Et le basculement automatique en cas de panne ne figure pas dans la version open source, d'après son tableau comparatif. Lancer le conteneur prend une minute ; en faire un service fiable est un travail régulier.",
      ],
    },
    {
      id: "decider",
      h2: "Quatre questions pour trancher",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "**Un seul ordinateur utilise-t-il la base ?** Si oui, prenez SQLite et passez à la suite de votre projet.",
              "**Avez-vous déjà PostgreSQL ?** Si oui, essayez pgvector avant tout nouveau serveur.",
              "**Dépassez-vous le million de passages, avec des recherches en continu ?** Alors un essai chiffré contre un moteur dédié a du sens.",
              "**Qui sera appelé si la base tombe un vendredi soir ?** Sans nom à inscrire ici, choisissez l'option la plus simple.",
            ],
          },
        },
        "Prévoyez dès le départ de pouvoir changer. Gardez le texte des passages, le nom du modèle utilisé et la date de calcul. Avec ces trois éléments, passer d'une base à l'autre revient à relancer un traitement.",
      ],
    },
    {
      id: "sans",
      h2: "Et si vous ne voulez pas choisir ?",
      body: [
        "Une équipe qui veut interroger ses documents n'a pas à connaître ces noms. Les applications toutes faites embarquent leur propre base. Demandez seulement où se trouve l'index, qui peut le lire et comment le supprimer : il contient le texte de vos documents, ou de quoi en retrouver une partie.",
        "Dans Synaptic, que nous préparons, l'index et le graphe restent sur le poste, avec les fichiers. Les extraits utiles à une question partent, eux, chez le fournisseur d'IA que vous choisissez. Le principe complet, de la recherche à la réponse, est décrit dans [IA RAG](/rag), et une liste d'attente est ouverte.",
      ],
    },
  ],
  faq: [
    { q: "Une base vectorielle est-elle obligatoire pour un RAG ?", a: "Non. Il faut un moyen de retrouver les bons passages. Avec peu de documents, une recherche par mots ou une comparaison directe de tous les vecteurs peut suffire." },
    { q: "Peut-on utiliser une base vectorielle sans envoyer ses données en ligne ?", a: "Oui. SQLite, PostgreSQL et la version open source de Qdrant s'installent chez vous. Regardez aussi le modèle qui calcule les vecteurs : s'il est en ligne, le texte de vos passages lui est envoyé." },
    { q: "Quelle différence entre pgvector et PostgreSQL ?", a: "PostgreSQL est la base de données. pgvector est une extension open source qui lui ajoute un type de colonne pour les vecteurs et les opérations pour les comparer." },
    { q: "Que se passe-t-il si l'on change de modèle d'embedding ?", a: "Tous les vecteurs sont à recalculer, car ceux de deux modèles ne se comparent pas. C'est pour cela qu'il faut conserver le texte des passages, et pas seulement les nombres." },
  ],
  sources: [
    { label: "SQLite, les usages adaptés", url: "https://www.sqlite.org/whentouse.html" },
    { label: "sqlite-vec, dépôt GitHub", url: "https://github.com/asg017/sqlite-vec" },
    { label: "pgvector, dépôt GitHub", url: "https://github.com/pgvector/pgvector" },
    { label: "Qdrant, vue d'ensemble", url: "https://qdrant.tech/documentation/overview/" },
    { label: "Qdrant, installation", url: "https://qdrant.tech/documentation/installation/" },
  ],
};
