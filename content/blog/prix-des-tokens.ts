import type { Article } from "./types";

export const prixDesTokens: Article = {
  slug: "prix-des-tokens",
  keyword: "prix des tokens",
  label: "Prix des tokens",
  title: "Prix des tokens : le calcul pour un document",
  description:
    "Prix des tokens : combien coûte une question à une IA sur un document de 50 pages ? Calcul détaillé avec les tarifs officiels, la réponse et le cache à part.",
  h1: "Prix des tokens : calculer le coût d'une question à une IA",
  lead: "Une question posée sur un document de 50 pages coûte de moins d'un centime à une trentaine de centimes de dollar, selon le modèle. Le calcul tient en une ligne : tokens lus × prix de lecture, plus tokens écrits × prix d'écriture. Les tarifs ci-dessous ont été relevés le 31 décembre 2026 sur les pages officielles, en dollars et hors taxes. Ils changent souvent, la méthode reste.",
  publishedAt: "2027-02-11",
  updatedAt: "2027-02-11",
  checkedAt: "2026-12-31",
  page: "alternative-chatgpt-entreprise",
  sections: [
    {
      id: "pages",
      h2: "De 50 pages à 30 000 tokens",
      body: [
        "Un token est un morceau de texte : un mot court, une partie de mot, un signe. OpenAI donne un repère pour l'anglais, 100 tokens pour environ 75 mots, et prévient que le rapport change selon la langue et le modèle.",
        "Pour un texte français, nous prenons ici 1,5 token par mot. C'est notre hypothèse, plutôt prudente. Avec 400 mots par page, le document compte 20 000 mots, soit 30 000 tokens. La réponse, d'environ une page et demie, en demande 1 000.",
        "Pour votre propre document, ne devinez pas. Copiez le texte dans un compteur comme le Tokenizer d'OpenAI, ou lisez le nombre de tokens que l'API renvoie après un premier essai. Si le document est confidentiel, comptez sur un texte public de même longueur.",
      ],
    },
    {
      id: "calcul",
      h2: "Le coût d'une question, modèle par modèle",
      body: [
        {
          table: {
            head: ["Modèle", "Lecture, le million", "Écriture, le million", "Lire 30 000", "Écrire 1 000", "Total"],
            rows: [
              ["GPT-6 Luna", "0,10 $", "0,50 $", "0,0030 $", "0,0005 $", "0,0035 $"],
              ["Claude Haiku 5.5", "0,10 $", "0,50 $", "0,0030 $", "0,0005 $", "0,0035 $"],
              ["Mistral Large", "0,50 $", "1,50 $", "0,0150 $", "0,0015 $", "0,0165 $"],
              ["GPT-6.2 Sol", "2 $", "10 $", "0,0600 $", "0,0100 $", "0,0700 $"],
              ["Claude Sonnet 5.6", "2 $", "10 $", "0,0600 $", "0,0100 $", "0,0700 $"],
              ["Claude Opus 5.6", "4 $", "20 $", "0,1200 $", "0,0200 $", "0,1400 $"],
              ["GPT-6.3 Astra", "8 $", "40 $", "0,2400 $", "0,0400 $", "0,2800 $"],
            ],
          },
        },
        "Le rapport entre le premier et le dernier est de 80. Avant de regarder les prix, demandez-vous donc si votre tâche a besoin d'un grand modèle. Extraire des dates d'un contrat et comparer deux stratégies ne demandent pas la même chose.",
        "Deux lignes au même tarif peuvent donner deux factures. Chaque éditeur découpe le texte à sa façon, et Anthropic indique que ses modèles récents produisent environ 30 % de tokens de plus que les précédents pour le même texte. Le prix au million ne suffit donc pas pour comparer : lancez la même question et regardez le total.",
      ],
    },
    {
      id: "invisible",
      h2: "Les tokens que vous payez sans les voir",
      body: [
        "Certains modèles « raisonnent » avant de répondre. Ce brouillon n'apparaît pas dans la réponse, mais OpenAI le facture au prix de l'écriture. Ajoutez 5 000 tokens de raisonnement à notre question avec GPT-6.2 Sol : 5 000 × 10 / 1 000 000 = 0,05 $. Le total passe de 0,07 à 0,12 $, pour une réponse de même longueur.",
        "L'historique compte aussi. À la dixième question d'une conversation, le modèle relit en général le document, les neuf questions et les neuf réponses. Ouvrir une nouvelle conversation quand vous changez de sujet fait baisser la note.",
        "Enfin, certains tarifs montent avec la longueur. Chez OpenAI, une requête de plus de 272 000 tokens lus passe à un tarif supérieur pour ces modèles. Chez Anthropic, Claude Haiku 5.5 coûte cinq fois plus au-delà de 100 000 tokens lus. Notre document de 50 pages reste loin de ces seuils ; un dossier complet peut les dépasser.",
      ],
    },
    {
      id: "cache",
      h2: "Dix questions sur le même document",
      body: [
        "Le cache garde quelque temps un texte déjà lu et le facture bien moins cher aux questions suivantes. Exemple avec Claude Sonnet 5.6 et le cache de cinq minutes, prolongé à chaque lecture :",
        {
          table: {
            head: ["Poste", "Sans cache", "Avec cache"],
            rows: [
              ["Première lecture", "0,060 $", "0,075 $ (écriture en cache à 2,50 $ le million)"],
              ["Neuf lectures suivantes", "0,540 $", "0,027 $ (à 0,10 $ le million)"],
              ["Dix réponses", "0,100 $", "0,100 $"],
              ["Total", "0,700 $", "0,202 $"],
            ],
          },
        },
        "Nous avons laissé de côté les questions elles-mêmes et l'historique, pour garder un calcul lisible. Le cache fait ici baisser la facture de 71 %. Il n'apporte rien si vos dix questions sont réparties sur la journée : après cinq minutes sans lecture, il faut le réécrire. Une durée d'une heure existe, avec une première écriture plus chère.",
      ],
    },
    {
      id: "extraits",
      h2: "Envoyer cinq pages plutôt que cinquante",
      body: [
        "L'autre levier consiste à ne transmettre que les passages utiles, soit 3 000 tokens au lieu de 30 000. Avec Claude Sonnet 5.6, la question tombe de 0,070 à 0,016 $. La réponse pèse alors plus lourd que la lecture.",
        "Pour une équipe de dix personnes qui posent chacune dix questions par jour, vingt jours par mois, cela fait 2 000 questions :",
        {
          table: {
            head: ["Modèle", "Document entier", "Extraits seulement"],
            rows: [
              ["Mistral Large", "33 $ par mois", "6 $ par mois"],
              ["Claude Sonnet 5.6", "140 $ par mois", "32 $ par mois"],
              ["GPT-6.3 Astra", "560 $ par mois", "128 $ par mois"],
            ],
          },
        },
        "Cette économie a une contrepartie : si la recherche choisit les mauvais passages, la réponse sera moins chère et fausse. Pour un résumé complet ou une comparaison ligne à ligne, envoyez le document entier.",
        "Synaptic, que nous préparons, suit la voie des extraits et affichera les tokens et le coût sous chaque réponse, avec votre propre clé. La comparaison avec un abonnement est dans [alternative à ChatGPT Entreprise](/alternative-chatgpt-entreprise).",
      ],
    },
    {
      id: "feuille",
      h2: "La formule à mettre dans un tableur",
      body: [
        "Cinq cellules suffisent : tokens lus (A), prix de lecture (B), tokens écrits, raisonnement compris (C), prix d'écriture (D), nombre de questions par mois (E). Le coût mensuel vaut (A × B + C × D) / 1 000 000 × E.",
        "Remplissez A et C avec une moyenne prise sur une vingtaine de vraies questions, pas avec la plus courte. Prévoyez ensuite un plafond de dépense dans la console du fournisseur : un agent qui tourne en boucle multiplie A sans prévenir. L'article sur l'[agentic RAG](/blog/agentic-rag) montre un cas où la même question fait lire quatorze fois plus de texte, et celui sur le [BYOK](/blog/byok) explique les réglages de la clé.",
      ],
    },
  ],
  faq: [
    { q: "Combien de mots font 1 000 tokens ?", a: "Environ 750 mots en anglais, selon OpenAI. En français, comptez moins : avec notre hypothèse de 1,5 token par mot, 1 000 tokens représentent environ 670 mots." },
    { q: "Pourquoi l'écriture coûte-t-elle plus cher que la lecture ?", a: "Les éditeurs fixent deux prix séparés. Dans notre tableau, l'écriture vaut de trois à cinq fois la lecture. Demander une réponse courte réduit donc la partie la plus chère." },
    { q: "Paie-t-on des tokens avec un abonnement ChatGPT ?", a: "Non, l'abonnement est à prix fixe, avec des limites d'usage. Le paiement au token concerne l'API, qui est facturée à part." },
    { q: "Peut-on obtenir une réduction ?", a: "Oui, si vous pouvez attendre. Anthropic et Mistral annoncent 50 % de moins pour les traitements par lots, dont la réponse arrive plus tard. C'est adapté à un classement de documents, pas à une conversation." },
  ],
  sources: [
    { label: "OpenAI, tarifs de l'API", url: "https://developers.openai.com/api/docs/pricing" },
    { label: "Anthropic, tarifs de l'API Claude", url: "https://platform.claude.com/docs/en/about-claude/pricing" },
    { label: "Mistral AI, tarifs", url: "https://mistral.ai/pricing" },
    { label: "Aide OpenAI, comprendre et compter les tokens", url: "https://help.openai.com/fr-fr/articles/4936856-what-are-tokens-and-how-to-count-them" },
  ],
};
