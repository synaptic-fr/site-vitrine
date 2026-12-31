import type { Article } from "./types";

export const dustAi: Article = {
  slug: "dust-ai",
  keyword: "Dust AI",
  label: "Dust AI",
  title: "Dust AI : prix, crédits et limites à connaître",
  description:
    "Dust AI : ce que fait la plateforme d'agents, le prix par personne, le calcul des crédits et les limites de l'offre Business avant de l'essayer en équipe.",
  h1: "Dust AI : ce que fait la plateforme, prix et limites",
  lead: "Dust est une plateforme en ligne pour créer des agents IA reliés aux outils de l'entreprise, comme Notion, Google Drive ou Slack. Elle convient à une équipe dont les documents sont déjà dans le cloud et qui a quelqu'un pour construire les agents. Comptez 24 € par personne et par mois en paiement annuel, ou 30 € au mois, hors taxes. Informations relevées sur le site de Dust le 31 décembre 2026.",
  publishedAt: "2027-02-12",
  updatedAt: "2027-02-12",
  checkedAt: "2026-12-31",
  page: "agents-ia",
  sections: [
    {
      id: "fiche",
      h2: "La fiche en huit lignes",
      body: [
        {
          table: {
            head: ["Point", "Ce qu'annonce Dust"],
            rows: [
              ["Usage", "Créer des agents, leur donner des consignes, des données et des outils"],
              ["Modèles", "Plus de 20, dont ceux d'OpenAI, d'Anthropic, de Google, de Mistral et de DeepSeek"],
              ["Sources synchronisées", "Google Drive, SharePoint, Notion, Confluence, Slack, GitHub et d'autres"],
              ["Offre Business", "Jusqu'à 100 personnes, inscription en ligne"],
              ["Offre Enterprise", "Sur devis"],
              ["Hébergement", "États-Unis ou Union européenne, au choix"],
              ["Données", "Pas d'entraînement de modèles ; pas de conservation chez les fournisseurs de modèles"],
              ["Certification", "SOC 2 Type II"],
            ],
          },
        },
        "Ces lignes reprennent les déclarations de l'éditeur. Nous n'avons ni testé la plateforme pour cet article, ni audité sa sécurité.",
      ],
    },
    {
      id: "prix",
      h2: "Le prix d'une équipe de dix",
      body: [
        "Dans l'offre Business, l'administrateur attribue à chaque personne l'une des trois licences.",
        {
          table: {
            head: ["Licence", "Au mois", "En annuel, par mois", "Crédits"],
            rows: [
              ["Free", "0 €", "0 €", "500, une seule fois"],
              ["Pro", "30 €", "24 €", "8 000 par mois"],
              ["Max", "150 €", "120 €", "40 000 par mois"],
            ],
          },
        },
        "Dix licences Pro reviennent à 300 € par mois, ou à 2 880 € pour un an avec l'engagement annuel. Si deux personnes ont besoin de Max, le calcul annuel devient 8 × 24 + 2 × 120 = 432 € par mois, soit 5 184 € par an. Les montants sont hors taxes.",
        "La licence Free est un essai : ses 500 crédits ne se renouvellent pas. Ne la comptez pas dans un budget de fonctionnement.",
      ],
    },
    {
      id: "credits",
      h2: "Comment partent les crédits",
      body: [
        "Le coût d'un message additionne deux parts. La première dépend du modèle, de la longueur du texte et du raisonnement. La seconde est fixe : 1 crédit pour une action simple, comme une recherche sur le web, et 3 crédits pour une action avancée, comme chercher dans vos données ou utiliser Notion.",
        "Prenons un agent qui cherche quatre fois dans vos documents et lit une page Notion. Ses actions coûtent 5 × 3 = 15 crédits, avant même de compter le modèle. Supposons, pour l'exercice, 25 crédits de modèle : le message revient à 40 crédits. Une licence Pro en permet alors 200 par mois, soit dix par jour travaillé.",
        "Ce chiffre de 25 est inventé pour montrer la méthode. Dust affiche le coût réel sous chaque message. Pendant l'essai, notez-le pour vos trois tâches les plus courantes, puis divisez 8 000 par leur moyenne.",
        {
          list: {
            items: [
              "Les crédits non utilisés ne passent pas au mois suivant.",
              "Ils sont attachés à une personne et ne se transfèrent pas à un collègue.",
              "Au-delà du quota, l'administrateur peut autoriser un dépassement plafonné pour les licences Pro et Max.",
              "Une tâche lancée depuis l'application se met en pause quand elle atteint 600 crédits de modèle, et demande s'il faut continuer.",
            ],
          },
        },
      ],
    },
    {
      id: "limites",
      h2: "Les limites de Business à vérifier d'abord",
      body: [
        "La page de tarifs parle de plus de 20 sources de données. Son tableau comparatif précise que l'offre Business en connecte trois au plus. Si vos documents sont dans SharePoint, Notion, Confluence et Slack, vous dépassez déjà. L'offre compte aussi cinq espaces pour séparer les données, et cinq serveurs MCP distants.",
        "Les espaces servent à gérer les droits : seules les personnes qui ont accès à un espace peuvent utiliser ses données dans leurs agents. Une société de conseil qui voudrait un espace par client atteindra vite cinq.",
        "La provision automatique des comptes (SCIM), les journaux d'audit et les engagements de service relèvent de l'offre Enterprise, d'après la foire aux questions.",
        "Regardez enfin le détail des connexions. Les PDF de Google Drive et de SharePoint ne sont pris en compte que si l'administrateur active l'option, et les dossiers OneDrive personnels ne sont pas synchronisés. Une équipe qui garde ses contrats en PDF peut croire l'outil défaillant alors que l'option est éteinte.",
      ],
    },
    {
      id: "pour-qui",
      h2: "Dans quels cas nous irions voir ailleurs",
      body: [
        {
          table: {
            head: ["Votre situation", "Notre avis"],
            rows: [
              ["Documents déjà dans Notion, Drive ou Slack, plusieurs métiers à outiller", "Dust mérite un essai"],
              ["Quelqu'un aime construire des automatisations et a du temps pour cela", "Bon point : les agents demandent un suivi"],
              ["Vous voulez seulement un assistant pour rédiger", "Un abonnement classique sera plus simple"],
              ["Un contrat client interdit de déposer ses documents chez un tiers", "À écarter pour ces documents, ou à négocier avec le client"],
              ["Vos dossiers sont sur des postes et un serveur interne", "Il faudra d'abord les envoyer dans le cloud"],
            ],
          },
        },
        "Le quatrième cas ne tient pas à la qualité de Dust. Une connexion copie le contenu choisi dans la plateforme et le tient à jour. Même avec un hébergement européen, il s'agit d'un sous-traitant de plus, à inscrire dans vos contrats et votre registre RGPD.",
        "Pour ce cas, nous préparons Synaptic avec un autre choix : les fichiers et l'index restent sur le poste, et seuls les extraits utiles partent vers le fournisseur d'IA choisi. Il importe des PDF, des Docx et des notes Markdown, sans les connexions que propose Dust, et il n'est pas encore sorti. La page [agents IA pour l'entreprise](/agents-ia) décrit ses cinq rôles.",
      ],
    },
    {
      id: "essai",
      h2: "Un essai qui répond à la question du budget",
      body: [
        "Choisissez une seule tâche fréquente, par exemple préparer un rendez-vous client. Reliez une seule source, créez un agent, et faites-le utiliser par trois personnes pendant deux semaines. Relevez les crédits par message, le nombre de réponses corrigées à la main et le temps passé à régler l'agent.",
        "Ce dernier chiffre décide souvent. Un agent utile que personne n'entretient se dégrade dès que les documents changent. Si vous hésitez entre plusieurs produits, la grille de [plateforme agent IA](/blog/plateforme-agent-ia) permet de les noter de la même façon.",
      ],
    },
  ],
  faq: [
    { q: "Dust AI est-il gratuit ?", a: "Il existe une licence gratuite avec 500 crédits, accordés une seule fois. Elle permet d'essayer, pas de travailler toute l'année." },
    { q: "Où sont hébergées les données de Dust ?", a: "Dust propose un hébergement aux États-Unis ou dans l'Union européenne. Vérifiez la région choisie au moment de créer l'espace de travail, et faites-la figurer dans le contrat." },
    { q: "Dust fonctionne-t-il avec SharePoint ?", a: "Oui. La connexion Microsoft synchronise les documents et les fichiers Excel des sites choisis, et les PDF si l'option est activée. Les dossiers OneDrive personnels ne le sont pas." },
    { q: "Peut-on choisir le modèle d'IA dans Dust ?", a: "Oui, agent par agent, sans supplément d'abonnement. Un modèle plus puissant consomme en revanche plus de crédits." },
  ],
  sources: [
    { label: "Dust, tarifs et foire aux questions", url: "https://dust.tt/home/pricing" },
    { label: "Dust, calcul des crédits", url: "https://docs.dust.tt/docs/user-documentation/admins/usage-seats-and-credits/credits" },
    { label: "Dust, connexions disponibles", url: "https://docs.dust.tt/docs/user-documentation/data-sources/connections.md" },
    { label: "Dust, sources de données et espaces", url: "https://docs.dust.tt/docs/user-documentation/data-sources/overview.md" },
    { label: "Dust, sécurité", url: "https://dust.tt/home/security" },
  ],
};
