import type { Article } from "./types";

export const iaEsn: Article = {
  slug: "ia-esn",
  keyword: "IA pour ESN",
  label: "IA pour ESN : par où commencer",
  title: "IA pour ESN : quatre usages internes à essayer",
  description:
    "IA pour ESN : avant-vente, intercontrat, support et reprise de projet classés par valeur et par risque, avec un premier essai de trente jours à mener.",
  h1: "IA pour ESN : par quels usages commencer",
  lead: "Commencez par l'avant-vente : les documents appartiennent en grande partie à l'ESN, le besoin revient chaque semaine et une erreur se corrige avant l'envoi. Gardez la reprise de projet pour la suite. C'est l'usage le plus utile des quatre, et aussi celui qui touche le plus aux données des clients.",
  publishedAt: "2027-02-15",
  updatedAt: "2027-02-15",
  checkedAt: "2026-12-31",
  page: "agents-ia",
  sections: [
    {
      id: "particularite",
      h2: "Une ESN a deux systèmes d'information, dont un seul est à elle",
      body: [
        "Les consultants passent leurs journées chez les clients, sur des postes et des outils qui ne sont pas les vôtres. Ce qu'ils y apprennent revient rarement au siège. Les conseils généraux sur l'IA en entreprise supposent des documents réunis au même endroit et une équipe présente ; ici, les deux manquent.",
        "Il faut donc séparer deux sujets. L'IA utilisée chez le client suit les règles du client, et votre charte n'y change rien. L'IA utilisée en interne, sur vos propres documents, dépend de vous. Cet article parle de la seconde.",
        "Le secteur a déjà avancé. Dans l'enquête de Numeum et KPMG menée de mai à juillet 2026 auprès de près de 200 ESN et sociétés d'ingénierie, 86 % des entreprises disent employer l'IA comme outil d'assistance à la production. L'avant-vente, le développement et la gestion des connaissances sont les usages cités. Près de 7 sur 10 ont adopté une politique IA formelle. Ce sont des déclarations d'entreprises, pas des mesures.",
      ],
    },
    {
      id: "matrice",
      h2: "La matrice : quatre usages, deux notes",
      body: [
        "Nous avons noté chaque usage de 1 à 5. La valeur tient à la fréquence du besoin et au temps passé aujourd'hui. Le risque tient aux données touchées et aux conséquences d'une erreur. Ces notes sont les nôtres : refaites-les avec un commercial, un directeur de mission et la personne qui suit le RGPD.",
        {
          table: {
            head: ["Usage", "Valeur", "Risque", "Ce qui fait monter le risque", "Ordre conseillé"],
            rows: [
              ["Avant-vente : retrouver des références et des réponses passées", "4", "2", "Une référence que le client n'a pas accepté de voir citée", "1"],
              ["Intercontrat : préparer une montée en compétence", "3", "2", "Des évaluations de personnes glissées dans les documents", "2"],
              ["Support : proposer une réponse à partir des tickets résolus", "4", "3", "Des identifiants et des noms d'utilisateurs dans les tickets", "3"],
              ["Reprise de projet : comprendre un existant mal documenté", "5", "4", "Du code et des données qui appartiennent au client", "4"],
            ],
          },
        },
        "L'ordre ne suit pas la valeur seule. La reprise de projet obtient 5, mais elle demande l'accord du client, un outil validé et une équipe qui sait déjà repérer une réponse douteuse. Les trois premiers usages servent à acquérir ce réflexe.",
      ],
    },
    {
      id: "avant-vente",
      h2: "Avant-vente : la question qui revient chaque lundi",
      body: [
        "« Est-ce qu'on a déjà fait ça ? » Dans beaucoup d'ESN, la réponse dépend de la mémoire de deux personnes. Un assistant relié aux anciennes propositions et aux fiches de mission peut répondre avec un document et une date.",
        "Imaginons Tessel Conseil, une ESN de 60 personnes. Un prospect du secteur du transport demande une expérience en reprise de données. La recherche par nom de client ne donne rien. La recherche par sujet fait remonter une mission de 2024 chez un logisticien, décrite sous le titre « migration du référentiel ». Le commercial appelle la cheffe de projet, vérifie que la référence est citable, et l'écrit.",
        "L'outil a trouvé la piste, mais l'appel reste obligatoire. Le découpage complet d'une réponse est dans [IA pour appel d'offres](/blog/ia-appel-d-offres).",
      ],
    },
    {
      id: "intercontrat",
      h2: "Intercontrat : un moment rare pour écrire",
      body: [
        "Un consultant entre deux missions a du temps et des souvenirs frais. On lui demande souvent de suivre une formation en ligne en attendant. Proposez-lui plutôt trois travaux où l'IA aide sans décider :",
        {
          list: {
            items: [
              "Transformer ses notes de fin de mission en une fiche d'une page. L'IA met en forme, il corrige et retire ce qui identifie le client.",
              "Préparer sa prochaine technologie à partir des retours internes : pièges rencontrés, personnes à appeler, documents à lire.",
              "Tester l'assistant de l'entreprise avec dix questions dont il connaît la réponse, et noter les erreurs.",
            ],
          },
        },
        "Une limite à fixer dès le départ : n'utilisez pas l'IA pour classer les consultants ou décider qui part sur quelle mission. Trier des personnes relève d'un tout autre niveau d'exigence, comme l'explique [AI Act pour les PME](/blog/ai-act-pme).",
      ],
    },
    {
      id: "support-reprise",
      h2: "Support et reprise : préparer avant de brancher",
      body: [
        "Les tickets résolus contiennent un savoir précieux et beaucoup de déchets : mots de passe envoyés par erreur, noms, captures d'écran. Avant tout essai, exportez cent tickets et comptez ceux qui contiennent un secret ou une donnée personnelle. Si le nombre vous gêne, le nettoyage passe avant l'IA.",
        "Pour une reprise de projet, demandez l'accord du client par écrit, avec le nom de l'outil et du fournisseur. Commencez ensuite par une question que l'équipe peut contrôler, par exemple « quels documents parlent de l'interface avec la comptabilité ? ». Une demande comme « explique-moi l'architecture » produira un texte agréable, impossible à vérifier la première semaine.",
        "La CNIL conseille, quand on envisage de fournir à une IA des données personnelles ou des documents sensibles, de privilégier en général un déploiement sur site. Elle reconnaît que le coût pousse souvent vers le cloud, et demande alors un contrat de sous-traitance.",
      ],
    },
    {
      id: "essai",
      h2: "Trente jours pour décider",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "**Semaine 1.** Réunissez cinquante documents d'avant-vente que vous avez le droit d'utiliser. Écartez les versions périmées.",
              "**Semaine 2.** Écrivez vingt vraies questions, posées par des commerciaux au cours des derniers mois, avec la bonne réponse.",
              "**Semaine 3.** Faites travailler deux commerciaux et un directeur de mission. Ils notent chaque réponse : juste, incomplète, fausse, introuvable.",
              "**Semaine 4.** Relisez les erreurs ensemble. Si elles viennent des documents, corrigez les documents. Si elles viennent de l'outil, essayez-en un autre.",
            ],
          },
        },
        "Continuez si au moins quinze réponses sur vingt sont justes, et si les fausses se repèrent en ouvrant la source. Une erreur visible coûte une minute. Une erreur qui ressemble à une bonne réponse finit dans une proposition.",
      ],
    },
    {
      id: "outil",
      h2: "Quel type d'outil pour ces usages ?",
      body: [
        "Les quatre reviennent à chercher dans des documents internes et à montrer d'où vient la réponse. Un assistant généraliste sans accès à vos fichiers n'en couvre aucun. Notez les candidats avec la grille de [plateforme agent IA](/blog/plateforme-agent-ia), en commençant par les droits et le journal.",
        "Les ESN font partie des équipes pour lesquelles nous préparons Synaptic. L'application garde les fichiers, l'index et le graphe sur le poste ; les extraits utiles à une question partent chez le fournisseur d'IA que vous choisissez. Sa première version ne gérera pas de droits par utilisateur, ce qui compte si vos commerciaux ne doivent pas voir certains dossiers. Les cinq rôles sont décrits dans [agents IA pour l'entreprise](/agents-ia), et une liste d'attente est ouverte.",
      ],
    },
  ],
  faq: [
    { q: "Peut-on utiliser les documents d'un client dans notre IA interne ?", a: "Seulement si le contrat le permet ou si le client donne son accord. Un livrable remis peut lui appartenir, et une clause de confidentialité peut interdire toute transmission à un tiers, fournisseur d'IA compris." },
    { q: "Quelle IA utiliser quand le consultant est chez le client ?", a: "Celle que le client autorise, avec son compte et ses règles. Copier des éléments de la mission dans l'outil de l'ESN pose un problème de contrat, même si l'outil est bien sécurisé." },
    { q: "Faut-il un budget pour commencer ?", a: "L'essai de trente jours demande surtout du temps : réunir cinquante documents, écrire vingt questions, relire les réponses. Fixez le budget de l'outil après, quand vous connaissez l'usage retenu." },
    { q: "L'IA peut-elle rédiger les dossiers de compétences ?", a: "Elle peut mettre en forme un texte fourni par le consultant. Elle ne doit rien ajouter : une compétence inventée se découvre en entretien, devant le client. Faites relire et approuver le dossier par la personne concernée." },
  ],
  sources: [
    { label: "Numeum et KPMG, Grand angle ESN & ICT, communiqué du 6 octobre 2026", url: "https://numeum.fr/economie-marche/paris-le-6-octobre-2026-communique-de-presse-grand-angle-esn-ict-etude-2026-lia-bouleverse-les-modeles-economiques" },
    { label: "CNIL, questions-réponses sur l'IA générative", url: "https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative" },
  ],
};
