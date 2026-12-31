import type { Article } from "./types";

export const graphrag: Article = {
  slug: "graphrag",
  keyword: "GraphRAG",
  label: "GraphRAG",
  title: "GraphRAG : ce qu'un graphe apporte, et son prix",
  description:
    "GraphRAG : quand un graphe aide une IA à répondre sur vos documents, ce que coûte l'indexation, et comment trier vos questions avant de vous lancer.",
  h1: "GraphRAG : ce que le graphe ajoute à la recherche",
  lead: "GraphRAG est une méthode publiée par Microsoft Research en 2024. Elle aide surtout pour les questions qui portent sur tout un ensemble de documents, comme « quels problèmes reviennent dans nos missions ? ». Pour retrouver une date ou une clause, une recherche par passages suffit en général. La différence se paie à l'indexation, car un modèle de langage doit lire tout le fonds avant la première question.",
  publishedAt: "2027-02-01",
  updatedAt: "2027-02-01",
  checkedAt: "2026-12-31",
  page: "graphe-de-connaissances",
  sections: [
    {
      id: "questions",
      h2: "Six questions sur quarante bilans de mission",
      body: [
        "Prenons un cabinet fictif qui a gardé quarante bilans de mission. Ses consultants posent six questions. La dernière colonne indique la méthode que nous essaierions en premier.",
        {
          table: {
            head: ["Question", "Où se trouve la réponse", "À essayer d'abord"],
            rows: [
              ["Quand la mission Novalia s'est-elle terminée ?", "Une ligne d'un bilan", "Recherche par passages"],
              ["Quel outil a servi à reprendre les données de Novalia ?", "Un paragraphe", "Recherche par passages"],
              ["Quelles missions ont utilisé le même outil ?", "Plusieurs bilans, reliés par le nom de l'outil", "Graphe, en suivant les liens"],
              ["Qui a déjà travaillé avec ce client et sur ce sujet ?", "Plusieurs bilans, reliés par des personnes", "Graphe, en suivant les liens"],
              ["Quelles causes de retard reviennent le plus ?", "Partout, et nulle part en entier", "Graphe avec résumés"],
              ["Que devrions-nous changer dans nos cadrages ?", "Partout, avec une part de jugement", "Graphe avec résumés, puis relecture humaine"],
            ],
          },
        },
        "Microsoft Research parle de questions locales pour les premières et de questions globales pour les dernières. Une recherche par passages ramène les extraits qui ressemblent à la question. Or aucun bilan ne contient la phrase « les causes de retard qui reviennent le plus ». Elle ramène donc cinq ou dix extraits qui parlent de retard, et le modèle conclut sur ce petit échantillon sans le dire.",
      ],
    },
    {
      id: "methode",
      h2: "Ce que GraphRAG prépare à l'avance",
      body: [
        "La méthode standard demande à un modèle de langage de lire chaque passage, puis de noter les éléments cités (personnes, clients, outils, notions) et les relations entre eux. Un algorithme regroupe ensuite les éléments très liés en « communautés ». Le modèle écrit enfin un résumé pour chaque communauté.",
        "Au moment d'une question globale, le système interroge ces résumés par lots, obtient des réponses partielles, écarte celles qui n'aident pas et rédige une synthèse. Il a donc une vue de tout le fonds, à travers des textes que le modèle a écrits lui-même. Une erreur dans un résumé de communauté se retrouve donc dans la réponse.",
        "La notion de nœud et de lien est expliquée dans [qu'est-ce qu'un graphe de connaissances](/graphe-de-connaissances), et les étapes d'une recherche classique dans [IA RAG](/rag).",
      ],
    },
    {
      id: "cout",
      h2: "Le coût se concentre avant la première question",
      body: [
        "Microsoft donne des rapports de coût, plus utiles qu'un montant qui dépendrait du modèle choisi.",
        {
          table: {
            head: ["Méthode", "Qui construit le graphe", "Coût d'indexation"],
            rows: [
              ["Recherche par passages (vecteurs)", "Pas de graphe", "Référence"],
              ["LazyGraphRAG", "Une analyse grammaticale, sans modèle de langage", "Identique à la recherche par passages"],
              ["FastGraphRAG", "Une analyse grammaticale, puis des résumés écrits par un modèle", "Bien moins cher que la version standard, graphe plus bruité"],
              ["GraphRAG standard", "Un modèle de langage, à chaque étape", "Environ mille fois la recherche par passages"],
            ],
          },
        },
        "La dernière ligne est notre calcul : Microsoft écrit que l'indexation de LazyGraphRAG coûte 0,1 % de celle du GraphRAG complet, et autant que l'indexation par vecteurs. Si indexer vos bilans par vecteurs revient à 2 centimes, comptez donc une vingtaine d'euros avec la version complète. Pour quarante bilans, la dépense passe inaperçue. Pour vingt ans d'archives, elle mérite un devis.",
        "L'extraction du graphe pèse environ 75 % de l'indexation standard, d'après la documentation. C'est la partie que la version rapide remplace par une analyse grammaticale. Son réglage par défaut convient surtout à l'anglais : pour des documents en français, il faut choisir un autre module d'analyse.",
      ],
    },
    {
      id: "preuves",
      h2: "Ce que les publications prouvent, et ce qu'elles laissent ouvert",
      body: [
        "L'article de 2024 compare les réponses sur deux ensembles d'environ un million et 1,7 million de tokens : des transcriptions de podcasts et des articles de presse. GraphRAG y donne des réponses plus complètes et plus variées qu'une recherche par passages, sur des questions globales.",
        "Deux réserves avant d'appliquer ce résultat à vos dossiers. Les réponses ont été comparées par un modèle de langage, sur des critères d'étendue et de variété. Une réponse plus complète n'est pas forcément plus exacte. Et ces textes ne ressemblent pas à un dossier de mission, avec ses versions successives et ses tableaux.",
        "Le billet sur LazyGraphRAG vient de la même équipe et porte sur 5 590 articles de presse et 100 questions créées pour l'essai. Il annonce de meilleurs résultats que les autres méthodes testées pour une fraction du coût. Nous n'avons pas trouvé, dans ces pages, de mesure sur des documents d'entreprise en français.",
        "Regardez aussi l'état du projet. Au 31 décembre 2026, son dépôt GitHub le présente comme un travail de recherche, surtout en maintenance : des corrections, mais pas de nouvelles fonctions. Microsoft précise que ce code n'est pas une offre dont il assure le support. Pour un outil de production, demandez qui le maintiendra.",
      ],
    },
    {
      id: "noms",
      h2: "La panne la plus banale : un client, trois noms",
      body: [
        "Dans les bilans, le même client s'écrit « Novalia », « Groupe Novalia » et « NVL ». Si rien ne les rapproche, le graphe contient trois clients, chacun avec un tiers des liens. La question « qui a déjà travaillé avec ce client ? » renvoie alors une réponse incomplète qui a l'air juste.",
        {
          list: {
            items: [
              "Dressez une liste des noms officiels des clients, des outils et des équipes, avec leurs variantes.",
              "Après l'indexation, cherchez vos dix clients principaux dans le graphe et comptez les doublons.",
              "Regardez aussi les nœuds géants. Un mot comme « projet » relié à tout n'apprend rien.",
              "Prévoyez la mise à jour : un nouveau bilan peut modifier des liens, donc des résumés déjà écrits.",
            ],
          },
        },
      ],
    },
    {
      id: "decision",
      h2: "Classez vos questions avant de choisir",
      body: [
        "Reprenez les questions que l'équipe a vraiment posées le mois dernier et rangez-les en trois piles : un fait, un lien entre documents, une vue d'ensemble. Si la première pile contient presque tout, améliorez d'abord la recherche simple. Le découpage et la qualité des fichiers y changeront davantage de choses qu'un graphe.",
        "Si la deuxième pile grossit, un graphe léger qui relie documents, personnes et notions rend déjà service, sans résumés écrits d'avance. La troisième pile justifie la version complète, à condition que quelqu'un relise les synthèses. Une question d'ensemble posée une fois par an peut aussi se traiter à la main, en lisant quarante bilans.",
        "Synaptic, encore en préparation, part de la deuxième pile : l'application relie les documents d'une équipe dans un graphe conservé sur le poste, et ses agents le parcourent pour répondre en citant les extraits. La liste d'attente est ouverte.",
      ],
    },
  ],
  faq: [
    { q: "Quelle est la différence entre RAG et GraphRAG ?", a: "Le RAG classique cherche les passages qui ressemblent à la question. GraphRAG construit d'abord un graphe des éléments cités dans les documents, avec des résumés par groupe, ce qui aide à répondre sur l'ensemble du fonds." },
    { q: "GraphRAG est-il gratuit ?", a: "Le code est publié par Microsoft sous licence MIT. En revanche, l'indexation standard fait lire tous vos documents par un modèle de langage, et ces appels se paient si le modèle est en ligne. Le dépôt conseille lui-même de commencer petit." },
    { q: "Faut-il une base de données graphe pour l'utiliser ?", a: "Pas pour l'essayer. Commencez avec un petit ensemble de documents et vérifiez que les liens trouvés sont justes. Le choix du stockage vient après, quand le volume et le nombre d'utilisateurs sont connus." },
    { q: "GraphRAG supprime-t-il les erreurs de l'IA ?", a: "Non. Le modèle peut mal lire un passage, oublier un lien ou écrire un résumé inexact. Demandez toujours les documents d'origine derrière une synthèse." },
  ],
  sources: [
    { label: "Microsoft Research, article GraphRAG (arXiv 2404.16130)", url: "https://arxiv.org/abs/2404.16130" },
    { label: "Microsoft Research, billet LazyGraphRAG", url: "https://www.microsoft.com/en-us/research/blog/lazygraphrag-setting-a-new-standard-for-quality-and-cost/" },
    { label: "Documentation GraphRAG, méthodes d'indexation", url: "https://microsoft.github.io/graphrag/index/methods/" },
    { label: "GitHub, dépôt microsoft/graphrag", url: "https://github.com/microsoft/graphrag" },
  ],
};
