import type { Article } from "./types";

export const formationIaObligatoire: Article = {
  slug: "formation-ia-obligatoire",
  keyword: "formation IA obligatoire",
  label: "Formation IA obligatoire",
  title: "Formation IA obligatoire : que dit l'article 4 ?",
  description:
    "Formation IA obligatoire : l'article 4 de l'AI Act, réécrit en juillet 2026, demande des mesures et non un certificat. Séance d'une heure et trace à garder.",
  h1: "Formation IA obligatoire : ce que demande l'article 4",
  lead: "L'employeur dont le personnel utilise l'IA doit prendre des mesures pour l'aider à la comprendre. C'est une obligation depuis le 2 février 2025, même pour rédiger des textes avec ChatGPT. En revanche, l'article 4 n'impose ni stage, ni certificat, ni niveau à atteindre. Une séance adaptée et une trace écrite sont un bon point de départ. Cet article n'est pas un avis juridique.",
  publishedAt: "2027-02-09",
  updatedAt: "2027-02-09",
  checkedAt: "2026-12-31",
  page: "charte-ia-entreprise",
  sections: [
    {
      id: "vrai-faux",
      h2: "Cinq affirmations entendues, vérifiées dans le texte",
      body: [
        "Le mot « obligatoire » fait vendre des formations. Nous avons relu l'article 4 et les réponses publiées par la Commission européenne.",
        {
          table: {
            head: ["On entend", "Ce que disent les textes"],
            rows: [
              ["« Tous les salariés doivent être certifiés »", "Faux. La Commission écrit qu'aucun certificat n'est nécessaire"],
              ["« Il faut tester le niveau de chacun »", "Faux. L'article ne demande pas de garantir un niveau individuel, et la Commission précise qu'il n'oblige pas à le mesurer"],
              ["« Cela ne concerne que les entreprises qui créent de l'IA »", "Faux. Le texte vise les fournisseurs et les déployeurs, donc aussi les simples utilisateurs professionnels"],
              ["« Envoyer le mode d'emploi suffit »", "Risqué. La Commission estime que s'en remettre à la notice peut être inefficace dans beaucoup de cas"],
              ["« L'obligation a été supprimée en 2026 »", "Faux. Elle a été assouplie, elle existe toujours"],
            ],
          },
        },
      ],
    },
    {
      id: "reecriture",
      h2: "Ce que la réécriture de juillet 2026 a changé",
      body: [
        "La première version de l'article 4 demandait de garantir la maîtrise de l'IA par le personnel. Le règlement (UE) 2026/1744 a jugé cette exigence mal adaptée à toutes les entreprises, en particulier aux petites. Le texte actuel demande de prendre des mesures « pour favoriser le développement de la maîtrise de l'IA ».",
        "Vous devez donc agir, sans avoir à promettre un résultat pour chaque personne. L'article demande de tenir compte de quatre éléments : les connaissances et l'expérience du personnel, sa formation, le contexte d'utilisation, et les personnes sur lesquelles l'outil aura un effet. Une même présentation pour la comptabilité et pour le recrutement passe à côté de cette demande.",
        "L'obligation couvre aussi ceux qui utilisent l'IA pour votre compte sans être salariés, comme un prestataire. La suite du calendrier est dans [AI Act pour les PME](/blog/ai-act-pme).",
      ],
    },
    {
      id: "groupes",
      h2: "Trois groupes, trois besoins",
      body: [
        {
          table: {
            head: ["Groupe", "Ce qu'il doit savoir", "Format possible"],
            rows: [
              ["Tout utilisateur d'un assistant", "Une réponse fluide peut être fausse ; ce qu'on ne colle pas ; à qui poser une question", "Une séance d'une heure"],
              ["Personnes qui publient ou envoient à un client", "Vérifier une source, signaler un contenu, assumer la relecture", "La séance, puis trente minutes sur leurs propres documents"],
              ["Personnes qui choisissent ou règlent un outil, ou dont l'usage touche des personnes", "Contrat, données, biais, contrôle humain, usages interdits", "Un travail sur le cas précis, avec le DPO ou un conseil"],
            ],
          },
        },
        "Le troisième groupe est souvent réduit à une ou deux personnes. C'est pourtant là que les erreurs coûtent le plus. Pour les systèmes à haut risque, un autre article du règlement exigera de confier le contrôle à des personnes formées. Il s'appliquera au 2 décembre 2027 pour les usages comme le recrutement.",
      ],
    },
    {
      id: "seance",
      h2: "Une heure, avec vos propres documents",
      body: [
        "Voici un déroulé que nous proposons pour le premier groupe. Il ne vient pas du règlement.",
        {
          list: {
            ordered: true,
            items: [
              "Dix minutes : quels outils utilisons-nous vraiment ? Chacun cite les siens, sans reproche.",
              "Quinze minutes : une erreur en direct. Posez à l'assistant une question dont vous connaissez la réponse, sur un document public, jusqu'à obtenir une erreur ou une source mal lue.",
              "Quinze minutes : le tri. Affichez dix documents de l'entreprise et demandez pour chacun s'il peut être collé dans l'outil.",
              "Dix minutes : la règle interne, lue ensemble, avec le nom de la personne à prévenir en cas d'erreur.",
              "Dix minutes : chacun écrit une tâche qu'il fera avec l'IA et une qu'il ne lui confiera pas.",
            ],
          },
        },
        "Pour la deuxième étape, les quatre types d'erreurs décrits dans [hallucination IA](/blog/hallucination-ia) donnent des exemples à reproduire. Pour la troisième, partez du tableau de [ChatGPT et données confidentielles](/blog/chatgpt-donnees-confidentielles).",
      ],
    },
    {
      id: "trace",
      h2: "La trace à garder",
      body: [
        "La Commission indique que les entreprises peuvent tenir un registre interne des formations et des autres actions. Voici une fiche remplie, pour une société fictive de 22 personnes.",
        {
          table: {
            head: ["Rubrique", "Exemple"],
            rows: [
              ["Date et durée", "4 mars 2027, une heure"],
              ["Animée par", "Responsable qualité"],
              ["Public", "14 personnes, commerce et production ; liste jointe"],
              ["Outils concernés", "Assistant de rédaction, transcription de réunions"],
              ["Risques abordés", "Erreurs, données de clients, accord des participants avant un enregistrement"],
              ["Support", "Présentation du 4 mars, charte IA version 2"],
              ["Absents", "3 personnes, séance de rattrapage le 18 mars"],
              ["À revoir quand", "Nouvel outil, incident, ou au plus tard mars 2028"],
            ],
          },
        },
        "La ligne sur les absents et celle sur la révision montrent que la démarche est suivie. Ne notez pas de score par personne si vous n'en avez pas l'usage : ce serait une donnée personnelle de plus à protéger.",
      ],
    },
    {
      id: "sanctions",
      h2: "Que risque-t-on à ne rien faire ?",
      body: [
        "La surveillance de l'article 4 revient aux autorités nationales depuis le 2 août 2026. L'article 99, qui fixe les plafonds d'amende européens, ne cite pas l'article 4 dans la liste des manquements à 15 millions d'euros ou 3 % du chiffre d'affaires. La Commission répond toutefois que les autorités pourraient sanctionner un manquement sur la base des lois nationales, de façon proportionnée, et que ce serait plus probable après un incident dû à un manque de formation.",
        "Le risque le plus proche est ailleurs : un document client collé au mauvais endroit, ou un chiffre inventé envoyé dans une proposition. La séance sert d'abord à éviter ces deux cas.",
        "Si vous n'avez pas encore de règle écrite, commencez par elle : notre [modèle de charte IA](/charte-ia-entreprise) tient sur une page et peut servir de support. De notre côté, nous préparons Synaptic, une application qui montre les extraits derrière chaque réponse. Voir ses sources aide à garder l'habitude de vérifier, mais ne dispense pas de l'apprendre.",
      ],
    },
  ],
  faq: [
    { q: "La formation à l'IA est-elle obligatoire en entreprise ?", a: "Des mesures pour développer la maîtrise de l'IA sont obligatoires si l'entreprise fournit ou utilise des systèmes d'IA. Leur forme est libre : formation, atelier, guide commenté. La Commission n'impose pas de format unique." },
    { q: "Faut-il un organisme de formation agréé ?", a: "L'article 4 ne le demande pas. Une personne interne qui connaît les outils et les risques peut animer la séance. Un intervenant extérieur est utile si personne n'a ce recul." },
    { q: "Comment prouver que les salariés ont été formés ?", a: "Gardez une trace interne : date, public, outils, risques abordés, support utilisé. La Commission précise qu'aucun certificat n'est nécessaire." },
    { q: "Et si nous n'utilisons que ChatGPT pour rédiger ?", a: "Vous êtes concerné. La Commission répond oui à cette question précise : les salariés doivent être informés des risques propres à l'outil, comme les hallucinations." },
  ],
  sources: [
    { label: "Commission européenne, texte de l'article 4", url: "https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-4" },
    { label: "Commission européenne, questions-réponses sur la maîtrise de l'IA", url: "https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers" },
    { label: "EUR-Lex, règlement (UE) 2026/1744, considérant 8", url: "https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=OJ:L_202601744" },
    { label: "EUR-Lex, règlement (UE) 2024/1689, version consolidée", url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32024R1689" },
    { label: "Commission européenne, article 26 (contrôle humain)", url: "https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-26" },
    { label: "Commission européenne, article 99 (sanctions)", url: "https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-99" },
    { label: "Commission européenne, article 113 (dates d'application)", url: "https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-113" },
  ],
};
