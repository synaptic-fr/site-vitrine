import type { Article } from "./types";

export const meilleurAssistantIa: Article = {
  slug: "meilleur-assistant-ia",
  keyword: "meilleur assistant IA",
  label: "Meilleur assistant IA : par usage",
  title: "Meilleur assistant IA : lequel pour quel travail",
  description:
    "Meilleur assistant IA : ChatGPT, Claude, Mistral, Copilot ou Gemini Notebook ? Un choix par tâche, leurs limites et un test en cinq questions.",
  h1: "Meilleur assistant IA : lequel pour quel travail",
  lead: "Il n'y a pas de gagnant pour tout. Pour écrire et réfléchir, ChatGPT, Claude et Mistral ont chacun une version gratuite à essayer. Pour interroger quelques documents, Gemini Notebook, l'ancien NotebookLM, est le point de départ le plus simple. Si vos fichiers sont dans Microsoft 365, regardez Copilot. Départagez-les avec cinq questions tirées de votre travail.",
  publishedAt: "2027-01-27",
  updatedAt: "2027-01-27",
  checkedAt: "2026-12-31",
  page: "assistant-ia-entreprise",
  sections: [
    {
      id: "taches",
      h2: "Partez de la tâche",
      body: [
        {
          table: {
            head: ["Vous voulez", "À essayer d'abord", "Pourquoi", "La limite à connaître"],
            rows: [
              ["Écrire, reformuler, traduire", "ChatGPT, Claude ou Mistral", "Une version gratuite chez les trois", "Le style par défaut se reconnaît : donnez un exemple du vôtre"],
              ["Chercher sur le web", "ChatGPT ou Claude", "La recherche web est incluse dans l'offre gratuite", "Ouvrez les pages citées"],
              ["Interroger un dossier de 50 documents", "Gemini Notebook", "Il répond à partir des sources que vous importez", "50 sources par carnet en version gratuite"],
              ["Travailler dans Word, Excel et Teams", "Microsoft 365 Copilot", "Avec la licence Premium, il s'appuie sur les données de travail", "Sans elle, il utilise surtout le web et ce que vous lui donnez"],
              ["Garder un texte sur votre machine", "Un modèle local", "Rien ne part en ligne", "Qualité moindre sur un portable"],
              ["Interroger des années d'archives", "Un assistant branché sur vos documents", "Il cherche avant de répondre", "À comparer sur vos fichiers, pas sur une démonstration"],
            ],
          },
        },
        "Les noms changent vite. L'assistant de Mistral s'appelle maintenant Vibe, et NotebookLM est devenu Gemini Notebook. Un comparatif de l'an dernier parle peut-être d'un produit qui n'existe plus sous ce nom.",
      ],
    },
    {
      id: "prix",
      h2: "Gratuit, puis combien ?",
      body: [
        "Premier niveau payant utile pour une personne seule, d'après les pages officielles lues le 31 décembre 2026.",
        {
          table: {
            head: ["Assistant", "Gratuit", "Offre individuelle", "Offre d'équipe"],
            rows: [
              ["ChatGPT", "Oui, avec des envois de fichiers limités", "Plus : 20 $ par mois", "Business : 20 à 25 $ par personne et par mois en licence standard"],
              ["Claude", "Oui, avec un usage limité", "Pro : 20 $ par mois, ou 200 $ par an", "Team : 20 à 25 $ par personne et par mois en licence standard"],
              ["Mistral Vibe", "Oui, messages et recherches limités", "Pro : 14,99 $ par mois", "Team : 24,99 $ par personne et par mois"],
            ],
          },
        },
        "Les taxes peuvent s'ajouter, et le prix affiché varie selon le pays. ChatGPT a aussi une offre Go à 8 $, qui peut contenir de la publicité.",
        "Un détail compte plus que cinq dollars d'écart. Sur leurs offres individuelles, ces trois assistants peuvent utiliser vos contenus pour améliorer leurs modèles, avec la possibilité de refuser dans les réglages. ChatGPT Business et Claude Team excluent cet usage par défaut. Chez Mistral, la page de tarifs indique un refus à activer sur toutes les offres affichées, Team comprise : vérifiez ce réglage le premier jour.",
      ],
    },
    {
      id: "test",
      h2: "Le test de cinq questions",
      body: [
        "Les classements publics mesurent des exercices qui ne sont pas les vôtres. Prenez une demi-heure, deux assistants et les mêmes questions, avec des documents sans information confidentielle.",
        {
          list: {
            ordered: true,
            items: [
              "**Une réponse que vous connaissez par cœur**, dans votre métier. Vous verrez tout de suite si le ton assuré cache une erreur.",
              "**Un texte à raccourcir de moitié.** Regardez ce qui a disparu : une condition, un chiffre, une nuance ?",
              "**Une question sur un document de dix pages**, avec la phrase source demandée. Cherchez cette phrase dans le fichier.",
              "**Une question sans réponse** dans ce même document. Le bon comportement est de le dire.",
              "**Une consigne à trois contraintes**, par exemple : « cinq lignes, sans jargon, avec une date ». Comptez celles qui sont respectées.",
            ],
          },
        },
        "Donnez 0, 1 ou 2 points par question. Un zéro à la quatrième pèse plus lourd que les autres si vous comptez travailler sur des documents.",
      ],
    },
    {
      id: "exemple",
      h2: "Lire le résultat : un exemple",
      body: [
        "Scores inventés, pour une responsable de projet qui rédige des comptes rendus et cherche dans des contrats.",
        {
          table: {
            head: ["Question", "Assistant X", "Assistant Y"],
            rows: [
              ["Métier", "2", "1"],
              ["Texte raccourci", "2", "1"],
              ["Document, avec source", "1", "2"],
              ["Sans réponse", "0", "2"],
              ["Trois contraintes", "2", "1"],
              ["Total", "7", "7"],
            ],
          },
        },
        "Égalité, et pourtant le choix est clair. X écrit mieux, Y se trompe moins sur les documents. Elle prendra X pour ses comptes rendus et Y pour les contrats, ou Y seul si elle ne veut qu'un outil : une phrase lourde se corrige, une clause inventée se découvre trop tard.",
      ],
    },
    {
      id: "equipe",
      h2: "Pour une équipe, trois questions de plus",
      body: [
        {
          list: {
            items: [
              "Qui administre les comptes, et que devient l'historique quand quelqu'un part ?",
              "Où sont vos documents aujourd'hui ? Un assistant qui oblige à tout recopier sera abandonné.",
              "Les droits d'accès sont-ils respectés, ou chacun peut-il interroger le dossier de la paie ?",
            ],
          },
        },
        "Un assistant généraliste répond avec ce qu'il a appris ou ce que vous lui collez. Dès que les questions portent sur vos propres missions, la catégorie d'outil change : lisez [assistant IA d'entreprise](/assistant-ia-entreprise) pour les critères, et [IA qui cite ses sources](/blog/ia-qui-cite-ses-sources) pour contrôler les réponses.",
        { note: "Synaptic, que nous éditons, appartient à cette seconde catégorie. Il ne figure pas dans les tableaux parce qu'il n'est pas sorti, et que vous ne pourriez pas lui faire passer le test. La liste d'attente du site sert à être prévenu quand ce sera possible." },
      ],
    },
    {
      id: "deux",
      h2: "Combien d'assistants garder ?",
      body: [
        "Deux au plus : un généraliste, et un outil pour vos documents. Au-delà, personne ne sait plus où se trouve une conversation, ni quelles données sont parties où. Refaites le test tous les six mois avec les mêmes cinq questions. C'est le seul classement qui parle de votre travail.",
      ],
    },
  ],
  faq: [
    { q: "Quel est le meilleur assistant IA gratuit ?", a: "Pour écrire, essayez les versions gratuites de ChatGPT, de Claude et de Mistral avec le même texte. Pour des documents, Gemini Notebook accepte 50 sources par carnet sans payer. N'y mettez rien de confidentiel." },
    { q: "ChatGPT ou Claude : lequel choisir ?", a: "Leurs offres et leurs prix sont proches. Faites passer les cinq questions aux deux, avec vos textes. La façon de suivre une consigne et de reconnaître une absence de réponse vous départagera mieux qu'une liste de fonctions." },
    { q: "Quel assistant IA pour une PME ?", a: "Si l'entreprise vit dans Microsoft 365, commencez par Copilot. Sinon, comparez les offres d'équipe de ChatGPT, de Claude et de Mistral. Si le besoin porte sur vos archives, cherchez un outil qui lit vos fichiers et cite ses passages." },
    { q: "Un assistant IA payant est-il plus fiable ?", a: "Il donne surtout accès à plus d'usage et à d'autres modèles. Il peut toujours se tromper. Le paiement change davantage les garanties sur les données, et seulement avec une offre d'équipe." },
  ],
  sources: [
    { label: "ChatGPT, tarifs et fonctions par offre", url: "https://chatgpt.com/pricing" },
    { label: "OpenAI, tarifs Business et Enterprise", url: "https://openai.com/fr-FR/business/pricing" },
    { label: "Claude, tarifs et fonctions par offre", url: "https://claude.com/pricing" },
    { label: "Mistral, tarifs", url: "https://mistral.ai/pricing" },
    { label: "Aide Google, sources acceptées par Gemini Notebook", url: "https://support.google.com/notebooklm/answer/16215270" },
    { label: "Microsoft, présentation de Copilot et des licences", url: "https://learn.microsoft.com/en-us/copilot/overview" },
  ],
};
