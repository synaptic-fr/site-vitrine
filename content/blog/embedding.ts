import type { Article } from "./types";

export const embedding: Article = {
  slug: "embedding",
  keyword: "embedding",
  label: "Embedding : définition et exemple",
  title: "Embedding : définition et exemple sans formule",
  description:
    "Embedding : comment une machine rapproche deux textes qui n'ont aucun mot en commun. Un exemple suivi sur trois phrases de contrat, erreurs comprises.",
  h1: "Embedding : comment une machine compare le sens de deux textes",
  lead: "Un embedding est une liste de nombres qui représente le sens d'un texte. Deux textes qui disent la même chose reçoivent des listes proches, même s'ils n'ont aucun mot en commun. C'est ce qui permet de chercher « sortir du contrat » et de trouver une clause de résiliation. C'est aussi ce qui fait confondre une phrase et son contraire.",
  publishedAt: "2027-01-15",
  updatedAt: "2027-01-15",
  checkedAt: "2026-12-31",
  page: "rag",
  sections: [
    {
      id: "phrases",
      h2: "Trois phrases de contrat",
      body: [
        "Voici trois clauses inventées. Lesquelles se ressemblent ?",
        {
          list: {
            items: [
              "**A.** Le prestataire peut résilier le contrat avec un préavis de trois mois.",
              "**B.** Chaque partie peut mettre fin à l'accord en prévenant l'autre un trimestre à l'avance.",
              "**C.** Le prestataire remet son rapport dans un délai de trois mois.",
            ],
          },
        },
        "Une recherche par mots rapproche A et C : « le prestataire », « trois mois ». Un juriste rapproche A et B, qui parlent toutes deux de rompre le contrat. L'embedding sert à obtenir la réponse du juriste.",
      ],
    },
    {
      id: "notes",
      h2: "Donner des notes aux phrases",
      body: [
        "Faisons le travail à la main. On choisit quatre thèmes et on note chaque phrase de 0 à 5 selon la place que le thème y occupe. Les notes sont les nôtres, pour l'exemple.",
        {
          table: {
            head: ["Phrase", "Rupture", "Délai", "Livrable", "Argent"],
            rows: [
              ["A. Résilier avec trois mois de préavis", "5", "4", "0", "0"],
              ["B. Mettre fin en prévenant un trimestre avant", "5", "3", "0", "0"],
              ["C. Remettre un rapport sous trois mois", "0", "4", "5", "0"],
            ],
          },
        },
        "Chaque ligne est un embedding miniature : A devient 5, 4, 0, 0. Pour comparer deux lignes, on calcule un score de proximité. Il vaut 1 quand deux textes ont le même profil, et 0 quand ils n'ont aucun thème en commun. Avec nos notes, A et B obtiennent 0,99. A et C obtiennent 0,39, à cause du délai qu'elles partagent.",
        "Un vrai modèle fait la même chose avec plus de colonnes. Selon la documentation d'Ollama, un embedding compte en général de 384 à 1 024 nombres. Personne n'a choisi les thèmes : le modèle les a appris en lisant des textes, et ses colonnes ne portent pas de nom lisible.",
      ],
    },
    {
      id: "question",
      h2: "Poser une question",
      body: [
        "Un utilisateur tape : « Comment sortir du contrat ? » On note la question avec la même grille. Elle ne parle que de rupture, soit 5, 0, 0, 0.",
        {
          table: {
            head: ["Phrase", "Score avec la question", "Rang"],
            rows: [
              ["B", "0,86", "1"],
              ["A", "0,78", "2"],
              ["C", "0", "3"],
            ],
          },
        },
        "Les deux clauses utiles sortent en tête, alors qu'aucune ne contient « sortir ». B passe devant A parce que nous avons donné un peu moins de poids au délai. L'écart ne signifie pas que B répond mieux. Un score classe des passages, il ne mesure pas une certitude.",
        "C'est l'étape de recherche d'un RAG : les passages les mieux classés sont remis au modèle qui rédige. Le déroulé complet est dans [notre page sur le RAG](/rag).",
      ],
    },
    {
      id: "erreurs",
      h2: "Là où l'exemple se trompe",
      body: [
        "Notons maintenant une quatrième phrase : « Le prestataire ne peut pas résilier le contrat avant trois mois. » Elle parle de rupture et de délai, dans les mêmes proportions que A. Elle reçoit donc 5, 4, 0, 0 et un score de 1 avec A, alors qu'elle dit presque l'inverse.",
        "Les vrais modèles ont ce défaut à un degré variable. Des chercheurs ont testé des systèmes de recherche sur des paires de documents qui ne diffèrent que par une négation. La plupart ne faisaient pas mieux que le hasard, ou faisaient pire. L'étude date de 2024 et portait sur les modèles de l'époque.",
        "Dans des documents d'entreprise, surveillez aussi trois confusions :",
        {
          list: {
            items: [
              "**Les nombres.** Deux clauses identiques, l'une à « trois mois », l'autre à « six mois », peuvent obtenir des scores très proches.",
              "**Les références.** « Article 12.3 » ou « lot 4 » n'ont guère de sens à capter. Une recherche par mots exacts fait mieux.",
              "**Les versions.** La clause de 2022 et celle de 2026 se ressemblent tellement qu'elles sortent ensemble, sans que le score dise laquelle est en vigueur.",
            ],
          },
        },
      ],
    },
    {
      id: "pratique",
      h2: "Ce que cela change dans vos choix",
      body: [
        {
          list: {
            items: [
              "Gardez une recherche par mots à côté de la recherche par le sens. Beaucoup d'outils savent combiner les deux.",
              "Utilisez le même modèle pour les documents et pour les questions. Deux modèles n'ont pas les mêmes colonnes, leurs nombres ne se comparent pas. En changer oblige à recalculer tout l'index.",
              "Prenez un modèle qui connaît le français. EmbeddingGemma (622 Mo) et BGE-M3 (1,2 Go) couvrent chacun plus de cent langues et tournent sur un ordinateur courant.",
              "Regardez la longueur acceptée : environ 2 000 tokens pour le premier, 8 000 pour le second. Un document plus long doit être découpé.",
              "Relisez toujours le passage retrouvé, surtout s'il contient « ne pas », « sauf » ou un chiffre. L'article sur l'[IA qui cite ses sources](/blog/ia-qui-cite-ses-sources) donne la méthode.",
            ],
          },
        },
        "Synaptic, que nous préparons, calcule cet index sur votre poste et lui ajoute un graphe : la recherche suit aussi les liens entre documents. La lecture de la clause reste à votre charge. L'application n'est pas encore sortie, la liste d'attente est ouverte.",
      ],
    },
  ],
  faq: [
    { q: "Qu'est-ce qu'un embedding, en une phrase ?", a: "C'est une suite de nombres calculée par un modèle pour représenter un texte, de façon que deux textes de sens voisin aient des suites voisines." },
    { q: "Quelle différence entre un embedding et un token ?", a: "Un token est un morceau de texte, souvent une partie de mot. Un embedding est le résultat d'un calcul sur ce texte. Dans un RAG, on calcule en général un embedding par passage." },
    { q: "Peut-on retrouver le texte à partir de l'embedding ?", a: "Pas en le lisant : ce ne sont que des nombres. Traitez tout de même l'index comme une donnée confidentielle, car il est tiré de vos documents et souvent rangé à côté des passages en clair." },
    { q: "Faut-il un service en ligne pour calculer des embeddings ?", a: "Non. Ollama fait tourner des modèles d'embedding sur votre ordinateur. Ils sont bien plus légers que les modèles qui rédigent." },
  ],
  sources: [
    { label: "Ollama, documentation des embeddings", url: "https://docs.ollama.com/capabilities/embeddings" },
    { label: "Ollama, fiche d'EmbeddingGemma", url: "https://ollama.com/library/embeddinggemma" },
    { label: "Ollama, fiche de BGE-M3", url: "https://ollama.com/library/bge-m3" },
    { label: "Weller, Lawrie et Van Durme, NevIR: Negation in Neural Information Retrieval (2024)", url: "https://aclanthology.org/2024.eacl-long.139/" },
  ],
};
