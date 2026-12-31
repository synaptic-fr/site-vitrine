import type { Article } from "./types";

export const contratSousTraitanceRgpd: Article = {
  slug: "contrat-sous-traitance-rgpd",
  keyword: "contrat de sous-traitance RGPD",
  label: "Contrat de sous-traitance RGPD et IA",
  title: "Contrat de sous-traitance RGPD : lire un DPA",
  description:
    "Contrat de sous-traitance RGPD d'un outil d'IA : l'article 28 traduit en dix questions, avec l'endroit du contrat où chercher chaque réponse avant de signer.",
  h1: "Contrat de sous-traitance RGPD : lire celui d'un fournisseur d'IA",
  lead: "Quand un outil d'IA traite des données personnelles pour votre compte, l'article 28 du RGPD exige un contrat écrit, souvent appelé DPA. Lisez d'abord trois passages : ce que le fournisseur fait de vos données pour lui-même, la liste de ses propres sous-traitants et le sort des données à la fin. Le reste se contrôle avec les dix questions ci-dessous.",
  publishedAt: "2027-02-18",
  updatedAt: "2027-02-18",
  checkedAt: "2026-12-31",
  page: "ia-rgpd",
  sections: [
    {
      id: "avertissement",
      h2: "Qui est qui dans le contrat",
      body: [
        { note: "Information générale, établie d'après le texte du RGPD et les fiches de la CNIL lus le 31 décembre 2026. Ce n'est pas un avis juridique : faites relire le contrat par votre DPO ou votre avocat." },
        "Vous décidez pourquoi et comment les données sont utilisées : vous êtes le responsable du traitement. Le fournisseur agit pour vous : il est le sous-traitant. Les sociétés qu'il emploie à son tour, hébergeur ou éditeur du modèle, sont des sous-traitants ultérieurs.",
        "Ces rôles dépendent des faits. L'article 28 prévoit qu'un sous-traitant qui décide lui-même des buts et des moyens, en violation du règlement, est considéré comme responsable pour ce traitement. Une phrase du contrat qui affirme le contraire n'y suffit pas.",
      ],
    },
    {
      id: "liste",
      h2: "Dix questions, et où trouver la réponse",
      body: [
        "Un DPA de fournisseur compte souvent un corps de texte et des annexes. Les réponses utiles sont presque toutes dans les annexes, que l'on ouvre en dernier.",
        {
          table: {
            head: ["Question", "Base", "Où chercher"],
            rows: [
              ["1. L'objet, la durée, les types de données et les personnes concernées sont-ils décrits ?", "Art. 28, § 3", "Annexe « description du traitement »"],
              ["2. Le fournisseur n'agit-il que sur vos instructions écrites, transferts compris ?", "Art. 28, § 3, a", "Clause « instructions »"],
              ["3. Son personnel est-il tenu à la confidentialité ?", "Art. 28, § 3, b", "Clause « confidentialité »"],
              ["4. Les mesures de sécurité sont-elles détaillées ?", "Art. 28, § 3, c, et art. 32", "Annexe technique"],
              ["5. Qui sont les sous-traitants ultérieurs, et comment s'y opposer ?", "Art. 28, § 2 et 4", "Liste en ligne, clause d'objection"],
              ["6. Vous aide-t-il à répondre à une personne qui demande ses données ?", "Art. 28, § 3, e", "Clause « droits des personnes »"],
              ["7. Vous aide-t-il en cas de violation ou d'analyse d'impact ?", "Art. 28, § 3, f", "Clause « incidents », avec un délai"],
              ["8. Que deviennent les données à la fin ?", "Art. 28, § 3, g", "Clause « fin du contrat »"],
              ["9. Pouvez-vous vérifier, par un audit ou des documents ?", "Art. 28, § 3, h", "Clause « audit »"],
              ["10. Réutilise-t-il vos données pour son propre compte ?", "Art. 28, § 3, a et § 10", "Conditions générales, page sur l'entraînement"],
            ],
          },
        },
        "Notez en face de chaque question la page et la phrase exacte. Une case vide vaut une question à envoyer au fournisseur, par écrit.",
      ],
    },
    {
      id: "reutilisation",
      h2: "La dixième question mérite une heure",
      body: [
        "Un fournisseur d'IA a une bonne raison de vouloir garder vos textes : ils peuvent améliorer ses modèles. La CNIL a publié une fiche sur ce cas général. Un sous-traitant ne peut réutiliser les données pour lui-même que si deux conditions sont réunies : le nouvel usage est compatible avec l'usage d'origine, et le responsable du traitement a donné son autorisation par écrit. Il devient alors responsable de ce nouveau traitement.",
        "La fiche ajoute un point que beaucoup de conditions générales oublient : une autorisation préalable et générale de réutilisation n'est pas légale. L'examen se fait pour un traitement déterminé.",
        "Une formule comme « nous pouvons utiliser vos contenus pour améliorer nos services » appelle donc quatre demandes de précision :",
        {
          list: {
            items: [
              "Quels contenus : les questions, les fichiers, les réponses, les journaux techniques ?",
              "Pour quoi : corriger une panne, entraîner un modèle, créer un autre produit ?",
              "Qui les lit, et pendant combien de temps ?",
              "Comment refuser, et qui peut réactiver le réglage par erreur ?",
            ],
          },
        },
        "Demandez que le refus figure dans le contrat. Un interrupteur dans les paramètres protège jusqu'au jour où un nouvel administrateur le bascule.",
      ],
    },
    {
      id: "exemple",
      h2: "Quatre clauses, avant et après la question",
      body: [
        "Extraits inventés, d'un éditeur que nous appellerons Orbane. La colonne de droite donne une réponse que nous jugerions satisfaisante.",
        {
          table: {
            head: ["Ce que dit le premier contrat", "Ce qui manque", "Réponse satisfaisante"],
            rows: [
              ["« Orbane fait appel à des partenaires de confiance. »", "Les noms, les pays, le préavis", "Une liste datée, un avertissement 30 jours avant tout ajout et une adresse pour s'y opposer"],
              ["« Orbane informe le client de tout incident dans des délais raisonnables. »", "Un nombre d'heures", "48 heures après la découverte, avec un contact joignable"],
              ["« Les données sont supprimées à la fin du contrat. »", "Les copies, les index, les sauvegardes", "Export possible, puis suppression sous 30 jours, sauvegardes comprises, avec une attestation"],
              ["« Orbane applique des mesures de sécurité appropriées. »", "Les mesures", "Une annexe : chiffrement, accès du personnel, cloisonnement entre clients, tests"],
            ],
          },
        },
        "Les délais de cette colonne sont notre avis. L'article 28 ne fixe pas de nombre de jours. Les exemples de clauses de la CNIL laissent aussi ces cases à remplir, et prévoient que le sous-traitant justifie la destruction par écrit.",
      ],
    },
    {
      id: "ia",
      h2: "Ce qui change avec l'IA",
      body: [
        {
          list: {
            items: [
              "**L'index est une copie.** Un outil qui interroge vos documents en garde des passages et leur traduction en suites de nombres (embeddings). La clause de suppression doit les viser, pas seulement les fichiers.",
              "**Il y a un fournisseur derrière le fournisseur.** Beaucoup d'applications appellent le modèle d'une autre société. Cherchez-la dans la liste des sous-traitants ultérieurs. Le premier reste pleinement responsable devant vous si le second manque à ses obligations.",
              "**Les journaux contiennent des textes.** Les questions posées par vos salariés peuvent nommer des clients. Demandez leur durée de conservation à part.",
              "**Les transferts hors de l'Union européenne** se règlent par une clause distincte, avec le pays et le mécanisme employé. « Hébergé en Europe » ne dit rien du support assuré depuis un autre continent.",
            ],
          },
        },
        "La CNIL recommande, pour un système d'IA générative hébergé à distance, un contrat de sous-traitance qui précise les périmètres de responsabilité et les accès autorisés aux données.",
      ],
    },
    {
      id: "refus",
      h2: "Le fournisseur refuse de modifier son contrat",
      body: [
        "Pour une petite entreprise face à un grand éditeur, c'est le cas courant. Vous gardez trois leviers. Choisissez l'offre qui contient déjà les bonnes clauses, souvent l'offre professionnelle plutôt que la gratuite. Réduisez ce que vous envoyez : une donnée absente n'a pas besoin de clause. Écrivez enfin votre décision, avec les écarts constatés et les précautions prises, et rangez-la avec le contrat.",
        "Si un point bloque sur l'entraînement, la suppression ou les sous-traitants, renoncez à y mettre des données personnelles. Le détail des offres d'OpenAI, par exemple, est dans [ChatGPT et données confidentielles](/blog/chatgpt-donnees-confidentielles).",
      ],
    },
    {
      id: "intermediaire",
      h2: "Un intermédiaire de moins ?",
      body: [
        "Certaines architectures réduisent le nombre de contrats à lire. Avec une clé API à votre nom, vous signez directement avec le fournisseur du modèle. C'est le choix fait pour Synaptic, notre application en préparation : elle n'héberge aucun de vos documents, et les extraits utiles à une question partent chez le fournisseur que vous avez choisi. Le DPA de ce fournisseur reste à lire, avec les dix mêmes questions. Une liste d'attente est ouverte sur le site.",
        "Les autres obligations, de la base légale au registre, sont résumées dans [IA et RGPD](/ia-rgpd).",
      ],
    },
  ],
  faq: [
    { q: "Un DPA est-il obligatoire avec un outil d'IA ?", a: "Oui, dès que le fournisseur traite des données personnelles pour votre compte. L'article 28 demande un contrat ou un autre acte juridique, sous forme écrite, format électronique compris." },
    { q: "Les conditions générales peuvent-elles servir de contrat ?", a: "Elles peuvent contenir les clauses exigées, ou renvoyer vers un DPA en ligne. Vérifiez que tous les points de l'article 28 y sont, et gardez une copie datée : une page web change." },
    { q: "La CNIL fournit-elle un modèle ?", a: "Elle publie des exemples de clauses à adapter, en précisant qu'ils ne forment pas à eux seuls un contrat complet. Ils aident à repérer ce qui manque dans le texte du fournisseur." },
    { q: "Peut-on signer si aucune donnée personnelle n'est envoyée ?", a: "L'article 28 ne s'applique alors pas à cet usage. Il est difficile d'en être sûr : un nom en bas d'un compte rendu ou une adresse dans un en-tête suffit. Fixez une règle interne et vérifiez-la sur de vrais documents." },
  ],
  sources: [
    { label: "CNIL, texte du RGPD, chapitre IV (article 28)", url: "https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre4" },
    { label: "CNIL, réutilisation des données par un sous-traitant", url: "https://www.cnil.fr/fr/sous-traitants-la-reutilisation-de-donnees-confiees-par-un-responsable-de-traitement" },
    { label: "CNIL, exemple de clauses de sous-traitance", url: "https://cnil.fr/fr/sous-traitance-exemple-de-clauses" },
    { label: "CNIL, questions-réponses sur l'IA générative", url: "https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative" },
  ],
};
