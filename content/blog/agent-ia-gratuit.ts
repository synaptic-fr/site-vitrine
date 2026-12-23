import type { Article } from "./types";

export const agentIaGratuit: Article = {
  slug: "agent-ia-gratuit",
  keyword: "agent IA gratuit",
  label: "Agent IA gratuit : les options",
  title: "Agent IA gratuit : 5 options comparées",
  description:
    "Agent IA gratuit : ce que permettent vraiment Make, Dify, n8n, LangGraph et CrewAI sans payer, leurs limites chiffrées et les coûts cachés à prévoir.",
  h1: "Agent IA gratuit : 5 options et leurs vraies limites",
  lead: "Pour un agent IA gratuit sans installation, essayez Make (1 000 crédits par mois) ou Dify (500 exécutions par mois). Si vous savez gérer un serveur, n8n s'installe gratuitement chez vous. Dans la plupart des cas, l'outil est gratuit mais le modèle d'IA se paie à l'usage.",
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  checkedAt: "2026-12-23",
  page: "agents-ia",
  sections: [
    {
      id: "comparatif",
      h2: "Les 5 options en un tableau",
      body: [
        {
          table: {
            head: ["Outil", "Ce qui est gratuit", "Limite principale", "Niveau"],
            rows: [
              ["Make", "1 000 crédits par mois", "2 scénarios actifs, 15 minutes minimum entre deux lancements programmés", "Débutant"],
              ["Dify en ligne", "500 exécutions par mois, 5 applications", "200 crédits d'IA offerts une seule fois, 50 documents, 1 personne", "Débutant"],
              ["n8n auto-hébergé", "L'édition communautaire", "Serveur et mises à jour à votre charge ; pas de partage ni de SSO", "Technique"],
              ["LangGraph", "Bibliothèque sous licence MIT", "Il faut coder", "Développeur"],
              ["CrewAI", "Bibliothèque sous licence MIT", "Il faut coder en Python", "Développeur"],
            ],
          },
        },
        "La version en ligne de n8n propose un essai gratuit, puis commence à 20 € par mois en facturation annuelle. Dify existe aussi en version à installer, avec au moins 2 cœurs et 4 Go de mémoire.",
      ],
    },
    {
      id: "cout",
      h2: "Le coût que « gratuit » ne dit pas",
      body: [
        "Un agent appelle un modèle de langage à chaque étape. Trois cas existent :",
        {
          list: {
            items: [
              "**Des crédits sont inclus**, comme chez Make ou Dify. Ils s'épuisent vite avec un agent qui enchaîne les étapes.",
              "**Vous apportez votre clé d'API.** Le fournisseur du modèle vous facture directement, selon les tokens.",
              "**Vous utilisez un modèle local.** Il n'y a pas de facture à l'usage, mais il faut une machine adaptée : voyez [quel LLM local choisir](/blog/llm-local).",
            ],
          },
        },
        "Fixez un plafond de dépense chez le fournisseur avant le premier essai.",
      ],
    },
    {
      id: "choisir",
      h2: "Lequel essayer en premier",
      body: [
        {
          list: {
            items: [
              "Vous voulez relier des logiciels du quotidien : Make.",
              "Vous voulez un agent qui répond à partir de quelques documents : Dify.",
              "Vous avez une personne technique et des données à garder chez vous : n8n ou Dify auto-hébergé.",
              "Vous développez un produit : LangGraph ou CrewAI.",
            ],
          },
        },
        "La méthode reste la même partout. Elle est décrite dans [comment créer un agent IA](/blog/creer-un-agent-ia).",
      ],
    },
    {
      id: "eviter",
      h2: "Deux conseils périmés que vous lirez ailleurs",
      body: [
        "**Les Gems de Gemini.** Google a annoncé leur retrait des comptes personnels en décembre 2026. Les « skills » les remplacent.",
        "**Flowise.** Son dépôt GitHub est archivé depuis août 2026 : le code reste lisible, mais il ne reçoit plus de mises à jour. Évitez-le pour un nouveau projet.",
      ],
    },
    {
      id: "donnees",
      h2: "Gratuit et données d'entreprise",
      body: [
        "Un essai gratuit reste un service en ligne : vos documents y sont envoyés. Testez avec des fichiers fictifs, et lisez les conditions avant d'y mettre un contrat ou un CV. Une [charte IA](/charte-ia-entreprise) aide l'équipe à savoir ce qui est permis.",
      ],
    },
  ],
  faq: [
    { q: "Quel est le meilleur agent IA gratuit ?", a: "Pour débuter sans coder, Make ou Dify. Pour garder les données sur votre serveur, n8n en édition communautaire. Il n'y a pas de gagnant pour tous les usages." },
    { q: "n8n est-il gratuit ?", a: "L'édition communautaire à installer soi-même est gratuite. La version en ligne offre un essai, puis démarre à 20 € par mois en facturation annuelle." },
    { q: "Peut-on créer un agent IA gratuit sans carte bancaire ?", a: "n8n l'indique pour l'essai de sa version en ligne. Pour les autres outils, vérifiez au moment de l'inscription." },
    { q: "Un agent IA gratuit suffit-il pour une entreprise ?", a: "Pour valider une idée, oui. Pour un usage régulier, les limites de volume, le partage et la sécurité font vite passer à une offre payante ou auto-hébergée." },
  ],
  sources: [
    { label: "Make, tarifs", url: "https://www.make.com/en/pricing" },
    { label: "Dify, tarifs", url: "https://dify.ai/pricing" },
    { label: "Dify, dépôt GitHub", url: "https://github.com/langgenius/dify" },
    { label: "n8n, tarifs", url: "https://n8n.io/pricing" },
    { label: "n8n, édition communautaire", url: "https://docs.n8n.io/hosting/community-edition-features/" },
    { label: "LangGraph, dépôt GitHub", url: "https://github.com/langchain-ai/langgraph" },
    { label: "CrewAI, dépôt GitHub", url: "https://github.com/crewAIInc/crewAI" },
    { label: "Flowise, dépôt archivé", url: "https://github.com/FlowiseAI/Flowise" },
    { label: "Aide Google, passage des Gems aux skills", url: "https://support.google.com/gemini/answer/18560919" },
  ],
};
