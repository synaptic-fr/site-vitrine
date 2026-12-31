import type { Article } from "./types";

export const agenticRag: Article = {
  slug: "agentic-rag",
  keyword: "agentic RAG",
  label: "Agentic RAG : gains et coût",
  title: "Agentic RAG : ce que l'agent change, et son coût",
  description:
    "Agentic RAG ou RAG simple ? La même question traitée des deux façons, étape par étape, avec les recherches, les appels au modèle et les tokens comptés.",
  h1: "Agentic RAG : quand un agent mène la recherche",
  lead: "Dans un RAG simple, le logiciel cherche une fois, puis le modèle répond avec ce qu'il a reçu. Dans un agentic RAG, le modèle lit les premiers résultats et décide lui-même de chercher encore, autrement ou ailleurs. On y gagne sur les questions en plusieurs morceaux. On y perd en délai et en coût : dans l'exemple ci-dessous, près de quatorze fois plus de texte lu.",
  publishedAt: "2027-01-23",
  updatedAt: "2027-01-23",
  checkedAt: "2026-12-31",
  page: "rag",
  sections: [
    {
      id: "question",
      h2: "Une question qui met le RAG simple en échec",
      body: [
        "Une société de services demande à ses documents : « Quels délais de livraison avons-nous promis à nos clients du secteur bancaire, et lesquels ont changé depuis la signature ? »",
        "La question en cache quatre. Quels clients sont des banques ? Quel délai figure dans chaque contrat ? Existe-t-il des avenants ? Que faire si un contrat ne dit rien ? Aucun passage ne contient la réponse entière. Pour la suite, supposons trois clients concernés, que nous appellerons A, B et C.",
      ],
    },
    {
      id: "simple",
      h2: "Le RAG simple : un aller, une réponse",
      body: [
        "Le logiciel cherche les cinq passages les plus proches de la question. Il trouve deux clauses de délai du client A, une du client B, et deux passages d'une présentation commerciale qui parle de banques. Le modèle rédige avec cela.",
        "La réponse cite A et B, oublie C et ne dit rien des avenants. Rien ne signale le manque. Le modèle ne sait pas que d'autres documents existent, puisqu'il n'a vu que ces cinq passages.",
      ],
    },
    {
      id: "agent",
      h2: "L'agentic RAG : cinq tours",
      body: [
        "Un agent dispose d'un outil de recherche et peut s'en servir plusieurs fois. Voici un déroulé plausible.",
        {
          table: {
            head: ["Tour", "Ce que l'agent décide", "Recherches", "Ce qu'il apprend"],
            rows: [
              ["1", "Trouver d'abord les clients du secteur bancaire", "1", "Trois noms : A, B et C"],
              ["2", "Chercher le délai dans chaque contrat", "3", "A : 30 jours. B : 45 jours. C : rien"],
              ["3", "B mentionne un avenant, il faut le lire", "1", "Le délai de B est passé à 60 jours"],
              ["4", "Reformuler pour C : « planning », « échéance »", "1", "Une annexe fixe 20 jours"],
              ["5", "Rédiger", "0", "Trois délais, un changement, quatre sources"],
            ],
          },
        },
        "Regardez le tour 4. Quand le mot de la question n'est pas celui du document, un RAG simple s'arrête là, alors que l'agent constate le vide et essaie un autre vocabulaire.",
      ],
    },
    {
      id: "compte",
      h2: "Ce que coûtent ces cinq tours",
      body: [
        "Comptons avec des hypothèses rondes : 500 tokens de consignes et de question, et 2 000 tokens de passages par recherche. À chaque tour, l'agent relit tout ce qui précède.",
        {
          table: {
            head: ["", "RAG simple", "Agentic RAG"],
            rows: [
              ["Recherches", "1", "6"],
              ["Appels au modèle", "1", "5"],
              ["Tokens lus, tour par tour", "2 500", "500, puis 2 500, 8 500, 10 500 et 12 500"],
              ["Total lu", "2 500", "34 500"],
            ],
          },
        },
        "Le rapport est d'environ 14. Il ignore les tokens écrits par le modèle et la mise en cache, qui allège la relecture chez certains fournisseurs. Refaites le calcul avec vos valeurs : c'est la relecture du contexte qui pèse, bien plus que le nombre de recherches.",
        "Anthropic a publié un ordre de grandeur sur ses propres usages, en 2025 : un agent consommait environ quatre fois plus de tokens qu'une discussion, et un système à plusieurs agents environ quinze fois plus. L'entreprise en conclut que la valeur de la tâche doit justifier cette dépense.",
      ],
    },
    {
      id: "formes",
      h2: "Trois degrés entre les deux",
      body: [
        "Entre une recherche unique et un agent libre, il existe des étapes intermédiaires. Un état de l'art universitaire, tenu à jour en 2026, en décrit toute une famille. Trois suffisent pour décider.",
        {
          list: {
            items: [
              "**L'aiguillage.** Un premier appel choisit où chercher : les contrats, les comptes rendus ou la base de tickets. Une seule décision, un coût presque inchangé.",
              "**La correction.** Un contrôle juge les passages trouvés. S'ils sont hors sujet, la question est reformulée et la recherche relancée une fois.",
              "**L'adaptation.** Une question simple passe par le chemin court, une question composée par l'agent.",
            ],
          },
        },
        "La troisième forme est souvent la plus raisonnable : la plupart des questions d'une équipe tiennent en une recherche.",
      ],
    },
    {
      id: "derive",
      h2: "Les pannes propres à l'agent",
      body: [
        {
          list: {
            items: [
              "**Il tourne en rond.** Il reformule sans fin une question dont la réponse n'existe pas. Fixez un nombre maximal de tours, et faites-lui dire ce qu'il n'a pas trouvé.",
              "**Il s'arrête trop tôt.** Deux clients sur trois lui suffisent. Demandez la liste de ce qu'il a cherché, y compris les recherches vides.",
              "**Il part d'une erreur.** Si le tour 1 oublie un client, les quatre suivants travaillent proprement sur une liste fausse.",
              "**Il ne donne pas deux fois le même chemin.** Gardez un journal des étapes, sinon une mauvaise réponse sera impossible à expliquer.",
            ],
          },
        },
        "Le journal sert aussi à celui qui lit. « J'ai cherché un avenant pour A et C, sans résultat » vaut mieux qu'un silence. Les erreurs de lecture, elles, restent les mêmes que dans un RAG simple : nous les avons classées dans [hallucination IA](/blog/hallucination-ia).",
      ],
    },
    {
      id: "choisir",
      h2: "Lequel pour vos questions ?",
      body: [
        "Prenez vingt vraies questions de l'équipe et rangez-les.",
        {
          table: {
            head: ["Type de question", "Exemple", "Approche"],
            rows: [
              ["Un fait, un document", "Quel est le préavis du contrat A ?", "RAG simple"],
              ["Un fait, au bon endroit", "Quelle est la procédure de congé en vigueur ?", "RAG simple avec aiguillage"],
              ["Une liste à compléter", "Quels contrats arrivent à échéance cette année ?", "Un tableau ou une base de données, si elle existe"],
              ["Une comparaison entre dossiers", "Les délais promis à nos clients bancaires", "Agentic RAG"],
              ["Une synthèse longue", "Ce que nous avons appris de nos migrations", "Agentic RAG, avec relecture"],
            ],
          },
        },
        "S'il y a moins de cinq questions dans les deux dernières lignes, commencez par améliorer la recherche simple. Un agent posé sur des documents mal lus fera plus de tours pour arriver au même endroit.",
        "Nous avons fait un choix qui penche du côté de l'agent. Dans Synaptic, cinq rôles se passent le relais et cherchent dans un graphe où les documents proches sont déjà reliés. Comme le coût dépend du nombre de tours, les tokens et le prix de chaque demande sont affichés. Le logiciel est en cours de préparation, et vous pouvez demander à être prévenu en vous inscrivant sur la liste d'attente. Les définitions de base restent dans la page [IA RAG](/rag).",
      ],
    },
  ],
  faq: [
    { q: "Quelle différence entre un RAG et un agentic RAG ?", a: "Le RAG simple suit toujours le même chemin : une recherche, puis une réponse. L'agentic RAG laisse le modèle choisir ses recherches, juger les résultats et recommencer. Le premier est prévisible, le second s'adapte." },
    { q: "Un agentic RAG se trompe-t-il moins ?", a: "Il oublie moins de documents sur une question composée. Il peut toujours mal lire un passage, et une erreur au premier tour se propage aux suivants. La vérification des sources reste nécessaire." },
    { q: "Peut-on faire de l'agentic RAG en local ?", a: "Oui, avec un modèle qui sait appeler des outils et assez de mémoire pour un contexte long. L'attente augmente à chaque tour, puisque l'agent relit tout. Commencez avec deux ou trois tours au maximum." },
    { q: "Combien de tours faut-il autoriser ?", a: "Cinq ou six conviennent pour débuter. Regardez ensuite le journal : si l'agent atteint souvent la limite sans rien trouver de neuf, le problème vient des documents ou de la recherche." },
  ],
  sources: [
    { label: "Singh et al., Agentic Retrieval-Augmented Generation: A Survey on Agentic RAG", url: "https://arxiv.org/abs/2501.09136" },
    { label: "Anthropic, How we built our multi-agent research system (2025)", url: "https://www.anthropic.com/engineering/multi-agent-research-system" },
  ],
};
