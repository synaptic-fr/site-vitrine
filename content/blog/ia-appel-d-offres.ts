import type { Article } from "./types";

export const iaAppelDOffres: Article = {
  slug: "ia-appel-d-offres",
  keyword: "IA pour appel d'offres",
  label: "IA pour appel d'offres",
  title: "IA pour appel d'offres : les étapes où elle sert",
  description:
    "IA pour appel d'offres : ce qu'on peut lui confier, étape par étape, de la lecture du dossier à la relecture. Avec un extrait de matrice d'exigences rempli.",
  h1: "IA pour appel d'offres : où elle aide, où elle fait perdre",
  lead: "Utilisez l'IA au début et à la fin de la réponse : pour lire le dossier, dresser la liste des exigences, puis vérifier que rien ne manque. Entre les deux, la rédaction demande vos preuves et votre jugement. Un mémoire écrit d'une traite par une IA ressemble à celui des autres candidats, et peut promettre des choses que vous ne savez pas faire.",
  publishedAt: "2027-01-24",
  updatedAt: "2027-01-24",
  checkedAt: "2026-12-31",
  page: "agents-ia",
  sections: [
    {
      id: "etapes",
      h2: "La réponse, étape par étape",
      body: [
        {
          table: {
            head: ["Étape", "Ce que l'IA peut faire", "Ce qui reste à vous"],
            rows: [
              ["Lire le dossier", "Résumer, relever dates, lots et pièces demandées", "Lire vous-même le règlement en entier"],
              ["Décider d'y aller", "Lister les exigences que vous ne remplissez peut-être pas", "La décision"],
              ["Matrice d'exigences", "Un premier jet, avec la page de chaque exigence", "Compléter et corriger"],
              ["Chercher les preuves", "Retrouver des missions et des documents proches", "Vérifier qu'ils sont vrais, récents et citables"],
              ["Rédiger", "Proposer un plan, raccourcir, unifier le style", "Le contenu, les engagements, les chiffres"],
              ["Chiffrer", "Rien, ou un contrôle des additions", "Le prix"],
              ["Relire", "Comparer la réponse à la matrice, repérer les contradictions", "La dernière lecture et le dépôt"],
            ],
          },
        },
      ],
    },
    {
      id: "regles",
      h2: "Pourquoi la liste des exigences passe avant le style",
      body: [
        "Dans un marché public, une offre qui ne respecte pas les documents de la consultation, en particulier parce qu'elle est incomplète, est dite irrégulière. L'acheteur peut autoriser les candidats concernés à la corriger, mais il n'y est pas obligé, et la correction ne doit pas modifier les caractéristiques substantielles de l'offre. Une annexe oubliée peut donc coûter plus cher qu'un paragraphe maladroit.",
        "Les critères d'attribution et leur mode d'application figurent eux aussi dans les documents de la consultation. Dans une procédure formalisée, ils sont pondérés ou, à défaut, classés par importance. Ils vous donnent le plan de la réponse et la place à accorder à chaque partie.",
        "Pour un client privé, ces règles ne s'appliquent pas, mais la méthode reste valable : partir de ce qui est demandé.",
      ],
    },
    {
      id: "matrice",
      h2: "Construire la matrice avec l'IA",
      body: [
        "Donnez les pièces une par une, pas toutes ensemble. Demandez une ligne par exigence, avec le document, la page et la phrase recopiée. Un extrait rempli, sur un dossier inventé :",
        {
          table: {
            head: ["Exigence", "Source", "Type", "Notre preuve", "Statut"],
            rows: [
              ["Mémoire de 20 pages au maximum", "Règlement, p. 6", "Éliminatoire", "Sans objet", "À contrôler avant dépôt"],
              ["Deux références de moins de trois ans", "Règlement, p. 7", "Éliminatoire", "Missions 2025-04 et 2026-02", "Prêt"],
              ["Support joignable de 8 h à 19 h", "Cahier technique, p. 14", "Engagement", "Planning actuel : 9 h à 18 h", "À décider"],
              ["Plan de formation des utilisateurs", "Cahier technique, p. 22", "Noté, 15 points", "Trame de la mission 2025-04", "À adapter"],
            ],
          },
        },
        "La troisième ligne montre l'intérêt de l'exercice. Une IA à qui l'on demande de rédiger écrira sans hésiter « notre support est joignable de 8 h à 19 h ». La matrice, elle, fait apparaître une décision à prendre, avec un coût.",
        "Contrôlez ensuite à la main : parcourez le règlement et surlignez chaque « doit », « devra », « obligatoire », « sous peine de ». Tout ce que vous surlignez et qui manque dans la matrice mesure la fiabilité de l'outil sur ce type de dossier.",
      ],
    },
    {
      id: "preuves",
      h2: "Les preuves, ou l'endroit où l'IA invente",
      body: [
        "Demandez « rédige une référence similaire » et vous risquez d'obtenir une mission imaginaire, avec un client et des résultats. Fournissez donc les preuves, et interdisez le reste : « N'utilise que les missions jointes. Si aucune ne convient, écris : pas de référence. »",
        {
          list: {
            items: [
              "Le client accepte-t-il d'être cité ? Notez-le dans la fiche de la mission.",
              "Les chiffres viennent-ils d'un document validé, ou d'une présentation commerciale ?",
              "Les personnes proposées sont-elles disponibles, et d'accord ?",
              "La certification mentionnée est-elle encore valable à la date de dépôt ?",
            ],
          },
        },
        "Cette étape est bien plus simple avec des fiches de fin de mission à jour. La [capitalisation des connaissances](/blog/capitalisation-des-connaissances) propose un format d'une page.",
      ],
    },
    {
      id: "perdre",
      h2: "Quatre façons de perdre à cause de l'IA",
      body: [
        {
          list: {
            items: [
              "**Le texte passe-partout.** « Une équipe expérimentée à votre écoute » n'apporte aucun point. Si la phrase peut servir à n'importe quel client, supprimez-la.",
              "**La promesse involontaire.** Le modèle reprend le cahier des charges et affirme que vous faites tout. Ce que vous écrivez peut vous engager.",
              "**L'ancien client oublié.** Un paragraphe recyclé garde le nom d'un autre acheteur. Cherchez les noms de vos trois dernières réponses avant de déposer.",
              "**La fuite.** Vos prix, vos marges et les CV de l'équipe n'ont rien à faire dans un compte personnel d'assistant en ligne.",
            ],
          },
        },
        "Sur le dernier point, le dossier d'un marché public est en général accessible à tous, votre réponse ne l'est pas. Les deux ne se traitent pas avec les mêmes outils. Voyez [ChatGPT et données confidentielles](/blog/chatgpt-donnees-confidentielles).",
      ],
    },
    {
      id: "relecture",
      h2: "La relecture croisée, son meilleur emploi",
      body: [
        "Après deux semaines sur la même réponse, plus personne ne voit les défauts du texte. Donnez la réponse et la matrice à l'assistant, avec trois demandes séparées :",
        {
          list: {
            ordered: true,
            items: [
              "Pour chaque exigence, indique la page de notre réponse qui y répond, ou « absent ».",
              "Relève les contradictions entre les pièces : effectifs, dates, délais, montants.",
              "Joue l'évaluateur. Pour chaque critère noté, dis ce qui manque pour avoir le maximum.",
            ],
          },
        },
        "Vérifiez les « absent » avant de paniquer : l'outil manque parfois un passage écrit avec d'autres mots. Gardez au moins une journée entre cette relecture et l'heure limite.",
      ],
    },
    {
      id: "agents",
      h2: "Un assistant ou plusieurs agents ?",
      body: [
        "Pour deux réponses par an, un assistant et cette méthode suffisent. Une équipe qui répond chaque semaine peut répartir le travail entre des rôles : l'un cadre, un autre retrouve les décisions et les risques, un troisième vérifie la technique. Cela n'a de sens que s'ils cherchent dans les mêmes documents et citent leurs sources.",
        "C'est l'organisation que nous donnons à Synaptic : cinq rôles, du cadrage à la rédaction, travaillent sur le graphe de vos documents. Ils sont présentés dans [agents IA pour l'entreprise](/agents-ia). Le produit n'est pas disponible aujourd'hui, donc pas pour votre prochaine échéance. L'inscription à la liste d'attente permet de suivre son arrivée.",
      ],
    },
  ],
  faq: [
    { q: "Peut-on répondre à un appel d'offres avec ChatGPT ?", a: "Pour lire un dossier public, bâtir un plan ou relire, oui. Pour vos prix, vos références et les CV, utilisez un outil validé par l'entreprise, avec un contrat. Aucun assistant ne remplace la lecture du règlement." },
    { q: "Faut-il dire à l'acheteur qu'on a utilisé une IA ?", a: "Lisez les documents de la consultation : certains peuvent le demander ou l'encadrer. S'ils n'en parlent pas et que vous avez un doute, posez la question par la voie prévue pour les questions des candidats." },
    { q: "L'IA peut-elle calculer nos chances de gagner ?", a: "Elle peut comparer le dossier à vos moyens et lister les écarts. Un pourcentage de réussite sorti d'un modèle n'a pas de base sérieuse, puisqu'il ne connaît ni vos concurrents ni leurs prix." },
    { q: "Quelle est la première étape à confier à l'IA ?", a: "La matrice d'exigences, sur un ancien dossier dont vous connaissez l'issue. Vous verrez ce qu'elle oublie sans rien risquer." },
  ],
  sources: [
    { label: "Légifrance, code de la commande publique, article L2152-2", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037703649" },
    { label: "Légifrance, code de la commande publique, article R2152-2", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730501" },
    { label: "Légifrance, code de la commande publique, article R2152-11", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730473" },
    { label: "Légifrance, code de la commande publique, article R2152-12", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037730471" },
  ],
};
