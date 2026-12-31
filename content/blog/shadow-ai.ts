import type { Article } from "./types";

export const shadowAi: Article = {
  slug: "shadow-ai",
  keyword: "shadow AI",
  label: "Shadow AI : recenser les usages",
  title: "Shadow AI en entreprise : recenser sans punir",
  description:
    "Shadow AI : ce que disent vraiment les enquêtes de 2026, puis six questions pour recenser les outils d'IA déjà utilisés par l'équipe, sans chasse aux coupables.",
  h1: "Shadow AI : que faire quand l'équipe utilise déjà ses propres outils",
  lead: "Le shadow AI désigne les outils d'IA utilisés au travail sans que l'entreprise les ait fournis ou validés. Commencez par demander ce qui est utilisé, en promettant par écrit qu'il n'y aura pas de sanction pour les réponses. Fournissez ensuite un outil correct pour les usages les plus fréquents. L'interdiction seule fait surtout disparaître l'information.",
  publishedAt: "2027-01-21",
  updatedAt: "2027-01-21",
  checkedAt: "2026-12-31",
  page: "charte-ia-entreprise",
  sections: [
    {
      id: "enquetes",
      h2: "49 % ou 67 % ? Deux enquêtes, deux questions",
      body: [
        "Deux chiffres circulent depuis la fin de 2026. Ils ne se contredisent pas, ils ne mesurent pas la même chose.",
        {
          table: {
            head: ["", "Ipsos bva, baromètre AI-HR", "OpinionWay pour Cegid"],
            rows: [
              ["Chiffre cité", "49 %", "67 %"],
              ["Ce qu'il mesure", "Utilisateurs qui emploient des outils choisis par eux-mêmes, hors de ceux de l'entreprise", "Utilisateurs qui recourent à des outils non fournis par l'entreprise, souvent sans l'en informer"],
              ["Qui a répondu", "1 000 salariés d'organisations d'au moins 100 personnes, dont 678 utilisateurs", "500 salariés de bureau en France"],
              ["Quand", "Octobre 2026", "Mai et juin 2026"],
            ],
          },
        },
        "Le piège est le mot « utilisateurs ». Ces pourcentages ne portent pas sur tous les salariés. Chez Ipsos bva, 68 % des salariés utilisent l'IA au travail, et 49 % d'entre eux sortent du cadre : cela fait environ un salarié sur trois. Chez OpinionWay, 70 % multipliés par 67 % donnent un peu moins d'un salarié de bureau sur deux.",
        "Deux autres réserves. Cegid vend des logiciels de gestion, et commente ces résultats dans ce rôle. Et l'enquête d'Ipsos bva laisse de côté les organisations de moins de 100 personnes : une PME de trente salariés n'y figure pas. L'étude OpinionWay donne un chiffre pour les PME, 77 % des utilisateurs, mais sur une partie seulement des 500 répondants français, donc avec une marge plus large.",
      ],
    },
    {
      id: "cause",
      h2: "Sans stratégie d'IA, presque tout le monde se débrouille",
      body: [
        "Selon Ipsos bva, le recours à des outils extérieurs concerne 88 % des utilisateurs quand l'entreprise n'a pas de stratégie d'IA, contre 33 % quand cette stratégie est jugée claire. L'institut précise qu'il s'agit d'associations, pas de causes démontrées. L'écart reste assez net pour orienter vos priorités : sans outil ni règle, chacun se débrouille.",
        "Autre donnée à garder en tête avant d'écrire à l'équipe : un utilisateur sur trois cache son usage. Les managers ne font pas exception, puisque 39 % de ceux qui utilisent l'IA disent la même chose.",
      ],
    },
    {
      id: "risques",
      h2: "Ce que vous risquez concrètement",
      body: [
        {
          list: {
            items: [
              "Un document de client part chez un fournisseur avec qui vous n'avez pas de contrat.",
              "Une réponse fausse entre dans un livrable sans que personne sache qu'une IA l'a écrite.",
              "Le travail reste dans un compte personnel, et s'en va avec son propriétaire.",
              "Vous payez deux fois : des abonnements remboursés en note de frais, et un outil officiel que personne n'ouvre.",
            ],
          },
        },
        "Dans le cas général, rappelle la CNIL, c'est l'organisme qui engage sa responsabilité en cas de mauvais usage de l'IA par son personnel. Ne pas savoir n'est donc pas une protection.",
      ],
    },
    {
      id: "recensement",
      h2: "Le recensement en six questions",
      body: [
        "Un formulaire anonyme, cinq minutes, une date de fin. En tête, une phrase signée par la direction : « Vos réponses serviront à choisir des outils et à écrire les règles. Elles n'entraîneront aucune sanction. » Si vous ne pouvez pas tenir cette promesse, n'envoyez pas le formulaire.",
        {
          list: {
            ordered: true,
            items: [
              "Pour quelles tâches utilisez-vous une IA ? Donnez un exemple récent.",
              "Avec quels outils, et sur quel type de compte : personnel, professionnel, gratuit, payant ?",
              "Quels documents ou quelles informations y mettez-vous ?",
              "Comment vérifiez-vous le résultat ?",
              "Que vous manque-t-il dans les outils fournis par l'entreprise ?",
              "Qu'aimeriez-vous faire et n'osez-vous pas, faute de règle ?",
            ],
          },
        },
        "La troisième question est la plus sensible. Proposez des cases à cocher (textes publics, notes internes, documents de clients, données sur des personnes) plutôt qu'un champ libre. Dans une équipe de huit, l'anonymat est une fiction : dites-le, et préférez une discussion ouverte menée par quelqu'un qui commence par raconter ses propres usages.",
      ],
    },
    {
      id: "trier",
      h2: "Trier les réponses en trois tas",
      body: [
        {
          table: {
            head: ["Tas", "Exemple", "Décision", "Délai"],
            rows: [
              ["On garde", "Reformuler un texte public", "L'écrire noir sur blanc dans les usages permis", "Cette semaine"],
              ["On remplace", "Résumer des comptes rendus avec un compte personnel", "Fournir un outil sous contrat, montrer comment s'en servir", "Un mois"],
              ["On arrête", "Coller des CV ou des fiches de paie", "Expliquer pourquoi, proposer une autre façon de faire", "Tout de suite"],
            ],
          },
        },
        "Le deuxième tas est généralement le plus gros. Tant que l'outil de remplacement n'est pas là, dites ce qui est toléré en attendant, par exemple des textes dont on a retiré les noms et les chiffres. Un mois de silence ramène tout le monde au point de départ.",
        "Choisissez l'outil d'après les tâches citées, pas d'après sa notoriété. Une équipe qui reformule des courriers n'a pas le même besoin qu'une équipe qui interroge ses archives. Pour ce second cas, nous construisons Synaptic, qui garde les fichiers sur les postes et montre les extraits envoyés au fournisseur d'IA. Il ne réglera rien ce mois-ci : seule sa liste d'attente est ouverte.",
      ],
    },
    {
      id: "surveiller",
      h2: "Peut-on surveiller les connexions ?",
      body: [
        "C'est possible techniquement, mais pas à l'insu des salariés. Le code du travail interdit de collecter une information sur un salarié par un dispositif qui n'a pas été porté à sa connaissance. Dans les entreprises d'au moins cinquante salariés, le comité social et économique est informé et consulté avant la mise en place de moyens permettant de contrôler l'activité. Parlez-en à votre juriste avant d'ouvrir les journaux du pare-feu.",
        "Une liste d'adresses consultées dit qu'un outil est utilisé. Elle n'explique pas pour quelle tâche, ni ce qui manquait. Le formulaire vous l'apprendra.",
      ],
    },
    {
      id: "regle",
      h2: "Fermer la boucle avec une règle courte",
      body: [
        "Publiez le résultat du recensement, même s'il est embarrassant, puis une page qui répond à trois questions : quels outils, quelles données, qui prévenir en cas de doute. Notre [modèle de charte IA](/charte-ia-entreprise) en dix articles sert de base. Pour les informations à ne pas coller dans un assistant, reprenez le tableau de [ChatGPT et données confidentielles](/blog/chatgpt-donnees-confidentielles).",
        "Refaites le recensement au bout de six mois. S'il montre encore beaucoup d'outils extérieurs, regardez d'abord ce que vaut celui que vous avez fourni.",
      ],
    },
  ],
  faq: [
    { q: "Qu'est-ce que le shadow AI ?", a: "C'est l'usage, au travail, d'outils d'IA que l'entreprise n'a ni fournis ni validés. Un salarié qui résume un contrat avec son compte personnel en fait partie, même s'il paie son abonnement." },
    { q: "Quelle différence avec le shadow IT ?", a: "Le shadow IT couvre tous les logiciels et services utilisés sans validation. Le shadow AI en est un cas particulier, avec un risque de plus : le texte envoyé peut être conservé, voire servir à entraîner un modèle, selon l'offre." },
    { q: "Peut-on sanctionner un salarié qui utilise ChatGPT sans accord ?", a: "Cela dépend des règles écrites, de la façon dont elles ont été communiquées et de ce qui a été transmis. C'est une question pour un juriste. Pour un recensement, promettre l'absence de sanction est la seule façon d'obtenir des réponses." },
    { q: "Faut-il bloquer les outils d'IA sur le réseau ?", a: "Un blocage peut se justifier pour un outil précis et risqué. Général, il pousse vers le téléphone personnel, où vous ne voyez plus rien. Fournissez d'abord une solution de remplacement." },
  ],
  sources: [
    { label: "Ipsos bva, baromètre AI-HR (décembre 2026)", url: "https://www.ipsos.com/fr-fr/ia-au-travail-usages-salaries-barometre-ai-hr-2026" },
    { label: "Cegid, étude OpinionWay sur l'IA en entreprise (septembre 2026)", url: "https://www.cegid.com/fr/presse/intelligence-artificielle-en-entreprise-portee-par-les-salaries-et-les-eti" },
    { label: "CNIL, questions-réponses sur l'IA générative", url: "https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative" },
    { label: "Légifrance, code du travail, article L1222-4", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006900861" },
    { label: "Légifrance, code du travail, article L2312-38", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000035610275" },
  ],
};
