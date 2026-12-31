import type { Article } from "./types";

export const capitalisationDesConnaissances: Article = {
  slug: "capitalisation-des-connaissances",
  keyword: "capitalisation des connaissances",
  label: "Capitaliser après une mission",
  title: "Capitalisation des connaissances : la méthode",
  description:
    "Capitalisation des connaissances : une fiche d'une page à la fin de chaque mission, remplie en exemple, avec qui l'écrit, quand la relire et quoi laisser.",
  h1: "Capitalisation des connaissances : la méthode après chaque mission",
  lead: "Une page par mission suffit, si elle est écrite dans la semaine qui suit la fin et relue au démarrage de la suivante. Sans cette relecture, la fiche ne sert à personne. Voici une fiche déjà remplie, à adapter, et la liste de ce qu'il ne faut pas y mettre.",
  publishedAt: "2027-01-11",
  updatedAt: "2027-01-11",
  checkedAt: "2026-12-31",
  page: "gestion-des-connaissances",
  sections: [
    {
      id: "nasa",
      h2: "Même la NASA a eu du mal",
      body: [
        "En 2002, la Cour des comptes américaine, le GAO, a examiné la façon dont la NASA tirait parti de ses projets passés. L'agence avait une base de données dédiée, des formations et des revues. Le rapport conclut pourtant que rien ne garantit que les leçons servent aux missions suivantes.",
        "Deux obstacles y sont cités : le manque de temps pour écrire, et l'impression que les erreurs sont mal vues. Un cabinet de quinze personnes peut buter sur les mêmes. Un logiciel n'y change pas grand-chose. Une fiche courte répond au premier, une règle claire sur les erreurs au second.",
      ],
    },
    {
      id: "fiche",
      h2: "La fiche de fin de mission, remplie",
      body: [
        "L'exemple est fictif. Remarquez la longueur des réponses : deux phrases au plus par ligne.",
        {
          table: {
            head: ["Rubrique", "Exemple"],
            rows: [
              ["Mission", "Migration de la messagerie d'un industriel de 300 postes, de mars à juin"],
              ["Ce qui était prévu", "Bascule en un week-end, sans perte d'historique"],
              ["Ce qui s'est passé", "Bascule en deux week-ends. Les boîtes partagées n'étaient pas dans l'inventaire"],
              ["Ce qu'on referait", "Le test sur dix utilisateurs volontaires, deux semaines avant"],
              ["Ce qu'on changerait", "Demander la liste des boîtes partagées dès le cadrage, par écrit"],
              ["À réutiliser", "La trame de communication aux utilisateurs et le script d'inventaire, avec leur emplacement"],
              ["À qui demander", "La cheffe de projet pour le planning, l'ingénieur système pour le script"],
              ["Mots pour la retrouver", "messagerie, migration, boîte partagée, industrie"],
            ],
          },
        },
        "Les quatre questions centrales viennent d'une méthode ancienne, l'analyse après action, mise au point par l'armée américaine. Le guide qu'en a tiré l'agence USAID les formule ainsi : que devait-il se passer, que s'est-il passé, qu'est-ce qui a bien marché et pourquoi, que peut-on améliorer et comment. Il insiste sur un point : la séance ne sert ni à noter les gens ni à se plaindre.",
      ],
    },
    {
      id: "qui-quand",
      h2: "Qui l'écrit, et quand",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "**À mi-parcours**, le chef de projet ouvre la fiche et note une ligne ou deux. Les surprises s'oublient vite une fois réglées.",
              "**Dans la semaine de clôture**, l'équipe se parle pendant une demi-heure à partir des quatre questions. Une personne écrit pendant la discussion, et la fiche est finie en sortant.",
              "**Le lendemain**, quelqu'un d'extérieur à la mission la lit. S'il ne comprend pas une ligne, elle est réécrite.",
              "**Au lancement suivant**, le nouveau chef de projet lit les trois fiches les plus proches et dit en réunion ce qu'il en retient.",
            ],
          },
        },
        "Inscrivez la quatrième étape à l'ordre du jour type de vos réunions de lancement. Elle est facile à sauter quand le projet est urgent, et c'est elle qui rend les trois autres utiles.",
      ],
    },
    {
      id: "exclure",
      h2: "Ce qui n'a rien à y faire",
      body: [
        {
          list: {
            items: [
              "Un jugement sur une personne, chez vous ou chez le client. Écrivez « la validation a pris trois semaines », sans nom.",
              "Les informations que le contrat vous interdit de réutiliser. En cas de doute, décrivez le problème et la méthode, sans le client ni ses chiffres.",
              "Des mots de passe, clés ou adresses techniques.",
              "Le livrable lui-même. Un lien suffit, et il restera à jour.",
              "Des données personnelles sans utilité. La CNIL rappelle qu'elles ne se gardent pas indéfiniment : il faut une durée fixée selon l'objectif.",
            ],
          },
        },
        "Si vous n'êtes pas sûr de ce que le contrat permet, faites deux versions : une fiche complète rangée avec la mission, dont l'accès est limité, et une fiche anonyme pour toute l'équipe.",
      ],
    },
    {
      id: "retrouver",
      h2: "Cinquante fiches plus tard",
      body: [
        "Au début, un dossier et des noms de fichiers clairs suffisent. Rangez les fiches ensemble, dans la partie « méthodes » de votre [plan de classement](/blog/plan-de-classement), plutôt que dispersées dans chaque mission.",
        "Quand leur nombre augmente, la difficulté devient de rapprocher deux missions qui n'emploient pas les mêmes mots. C'est l'un des usages visés par Synaptic, qui relie des documents parlant du même sujet et répond en citant ses extraits. L'application n'est pas encore sortie, la liste d'attente est ouverte. En attendant, la rubrique « mots pour la retrouver » fait une partie du travail. La démarche d'ensemble est décrite dans [gestion des connaissances](/gestion-des-connaissances).",
      ],
    },
  ],
  faq: [
    { q: "Qu'est-ce que la capitalisation des connaissances ?", a: "C'est le fait de garder ce qu'une équipe apprend en travaillant, sous une forme que d'autres peuvent réutiliser. Elle va de la note écrite en fin de projet à sa relecture au lancement du suivant." },
    { q: "Comment convaincre une équipe de remplir la fiche ?", a: "Réduisez-la à une page, remplissez-la pendant la réunion de clôture et montrez une fiche qui a servi. Si le premier échec décrit vaut un reproche à son auteur, il n'y en aura pas de second." },
    { q: "Faut-il un outil spécial ?", a: "Pas pour commencer. Un modèle de document et un dossier partagé conviennent aux premières dizaines de fiches. Un outil devient utile quand on ne retrouve plus ce qui a déjà été écrit." },
    { q: "Quelle différence avec le transfert de connaissances ?", a: "La capitalisation se fait au fil des projets et s'adresse à tous. Le transfert se prépare pour une personne précise, par exemple avant un départ." },
  ],
  sources: [
    { label: "GAO, rapport sur le partage des leçons apprises à la NASA (2002)", url: "https://www.gao.gov/products/gao-02-195" },
    { label: "USAID, guide de l'analyse après action (2006)", url: "https://fs-prod-nwcg.s3.us-gov-west-1.amazonaws.com/s3fs-public/2023-06/usaid-aar-guide.pdf" },
    { label: "CNIL, les durées de conservation des données", url: "https://www.cnil.fr/fr/passer-laction/les-durees-de-conservation-des-donnees" },
  ],
};
