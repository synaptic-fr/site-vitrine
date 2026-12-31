import type { Article } from "./types";

export const iaCabinetDeConseil: Article = {
  slug: "ia-cabinet-de-conseil",
  keyword: "IA pour cabinet de conseil",
  label: "IA pour cabinet de conseil",
  title: "IA pour cabinet de conseil : 6 usages, 6 limites",
  description:
    "IA pour cabinet de conseil : six usages rangés par phase de mission, avec le niveau de confidentialité de chacun et ce qui doit rester chez le consultant.",
  h1: "IA pour cabinet de conseil : 6 usages sur vos missions passées",
  lead: "L'IA aide surtout un consultant à retrouver ce que le cabinet sait déjà et à préparer un premier jet. Elle devient risquée quand on lui confie la recommandation, ou des documents que le contrat interdit de transmettre. Voici six usages, de l'avant-vente à la clôture, avec pour chacun ce qui peut sortir du cabinet et ce qui reste au consultant.",
  publishedAt: "2027-02-02",
  updatedAt: "2027-02-02",
  checkedAt: "2026-12-31",
  page: "assistant-ia-entreprise",
  sections: [
    {
      id: "etude",
      h2: "Ce qu'a montré un essai avec 758 consultants",
      body: [
        "En 2023, des chercheurs ont fait travailler 758 personnes du Boston Consulting Group sur des tâches de conseil, avec ou sans GPT-4. Sur dix-huit tâches adaptées à l'IA, celles qui l'utilisaient en ont terminé 12,2 % de plus, 25,1 % plus vite, avec une meilleure qualité.",
        "Les chercheurs avaient aussi choisi un problème de gestion hors de portée du modèle. Là, les personnes aidées par l'IA ont trouvé la bonne solution moins souvent : l'écart est de 19 points de pourcentage. Les modèles ont changé depuis, et ces chiffres ne se transposent pas à votre cabinet. Retenez-en ceci : au sein d'une même mission, l'IA peut aider à une étape et nuire à la suivante, sans prévenir.",
      ],
    },
    {
      id: "niveaux",
      h2: "Trois niveaux de confidentialité, avant tout usage",
      body: [
        "Rangez d'abord vos documents. Sans ce tri, chaque consultant décidera seul, à 22 heures, la veille d'une présentation.",
        {
          table: {
            head: ["Niveau", "Exemples", "Outil acceptable"],
            rows: [
              ["Libre", "Études publiques, site du client, modèle vide", "Tout outil autorisé par le cabinet"],
              ["Cabinet", "Méthodes, trames, propositions sans données du client", "Un outil validé, avec un contrat"],
              ["Client", "Entretiens, chiffres, organigrammes, livrables", "Seulement si le contrat de mission le permet"],
            ],
          },
        },
        "Le troisième niveau a aussi un enjeu juridique. En France, une information n'est protégée au titre du secret des affaires que si son détenteur a pris des mesures raisonnables pour la garder secrète. Un client attentif peut donc vous demander des comptes sur l'outil employé. Et une clause de confidentialité peut interdire toute transmission à un tiers, fournisseur d'IA compris.",
      ],
    },
    {
      id: "usages",
      h2: "Les six usages, phase par phase",
      body: [
        {
          table: {
            head: ["Phase", "Usage", "Niveau", "La limite"],
            rows: [
              ["Avant-vente", "Retrouver les missions proches et leurs preuves", "Cabinet ou client", "Vérifier que la référence est citable"],
              ["Cadrage", "Lister les questions à poser et les risques déjà rencontrés", "Cabinet", "Ne pas remplacer l'échange avec le client"],
              ["Entretiens", "Regrouper des notes par thème, avec le passage d'origine", "Client", "Relire les avis minoritaires, souvent écrasés"],
              ["Analyse", "Chercher les contradictions entre deux documents", "Client", "Refaire tout calcul dans un tableur"],
              ["Livrable", "Raccourcir, unifier le style, proposer un plan", "Client", "Garder la recommandation et ses raisons"],
              ["Clôture", "Préparer la fiche de fin de mission", "Client, puis cabinet", "Retirer ce qui identifie le client"],
            ],
          },
        },
        "Cinq lignes sur six peuvent toucher à des documents du client. Le choix de l'outil et la clause du contrat décident donc de la plupart des usages, bien avant la qualité du modèle.",
      ],
    },
    {
      id: "exemple",
      h2: "Le même besoin, demandé de deux façons",
      body: [
        "Une consultante prépare une proposition pour un distributeur, client fictif. Elle tape d'abord : « Que recommander à un distributeur dont les stocks augmentent ? » Elle reçoit une liste correcte et interchangeable, que ses concurrents obtiendront aussi.",
        "Elle recommence avec les dossiers du cabinet : « Dans nos bilans de mission, quelles causes de hausse des stocks avons-nous constatées ? Donne le document et la phrase. Si rien ne correspond, dis-le. » Elle obtient deux missions, dont une où la cause venait des délais des fournisseurs et non des prévisions. Cette piste-là, elle peut la défendre en rendez-vous.",
        "La seconde demande ne suppose pas un meilleur modèle. Elle suppose des bilans écrits et retrouvables. Si votre cabinet n'en a pas, commencez par la [capitalisation des connaissances](/blog/capitalisation-des-connaissances).",
      ],
    },
    {
      id: "interdits",
      h2: "Ce que nous ne confierions pas à une IA",
      body: [
        {
          list: {
            items: [
              "Le diagnostic final. Demandez-lui des objections à votre analyse, pas l'analyse à votre place.",
              "Un avis sur une personne de l'organisation du client, même présenté comme une synthèse d'entretiens.",
              "Un chiffre sans source. S'il n'a ni document ni date, il ne va pas dans la présentation.",
              "La réutilisation d'un livrable chez un concurrent du client. Le problème vient du contrat, et aucun changement de mots ne le règle.",
            ],
          },
        },
        "Un usage simple aide à tenir cette ligne : à côté de chaque affirmation du livrable, notez sa source dans les commentaires. Une affirmation qui n'a que l'IA pour source disparaît avant la relecture de l'associé.",
      ],
    },
    {
      id: "client",
      h2: "Que dire au client ?",
      body: [
        "Mieux vaut l'écrire dans la proposition que l'expliquer après un incident. Trois phrases suffisent : quels outils vous utilisez, pour quelles tâches, et quels documents n'y entrent jamais. Faites-les valider par la personne qui suit vos contrats.",
        "Pour les réponses aux consultations, le détail des étapes est dans [IA pour appel d'offres](/blog/ia-appel-d-offres). Pour choisir un outil, partez des quatre critères de notre page [assistant IA pour l'entreprise](/assistant-ia-entreprise).",
        "Nous construisons Synaptic pour ce type d'équipe : les documents et l'index restent sur le poste, et chaque réponse montre ses extraits. Ces extraits partent toutefois chez le fournisseur d'IA que vous choisissez. Un contrat qui interdit toute transmission l'interdit aussi dans ce cas. L'application est en préparation, avec une liste d'attente.",
      ],
    },
  ],
  faq: [
    { q: "Un consultant peut-il utiliser ChatGPT sur une mission ?", a: "Pour des informations publiques ou une trame vide, oui, si le cabinet l'autorise. Pour des documents du client, il faut que le contrat de mission le permette et que l'outil soit validé par le cabinet." },
    { q: "Par quel usage commencer dans un petit cabinet ?", a: "Par la recherche dans vos propres trames et méthodes. Le niveau de confidentialité est plus bas, l'équipe connaît les réponses et voit vite les erreurs." },
    { q: "Peut-on réutiliser les livrables d'anciennes missions ?", a: "Cela dépend de chaque contrat : propriété des livrables, confidentialité, droit de citer. La méthode se réutilise plus facilement que le contenu, à condition de retirer ce qui identifie le client." },
    { q: "L'IA va-t-elle remplacer les consultants juniors ?", a: "L'étude citée ne permet pas de le dire. Elle montre des gains sur certaines tâches et des erreurs sur d'autres. Un junior qui apprend à vérifier garde un rôle clair ; celui qui recopie prend un risque." },
  ],
  sources: [
    { label: "Harvard Business School, étude « Navigating the Jagged Technological Frontier »", url: "https://www.hbs.edu/faculty/Pages/item.aspx?num=64700" },
    { label: "Même étude, version de septembre 2023 (PDF, MIT Sloan)", url: "https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf" },
    { label: "Légifrance, code de commerce, article L151-1 (secret des affaires)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037266553" },
  ],
};
