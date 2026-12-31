import type { Article } from "./types";

export const systemeMultiAgents: Article = {
  slug: "systeme-multi-agents",
  keyword: "système multi-agents",
  label: "Système multi-agents",
  title: "Système multi-agents : est-ce utile pour vous ?",
  description:
    "Système multi-agents : le calcul des erreurs de relais, un appel d'offres réparti entre quatre rôles et les cas où un seul agent fait aussi bien.",
  h1: "Système multi-agents : quand plusieurs agents valent mieux qu'un",
  lead: "Prenez plusieurs agents quand le travail se découpe en parties indépendantes, ou quand il faut un regard séparé pour contrôler. Gardez-en un seul si chaque étape dépend de la précédente : vous paieriez davantage pour multiplier les malentendus. Dans le doute, commencez avec un agent et une bonne consigne, puis ajoutez un second rôle, celui qui vérifie.",
  publishedAt: "2027-02-26",
  updatedAt: "2027-02-26",
  checkedAt: "2026-12-31",
  page: "agents-ia",
  sections: [
    {
      id: "definition",
      h2: "Plusieurs agents, ou plusieurs consignes ?",
      body: [
        "Un agent est un modèle qui reçoit une mission, dispose d'outils et agit en plusieurs étapes. Un système multi-agents en fait travailler plusieurs, chacun avec sa consigne, ses outils et sa propre mémoire de travail. Souvent, l'un d'eux répartit les tâches et rassemble les résultats.",
        "Le mot « équipe » entretient une confusion. Ces agents ne se connaissent pas et ne devinent rien. Ce que le premier n'écrit pas, le deuxième l'ignore. Toute la difficulté est dans ce passage de relais.",
      ],
    },
    {
      id: "relais",
      h2: "Le calcul des relais",
      body: [
        "Supposons que chaque étape réussisse 95 fois sur 100, sans que personne ne contrôle entre deux. Les chances que toute la chaîne soit juste se multiplient :",
        {
          table: {
            head: ["Étapes à la suite", "Étape fiable à 95 %", "Étape fiable à 90 %"],
            rows: [
              ["1", "95 %", "90 %"],
              ["3", "86 %", "73 %"],
              ["5", "77 %", "59 %"],
              ["8", "66 %", "43 %"],
            ],
          },
        },
        "Le modèle est simplifié : dans la réalité, une étape rattrape parfois l'erreur d'une autre, et parfois l'aggrave. L'idée reste valable. Ajouter un agent dans la chaîne ajoute une occasion de se tromper, sauf si son travail consiste à contrôler.",
        "Des chercheurs ont mesuré le phénomène sur sept systèmes multi-agents open source. Les taux d'échec allaient de 41 % à 86,7 % selon le système et l'épreuve. Ils classent les causes en trois familles : la conception du système, les malentendus entre agents et la vérification du résultat. L'étude date de 2025 et porte surtout sur du code et des problèmes de mathématiques. Ne reportez pas ses chiffres sur vos propres tâches.",
      ],
    },
    {
      id: "cout",
      h2: "Et le calcul du coût",
      body: [
        "Anthropic a donné en 2025 des ordres de grandeur sur ses usages : environ quatre fois plus de tokens qu'une discussion pour un agent, et quinze fois plus pour un système multi-agents. Entre les deux, le rapport est donc proche de quatre. L'article [agentic RAG](/blog/agentic-rag) montre d'où vient cette dépense, tour par tour.",
        "La même équipe rapporte un gain net sur une évaluation interne de recherche : son système à plusieurs agents dépassait de 90,2 % un agent seul. La tâche s'y prêtait, avec beaucoup de pistes à explorer en parallèle. Elle ajoute que les travaux où tous les agents doivent partager le même contexte s'y prêtent mal.",
      ],
    },
    {
      id: "exemple",
      h2: "Un appel d'offres entre quatre rôles",
      body: [
        "Lioran, une société d'ingénierie inventée, répond à une consultation de 140 pages. Voici un partage qui a du sens.",
        {
          table: {
            head: ["Rôle", "Reçoit", "Rend", "N'a pas le droit de"],
            rows: [
              ["Lecteur", "Le règlement et le cahier technique", "Une liste d'exigences, avec la page de chacune", "Interpréter une exigence ambiguë"],
              ["Documentaliste", "La liste d'exigences", "Pour chaque ligne, une preuve interne ou « rien trouvé »", "Proposer une preuve sans document"],
              ["Rédacteur", "Les exigences et les preuves", "Un projet de réponse", "Ajouter un chiffre absent des preuves"],
              ["Contrôleur", "Le dossier et le projet, sans les échanges", "La liste des écarts", "Corriger le texte lui-même"],
            ],
          },
        },
        "Le contrôleur ne voit pas les échanges précédents. C'est volontaire : s'il lisait les justifications du rédacteur, il risquerait de les reprendre. Il compare deux documents, comme le ferait un collègue qui n'a pas suivi le dossier.",
        "Regardez maintenant l'endroit fragile. Si le lecteur manque l'exigence de la page 87, les trois autres travaillent proprement sur une liste incomplète. Une personne doit donc valider la liste d'exigences avant la suite. C'est le contrôle humain le plus rentable de la chaîne, et il se place au début.",
      ],
    },
    {
      id: "consigne",
      h2: "Une consigne de relais qui tient",
      body: [
        "Anthropic explique que ses premières consignes étaient trop courtes, et que des agents refaisaient la même recherche. L'entreprise en a tiré quatre points à donner à chaque agent : un objectif, un format de sortie, les outils et les sources à employer, et des limites claires. Pour notre documentaliste, cela donne :",
        {
          list: {
            items: [
              "**Objectif.** Trouver, pour chaque exigence de la liste, un document interne qui prouve que nous la remplissons.",
              "**Format.** Un tableau : numéro de l'exigence, nom du document, page, phrase recopiée.",
              "**Sources.** Le dossier « Références 2024-2026 » seulement.",
              "**Limites.** Trois recherches au plus par exigence. Sans résultat, écrire « rien trouvé » et passer à la suivante.",
            ],
          },
        },
        "La dernière ligne évite deux pannes : l'agent qui cherche sans fin, et celui qui préfère une preuve médiocre au vide.",
      ],
    },
    {
      id: "seul",
      h2: "Quand un seul agent suffit",
      body: [
        {
          table: {
            head: ["Tâche", "Un ou plusieurs ?", "Pourquoi"],
            rows: [
              ["Retrouver un délai dans un contrat", "Un seul", "Une question, un document"],
              ["Rédiger une note de deux pages", "Un seul", "Tout dépend du même contexte"],
              ["Comparer douze fournisseurs", "Plusieurs", "Douze recherches indépendantes"],
              ["Contrôler une réponse avant l'envoi", "Deux", "Un regard qui n'a pas écrit le texte"],
              ["Traiter 300 factures du même modèle", "Aucun, peut-être", "Un programme classique est plus sûr et moins cher"],
            ],
          },
        },
        "Un bon test consiste à imaginer la tâche confiée à des intérimaires dans des pièces séparées. S'ils peuvent travailler sans se parler, plusieurs agents aideront. S'ils doivent se consulter toutes les cinq minutes, gardez-en un.",
      ],
    },
    {
      id: "essai",
      h2: "Comparer avant de compliquer",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Choisissez cinq dossiers déjà traités, dont vous connaissez le bon résultat.",
              "Faites-les traiter par un seul agent, avec une consigne soignée.",
              "Refaites-les avec un agent et un contrôleur.",
              "Refaites-les avec le système complet.",
              "Notez, à chaque fois, les erreurs restantes, le coût et le temps de relecture.",
            ],
          },
        },
        "Arrêtez-vous à la version la plus simple dont les erreurs vous conviennent. Dans beaucoup de cas, nous parierions sur la deuxième.",
        "Synaptic, en préparation, aura cinq agents : CEO, Product Owner, Developer, Designer et Marketer. Ils puisent dans les mêmes documents, et chaque réponse affiche ses extraits, ses tokens et son coût. Cela permet de voir ce qu'un relais a ajouté, ou perdu. La page [agents IA](/agents-ia) décrit leurs rôles ; la liste d'attente y est ouverte.",
      ],
    },
  ],
  faq: [
    { q: "Quelle différence entre un agent et un système multi-agents ?", a: "Un agent mène une mission seul, en plusieurs étapes. Un système multi-agents répartit la mission entre plusieurs agents, qui ont chacun leur consigne et ne voient que ce qu'on leur transmet." },
    { q: "Combien d'agents faut-il ?", a: "Le moins possible. Deux, celui qui fait et celui qui contrôle, couvrent déjà beaucoup de besoins. Ajoutez un rôle seulement si un essai montre qu'il retire des erreurs." },
    { q: "Les agents peuvent-ils utiliser des modèles différents ?", a: "Oui. On peut confier la coordination à un modèle puissant et les recherches à un modèle moins cher. Anthropic procède ainsi dans le système décrit en 2025." },
    { q: "Qui est responsable du résultat ?", a: "La personne qui l'utilise ou le signe. Répartir le travail entre des agents ne répartit pas la responsabilité. Prévoyez un point de validation humaine avant tout envoi à l'extérieur." },
  ],
  sources: [
    { label: "Cemri et al., Why Do Multi-Agent LLM Systems Fail? (arXiv, 2025)", url: "https://arxiv.org/abs/2503.13657" },
    { label: "Anthropic, How we built our multi-agent research system (2025)", url: "https://www.anthropic.com/engineering/multi-agent-research-system" },
  ],
};
