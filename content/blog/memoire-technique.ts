import type { Article } from "./types";

export const memoireTechnique: Article = {
  slug: "memoire-technique",
  keyword: "mémoire technique",
  label: "Mémoire technique : réutiliser",
  title: "Mémoire technique : réutiliser sans recopier",
  description:
    "Mémoire technique : bâtir une bibliothèque de preuves datées à partir de vos anciennes réponses, puis un plan calé sur les critères et leurs points.",
  h1: "Mémoire technique : réutiliser vos anciennes réponses sans copier-coller",
  lead: "Ne repartez pas du dernier mémoire. Repartez des preuves qu'il contenait : une référence, un effectif, une méthode, un délai tenu, chacun avec une date et un responsable. Construisez ensuite le plan à partir des critères de la nouvelle consultation, et allez chercher les preuves qui y répondent. Le texte se réécrit, les preuves se réutilisent.",
  publishedAt: "2027-02-23",
  updatedAt: "2027-02-23",
  checkedAt: "2026-12-31",
  page: "gestion-des-connaissances",
  sections: [
    {
      id: "engage",
      h2: "Pourquoi le copier-coller coûte cher",
      body: [
        { note: "Information générale sur les marchés publics, d'après des textes lus le 31 décembre 2026. Ce n'est pas un avis juridique. Les documents de votre consultation passent en premier." },
        "La direction des affaires juridiques de Bercy définit le mémoire technique, ou offre technique, comme le document qui décrit notamment les moyens humains et matériels, les modalités d'exécution et les dispositions prises pour la qualité et les délais. Dans les cahiers des clauses administratives générales de 2021, cette offre technique figure parmi les pièces contractuelles du marché.",
        "Une phrase recopiée peut donc vous suivre pendant toute l'exécution. « Un chef de projet dédié à temps plein », vrai pour le marché de 2023, devient un engagement que votre équipe de 2027 ne peut pas tenir.",
      ],
    },
    {
      id: "demonter",
      h2: "Démonter un ancien mémoire",
      body: [
        "Prenez trois réponses récentes, gagnées ou perdues. Relisez-les avec trois surligneurs, ou trois couleurs dans le fichier.",
        {
          table: {
            head: ["Couleur", "Ce que vous surlignez", "Ce que vous en faites"],
            rows: [
              ["Vert", "Un fait vérifiable : référence, effectif, certification, délai tenu", "Une fiche de preuve"],
              ["Bleu", "Une façon de travailler que vous appliquez vraiment", "Une fiche de méthode, relue par ceux qui la pratiquent"],
              ["Gris", "Tout ce qui pourrait figurer chez un concurrent", "Rien : on ne le garde pas"],
            ],
          },
        },
        "Le gris prend souvent plus de place qu'on ne l'imaginait. C'est désagréable à constater, et c'est le meilleur moment du travail : vous savez désormais ce qui, dans vos vingt pages, parlait réellement de vous.",
      ],
    },
    {
      id: "fiche",
      h2: "La fiche de preuve",
      body: [
        "Une fiche tient en une demi-page. L'exemple concerne une entreprise inventée, Aubrac Réseaux, qui câble des bâtiments publics.",
        {
          table: {
            head: ["Champ", "Exemple"],
            rows: [
              ["Affirmation", "Nous intervenons dans des écoles ouvertes, sans fermer de classe"],
              ["Preuve", "Groupe scolaire de 14 classes, travaux de février à avril 2025, aucune classe déplacée"],
              ["Document", "Procès-verbal de réception du 29 avril 2025, page 2"],
              ["Peut-on le citer ?", "Oui, accord écrit de la commune du 12 mai 2025"],
              ["Valable jusqu'au", "29 avril 2028, puis à remplacer par un chantier plus récent"],
              ["Responsable", "Conductrice de travaux du secteur sud"],
              ["Déjà utilisée dans", "Réponses 2025-07 et 2026-03"],
            ],
          },
        },
        "La date de validité fait toute la différence avec un dossier « anciens mémoires ». Une attestation expire, un salarié part, une consultation exige des références de moins de trois ans. Triez les fiches par date et vous saurez quoi rafraîchir avant l'échéance.",
        "Trente fiches suffisent pour débuter. Choisissez celles que vous avez dû rechercher dans l'urgence la dernière fois.",
      ],
    },
    {
      id: "plan",
      h2: "Un plan calé sur les critères",
      body: [
        "Le code de la commande publique laisse à l'acheteur le choix de ses critères, liés à l'objet du marché ou à ses conditions d'exécution. Ils peuvent porter sur la valeur technique, les délais, ou encore l'organisation et l'expérience du personnel affecté. Dans la version en vigueur depuis le 21 août 2026, au moins un critère prend en compte les caractéristiques environnementales de l'offre. Votre ancien plan, s'il date d'avant, a peut-être un trou à cet endroit.",
        "Reprenez les critères du règlement dans leur ordre et avec leurs mots. Répartissez ensuite les pages selon les points. Voici le calcul pour un mémoire limité à 20 pages, avec 60 points de technique :",
        {
          table: {
            head: ["Critère du règlement", "Points", "Pages", "Preuves à placer"],
            rows: [
              ["Méthode en site occupé", "25", "8", "Groupe scolaire 2025, planning par demi-journée"],
              ["Équipe affectée", "20", "7", "Deux profils nommés, habilitations à jour"],
              ["Gestion des déchets et du matériel déposé", "10", "3", "Bordereaux du chantier 2025"],
              ["Délai d'intervention en garantie", "5", "2", "Relevé des interventions 2026"],
            ],
          },
        },
        "Pour la première ligne : 20 pages × 25 ÷ 60, soit 8,3 pages, arrondies à 8. Ce calcul est un repère, pas une règle de l'acheteur. Il évite de consacrer six pages à l'historique de l'entreprise quand aucun point n'y est attaché.",
      ],
    },
    {
      id: "reecrire",
      h2: "Réécrire : même preuve, autre client",
      body: [
        "Une preuve ne change pas. La phrase qui l'entoure, si. Voici la fiche précédente, utilisée deux fois :",
        {
          list: {
            items: [
              "**Pour un collège.** « Les travaux bruyants auront lieu avant 8 h et le mercredi après-midi, comme lors du chantier d'un groupe scolaire de 14 classes en 2025, où aucune classe n'a été déplacée. »",
              "**Pour une clinique.** « Nous avons câblé en 2025 un établissement scolaire resté ouvert. Une clinique impose des contraintes d'hygiène que ce chantier n'avait pas ; nous les traitons au paragraphe suivant. »",
            ],
          },
        },
        "La seconde version avoue une limite. Elle nous semble plus solide qu'une fausse ressemblance, qu'un évaluateur du métier verra tout de suite.",
        "Avant le dépôt, cherchez dans le fichier le nom des anciens clients, les anciennes dates et les personnes parties. Faites-le avec la fonction de recherche, pas à l'œil. Pour les étapes où une IA peut vous aider, voyez [IA pour appel d'offres](/blog/ia-appel-d-offres) ; nous n'y revenons pas ici.",
      ],
    },
    {
      id: "apres",
      h2: "Après le résultat, vingt minutes pour la suivante",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Rangez la version déposée, avec le règlement et la date.",
              "Notez vos points par critère, si l'acheteur vous les communique.",
              "Pour chaque critère mal noté, écrivez la preuve qui manquait.",
              "Ajoutez les nouvelles preuves à la bibliothèque, avec leur date de validité.",
              "Supprimez les fiches que personne n'a utilisées depuis deux ans.",
            ],
          },
        },
        "La source la plus régulière de preuves reste la fin de chaque chantier ou mission. La fiche proposée dans [capitalisation des connaissances](/blog/capitalisation-des-connaissances) contient déjà la moitié des champs utiles.",
      ],
    },
    {
      id: "outil",
      h2: "Faut-il un logiciel ?",
      body: [
        "Un dossier partagé et un tableur font l'affaire jusqu'à une centaine de fiches. Au-delà, la recherche par mots atteint sa limite : vous cherchez « site occupé », la fiche dit « école ouverte ».",
        "Synaptic, que nous préparons, est pensé pour cette recherche-là, dans vos PDF, vos Docx et vos notes, avec l'extrait affiché sous chaque réponse. Il ne saura pas si un client accepte d'être cité : c'est à votre fiche de le dire. L'application n'est pas encore sortie. La page [gestion des connaissances](/gestion-des-connaissances) présente la démarche et la liste d'attente.",
      ],
    },
  ],
  faq: [
    { q: "Le mémoire technique est-il contractuel ?", a: "Il peut l'être. Les cahiers des clauses administratives générales de 2021 rangent l'offre technique du titulaire parmi les pièces du marché, et le cahier particulier peut modifier cette liste. Lisez celui de votre consultation." },
    { q: "Combien de pages pour un mémoire technique ?", a: "Le nombre fixé par le règlement, s'il existe. Sinon, répondez à chaque critère et arrêtez-vous. Un évaluateur lit plusieurs mémoires à la suite : la place donnée à chaque partie doit suivre les points." },
    { q: "Peut-on réutiliser un mémoire rédigé avec un partenaire ?", a: "Pas sans son accord. Ses références, ses méthodes et ses schémas lui appartiennent. Notez dans chaque fiche de quelle entreprise vient la preuve." },
    { q: "Que faire si l'on n'a pas de référence comparable ?", a: "Dites-le, et montrez ce qui s'en rapproche : une contrainte identique sur un autre type de site, ou l'expérience d'une personne de l'équipe. Une référence inventée peut coûter le marché, et davantage." },
  ],
  sources: [
    { label: "Ministère de l'Économie, direction des affaires juridiques, fiche sur les pièces contractuelles des CCAG", url: "https://economie.gouv.fr/files/files/directions_services/daj/marches_publics/textes/guideCCAG/Fiche1_2_Pieces-contractuelles.pdf" },
    { label: "Légifrance, code de la commande publique, article R2152-7", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045739587" },
  ],
};
