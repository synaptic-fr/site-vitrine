import type { Article } from "./types";

export const rechercheSemantique: Article = {
  slug: "recherche-semantique",
  keyword: "recherche sémantique",
  label: "Recherche sémantique",
  title: "Recherche sémantique ou mots-clés : 10 requêtes",
  description:
    "Recherche sémantique : trouver un document sans connaître ses mots exacts. Dix requêtes de travail comparées à la recherche par mots-clés, et leurs limites.",
  h1: "Recherche sémantique : trouver sans le mot exact",
  lead: "La recherche sémantique compare le sens de votre question à celui des textes. Elle trouve « résiliation anticipée » quand vous tapez « sortir du contrat plus tôt ». La recherche par mots-clés cherche les mots que vous écrivez : elle reste meilleure pour un nom, une référence ou une date. Au travail, on a besoin des deux, et beaucoup d'outils les combinent sous le nom de recherche hybride.",
  publishedAt: "2027-02-13",
  updatedAt: "2027-02-13",
  checkedAt: "2026-12-31",
  page: "base-de-connaissances",
  sections: [
    {
      id: "requetes",
      h2: "Dix requêtes, et la méthode qui part gagnante",
      body: [
        "Ce tableau est notre pronostic, fondé sur le fonctionnement des deux méthodes. Vos documents peuvent le contredire, et c'est facile à vérifier.",
        {
          table: {
            head: ["Vous tapez", "Le document contient", "Avantage"],
            rows: [
              ["sortir du contrat plus tôt", "« résiliation anticipée »", "Sens"],
              ["FAC-2026-0412", "« FAC-2026-0412 »", "Mots"],
              ["le client n'était pas content", "« insatisfaction exprimée en comité »", "Sens"],
              ["Kerval", "« Kerval », une seule fois", "Mots"],
              ["comment accueillir un nouveau", "« parcours d'intégration »", "Sens"],
              ["article 12.3", "« 12.3 Pénalités »", "Mots"],
              ["télétravail", "« travail à distance »", "Sens"],
              ["réunion du 14 novembre", "« CR du 14/11 »", "Aucune : la date est écrite autrement"],
              ["missions sans retard", "Beaucoup de textes sur le retard", "Aucune : « sans » est mal compris"],
              ["pénalités de retard Novalia", "« Novalia » et « indemnité en cas de dépassement »", "Les deux ensemble"],
            ],
          },
        },
        "Le résultat : quatre pour le sens, trois pour les mots, deux échecs et une requête qui demande les deux. Une seule méthode vous ferait donc manquer une bonne partie de ces documents.",
      ],
    },
    {
      id: "pourquoi",
      h2: "Pourquoi l'une trouve et l'autre pas",
      body: [
        "La recherche par mots tient une liste : pour chaque mot, les documents qui le contiennent. Elle est rapide, et vous pouvez comprendre un résultat en regardant les mots surlignés. Si le mot n'y est pas, le document n'existe pas pour elle.",
        "La recherche sémantique transforme chaque passage en une suite de nombres qui représente son sens, puis fait de même avec votre question. Elle remonte les passages les plus proches. La documentation de Sentence Transformers, une bibliothèque très utilisée, indique qu'elle s'en sort avec des synonymes, des abréviations et des fautes de frappe. Le calcul est détaillé sur trois phrases dans [embedding](/blog/embedding).",
        "Elle a un défaut gênant au bureau : elle répond presque toujours quelque chose. Cherchez un client qui n'existe pas, et elle vous donnera les passages les moins éloignés. Un résultat vide est parfois une information, et la recherche par mots sait la donner.",
      ],
    },
    {
      id: "hybride",
      h2: "La recherche hybride en un exemple",
      body: [
        "Microsoft décrit le principe pour son propre moteur : les deux recherches partent en même temps, puis leurs classements sont fusionnés. La page précise que les codes de produits, le jargon très spécialisé, les dates et les noms de personnes réussissent mieux avec les mots.",
        "Prenons la dernière ligne du tableau. La recherche par mots place en tête les documents qui citent Novalia, dont beaucoup ne parlent pas de pénalités. La recherche par le sens place en tête les clauses d'indemnité de tous les clients. Le document présent dans les deux listes remonte : c'est la clause d'indemnité du contrat Novalia.",
        "Anthropic a mesuré le même effet en 2024. Dans ses essais, combiner les deux donne de meilleurs résultats que le sens seul. Son exemple parle à tous ceux qui font du support : pour « erreur TS-999 », le sens ramène des pages sur les erreurs en général, et les mots trouvent la bonne.",
      ],
    },
    {
      id: "outil",
      h2: "Que fait l'outil que vous avez déjà ?",
      body: [
        "Les éditeurs emploient volontiers les mots « intelligente » ou « par IA ». Trois requêtes suffisent pour savoir à quoi vous avez affaire. Choisissez un document que vous connaissez bien.",
        {
          list: {
            ordered: true,
            items: [
              "**Un synonyme absent du document.** S'il sort dans les premiers résultats, il y a une part de sens.",
              "**Un numéro ou un code présent une seule fois.** S'il sort en premier, il y a une part de mots exacts.",
              "**Un mot inventé, comme « zorbiflax ».** Si l'outil affiche quand même des résultats sans rien signaler, méfiez-vous de ses réponses quand vous cherchez à prouver une absence.",
            ],
          },
        },
        "Un document qui ne sort dans aucun des deux premiers essais a peut-être un autre problème : il n'est pas indexé, ou vous n'y avez pas accès. Pour SharePoint, les causes sont détaillées dans [recherche SharePoint](/blog/recherche-sharepoint).",
      ],
    },
    {
      id: "ecrire",
      h2: "Écrire sa requête selon la méthode",
      body: [
        {
          table: {
            head: ["Situation", "Avec les mots", "Avec le sens"],
            rows: [
              ["Vous connaissez le document", "Son mot le plus rare : « Kerval avenant »", "Inutile"],
              ["Vous connaissez le sujet", "Deux ou trois synonymes, l'un après l'autre", "Une phrase complète : « que faire quand un client refuse la recette ? »"],
              ["Vous cherchez une exception", "Le mot de l'exception : « sauf », « dérogation »", "Prudence : relire chaque résultat"],
              ["Vous voulez tout trouver", "Plusieurs mots, puis compter", "En complément, pour découvrir d'autres mots à chercher"],
            ],
          },
        },
        "La dernière ligne sert avant un audit ou un litige. Commencez par le sens pour découvrir le vocabulaire employé par les anciens dossiers, puis relancez une recherche par mots avec ces termes. Vous saurez au moins ce que vous avez cherché, et pourrez le refaire.",
      ],
    },
    {
      id: "besoin",
      h2: "Dans quels cas s'en passer",
      body: [
        "Si vos documents portent des noms clairs, si l'équipe emploie les mêmes mots et si l'on cherche surtout des numéros, une recherche classique bien réglée suffit. La recherche sémantique prend de la valeur quand les auteurs changent, que le vocabulaire a évolué ou que des nouveaux arrivent sans connaître vos termes.",
        "Elle demande aussi un index à construire et à tenir à jour, et cet index contient des traces de vos textes. Demandez où il est stocké. Dans Synaptic, en préparation, il restera sur votre poste, avec les fichiers. Les extraits choisis pour répondre partiront, eux, chez le fournisseur d'IA que vous aurez retenu.",
        "Pour situer cette recherche dans un ensemble plus large, avec des fiches validées et des responsables, voyez [base de connaissances](/base-de-connaissances).",
      ],
    },
  ],
  faq: [
    { q: "Qu'est-ce qu'une recherche sémantique ?", a: "Une recherche qui compare le sens de la question et celui des textes, au lieu de chercher les mots à l'identique. Elle s'appuie sur des embeddings, des suites de nombres calculées par un modèle." },
    { q: "La recherche sémantique est-elle une IA générative ?", a: "Non. Elle retrouve des passages existants et ne rédige rien. Un assistant peut l'utiliser pour trouver des extraits, puis demander à un modèle d'écrire la réponse." },
    { q: "Fonctionne-t-elle en français ?", a: "Oui, avec un modèle entraîné sur le français ou sur plusieurs langues. Vérifiez ce point : un modèle conçu pour l'anglais donnera des rapprochements médiocres." },
    { q: "Remplace-t-elle un bon classement ?", a: "Non. Elle aide à trouver un passage, sans dire s'il est à jour ni s'il fait foi. Les versions et les responsables restent à gérer." },
  ],
  sources: [
    { label: "Sentence Transformers, documentation sur la recherche sémantique", url: "https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html" },
    { label: "Microsoft Learn, recherche hybride", url: "https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview" },
    { label: "Anthropic, recherche contextuelle (2024)", url: "https://www.anthropic.com/engineering/contextual-retrieval" },
  ],
};
