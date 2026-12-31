import type { Article } from "./types";

export const iaSouveraineFrance: Article = {
  slug: "ia-souveraine-france",
  keyword: "IA souveraine France",
  label: "IA souveraine : les options en France",
  title: "IA souveraine France : les options comparées",
  description:
    "IA souveraine France : Mistral, LightOn, Scaleway, OVHcloud ou un modèle chez vous. Ce que chaque option couvre, de l'éditeur au droit applicable.",
  h1: "IA souveraine France : quelles options pour une entreprise",
  lead: "Une entreprise a quatre voies en France : l'assistant ou l'API de Mistral, une plateforme documentaire comme LightOn, un modèle ouvert servi par Scaleway ou OVHcloud, ou un modèle installé sur ses propres machines. « Souverain » ne veut pas dire la même chose pour chacune. Demandez toujours qui édite, qui héberge et quel droit s'applique.",
  publishedAt: "2027-01-12",
  updatedAt: "2027-01-12",
  checkedAt: "2026-12-31",
  page: "ia-souveraine",
  sections: [
    {
      id: "tableau",
      h2: "Quatre services français, d'après leurs propres pages",
      body: [
        "Le tableau reprend ce que chaque éditeur déclarait publiquement le 31 décembre 2026. Ce sont des engagements à retrouver dans votre contrat, pas des constats d'audit.",
        {
          table: {
            head: ["Service", "Société", "Ce que vous achetez", "Où vont les données"],
            rows: [
              ["Mistral", "Mistral AI, Paris", "Des modèles, une API et un assistant", "Union européenne par défaut ; transferts temporaires possibles ailleurs selon les fonctions ; un point d'accès américain existe"],
              ["LightOn", "LightOn SA, Paris", "Une plateforme de recherche dans vos documents", "Dans son cloud, hébergé par Scaleway, ou dans un environnement dédié"],
              ["Scaleway Generative APIs", "Scaleway, Paris", "Des modèles ouverts accessibles par API", "Infrastructure en Europe ; pas de conservation par défaut, sauf incident, jusqu'à deux semaines"],
              ["OVHcloud AI Endpoints", "Groupe OVH, Roubaix", "Des modèles ouverts accessibles par API", "Hébergement et exploitation dans l'Union européenne ; conservation limitée à la facturation"],
            ],
          },
        },
        "Scaleway et OVHcloud indiquent aussi que vos données ne servent pas à entraîner les modèles.",
      ],
    },
    {
      id: "couches",
      h2: "Un service, quatre couches",
      body: [
        "Le mot « souverain » recouvre des choses différentes selon la couche dont on parle. Un même service peut être français sur l'une et pas sur l'autre.",
        {
          list: {
            items: [
              "**L'éditeur** : la société avec qui vous signez. C'est elle qui répond de ses engagements.",
              "**Le modèle** : un service français peut proposer un modèle conçu par une autre société. Mistral a par exemple ajouté GLM-5.4, de Z.ai, à son cloud. Ce n'est pas forcément gênant : Scaleway précise que vos données ne sont pas accessibles aux créateurs des modèles. Demandez la même précision ailleurs.",
              "**L'hébergement** : le lieu des serveurs, y compris pour les sous-traitants et les fonctions annexes comme la recherche web.",
              "**Le droit applicable** : il dépend de la société, pas seulement du lieu.",
            ],
          },
        },
      ],
    },
    {
      id: "droit",
      h2: "Pourquoi un serveur en France ne règle pas tout",
      body: [
        "La loi américaine dite CLOUD Act oblige un fournisseur de services soumis à ce droit à communiquer les données qu'il détient ou contrôle, qu'elles soient stockées aux États-Unis ou ailleurs. Un centre de données parisien exploité par une société américaine reste donc dans son champ. Scaleway, société européenne, déclare que ses services d'IA n'y sont pas soumis. Pour un groupe européen qui a une filiale aux États-Unis, posez la question à un juriste.",
        "En France, la qualification SecNumCloud de l'ANSSI vise entre autres à protéger contre l'application de lois extraterritoriales. Deux précautions pour la lire :",
        {
          list: {
            items: [
              "Elle porte sur une offre précise, pas sur une marque. Un hébergeur peut avoir une offre qualifiée et dix qui ne le sont pas. Cherchez le nom exact du service d'IA dans le catalogue de l'ANSSI.",
              "Elle ne juge pas ce que vous installez dessus. L'ANSSI le précise elle-même.",
            ],
          },
        },
        "Nous n'avons trouvé, sur les pages lues pour cet article, aucune mention de SecNumCloud pour les quatre services du tableau. Interrogez l'éditeur si c'est une exigence.",
      ],
    },
    {
      id: "chez-soi",
      h2: "L'autre voie : un modèle installé chez vous",
      body: [
        "La plupart des modèles ouverts de Mistral sont publiés sous licence Apache 2.0, qui permet un usage commercial. Certains suivent une licence MIT modifiée, avec une restriction pour les entreprises dont le revenu mensuel dépasse 20 millions de dollars. Mistral documente leur installation sur votre propre infrastructure.",
        "C'est l'option où le moins de choses sortent. Elle demande du matériel et quelqu'un pour s'en occuper. Pour un essai sur un seul poste, commencez par [un LLM local](/blog/llm-local).",
      ],
    },
    {
      id: "choisir",
      h2: "Que choisir selon votre situation",
      body: [
        {
          table: {
            head: ["Votre besoin", "Première piste", "À vérifier"],
            rows: [
              ["Un assistant pour rédiger, sans service informatique", "Mistral", "Les fonctions qui transfèrent des données hors de l'Union, désactivables avec les offres Enterprise"],
              ["Interroger un gros fonds documentaire, avec accompagnement", "LightOn", "Le mode d'hébergement retenu et les droits d'accès"],
              ["Ajouter de l'IA à un logiciel maison", "Scaleway ou OVHcloud", "Le modèle utilisé, sa durée de disponibilité"],
              ["Des documents qui ne doivent pas sortir", "Un modèle sur vos machines", "La qualité sur vos propres questions"],
              ["Un cahier des charges qui exige SecNumCloud", "Une offre qualifiée", "Le nom exact du service dans le catalogue de l'ANSSI"],
            ],
          },
        },
      ],
    },
    {
      id: "synaptic",
      h2: "Et Synaptic ?",
      body: [
        "Synaptic est un projet étudiant lillois, encore en préparation, avec une liste d'attente ouverte. Il ne fournit pas de modèle. Il garde vos fichiers, l'index et le graphe sur vos postes, puis envoie les extraits utiles au fournisseur que vous choisissez. Dans la première version, le fournisseur par défaut est Anthropic, et l'adresse de l'API peut être changée pour passer par un relais compatible. La souveraineté de l'ensemble dépendra donc de votre choix de fournisseur, pas de nous. Le détail est dans [IA souveraine et RGPD](/ia-souveraine).",
      ],
    },
  ],
  faq: [
    { q: "Quelle est l'IA souveraine française ?", a: "Il n'y en a pas une seule. Mistral conçoit ses propres modèles, LightOn vise les documents d'entreprise, Scaleway et OVHcloud hébergent des modèles ouverts. Le bon choix dépend de ce que vous devez protéger." },
    { q: "Mistral est-il souverain ?", a: "La société est française et déclare héberger les données dans l'Union européenne par défaut. Elle précise que certaines fonctions peuvent entraîner un transfert temporaire ailleurs. Consultez sa liste de sous-traitants avant de conclure." },
    { q: "Une IA souveraine est-elle conforme au RGPD ?", a: "Pas automatiquement. Un hébergement européen simplifie la question des transferts, mais il reste la base légale, l'information des personnes, le contrat et les durées de conservation." },
    { q: "ChatGPT peut-il être souverain si les données sont en Europe ?", a: "Le stockage en Europe existe pour certaines offres, mais l'éditeur reste une société américaine. Selon votre exigence, cela peut suffire ou non. C'est une décision à prendre avec votre DPO." },
  ],
  sources: [
    { label: "Mistral, lieu de stockage des données", url: "https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data" },
    { label: "Mistral, conditions commerciales", url: "https://legal.mistral.ai/terms/commercial-terms-of-service" },
    { label: "Mistral, licences des modèles ouverts", url: "https://help.mistral.ai/en/articles/347393-under-which-license-are-mistral-s-open-models-available" },
    { label: "Mistral, installation sur sa propre infrastructure", url: "https://docs.mistral.ai/inference/deployment/local-deployment" },
    { label: "Mistral, présentation de la société", url: "https://mistral.ai/about" },
    { label: "LightOn, site officiel", url: "https://www.lighton.ai/" },
    { label: "LightOn, mentions légales", url: "https://www.lighton.ai/legal-notice" },
    { label: "Scaleway, confidentialité des Generative APIs", url: "https://www.scaleway.com/en/docs/generative-apis/reference-content/data-privacy/" },
    { label: "OVHcloud, AI Endpoints", url: "https://www.ovhcloud.com/fr/public-cloud/ai-endpoints/" },
    { label: "ANSSI, cloud et SecNumCloud", url: "https://cyber.gouv.fr/enjeux-technologiques/cloud/" },
    { label: "Code des États-Unis, titre 18, article 2713", url: "https://www.law.cornell.edu/uscode/text/18/2713" },
    { label: "OpenAI, données des entreprises", url: "https://openai.com/business-data/" },
  ],
};
