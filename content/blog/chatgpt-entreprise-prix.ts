import type { Article } from "./types";

export const chatgptEntreprisePrix: Article = {
  slug: "chatgpt-entreprise-prix",
  keyword: "ChatGPT Entreprise prix",
  label: "ChatGPT Entreprise : les prix",
  title: "ChatGPT Entreprise prix : tarifs et calcul",
  description:
    "ChatGPT Entreprise prix : l'offre Business est affichée dès 20 $ par mois et par personne, Enterprise se négocie. Calcul annuel pour 10, 50 et 200 postes.",
  h1: "ChatGPT Entreprise prix : ce qui est public et ce qui se négocie",
  lead: "ChatGPT Enterprise n'a pas de prix public : OpenAI fait un devis. L'offre affichée pour les équipes s'appelle Business. Elle coûte 20 $ par personne et par mois en facturation annuelle, ou 25 $ au mois, pour une licence standard. Pour dix personnes à l'année, comptez donc 2 400 $.",
  publishedAt: "2027-01-10",
  updatedAt: "2027-01-10",
  checkedAt: "2026-12-31",
  page: "alternative-chatgpt-entreprise",
  sections: [
    {
      id: "calcul",
      h2: "Le calcul pour 10, 50 et 200 personnes",
      body: [
        "Prix affichés par OpenAI le 31 décembre 2026, en dollars. La page ne précise pas le traitement de la TVA, et l'aide indique que le prix peut varier selon le pays et la devise. Vérifiez le montant final au moment de payer.",
        {
          table: {
            head: ["Licence Business", "Prix mensuel", "10 personnes par an", "50 personnes par an", "200 personnes par an"],
            rows: [
              ["Standard, engagement annuel", "20 $", "2 400 $", "12 000 $", "48 000 $"],
              ["Standard, au mois", "25 $", "3 000 $", "15 000 $", "60 000 $"],
              ["Premium, engagement annuel", "100 $", "12 000 $", "60 000 $", "240 000 $"],
              ["Premium, au mois", "125 $", "15 000 $", "75 000 $", "300 000 $"],
            ],
          },
        },
        "Pour refaire le calcul : nombre de personnes × prix mensuel × 12.",
      ],
    },
    {
      id: "mixer",
      h2: "Mélanger les licences change la facture",
      body: [
        "Un même espace Business peut combiner des licences standard et premium. La seconde donne accès aux mêmes outils avec des plafonds d'usage plus élevés.",
        "Prenons 50 personnes, dont 5 gros utilisateurs. 45 licences standard coûtent 10 800 $ par an, 5 licences premium 6 000 $. Le total est de 16 800 $, contre 60 000 $ si tout le monde était en premium. Commencez en standard et passez une personne en premium quand elle bute sur les limites : les licences se réaffectent.",
      ],
    },
    {
      id: "hors-abonnement",
      h2: "Ce qui peut s'ajouter",
      body: [
        {
          list: {
            items: [
              "**Les crédits.** Au-delà des plafonds inclus, l'espace peut acheter des crédits. Fixez une limite avant d'ouvrir cette option.",
              "**L'API.** Elle est facturée à part. L'offre Business peut donner droit à des crédits d'API, jusqu'à 500 $ par mois pour l'espace, sous conditions d'éligibilité et sans garantie de durée.",
              "**Les licences dormantes.** Vous payez des places, pas des connexions. Regardez les statistiques d'usage avant chaque renouvellement.",
            ],
          },
        },
        "OpenAI annonce aussi, depuis décembre, une limite d'usage commune à ChatGPT et à Codex, son outil pour développeurs. Une équipe technique peut donc atteindre le plafond plus vite qu'une équipe de rédaction.",
      ],
    },
    {
      id: "enterprise",
      h2: "Quand faut-il demander un devis Enterprise ?",
      body: [
        "Business s'arrête à 200 personnes. En dessous, le devis se justifie si l'un de ces points est une exigence pour vous, car OpenAI les réserve à cette offre ou à un contrat négocié :",
        {
          list: {
            items: [
              "le stockage des données dans une région choisie, dont l'Union européenne ;",
              "la création et la suppression automatiques des comptes depuis votre annuaire (SCIM) ;",
              "des droits par rôle et l'accès aux journaux de conformité ;",
              "une assistance renforcée et un suivi du compte ;",
              "le paiement sur facture ou par bon de commande.",
            ],
          },
        },
        "La connexion unique (SSO) n'est pas dans cette liste : Business l'inclut.",
      ],
    },
    {
      id: "negocier",
      h2: "Préparer le rendez-vous commercial",
      body: [
        "Nous ne donnons pas d'estimation du prix Enterprise, faute de source publiée par OpenAI. Arrivez avec votre propre point de comparaison, soit le coût Business pour le même nombre de personnes, et ces questions :",
        {
          list: {
            ordered: true,
            items: [
              "Quel est le nombre minimum de licences et la durée d'engagement ?",
              "Le prix dépend-il des licences, de crédits ou des tokens ? OpenAI propose plusieurs modes pour cette offre.",
              "Que se passe-t-il en cas de dépassement, et qui peut l'autoriser ?",
              "Peut-on réduire le nombre de licences en cours de contrat ?",
              "La résidence des données en Europe est-elle comprise, et couvre-t-elle aussi le calcul des réponses ?",
            ],
          },
        },
      ],
    },
    {
      id: "autre-modele",
      h2: "Payer à l'usage plutôt que par personne",
      body: [
        "Un abonnement par personne convient à ceux qui écrivent avec l'IA chaque jour. Il se justifie moins pour vingt collègues qui posent trois questions par semaine sur des documents internes. L'autre modèle consiste à apporter sa propre clé d'API et à payer les tokens consommés.",
        "Synaptic suit cette voie : l'application, encore en préparation, garde les fichiers sur vos postes et affiche le coût de chaque réponse. Son propre prix n'est pas annoncé : nous ne pouvons donc pas comparer les montants. La liste d'attente est ouverte. Les différences de fond sont dans [alternative à ChatGPT Entreprise](/alternative-chatgpt-entreprise).",
      ],
    },
  ],
  faq: [
    { q: "Combien coûte ChatGPT pour une entreprise ?", a: "20 $ par personne et par mois avec l'offre Business en facturation annuelle, 25 $ au mois. La licence premium est à 100 ou 125 $. L'offre Enterprise est sur devis." },
    { q: "Quelle est la différence entre ChatGPT Team et Business ?", a: "C'est la même offre. OpenAI a renommé ChatGPT Team en ChatGPT Business le 29 août 2025. Les prix et les types de licence ont pu changer depuis." },
    { q: "Y a-t-il un nombre minimum de licences ?", a: "Non pour Business : l'aide d'OpenAI indique qu'un espace peut démarrer avec une seule licence payante. Le maximum est de 200. Pour Enterprise, posez la question au service commercial." },
    { q: "Peut-on rester sur ChatGPT Plus au travail ?", a: "Plus coûte aussi 20 $ par mois, mais c'est une offre individuelle, sans administration commune. Ses conversations peuvent servir à l'entraînement, sauf si chacun modifie son réglage. Business exclut cet usage par défaut." },
  ],
  sources: [
    { label: "OpenAI, tarifs Business et Enterprise", url: "https://openai.com/fr-FR/business/pricing" },
    { label: "Aide OpenAI, présentation de ChatGPT Business", url: "https://help.openai.com/en/articles/8792828-what-is-chatgpt-business" },
    { label: "ChatGPT, tarifs des offres individuelles", url: "https://chatgpt.com/pricing" },
    { label: "Aide OpenAI, usage des données pour l'entraînement", url: "https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance" },
  ],
};
