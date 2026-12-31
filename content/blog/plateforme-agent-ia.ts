import type { Article } from "./types";

export const plateformeAgentIa: Article = {
  slug: "plateforme-agent-ia",
  keyword: "plateforme agent IA",
  label: "Plateforme agent IA : la grille",
  title: "Plateforme agent IA : la grille pour comparer",
  description:
    "Plateforme agent IA : une grille notée sur données, droits, journal, coût et sortie, avec ce qu'affichent n8n, Dify et Copilot Studio avant de vous engager.",
  h1: "Plateforme agent IA : les critères avant de vous engager",
  lead: "Comparez deux plateformes d'agents sur cinq points : où vont les données, ce que l'agent a le droit de faire, ce que garde le journal, comment on vous facture et comment vous repartez. Écartez toute candidate qui obtient zéro sur les droits ou sur le journal. Le nombre de connecteurs, mis en avant partout, vient après.",
  publishedAt: "2027-01-29",
  updatedAt: "2027-01-29",
  checkedAt: "2026-12-31",
  page: "agents-ia",
  sections: [
    {
      id: "grille",
      h2: "La grille, sur 20 points",
      body: [
        "Donnez de 0 à 4 par critère. La colonne « 4 points si » décrit une preuve à obtenir, pas une promesse de démonstration.",
        {
          table: {
            head: ["Critère", "La question à poser", "0 point si", "4 points si"],
            rows: [
              ["Données", "Où sont stockés les documents, les conversations et les journaux ?", "Réponse vague", "Lieu, durée et sous-traitants écrits au contrat"],
              ["Droits", "L'agent agit-il avec les droits de l'utilisateur ou avec un compte général ?", "Un compte qui voit tout", "Droits de l'utilisateur, et validation avant une action sensible"],
              ["Journal", "Peut-on relire chaque étape d'une exécution passée ?", "Seulement le résultat", "Étapes, documents lus et auteur, sur la durée voulue"],
              ["Coût", "Qu'est-ce qui déclenche la facturation ?", "Impossible à estimer", "Unité claire et plafond bloquant"],
              ["Sortie", "Que récupère-t-on en partant ?", "Rien d'exploitable", "Export des agents et des données, essayé pendant le test"],
            ],
          },
        },
        "En dessous de 12, cherchez ailleurs. Entre 12 et 16, négociez les points faibles avant de signer.",
      ],
    },
    {
      id: "droits",
      h2: "Pourquoi les droits passent en premier",
      body: [
        "L'OWASP, qui publie des références sur la sécurité des applications, classe l'« autonomie excessive » parmi les grands risques des applications à base de modèles de langage, dans sa liste de 2026. Elle a trois origines : trop de fonctions, trop de permissions, trop d'autonomie.",
        "Son exemple parle à tout le monde. Un assistant doit résumer des e-mails, mais l'outil choisi sait aussi en envoyer. Un message piégé lui demande de chercher des informations sensibles et de les transmettre. Un accès en lecture seule aurait suffi à bloquer l'attaque.",
        "Pendant l'essai, vérifiez donc trois choses :",
        {
          list: {
            items: [
              "Peut-on donner la lecture sans l'écriture, outil par outil ?",
              "Un stagiaire qui interroge l'agent peut-il obtenir le contenu d'un dossier qui lui est fermé ?",
              "L'envoi d'un message ou la suppression d'un fichier attend-il un clic humain ?",
            ],
          },
        },
        "Testez la deuxième avec un vrai compte de stagiaire, et non avec le compte qui a servi à la démonstration.",
      ],
    },
    {
      id: "trois",
      h2: "Trois plateformes, trois façons de compter",
      body: [
        "Relevé des pages officielles le 31 décembre 2026. Il ne s'agit pas d'un classement : ces outils ne visent pas le même public.",
        {
          table: {
            head: ["", "n8n", "Dify", "Copilot Studio"],
            rows: [
              ["Unité de facturation", "L'exécution d'un flux, quel que soit le nombre d'étapes", "L'espace de travail, plus des crédits d'IA ou votre clé", "Le crédit : 2 pour une réponse générée, 5 pour une action, 10 pour une recherche dans les données de l'organisation"],
              ["Premier prix en ligne", "20 € par mois, facturation annuelle, 2 500 exécutions", "590 $ par an pour 3 personnes", "À calculer selon l'usage"],
              ["Journal", "7 jours en Starter, 30 en Pro ; journal d'audit réservé à Enterprise", "30 jours au plus dans l'offre gratuite, conservé pendant l'abonnement payant", "À vérifier pendant l'essai"],
              ["Hébergement chez vous", "Possible", "Possible ; l'édition gratuite vise les projets non commerciaux", "Service en ligne de Microsoft"],
              ["Connexion unique (SSO)", "Business ou Enterprise", "Enterprise", "À vérifier avec votre administrateur Microsoft"],
            ],
          },
        },
        "n8n indique stocker les données de ses offres hébergées à Francfort, et propose une validation humaine avant l'appel d'un outil. Sa formule Business, à 667 € par mois en facturation annuelle, n'existe qu'en version installée chez vous. Pour des essais sans budget, notre article [agent IA gratuit](/blog/agent-ia-gratuit) reste le bon point de départ.",
      ],
    },
    {
      id: "cout",
      h2: "Le même agent, compté de trois manières",
      body: [
        "Supposons un agent interne lancé 1 000 fois par mois. À chaque fois, il cherche dans les données de l'organisation, effectue trois actions et rédige une réponse.",
        {
          list: {
            items: [
              "**n8n** : 1 000 exécutions, sous le seuil de 2 500 de la première offre. S'ajoute la consommation du modèle.",
              "**Dify** : pas de limite mensuelle d'exécutions dans les offres payantes. La dépense dépend des crédits d'IA inclus, ou de votre clé.",
              "**Copilot Studio** : 10 + 3 × 5 + 2 = 27 crédits par exécution, soit 27 000 crédits par mois. L'usage interne peut être compris pour les personnes qui ont une licence Microsoft 365 Copilot, sous conditions.",
            ],
          },
        },
        "Une action de plus par exécution ne change rien chez n8n et ajoute 5 000 crédits par mois chez Microsoft. À l'inverse, un flux planifié toutes les cinq minutes consomme une exécution n8n à chaque passage, même quand il n'a rien à traiter. Faites ce calcul avec votre propre agent avant de regarder les remises.",
      ],
    },
    {
      id: "essai",
      h2: "Un essai de deux semaines",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Choisissez une seule tâche, déjà faite à la main, et dix cas dont vous connaissez le résultat. La méthode est dans [créer un agent IA](/blog/creer-un-agent-ia).",
              "Montez-la sur deux plateformes, avec les mêmes documents fictifs.",
              "Faites passer les dix cas, et notez les erreurs et le coût réel.",
              "Provoquez un incident : document manquant, consigne contradictoire, service coupé. Regardez ce que dit le journal.",
              "Demandez à quelqu'un d'autre de modifier l'agent. S'il n'y arrive pas, vous dépendrez d'une seule personne.",
              "Exportez tout, supprimez l'espace, et voyez ce qui vous reste.",
            ],
          },
        },
        "La sixième étape est rarement faite. Elle prend une heure et dit si vous pourrez changer d'avis dans deux ans.",
      ],
    },
    {
      id: "besoin",
      h2: "Et si vous n'aviez pas besoin d'une plateforme ?",
      body: [
        "Une plateforme sert à construire des agents variés, avec quelqu'un pour les entretenir. Si toutes vos idées reviennent à « retrouver et résumer ce qui est dans nos documents », un outil prêt à l'emploi demandera moins de travail.",
        "Synaptic entre dans cette case, et pas dans la grille : cinq agents aux rôles définis, qui travaillent sur vos documents, et non un atelier pour en fabriquer d'autres. Sur nos propres critères, sachez que la première version ne gérera pas de droits par utilisateur. Elle reste à paraître. La page [agents IA pour l'entreprise](/agents-ia) présente les rôles et le lien vers la liste d'attente.",
      ],
    },
  ],
  faq: [
    { q: "Qu'est-ce qu'une plateforme d'agents IA ?", a: "C'est un logiciel qui permet de construire, lancer et surveiller des agents : choix du modèle, accès aux outils et aux documents, enchaînement des étapes, journal. Certaines s'utilisent à la souris, d'autres demandent de coder." },
    { q: "Quelle plateforme d'agents IA choisir pour une PME ?", a: "Celle que votre équipe saura entretenir. Si personne n'est technique, évitez l'auto-hébergement. Si vous êtes déjà dans Microsoft 365, testez Copilot Studio en premier, puis comparez-le à une autre avec la grille." },
    { q: "Combien coûte une plateforme d'agents IA ?", a: "Les offres en ligne citées ici démarrent à 20 € par mois chez n8n et à 590 $ par an chez Dify. Ajoutez la consommation du modèle et le temps de la personne qui s'en occupe, souvent le poste le plus lourd." },
    { q: "Faut-il héberger la plateforme soi-même ?", a: "Seulement si vos données l'exigent et si quelqu'un assure les mises à jour et les sauvegardes. Une installation oubliée, avec des accès à votre messagerie, est plus risquée qu'un service en ligne bien réglé." },
  ],
  sources: [
    { label: "OWASP, autonomie excessive (liste LLM 2026)", url: "https://genai.owasp.org/llm2026/llm032026-excessive-agency" },
    { label: "n8n, tarifs", url: "https://n8n.io/pricing" },
    { label: "n8n, décompte des exécutions", url: "https://docs.n8n.io/build/understand-workflows/understand-executions" },
    { label: "Dify, tarifs", url: "https://dify.ai/pricing" },
    { label: "Microsoft, facturation de Copilot Studio", url: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management" },
  ],
};
