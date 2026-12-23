import type { Article } from "./types";

export const creerAgentIa: Article = {
  slug: "creer-un-agent-ia",
  keyword: "créer un agent IA",
  label: "Comment créer un agent IA",
  title: "Comment créer un agent IA en 6 étapes",
  description:
    "Créer un agent IA sans se perdre : choisir une tâche, écrire les consignes, brancher les documents, fixer les limites, tester. Méthode et outils à comparer.",
  h1: "Comment créer un agent IA : la méthode en 6 étapes",
  lead: "Pour créer un agent IA, partez d'une seule tâche que vous savez déjà faire à la main. Écrivez ses consignes, donnez-lui les bons documents, limitez ses droits, puis testez-le sur des cas dont vous connaissez la réponse. L'outil vient après.",
  publishedAt: "2026-12-26",
  updatedAt: "2026-12-26",
  checkedAt: "2026-12-23",
  page: "agents-ia",
  sections: [
    {
      id: "besoin",
      h2: "Avant de commencer : avez-vous besoin d'un agent ?",
      body: [
        "Anthropic conseille de chercher la solution la plus simple et de n'ajouter de la complexité que si elle est nécessaire. C'est un bon filtre.",
        {
          list: {
            items: [
              "Les étapes sont toujours les mêmes : une automatisation suffit.",
              "Une seule question, une seule réponse : un assistant suffit.",
              "Les étapes changent selon ce qu'on trouve en chemin : un agent se justifie.",
            ],
          },
        },
        "Si la différence n'est pas claire, commencez par [la définition d'un agent IA](/blog/qu-est-ce-qu-un-agent-ia).",
      ],
    },
    {
      id: "etapes",
      h2: "Les 6 étapes",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "**Choisir une tâche.** Étroite, fréquente, vérifiable. « Retrouver les engagements pris envers un client » vaut mieux que « gérer les clients ».",
              "**Écrire le résultat attendu.** Un exemple complet, tel que vous l'auriez rédigé, sert de modèle à l'agent et de référence pour vos tests.",
              "**Rédiger les consignes.** Le rôle, les étapes habituelles, ce qu'il doit refuser, et quoi faire s'il ne trouve rien. Demandez-lui de le dire plutôt que d'inventer.",
              "**Donner accès aux bons documents.** Peu de sources, à jour, valent mieux qu'un disque entier. Les doublons et les versions périmées produisent des réponses fausses.",
              "**Limiter ses droits.** Lecture seule au départ. L'envoi d'un message ou la modification d'un fichier passe par une validation.",
              "**Tester sur dix cas connus.** Notez les erreurs, corrigez les consignes, recommencez. Gardez ces dix cas pour vérifier chaque changement.",
            ],
          },
        },
      ],
    },
    {
      id: "exemple",
      h2: "Un exemple de consignes",
      body: [
        "Voici une base à adapter, pour un agent qui retrouve des décisions dans des comptes rendus.",
        {
          list: {
            items: [
              "**Rôle** : tu retrouves les décisions prises dans les comptes rendus du projet.",
              "**Méthode** : cherche d'abord par sujet, puis par date. Si deux comptes rendus se contredisent, cite les deux et signale le plus récent.",
              "**Forme** : une ligne par décision, avec la date, la personne qui a décidé et le document source.",
              "**Limite** : si aucune décision n'apparaît, réponds « aucune décision trouvée ». Ne déduis rien.",
            ],
          },
        },
      ],
    },
    {
      id: "outils",
      h2: "Quel type d'outil choisir",
      body: [
        {
          table: {
            head: ["Profil", "Outils", "À savoir"],
            rows: [
              ["Sans code", "Make, Dify", "Une interface visuelle ; Make et Dify ont une offre gratuite limitée"],
              ["À l'aise avec la technique", "n8n auto-hébergé, Dify auto-hébergé", "Gratuits en version communautaire, mais le serveur est à votre charge"],
              ["Développeur Python", "LangGraph, CrewAI", "Bibliothèques sous licence MIT ; le contrôle est total, le travail aussi"],
            ],
          },
        },
        "Deux points à vérifier avant de suivre un tutoriel : le dépôt de Flowise est archivé depuis août 2026, et Google a programmé pour décembre 2026 le retrait des Gems sur les comptes personnels, au profit des « skills ».",
      ],
    },
    {
      id: "erreurs",
      h2: "Les erreurs les plus courantes",
      body: [
        {
          list: {
            items: [
              "Confier dix tâches au même agent. Séparez-les, puis faites-les se passer le relais.",
              "Oublier le coût. Chaque étape appelle le modèle : fixez un nombre de tours maximum.",
              "Écrire une clé d'API dans les consignes ou dans un fichier partagé.",
              "Brancher des données personnelles sans en avoir parlé à la personne chargée du RGPD.",
            ],
          },
        },
      ],
    },
  ],
  faq: [
    { q: "Peut-on créer un agent IA sans savoir coder ?", a: "Oui. Des outils visuels comme Make ou Dify permettent d'assembler les étapes à la souris. Le plus long reste d'écrire de bonnes consignes et de tester." },
    { q: "Combien coûte la création d'un agent IA ?", a: "Un essai peut ne rien coûter. Ensuite, comptez l'abonnement à l'outil ou un serveur, et souvent la consommation du modèle, facturée selon les tokens." },
    { q: "Combien de temps faut-il pour créer un agent IA ?", a: "Cela dépend surtout de la tâche et de l'état des documents. Prévoyez plus de temps pour les tests que pour le montage." },
    { q: "Quel modèle choisir pour un agent IA ?", a: "Commencez avec un modèle récent et performant pour savoir si la tâche est faisable. Essayez ensuite un modèle moins cher sur les mêmes cas de test." },
  ],
  sources: [
    { label: "Anthropic, Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents" },
    { label: "Make, tarifs", url: "https://www.make.com/en/pricing" },
    { label: "Dify, tarifs", url: "https://dify.ai/pricing" },
    { label: "n8n, fonctions de l'édition communautaire", url: "https://docs.n8n.io/hosting/community-edition-features/" },
    { label: "LangGraph, dépôt GitHub", url: "https://github.com/langchain-ai/langgraph" },
    { label: "CrewAI, dépôt GitHub", url: "https://github.com/crewAIInc/crewAI" },
    { label: "Flowise, dépôt archivé", url: "https://github.com/FlowiseAI/Flowise" },
    { label: "Aide Google, passage des Gems aux skills", url: "https://support.google.com/gemini/answer/18560919" },
  ],
};
