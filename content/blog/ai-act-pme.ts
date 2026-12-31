import type { Article } from "./types";

export const aiActPme: Article = {
  slug: "ai-act-pme",
  keyword: "AI Act pour les PME",
  label: "AI Act pour les PME",
  title: "AI Act pour les PME : ce qui s'applique en 2027",
  description:
    "AI Act pour les PME : les règles déjà en vigueur, celles reportées à décembre 2027 et à 2028, et ce que doit faire une entreprise qui utilise l'IA.",
  h1: "AI Act pour les PME : ce qui s'applique déjà, ce qui est reporté",
  lead: "Une PME qui utilise l'IA sans en vendre a déjà trois choses à faire : écarter les usages interdits, aider son personnel à comprendre les outils, et signaler certains contenus générés. Les règles lourdes sur les systèmes à haut risque, comme le tri de CV, sont reportées au 2 décembre 2027. Ce report vient du règlement (UE) 2026/1744, publié le 24 juillet 2026. Cet article n'est pas un avis juridique.",
  publishedAt: "2027-02-03",
  updatedAt: "2027-02-03",
  checkedAt: "2026-12-31",
  page: "ia-rgpd",
  sections: [
    {
      id: "calendrier",
      h2: "Le calendrier après la modification de juillet 2026",
      body: [
        "Beaucoup de pages en ligne affichent encore l'ancien calendrier. Voici celui de l'article 113 dans sa version consolidée au 27 juillet 2026.",
        {
          table: {
            head: ["Depuis ou à partir du", "Ce qui s'applique", "Situation en février 2027"],
            rows: [
              ["2 février 2025", "Pratiques interdites et maîtrise de l'IA par le personnel", "En vigueur"],
              ["2 août 2025", "Règles pour les modèles à usage général, gouvernance, sanctions", "En vigueur"],
              ["2 août 2026", "Date générale, dont les obligations de transparence", "En vigueur"],
              ["2 décembre 2026", "Nouvelle interdiction : générer des images intimes sans consentement ou du matériel pédocriminel", "En vigueur"],
              ["2 décembre 2027", "Systèmes à haut risque de l'annexe III : recrutement, crédit, éducation", "Reporté"],
              ["2 août 2028", "Systèmes à haut risque liés à des produits réglementés (annexe I)", "Reporté"],
            ],
          },
        },
        "Avant cette modification, toutes les règles devaient s'appliquer au plus tard le 2 août 2027. Le législateur justifie le report par le retard des normes techniques et des autorités nationales.",
      ],
    },
    {
      id: "role",
      h2: "Votre rôle compte plus que votre taille",
      body: [
        "Le règlement distingue surtout deux rôles. Le fournisseur développe un système d'IA, ou le fait développer, et le propose sous son nom. Le déployeur l'utilise dans son activité professionnelle. Une PME abonnée à un assistant est un déployeur.",
        "Le rôle peut changer. Si vous mettez votre marque sur un système à haut risque, si vous le modifiez en profondeur ou si vous détournez un outil ordinaire vers un usage à haut risque, l'article 25 vous traite comme un fournisseur. Une ESN qui livre à son client un outil de tri de candidatures à son nom doit donc se poser la question dès le devis.",
        "La taille joue ailleurs, dans le calcul des amendes. Pour une PME, le plafond retenu est le plus faible des deux montants prévus, alors que c'est le plus élevé pour une grande entreprise. Prenons 4 millions d'euros de chiffre d'affaires mondial. Pour une pratique interdite, le plafond est de 7 %, soit 280 000 euros, et non de 35 millions. Pour un manquement à la transparence, il est de 3 %, soit 120 000 euros. Ce sont des maximums : l'autorité tient compte de la gravité et des mesures prises.",
      ],
    },
    {
      id: "usages",
      h2: "Huit usages courants, passés au crible",
      body: [
        "Notre lecture, pour une entreprise qui utilise des outils achetés. Elle ne remplace pas l'examen de votre cas.",
        {
          table: {
            head: ["Usage", "Ce que prévoit l'AI Act", "À faire maintenant"],
            rows: [
              ["Rédiger, traduire, résumer", "Maîtrise de l'IA (article 4)", "Expliquer les erreurs possibles et les données à ne pas coller"],
              ["Interroger ses documents internes", "Maîtrise de l'IA", "La même chose, avec la vérification des sources"],
              ["Robot de discussion sur le site", "La personne doit savoir qu'elle parle à une IA", "Vérifier que l'outil l'affiche dès le premier message"],
              ["Vidéo avec une voix ou un visage imités", "L'hypertrucage doit être signalé par celui qui le diffuse", "Ajouter une mention visible"],
              ["Texte sur un sujet d'intérêt public", "À signaler, sauf relecture humaine et responsabilité éditoriale", "Désigner la personne qui relit et assume"],
              ["Trier des CV", "Haut risque en principe, obligations au 2 décembre 2027", "Demander au fournisseur sa position ; appliquer le RGPD dès aujourd'hui"],
              ["Évaluer ou surveiller des salariés", "Haut risque en principe, même date", "Suspendre tout projet lancé sans avis juridique"],
              ["Déduire les émotions des salariés", "Interdit au travail, sauf raison médicale ou de sécurité", "Ne pas l'utiliser"],
            ],
          },
        },
        "« En principe », parce qu'un fournisseur peut, dans certains cas, considérer que son système cité à l'annexe III n'est pas à haut risque. Demandez-lui de l'écrire et de l'expliquer.",
      ],
    },
    {
      id: "report",
      h2: "Ce que le report ne change pas",
      body: [
        "Le RGPD et le droit du travail encadrent déjà le tri de candidatures par une IA en février 2027. L'AI Act s'y ajoute sans les remplacer. Notre page [IA et RGPD](/ia-rgpd) reprend les points à régler avec un outil d'IA.",
        "Quand les règles sur le haut risque s'appliqueront, le déployeur devra suivre la notice, confier le contrôle à des personnes compétentes, garder les journaux au moins six mois et informer les salariés concernés. Si vous signez aujourd'hui un contrat de trois ans pour un outil de recrutement, il dépassera cette date. Demandez dès maintenant qui fournira la notice et où seront les journaux.",
        "Un système déjà sur le marché avant la date n'y sera soumis que s'il subit ensuite d'importantes modifications de conception. N'en faites pas un calcul : les logiciels en ligne changent souvent, et vous ne maîtrisez pas leur feuille de route.",
      ],
    },
    {
      id: "registre",
      h2: "La page à remplir ce mois-ci",
      body: [
        "Un tableau d'une page suffit pour commencer. Le règlement n'impose pas ce format aux déployeurs, mais il évite de chercher les réponses le jour où un client ou une autorité les demande. Exemple fictif :",
        {
          table: {
            head: ["Outil", "Usage", "Notre rôle", "Catégorie", "Responsable", "Prochaine action"],
            rows: [
              ["Assistant de rédaction", "Courriers, résumés", "Déployeur", "Courant", "Direction", "Séance d'une heure en mars"],
              ["Robot du site", "Questions des visiteurs", "Déployeur", "Transparence", "Marketing", "Contrôler la mention affichée"],
              ["Module de tri de CV", "Recrutement", "Déployeur", "Haut risque probable", "RH", "Écrire au fournisseur"],
            ],
          },
        },
        "Pour remplir la première colonne sans rien oublier, partez des usages réels, y compris ceux que personne n'a déclarés. L'article sur le [shadow AI](/blog/shadow-ai) donne six questions pour cela. La [charte IA](/charte-ia-entreprise) vient ensuite fixer ce qui est permis.",
        "Un mot sur Synaptic, notre application en préparation : aucun outil ne vous met en conformité à lui seul, le nôtre non plus. Le registre, l'information des personnes et la relecture restent votre travail.",
      ],
    },
  ],
  faq: [
    { q: "L'AI Act s'applique-t-il aux petites entreprises ?", a: "Oui. Il ne prévoit pas d'exemption générale selon la taille. Les PME ont des aménagements, par exemple des plafonds d'amende plus bas, mais les usages interdits le sont pour tout le monde." },
    { q: "L'AI Act est-il reporté ?", a: "En partie seulement. Les règles sur les systèmes à haut risque passent au 2 décembre 2027 pour l'annexe III et au 2 août 2028 pour l'annexe I. Les interdictions, la maîtrise de l'IA et la transparence s'appliquent déjà." },
    { q: "Faut-il déclarer l'usage de ChatGPT dans l'entreprise ?", a: "Le règlement n'impose pas de déclaration à une entreprise privée pour un usage de bureautique. Vous devez prendre des mesures pour que le personnel comprenne l'outil, et respecter le RGPD si des données personnelles y entrent." },
    { q: "Qui contrôle l'application en France ?", a: "Le règlement confie le contrôle à des autorités nationales de surveillance du marché, qui peuvent varier selon le domaine. Vérifiez laquelle est compétente pour votre usage avant toute démarche." },
  ],
  sources: [
    { label: "EUR-Lex, règlement (UE) 2024/1689, version consolidée", url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32024R1689" },
    { label: "EUR-Lex, règlement (UE) 2026/1744 du 8 juillet 2026", url: "https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=OJ:L_202601744" },
    { label: "Commission européenne, article 113 (dates d'application)", url: "https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-113" },
    { label: "Commission européenne, article 5 (pratiques interdites)", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5" },
    { label: "Commission européenne, article 25 (changement de rôle)", url: "https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-25" },
    { label: "Commission européenne, article 26 (déployeurs, haut risque)", url: "https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-26" },
    { label: "Commission européenne, article 50 (transparence)", url: "https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-50" },
    { label: "Commission européenne, article 99 (sanctions)", url: "https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-99" },
    { label: "Commission européenne, article 111 (systèmes déjà sur le marché)", url: "https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-111" },
    { label: "Commission européenne, annexe III (haut risque)", url: "https://ai-act-service-desk.ec.europa.eu/fr/ai-act/annex-3" },
  ],
};
