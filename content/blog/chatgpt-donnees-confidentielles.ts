import type { Article } from "./types";

export const chatgptDonneesConfidentielles: Article = {
  slug: "chatgpt-donnees-confidentielles",
  keyword: "ChatGPT et données confidentielles",
  label: "ChatGPT et vos données confidentielles",
  title: "ChatGPT et données confidentielles : les règles",
  description:
    "ChatGPT et données confidentielles : ce que devient un document collé selon l'offre (gratuite, Plus, Business, API), et cinq questions avant de le faire.",
  h1: "ChatGPT et données confidentielles : que pouvez-vous y coller ?",
  lead: "Avec un compte personnel, gratuit ou payant, ne collez aucun document client : la CNIL demande de ne jamais partager d'informations confidentielles avec un service grand public. Avec un compte d'entreprise, c'est parfois possible, si le contrat avec votre client le permet et si votre employeur a validé l'outil. L'abonnement ne suffit pas à trancher.",
  publishedAt: "2027-01-16",
  updatedAt: "2027-01-16",
  checkedAt: "2026-12-31",
  page: "alternative-chatgpt-entreprise",
  sections: [
    {
      id: "offres",
      h2: "Ce que devient votre texte, offre par offre",
      body: [
        "D'après les pages d'OpenAI lues le 31 décembre 2026 :",
        {
          table: {
            head: ["Offre", "Sert à l'entraînement ?", "Qui peut voir la conversation", "Conservation"],
            rows: [
              ["Gratuite, Plus, Pro", "Possible, sauf si vous désactivez le réglage", "Vous ; OpenAI selon ses conditions", "Dans l'historique tant que vous ne supprimez rien"],
              ["Discussion temporaire", "Non, tant qu'elle reste temporaire", "Hors de l'historique", "Copie possible jusqu'à 30 jours, pour la sécurité"],
              ["Business", "Non par défaut", "Vous et les administrateurs de l'espace ; accès limité d'OpenAI, notamment contre les abus", "Réglée par l'administrateur ; suppression sous 30 jours, sauf exceptions"],
              ["Enterprise", "Non par défaut", "Vous ; les administrateurs par un journal d'audit", "Réglée par l'entreprise ; stockage en Europe possible pour les clients éligibles"],
              ["API", "Non par défaut", "Accès limité d'OpenAI, notamment contre les abus", "Jusqu'à 30 jours en général ; zéro conservation sur demande, dans certains cas"],
            ],
          },
        },
        "Sur un compte individuel, cliquer sur le pouce levé ou baissé peut transmettre toute la conversation pour l'entraînement, même si vous l'avez refusé dans les réglages.",
      ],
    },
    {
      id: "arbre",
      h2: "Cinq questions avant de coller",
      body: [
        "Arrêtez-vous à la première qui vous bloque.",
        {
          list: {
            ordered: true,
            items: [
              "Le document est-il déjà public ? Si oui, la confidentialité n'est pas en jeu et vous pouvez passer les autres questions.",
              "Contient-il un mot de passe, une clé, un numéro de carte ? Si oui, jamais, quel que soit l'outil.",
              "Est-il à vous ? S'il vient d'un client ou d'un partenaire, relisez la clause de confidentialité. Elle peut interdire la transmission à un tiers, et un fournisseur d'IA en est un.",
              "Parle-t-il de personnes ? Des noms, un CV, une évaluation relèvent du RGPD. Il faut un outil validé par l'entreprise, un contrat de sous-traitance et une raison précise.",
              "Utilisez-vous le compte fourni par l'entreprise ? Sinon, ouvrez-le ou renoncez. Un compte personnel échappe à tout contrôle, y compris le jour de votre départ.",
            ],
          },
        },
      ],
    },
    {
      id: "documents",
      h2: "Dix documents courants",
      body: [
        "Voici notre lecture, à adapter à vos contrats et à vos règles internes. « Compte d'entreprise » suppose un outil validé et un contrat signé avec le fournisseur.",
        {
          table: {
            head: ["Document", "Compte personnel", "Compte d'entreprise"],
            rows: [
              ["Page de votre site, communiqué publié", "Oui", "Oui"],
              ["Modèle vide, trame de courrier", "Oui", "Oui"],
              ["Procédure interne sans secret", "Non", "Oui"],
              ["Proposition commerciale en cours", "Non", "Oui, si la règle interne le permet"],
              ["Contrat client", "Non", "Seulement si sa clause de confidentialité le permet"],
              ["Compte rendu avec des noms", "Non", "De préférence après avoir retiré les noms"],
              ["CV et évaluations", "Non", "À voir avec le DPO avant tout usage"],
              ["Fiche de paie, arrêt de travail", "Non", "Non, sauf outil prévu pour cela"],
              ["Code source d'un client", "Non", "Seulement avec son accord"],
              ["Mots de passe et clés", "Non", "Non"],
            ],
          },
        },
      ],
    },
    {
      id: "masquer",
      h2: "Retirer les noms suffit-il ?",
      body: [
        "Souvent non. « Le directeur financier d'un fabricant de skis basé à Annecy » désigne quelqu'un sans le nommer. Un montant, une date et une ville suffisent parfois à reconnaître un contrat.",
        "Remplacez les personnes par leur rôle, arrondissez les montants, supprimez les lieux, puis faites lire le résultat à un collègue. S'il devine le client, recommencez. Pour demander une reformulation, vous pouvez aussi ne coller que le paragraphe utile.",
      ],
    },
    {
      id: "cnil",
      h2: "Ce que demande la CNIL à l'entreprise",
      body: [
        "Ses questions-réponses sur l'IA générative ne s'adressent pas qu'aux salariés. Elles recommandent d'écrire les usages permis et interdits, de former les utilisateurs et de s'opposer, si besoin, à la réutilisation des données par le fournisseur. Elles rappellent qu'en règle générale, c'est l'organisme qui répond d'un mauvais usage par son personnel.",
        "Pour des données personnelles ou des documents sensibles, la CNIL juge généralement plus sûr un déploiement sur site. Elle admet que le coût pousse vers le cloud, avec un contrat de sous-traitance et un encadrement des transferts hors de l'Union européenne. Avec une API, elle conseille d'éviter autant que possible la saisie de données personnelles.",
        "Une page suffit pour poser ces règles : partez de notre [modèle de charte IA](/charte-ia-entreprise).",
      ],
    },
    {
      id: "deja",
      h2: "C'est déjà fait : que faire ?",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Notez ce qui a été collé, quand et avec quel compte.",
              "Supprimez la conversation et désactivez l'usage pour l'entraînement.",
              "Changez tout mot de passe ou toute clé qui y figurait.",
              "Prévenez la personne chargée du RGPD ou votre responsable, le jour même. Elle décidera s'il faut informer un client ou la CNIL.",
            ],
          },
        },
        "Écrivez dans votre charte que signaler une erreur de ce type n'entraîne pas de reproche. Sinon, vous ne l'apprendrez pas.",
      ],
    },
    {
      id: "autrement",
      h2: "Réduire ce qui sort",
      body: [
        "On peut aussi changer d'approche : garder les documents chez soi et n'envoyer au modèle que les passages nécessaires. Synaptic, encore en préparation, suit ce principe et montre les extraits envoyés à chaque question. Ces extraits partent bien chez un fournisseur d'IA : les cinq questions ci-dessus restent valables. La liste d'attente est ouverte. La comparaison est dans [alternative à ChatGPT Entreprise](/alternative-chatgpt-entreprise), et les prix des offres d'OpenAI dans [ChatGPT Entreprise : tarifs et calcul](/blog/chatgpt-entreprise-prix).",
      ],
    },
  ],
  faq: [
    { q: "ChatGPT garde-t-il mes données ?", a: "Oui, votre historique reste dans votre compte. Une discussion temporaire n'y figure pas, mais OpenAI peut en garder une copie jusqu'à 30 jours pour des raisons de sécurité." },
    { q: "Comment empêcher ChatGPT d'utiliser mes conversations ?", a: "Dans les réglages, ouvrez les contrôles des données et désactivez « Améliorer le modèle pour tous ». Le changement vaut pour les nouvelles conversations. Évitez aussi les pouces, qui peuvent transmettre l'échange." },
    { q: "ChatGPT Business est-il confidentiel ?", a: "Les données n'y servent pas à l'entraînement par défaut. Les administrateurs de votre espace peuvent consulter les conversations, et OpenAI garde un accès limité, par exemple pour traiter les abus." },
    { q: "Peut-on utiliser ChatGPT avec un accord de confidentialité ?", a: "Relisez l'accord. S'il interdit de transmettre les informations à un tiers sans autorisation, demandez-la par écrit. Le type d'abonnement ne change rien à cet engagement." },
  ],
  sources: [
    { label: "Aide OpenAI, usage des données pour l'entraînement", url: "https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance" },
    { label: "Aide OpenAI, contrôles des données", url: "https://help.openai.com/en/articles/7730893-data-controls-faq" },
    { label: "Aide OpenAI, discussion temporaire", url: "https://help.openai.com/en/articles/8914046-temporary-chat-faq" },
    { label: "OpenAI, confidentialité des offres d'entreprise", url: "https://openai.com/enterprise-privacy/" },
    { label: "OpenAI, données des entreprises", url: "https://openai.com/business-data/" },
    { label: "CNIL, questions-réponses sur l'IA générative", url: "https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative" },
  ],
};
