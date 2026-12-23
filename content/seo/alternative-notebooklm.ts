import type { SeoPage } from "./types";

export const alternativeNotebooklm: SeoPage = {
  slug: "alternative-notebooklm",
  label: "Alternative à NotebookLM",
  title: "Alternative à NotebookLM : local ou cloud Google",
  description:
    "Alternative à NotebookLM : Synaptic garde vos documents sur votre poste, sans compte Google, et cite ses sources. Comparatif factuel des deux approches.",
  h1: "Une alternative à NotebookLM, sur votre poste",
  lead: "NotebookLM, renommé Gemini Notebook en juillet 2026, est l'outil de Google qui répond à partir des sources que vous lui donnez, dans le navigateur. Synaptic suit la même idée en application de bureau : vos documents restent sur votre poste, sans compte Google, et les réponses citent leurs sources.",
  updatedAt: "2026-12-23",
  sections: [
    {
      id: "comparatif",
      h2: "NotebookLM et Synaptic côte à côte",
      body: [
        { note: "Comparatif établi le 21 décembre 2026, d'après les pages d'aide publiques de Google. Les limites peuvent changer." },
        {
          table: {
            head: ["Critère", "NotebookLM", "Synaptic"],
            rows: [
              ["Où fonctionne-t-il", "Dans le navigateur, et en application mobile", "Application de bureau Windows et macOS"],
              ["Compte", "Compte Google personnel, ou compte professionnel ou scolaire", "Aucun compte ; votre clé API"],
              ["Sources par carnet", "50 en offre gratuite", "Tous les fichiers du vault, sans quota fixé par l'application"],
              ["Taille d'une source", "Jusqu'à 500 000 mots, fichiers jusqu'à 200 Mo", "Pas de plafond fixé à ce jour"],
              ["Formats", "PDF, Word, Markdown, texte, CSV, PowerPoint, audio, images, liens web, Google Docs et plus", "PDF, Docx et Markdown"],
              ["Données", "Importées dans le service de Google", "Sur votre poste ; extraits envoyés au fournisseur choisi"],
              ["Liens entre documents", "Non précisé dans l'aide consultée", "Un graphe en 2D et en 3D"],
              ["Disponibilité", "Disponible", "En préparation, liste d'attente"],
            ],
          },
        },
      ],
    },
    {
      id: "google",
      h2: "Là où NotebookLM est meilleur",
      body: [
        "NotebookLM est disponible aujourd'hui, ne demande aucune installation et accepte beaucoup de types de sources : liens web, vidéos YouTube avec sous-titres, fichiers audio, documents Google. Si vos documents vivent déjà dans Google Drive, il s'y branche naturellement.",
        "Selon Google, vos données ne servent pas à entraîner ses modèles, sauf si vous envoyez un retour. Pour les comptes Workspace, elles ne sont pas relues par des humains.",
      ],
    },
    {
      id: "synaptic",
      h2: "Quand choisir Synaptic",
      body: [
        {
          list: {
            items: [
              "Vos documents doivent rester sur vos postes, dans des fichiers que vous possédez.",
              "Vous ne voulez pas dépendre d'un compte Google.",
              "Vous voulez voir les liens entre tous vos documents, pas seulement ceux d'un carnet.",
              "Vous voulez connaître le coût de chaque demande.",
            ],
          },
        },
        "Dans la première version, le modèle qui rédige reste chez un fournisseur externe ; un modèle local est prévu plus tard. Voir la page IA locale pour le détail de ce qui sort du poste.",
      ],
    },
  ],
  faq: [
    {
      q: "Quelle est la meilleure alternative à NotebookLM ?",
      a: "Cela dépend de votre contrainte. Si vous voulez garder vos documents sur votre poste et vos notes en fichiers Markdown, Synaptic est conçu pour cela.",
    },
    {
      q: "Existe-t-il un équivalent NotebookLM en local ?",
      a: "Synaptic est un équivalent de bureau : index et graphe sur votre poste. Le modèle qui rédige est externe dans la première version, un modèle local est prévu plus tard.",
    },
    {
      q: "Faut-il un compte Google pour utiliser Synaptic ?",
      a: "Non. Il faut la clé API du fournisseur IA que vous choisissez.",
    },
    {
      q: "Synaptic est-il gratuit comme NotebookLM ?",
      a: "Le prix de Synaptic n'est pas annoncé. L'IA est payée au fournisseur, à l'usage, avec votre clé.",
    },
  ],
};
