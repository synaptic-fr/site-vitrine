import type { Article } from "./types";

export const retourDExperienceProjet: Article = {
  slug: "retour-d-experience-projet",
  keyword: "retour d'expérience projet",
  label: "Retour d'expérience projet",
  title: "Retour d'expérience projet : séance d'une heure",
  description:
    "Retour d'expérience projet : le déroulé d'une séance d'une heure, minute par minute, des règles à copier pour le projet suivant et la façon de les relire.",
  h1: "Retour d'expérience projet : un modèle de séance et de fiche",
  lead: "Réunissez l'équipe une heure, reconstituez les faits avant de chercher les causes, et sortez avec trois règles applicables au projet suivant. Trois règles relues servent plus que vingt constats oubliés. Elles servent surtout au lancement suivant, quand quelqu'un les relit avant de signer le planning.",
  publishedAt: "2027-02-05",
  updatedAt: "2027-02-05",
  checkedAt: "2026-12-31",
  page: "gestion-des-connaissances",
  sections: [
    {
      id: "seance",
      h2: "La séance, minute par minute",
      body: [
        "Prévoyez quatre à huit personnes, un animateur qui n'a pas dirigé le projet et une personne qui écrit. Envoyez la veille le planning prévu et le planning réel.",
        {
          table: {
            head: ["Minutes", "Ce qu'on fait", "La consigne de l'animateur"],
            rows: [
              ["0 à 5", "Rappel de la règle", "« Nous parlons de l'organisation, pas des personnes. »"],
              ["5 à 20", "Ligne de temps : dates prévues, dates réelles, surprises", "« Des faits datés. Les explications viennent après. »"],
              ["20 à 28", "Écriture en silence, chacun pour soi", "« Deux choses à garder, deux à changer. »"],
              ["28 à 45", "Tour de table, une idée à la fois, puis choix de trois sujets", "« Qu'est-ce qui rendait cette décision logique à ce moment-là ? »"],
              ["45 à 57", "Rédaction des trois règles", "« Que fera-t-on de différent, et à quel moment ? »"],
              ["57 à 60", "Un responsable et une date par règle", "« Qui la portera au prochain lancement ? »"],
            ],
          },
        },
        "Les huit minutes de silence paraissent longues. Gardez-les : sinon, la première personne qui parle fixe le sujet de la réunion, et les autres réagissent à son idée.",
      ],
    },
    {
      id: "reproche",
      h2: "Obtenir autre chose que des politesses",
      body: [
        "Les équipes d'exploitation de Google écrivent un bilan après chaque incident important, selon un principe connu : on y cherche les causes sans accuser une personne ou une équipe. Leur manuel en donne la raison. Si l'on montre du doigt ceux qui se sont trompés, les gens cesseront de signaler les problèmes.",
        "Dans un projet, cela passe par la façon de poser les questions. « Pourquoi n'as-tu pas prévenu ? » appelle une défense. « Quelle information manquait, et où aurait-elle dû se trouver ? » appelle une réponse utilisable.",
        "Le client ou la direction n'ont pas leur place dans cette première séance. Présentez-leur plutôt les trois règles ensuite, avec ce que vous attendez d'eux.",
      ],
    },
    {
      id: "regle",
      h2: "Du constat à la règle",
      body: [
        "« Mieux communiquer avec le client » figure dans beaucoup de bilans et ne change rien. Une règle utile dit quand elle s'applique, ce qu'il faut faire et comment on saura que c'est fait. Exemple tiré d'un projet fictif, la refonte d'un portail livrée avec cinq semaines de retard :",
        {
          table: {
            head: ["Constat", "Règle pour le suivant"],
            rows: [
              ["La validation des maquettes a pris quatre semaines", "Avant de signer le planning, faire nommer par le client un seul valideur et son remplaçant"],
              ["Les données à reprendre étaient en trois formats", "Pendant le cadrage, demander un échantillon réel de chaque source, pas une description"],
              ["Les tests ont été coupés pour tenir la date", "Si un jalon glisse de plus d'une semaine, revoir le périmètre dans les trois jours"],
            ],
          },
        },
        "Notez que chaque règle porte sur un moment précis : signature, cadrage, premier retard. C'est ce moment qui permettra de la retrouver.",
      ],
    },
    {
      id: "fiche",
      h2: "La fiche à copier",
      body: [
        "Une fiche par règle, cinq lignes. Elle se lit seule, sans avoir connu le projet.",
        {
          list: {
            items: [
              "**Moment :** cadrage, planning, réalisation, tests, livraison ou clôture.",
              "**Règle :** une phrase, avec un verbe d'action.",
              "**D'où elle vient :** deux phrases sur ce qui s'est passé, sans nom de personne.",
              "**Exception :** le cas où il ne faut pas l'appliquer.",
              "**Responsable et date de révision :** quelqu'un qui peut la modifier ou la supprimer.",
            ],
          },
        },
        "La ligne « exception » évite une dérive connue : à force d'ajouter des règles après chaque ennui, on obtient une procédure que plus personne ne suit. Si une règle n'a servi à aucun lancement en un an, supprimez-la.",
        "Cette fiche ne remplace pas la page qui décrit la mission elle-même, avec son contexte et ses documents. Pour celle-là, voyez le modèle rempli de [capitalisation des connaissances](/blog/capitalisation-des-connaissances).",
      ],
    },
    {
      id: "lancement",
      h2: "Quinze minutes au lancement suivant",
      body: [
        "Le psychologue Gary Klein a décrit en 2007 un exercice à faire avant de commencer, le « premortem ». L'animateur annonce que le projet a échoué, et chacun écrit pendant quelques minutes les raisons de cet échec imaginaire. Klein cite une étude de 1989 : s'imaginer que l'événement a déjà eu lieu améliore de 30 % la capacité à en trouver correctement les raisons.",
        "Combinez les deux. D'abord l'exercice de Klein, sans rien relire, pour ne pas orienter les réponses. Ensuite, sortez les fiches classées « cadrage » et « planning ». Comparez : une raison imaginée qui figure déjà dans une fiche est un risque sérieux, et vous avez la règle prête.",
        "Inscrivez dans le compte rendu de lancement les règles retenues et celles que vous écartez, avec la raison. Au bilan suivant, vous saurez lesquelles ont été appliquées.",
      ],
    },
    {
      id: "petits",
      h2: "Projet court, projet raté, projet réussi",
      body: [
        "Pour un projet de deux semaines, vingt minutes suffisent : la ligne de temps et une seule règle. Pour un projet très tendu, attendez quelques jours, mais pas un mois : les détails s'effacent.",
        "Faites aussi la séance quand tout s'est bien passé. La question devient : qu'est-ce qui a tenu grâce à la méthode, et qu'est-ce qui a tenu grâce à la chance ou au dévouement de quelqu'un ? La seconde réponse montre le prochain problème.",
        "Au bout de quelques dizaines de fiches, la difficulté sera de retrouver la bonne au bon moment. C'est un sujet de [gestion des connaissances](/gestion-des-connaissances). Synaptic, une application que nous préparons, relie les documents d'une équipe et cite ses extraits. Un dossier partagé, trié par moment du projet, convient très bien d'ici là.",
      ],
    },
  ],
  faq: [
    { q: "Quand faire un retour d'expérience projet ?", a: "Dans les deux semaines qui suivent la fin, tant que les dates et les raisons sont encore claires. Sur un projet de plus de trois mois, ajoutez une séance courte à mi-parcours." },
    { q: "Qui doit animer la séance ?", a: "Quelqu'un qui n'a pas dirigé le projet, même s'il vient d'une autre équipe. Le chef de projet participe comme les autres et peut ainsi parler de ses propres décisions." },
    { q: "Quelle différence entre REX et rétrospective ?", a: "La rétrospective revient régulièrement pendant le projet et améliore le travail de la même équipe. Le retour d'expérience se fait à la fin et s'adresse à ceux qui mèneront un projet proche." },
    { q: "Combien de règles faut-il garder ?", a: "Trois au plus par projet. Au-delà, personne ne les relit au lancement. Mieux vaut en choisir trois et noter le reste dans le compte rendu de séance." },
  ],
  sources: [
    { label: "Google, manuel SRE, culture du bilan sans reproche", url: "https://sre.google/sre-book/postmortem-culture/" },
    { label: "Gary Klein, « Performing a Project Premortem », Harvard Business Review, 2007 (copie archivée)", url: "https://web.archive.org/web/20160125162917/https://hbr.org/2007/09/performing-a-project-premortem" },
  ],
};
