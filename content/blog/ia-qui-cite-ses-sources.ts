import type { Article } from "./types";

export const iaQuiCiteSesSources: Article = {
  slug: "ia-qui-cite-ses-sources",
  keyword: "IA qui cite ses sources",
  label: "Vérifier une IA qui cite ses sources",
  title: "IA qui cite ses sources : vérifier une réponse",
  description:
    "Une IA qui cite ses sources peut citer de travers. Quatre gestes pour contrôler une réponse, avec un exemple de citation juste, partielle et trompeuse.",
  h1: "IA qui cite ses sources : comment vérifier une réponse",
  lead: "Une citation prouve que le document existe. Elle ne prouve pas que la réponse le résume bien. Pour le savoir, ouvrez le passage et comparez quatre choses : qui est concerné, le chiffre, la condition et la date du document.",
  publishedAt: "2027-01-05",
  updatedAt: "2027-01-05",
  checkedAt: "2026-12-31",
  page: "assistant-ia-entreprise",
  sections: [
    {
      id: "exemple",
      h2: "Une clause, quatre réponses",
      body: [
        "Prenons une clause inventée pour l'exercice : « Le prestataire peut résilier le contrat avec un préavis de trois mois, sauf en cas de faute grave. » On demande à un assistant quel est le préavis. Les quatre réponses ci-dessous renvoient toutes à un vrai passage.",
        {
          table: {
            head: ["Réponse de l'IA", "Verdict", "Ce qui cloche"],
            rows: [
              ["« Le prestataire peut partir avec trois mois de préavis, sauf faute grave. »", "Juste", "Rien"],
              ["« Le préavis de résiliation est de trois mois. »", "Partielle", "On ne sait plus qui peut résilier, et l'exception a disparu"],
              ["« Le client peut résilier avec trois mois de préavis. »", "Trompeuse", "La clause parle du prestataire, pas du client"],
              ["« Le préavis est de trois mois », avec un lien vers la version de 2022", "Périmée", "Le passage est fidèle, mais un avenant l'a peut-être remplacé"],
            ],
          },
        },
        "La deuxième est la plus difficile à repérer : le chiffre est bon, donc on n'a pas l'idée d'ouvrir la source.",
      ],
    },
    {
      id: "gestes",
      h2: "Les quatre gestes",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Ouvrez le passage cité, pas seulement le nom du fichier. Si l'outil ne donne que le titre d'un document de 80 pages, considérez que la réponse n'est pas sourcée.",
              "Relevez dans le passage le sujet, le chiffre et le verbe. « Peut », « doit » et « s'engage à » n'ont pas le même effet dans un contrat.",
              "Lisez la phrase d'avant et celle d'après. Les exceptions commencent souvent par « sauf », « toutefois » ou « sous réserve ».",
              "Regardez la date et le statut du document : brouillon, version signée, avenant.",
            ],
          },
        },
        "Pour une réponse longue, commencez par les phrases sans aucune citation. Ce sont celles que le modèle a pu ajouter de lui-même.",
      ],
    },
    {
      id: "etude",
      h2: "Ce qu'une étude a mesuré",
      body: [
        "Des chercheurs ont fait évaluer à la main les réponses de quatre moteurs de recherche à base d'IA, dans un article publié en 2023. En moyenne, 51,5 % des phrases étaient entièrement appuyées par leurs citations, et 74,5 % des citations appuyaient bien la phrase à laquelle elles étaient attachées.",
        "Ces chiffres ont vieilli : les moteurs testés étaient Bing Chat, NeevaAI, Perplexity et YouChat, et ils cherchaient sur le web. Ils ne disent rien du taux d'erreur d'un outil actuel sur vos contrats. La distinction entre les deux mesures reste utile : une réponse peut manquer de citations, ou en avoir de mauvaises. Vérifiez les deux.",
      ],
    },
    {
      id: "technique",
      h2: "D'où vient la citation",
      body: [
        "Selon les outils, la citation est écrite par le modèle comme n'importe quelle phrase, ou extraite du document par le logiciel. La seconde méthode est plus sûre. Anthropic indique par exemple que, dans son API, les citations renvoient à coup sûr à un endroit valide des documents fournis, avec les pages pour un PDF. Les images d'un PDF ne peuvent pas être citées : un tableau scanné peut donc échapper au contrôle.",
        "Dans NotebookLM, que Google appelle maintenant Gemini Notebook, survoler une citation affiche le texte repris, et un clic ouvre le passage dans son contexte. Cherchez ce même geste dans l'outil que vous évaluez.",
        "Même extraite proprement, la citation ne garantit que l'emplacement. L'interprétation reste à relire.",
      ],
    },
    {
      id: "effort",
      h2: "Tout vérifier ? Non, selon l'enjeu",
      body: [
        {
          list: {
            items: [
              "Vous cherchez dans quel dossier se trouve une information : ouvrir le document suffit.",
              "Vous préparez une réunion interne : contrôlez les chiffres et les noms.",
              "Vous écrivez à un client ou engagez l'entreprise : appliquez les quatre gestes à chaque phrase reprise.",
              "La réponse touche au droit, à la paie ou à la sécurité : faites relire par la personne compétente.",
            ],
          },
        },
        "La CNIL conseille de privilégier des systèmes qui limitent les erreurs, entre autres en citant leurs sources, et recommande de ne jamais reproduire telles quelles les réponses obtenues.",
        "Nous préparons Synaptic avec cette idée : chaque réponse montre les extraits utilisés et leur statut. L'application n'est pas encore disponible ; la liste d'attente est ouverte. Les autres critères de choix sont dans notre page [assistant IA d'entreprise](/assistant-ia-entreprise), et la mécanique de la recherche dans [le guide du RAG](/rag).",
      ],
    },
  ],
  faq: [
    { q: "Quelle IA cite ses sources ?", a: "NotebookLM le fait à partir des documents que vous importez. Les moteurs de recherche à base d'IA citent des pages web. Avant de choisir, vérifiez que la citation ouvre le passage exact et pas seulement un fichier." },
    { q: "Une IA peut-elle inventer une source ?", a: "Oui, quand elle rédige elle-même la référence. Le risque baisse si le logiciel extrait le passage dans vos documents. Une référence que vous ne pouvez pas ouvrir ne vaut rien." },
    { q: "Comment obliger une IA à citer ses sources ?", a: "Demandez une citation par affirmation, avec le document et la page, et la mention « non trouvé » si rien ne correspond. La consigne aide, mais ne dispense pas d'ouvrir les passages." },
    { q: "Un score de confiance suffit-il ?", a: "Non. Il aide à choisir quelles réponses relire en premier. Un score élevé peut accompagner une clause bien retrouvée et mal comprise." },
  ],
  sources: [
    { label: "Liu, Zhang et Liang, Evaluating Verifiability in Generative Search Engines (2023)", url: "https://aclanthology.org/2023.findings-emnlp.467/" },
    { label: "Anthropic, documentation des citations", url: "https://platform.claude.com/docs/en/build-with-claude/citations" },
    { label: "Aide Google, discuter avec Gemini Notebook", url: "https://support.google.com/notebooklm/answer/16179559" },
    { label: "CNIL, questions-réponses sur l'IA générative", url: "https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative" },
  ],
};
