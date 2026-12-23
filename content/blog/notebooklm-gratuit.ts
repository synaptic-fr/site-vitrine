import type { Article } from "./types";

export const notebooklmGratuit: Article = {
  slug: "notebooklm-gratuit",
  keyword: "NotebookLM gratuit",
  label: "NotebookLM gratuit : les limites",
  title: "NotebookLM gratuit : limites et prix",
  description:
    "NotebookLM, devenu Gemini Notebook, reste gratuit avec un compte Google : 100 notebooks et 50 sources chacun. Limites, prix en euros et usage des données.",
  h1: "NotebookLM gratuit : ce que vous avez sans payer, et ce que coûte la suite",
  lead: "Oui, NotebookLM a une version gratuite, accessible avec un compte Google. Elle permet 100 notebooks de 50 sources chacun. Depuis juillet 2026, l'outil s'appelle Gemini Notebook : c'est le même produit, et vos anciens notebooks y sont toujours.",
  publishedAt: "2026-12-25",
  updatedAt: "2026-12-25",
  checkedAt: "2026-12-23",
  page: "alternative-notebooklm",
  sections: [
    {
      id: "limites",
      h2: "Les limites de la version gratuite",
      body: [
        {
          table: {
            head: ["Limite", "Sans abonnement"],
            rows: [
              ["Notebooks", "100 par utilisateur"],
              ["Sources", "50 par notebook"],
              ["Notes", "500 par notebook"],
              ["Taille d'une source", "500 000 mots, ou 200 Mo pour un fichier importé"],
              ["Usage", "Un quota qui se recharge toutes les 5 heures, dans une limite hebdomadaire"],
            ],
          },
        },
        "Google ne donne plus de nombre fixe de questions ou de résumés audio par jour. Le quota dépend du calcul demandé, et l'aide officielle précise que ces limites peuvent changer. Méfiez-vous donc des articles qui citent encore un nombre de questions par jour.",
      ],
    },
    {
      id: "prix",
      h2: "Combien coûtent les versions payantes",
      body: [
        "Il n'y a pas d'abonnement NotebookLM séparé pour un particulier : les limites montent avec l'offre Google AI. Voici les prix affichés pour la France.",
        {
          table: {
            head: ["Offre", "Prix par mois", "Notebooks", "Sources par notebook"],
            rows: [
              ["Sans abonnement", "0 €", "100", "50"],
              ["Google AI Plus", "4,99 €", "200", "100"],
              ["Google AI Pro", "21,99 €", "500", "300"],
              ["Google AI Ultra", "À partir de 99,99 €", "500", "500 ou 600 selon l'offre"],
            ],
          },
        },
        "Les entreprises passent plutôt par Google Workspace ou Google Cloud, avec leurs propres conditions.",
      ],
    },
    {
      id: "suffit",
      h2: "Quand la version gratuite suffit",
      body: [
        {
          list: {
            items: [
              "**Un cours, un mémoire, un dossier** : 50 sources couvrent la plupart des besoins.",
              "**Une étude ponctuelle** : vous créez un notebook par sujet, puis vous l'oubliez.",
              "**Un essai avant achat** : les fonctions principales sont là, avec moins de volume.",
            ],
          },
        },
        "Elle devient étroite quand un même sujet dépasse 50 documents. Vous pouvez répartir les fichiers entre plusieurs notebooks, mais une question posée dans l'un ne porte que sur les sources de celui-ci.",
      ],
    },
    {
      id: "donnees",
      h2: "Gratuit, mais que deviennent vos documents ?",
      body: [
        "Google indique que vos données ne servent pas à entraîner Gemini Notebook, sauf si vous envoyez un avis sur une réponse. Dans ce cas, le contenu transmis peut être relu par des équipes formées et conservé jusqu'à trois ans, détaché de votre compte.",
        "Pour les comptes Workspace et Education, Google précise qu'il n'y a ni relecture humaine ni entraînement, même après un avis.",
        "Dans tous les cas, vos fichiers sont envoyés sur les serveurs de Google. Si un contrat client l'interdit, il faut un autre type d'outil : nous comparons les deux approches dans [notre page sur les alternatives à NotebookLM](/alternative-notebooklm).",
      ],
    },
  ],
  faq: [
    { q: "NotebookLM est-il vraiment gratuit ?", a: "Oui, avec un compte Google. La version sans abonnement donne 100 notebooks, 50 sources par notebook et un quota d'usage qui se recharge toutes les 5 heures." },
    { q: "NotebookLM existe-t-il encore ?", a: "Oui, sous le nom de Gemini Notebook depuis juillet 2026. Google indique que c'est le même produit et que les notebooks existants restent accessibles." },
    { q: "Quel est le prix de NotebookLM Pro ?", a: "Les limites supérieures viennent avec Google AI Pro, affiché à 21,99 € par mois en France au 23 décembre 2026. Google AI Plus, à 4,99 €, offre un palier intermédiaire." },
    { q: "Combien de sources peut-on ajouter gratuitement ?", a: "50 par notebook, avec un maximum de 500 000 mots ou 200 Mo par source." },
  ],
  sources: [
    { label: "Gemini Notebook, site officiel", url: "https://notebook.google/" },
    { label: "Aide Google, limites par offre", url: "https://support.google.com/gemininotebook/answer/16213268" },
    { label: "Aide Google, limites d'usage", url: "https://support.google.com/gemininotebook/answer/17670842" },
    { label: "Aide Google, confidentialité", url: "https://support.google.com/gemininotebook/answer/17004255" },
    { label: "Google, prix des abonnements en France", url: "https://gemini.google/fr/subscriptions/" },
  ],
};
