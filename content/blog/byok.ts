import type { Article } from "./types";

export const byok: Article = {
  slug: "byok",
  keyword: "BYOK IA",
  label: "BYOK : apporter sa clé API",
  title: "BYOK IA : utiliser sa propre clé API",
  description:
    "BYOK IA : ce que change le fait d'apporter votre propre clé API. Qui facture, qui voit vos données, où ranger la clé et quoi faire dans l'heure si elle fuit.",
  h1: "BYOK IA : utiliser votre propre clé API, avantages et limites",
  lead: "BYOK signifie « bring your own key », apportez votre propre clé. Vous ouvrez un compte chez un fournisseur de modèles, vous y créez une clé d'API et vous la donnez au logiciel de votre choix. Vous payez alors l'IA au fournisseur, selon votre consommation, et le contrat sur les données est le vôtre. En échange, la clé, les plafonds et les factures deviennent votre affaire.",
  publishedAt: "2027-01-25",
  updatedAt: "2027-01-25",
  checkedAt: "2026-12-31",
  page: "alternative-chatgpt-entreprise",
  sections: [
    {
      id: "deux-sens",
      h2: "Un sigle, deux sens",
      body: [
        "Dans le monde du cloud, BYOK désigne aussi une clé de chiffrement que le client gère lui-même. OpenAI emploie le terme dans ce sens pour protéger les contenus stockés chez lui. Une clé d'API est autre chose : elle identifie votre compte et déclenche la facturation, sans rien chiffrer. Si un vendeur vous parle de BYOK, demandez laquelle des deux il a en tête. La suite ne traite que de la clé d'API.",
      ],
    },
    {
      id: "qui",
      h2: "Qui facture, qui voit quoi",
      body: [
        {
          table: {
            head: ["", "Abonnement tout compris", "Votre propre clé"],
            rows: [
              ["Vous payez l'IA à", "L'éditeur du logiciel", "Le fournisseur du modèle"],
              ["Le prix dépend", "Du nombre de personnes, en général", "Des tokens consommés"],
              ["Le contrat sur les données est signé avec", "L'éditeur, qui a ses sous-traitants", "Le fournisseur, directement"],
              ["L'éditeur du logiciel peut voir vos textes", "Oui, s'ils passent par ses serveurs", "Cela dépend du logiciel : à vérifier"],
              ["Changer de modèle", "Selon ce que l'éditeur propose", "En changeant de clé, si le logiciel l'accepte"],
              ["En cas de dépassement", "Un blocage ou des crédits à acheter", "La facture monte, sauf plafond"],
            ],
          },
        },
        "La quatrième ligne est le malentendu le plus courant. Apporter sa clé n'empêche pas un service en ligne de faire transiter vos textes par ses serveurs avant de les envoyer au modèle. Une application installée sur le poste peut appeler le fournisseur directement. Posez la question par écrit : « La requête part-elle de mon poste ou de chez vous ? »",
        "Chez le fournisseur, regardez les conditions de l'API, distinctes de celles du grand public. OpenAI indique par exemple que les données envoyées à son API ne servent pas à entraîner ses modèles, sauf accord explicite, et que ses journaux de surveillance des abus sont gardés jusqu'à 30 jours dans le cas général.",
      ],
    },
    {
      id: "abonnement",
      h2: "Votre abonnement ChatGPT ne fournit pas la clé",
      body: [
        "OpenAI sépare la facturation de ChatGPT de celle de l'API. Payer ChatGPT ne règle pas l'usage de l'API : il faut un compte sur la plateforme et un moyen de paiement. Certains abonnements donnent droit à des crédits d'API, sous conditions, mais les deux factures restent distinctes.",
      ],
    },
    {
      id: "cout",
      h2: "Un ordre de grandeur à refaire",
      body: [
        "Prenons Mistral Large, affiché à 0,50 $ le million de tokens lus et 1,50 $ le million de tokens écrits le 31 décembre 2026. Une question sur vos documents peut représenter 3 000 tokens lus et 500 écrits.",
        {
          list: {
            items: [
              "Lecture : 3 000 × 0,50 / 1 000 000 = 0,0015 $.",
              "Écriture : 500 × 1,50 / 1 000 000 = 0,00075 $.",
              "Soit 0,00225 $ par question, et 2,25 $ pour mille questions.",
            ],
          },
        },
        "Le montant grimpe vite avec un modèle plus cher ou un agent qui enchaîne les étapes. Dans notre article sur l'[agentic RAG](/blog/agentic-rag), la même question fait lire quatorze fois plus de texte. Ajoutez le prix du logiciel lui-même, puis comparez avec les tarifs par personne de [ChatGPT Entreprise](/blog/chatgpt-entreprise-prix).",
        "En règle générale, la clé avantage les équipes nombreuses qui posent peu de questions. L'abonnement protège ceux qui utilisent l'IA toute la journée et veulent un montant fixe.",
      ],
    },
    {
      id: "ranger",
      h2: "Où ranger la clé",
      body: [
        "Une clé d'API se traite comme un numéro de carte bancaire : celui qui l'a peut dépenser à votre place. Anthropic emploie cette comparaison, et rappelle qu'en confiant une clé à un outil tiers, on donne à son développeur un accès à son compte.",
        {
          table: {
            head: ["Endroit", "Verdict"],
            rows: [
              ["Trousseau du système (Windows ou macOS)", "Bien pour une application sur un poste"],
              ["Gestionnaire de secrets de l'entreprise", "Bien pour un serveur ou une équipe technique"],
              ["Réglages d'un service en ligne", "Acceptable si vous faites confiance à l'éditeur, avec une clé réservée à cet outil"],
              ["Fichier texte, tableur, note partagée", "Non"],
              ["Message, e-mail, ticket d'assistance", "Non, même envoyé au support"],
              ["Code source, dépôt Git", "Non, même privé"],
            ],
          },
        },
        "Une clé par personne et par outil : OpenAI ne permet pas de partager une clé entre collègues et demande d'inviter chaque membre dans l'organisation. C'est aussi pratique. Le jour où une clé pose problème, vous coupez un seul usage.",
      ],
    },
    {
      id: "plafond",
      h2: "Trois réglages avant la première question",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Fixez un plafond de dépense mensuel. Chez OpenAI, une simple alerte n'arrête rien : il faut activer le blocage, qui peut laisser passer un léger dépassement.",
              "Donnez une date d'expiration à la clé si le fournisseur le propose, et notez dans l'agenda le jour du renouvellement. Anthropic cite 90 jours en exemple.",
              "Limitez ses droits au strict nécessaire, quand le fournisseur permet de les régler clé par clé.",
            ],
          },
        },
        "Méfiez-vous de la recharge automatique. Elle évite une coupure un vendredi soir, et elle alimente aussi un voleur.",
      ],
    },
    {
      id: "fuite",
      h2: "La clé a fui : dans l'heure",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Supprimez la clé chez le fournisseur. Effacer le message ou le fichier qui la contenait ne suffit pas.",
              "Créez-en une nouvelle et mettez à jour l'outil concerné.",
              "Ouvrez la page de consommation et cherchez des appels que vous ne reconnaissez pas.",
              "Signalez les dépenses anormales au fournisseur, sans jamais lui envoyer la clé complète.",
              "Cherchez comment elle est sortie, et corrigez cela avant tout le reste.",
            ],
          },
        },
        "Un filet existe pour les dépôts publics : GitHub y recherche les clés Claude, prévient Anthropic, et la clé est désactivée. Ne comptez pas dessus pour une clé collée dans une discussion ou un document partagé.",
      ],
    },
    {
      id: "nous",
      h2: "Pourquoi nous avons choisi ce modèle",
      body: [
        "Autant le dire, nous ne sommes pas neutres. Synaptic fonctionnera avec votre clé, rangée dans le trousseau du système, et affichera les tokens et le coût de chaque réponse. L'usage de l'IA sera payé à votre fournisseur, sans marge de notre part. Cela impose d'ouvrir un compte et de surveiller un plafond, ce qui rebutera certaines équipes. Pour elles, un service géré est un meilleur choix. Notre page [alternative à ChatGPT Entreprise](/alternative-chatgpt-entreprise) compare les deux approches et permet de rejoindre la liste d'attente.",
      ],
    },
  ],
  faq: [
    { q: "Que veut dire BYOK ?", a: "« Bring your own key », soit « apportez votre propre clé ». Pour un logiciel d'IA, il s'agit de la clé d'API de votre compte chez un fournisseur de modèles. En sécurité du cloud, le même sigle désigne une clé de chiffrement." },
    { q: "Une clé API est-elle moins chère qu'un abonnement ?", a: "Pour un usage occasionnel, souvent. Pour un usage intensif ou des agents qui enchaînent les étapes, pas forcément. Mesurez votre consommation sur deux semaines avec un plafond bas avant de décider." },
    { q: "Peut-on partager une clé entre collègues ?", a: "Évitez. OpenAI l'interdit dans ses conditions, et vous ne sauriez plus qui consomme quoi. Invitez chaque personne dans l'organisation du fournisseur et créez une clé par usage." },
    { q: "Avec ma clé, mes données restent-elles chez moi ?", a: "Non. Le texte envoyé au modèle part chez le fournisseur, clé ou pas. Vous choisissez ce fournisseur et son contrat. Pour que rien ne sorte, il faut un modèle installé sur vos machines." },
  ],
  sources: [
    { label: "Aide OpenAI, sécurité des clés d'API", url: "https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety" },
    { label: "Aide OpenAI, facturation de ChatGPT et de l'API", url: "https://help.openai.com/en/articles/9039756-billing-settings-in-chatgpt-vs-platform" },
    { label: "OpenAI, contrôle des données de l'API", url: "https://developers.openai.com/api/docs/guides/your-data" },
    { label: "Aide Claude, protéger ses clés d'API", url: "https://support.claude.com/en/articles/9767949-api-key-best-practices-keep-your-keys-safe-and-secure" },
    { label: "Mistral, tarifs", url: "https://mistral.ai/pricing" },
  ],
};
