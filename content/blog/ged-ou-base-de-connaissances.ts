import type { Article } from "./types";

export const gedOuBaseDeConnaissances: Article = {
  slug: "ged-ou-base-de-connaissances",
  keyword: "GED ou base de connaissances",
  label: "GED ou base de connaissances ?",
  title: "GED ou base de connaissances : que choisir ?",
  description:
    "GED ou base de connaissances : l'une gère des fichiers, l'autre donne des réponses. Cinq situations d'entreprise pour choisir, et les cas où il faut les deux.",
  h1: "GED ou base de connaissances : laquelle vous faut-il ?",
  lead: "Regardez la question que l'équipe pose le plus souvent. « Où est la dernière version signée ? » appelle une GED, qui gère des fichiers, leurs versions et leurs droits. « Comment fait-on, et pourquoi ? » appelle une base de connaissances, qui donne une réponse. Beaucoup d'entreprises ont besoin des deux, mais rarement en même temps.",
  publishedAt: "2027-01-30",
  updatedAt: "2027-01-30",
  checkedAt: "2026-12-31",
  page: "base-de-connaissances",
  sections: [
    {
      id: "difference",
      h2: "L'une garde le fichier, l'autre garde la réponse",
      body: [
        "Les Archives départementales du Morbihan définissent la GED, ou gestion électronique de documents, comme un outil qui permet de stocker, rechercher, partager et consulter des documents à plusieurs. Son unité est le fichier. Elle sait qui l'a déposé, qui peut l'ouvrir et quelle est sa version.",
        "Une base de connaissances a pour unité la réponse. Peu importe qu'elle vienne d'une page écrite exprès ou d'un passage retrouvé dans un rapport : on y vient avec une question, on en repart avec une explication.",
        {
          table: {
            head: ["", "GED", "Base de connaissances"],
            rows: [
              ["On cherche", "Un document précis", "Une explication, une règle, une raison"],
              ["On sait que c'est réussi quand", "La bonne version s'ouvre", "On n'a pas eu à déranger un collègue"],
              ["Le travail d'entretien", "Classer, nommer, régler les droits, purger", "Écrire, relire, retirer ce qui est faux"],
              ["La panne typique", "Tout y est, rien ne se retrouve", "Des pages que plus personne ne croit"],
              ["Qui s'en occupe", "Administratif, qualité, informatique", "Les équipes elles-mêmes"],
            ],
          },
        },
      ],
    },
    {
      id: "situations",
      h2: "Cinq situations, cinq réponses",
      body: [
        "**Les factures fournisseurs arrivent par trois canaux, et on en paie certaines deux fois.** Il faut une GED. Le besoin porte sur l'entrée des pièces, leur validation et leur conservation. Une base de connaissances n'y changerait rien.",
        "**Chaque nouveau consultant pose les quarante mêmes questions.** Il faut une base de connaissances. Les documents existent peut-être, mais un arrivant ne sait pas lesquels lire. Écrivez les dix réponses les plus demandées avant d'acheter quoi que ce soit.",
        "**Un client demande la version du cahier des charges validée en mars.** Il faut une GED, ou au moins une règle de versions tenue. Une réponse rédigée par un assistant serait même risquée ici : on vous demande le document, pas son résumé.",
        "**On prépare une proposition et quelqu'un se souvient d'une mission semblable, il y a quatre ans.** Il faut une base de connaissances branchée sur les anciens dossiers. La GED trouvera le dossier si vous connaissez son nom. Or vous ne vous rappelez que du problème qu'il résolvait.",
        "**Une procédure qualité doit être validée, datée, puis expliquée aux équipes.** Il faut les deux. La GED tient le document officiel et ses approbations. La base en donne la version courte, avec un lien vers l'original.",
      ],
    },
    {
      id: "arbre",
      h2: "Vous hésitez encore ? Comptez",
      body: [
        "Notez pendant une semaine chaque fois que quelqu'un cherche quelque chose. Une ligne suffit : la question, et ce qu'il aurait fallu pour y répondre.",
        {
          list: {
            items: [
              "La plupart des lignes contiennent un nom de fichier, une version ou une signature : commencez par la GED.",
              "La plupart commencent par « comment », « pourquoi » ou « qui sait » : commencez par la base de connaissances.",
              "Les réponses sont dans vos fichiers, mais personne n'a le temps de les ouvrir : cherchez un outil qui interroge les documents existants.",
              "Une bonne part n'a de réponse nulle part : aucun logiciel ne vous aidera avant que quelqu'un l'ait écrite.",
            ],
          },
        },
      ],
    },
    {
      id: "deux",
      h2: "Avec les deux, décidez qui fait foi",
      body: [
        "Le risque est la copie. Une règle est modifiée dans le document officiel, et l'ancienne survit dans la base pendant des mois. Trois règles évitent l'essentiel :",
        {
          list: {
            ordered: true,
            items: [
              "Le document signé ou validé vit dans la GED, et nulle part ailleurs.",
              "La base de connaissances cite et renvoie, sans recopier plus d'un paragraphe.",
              "Celui qui valide une nouvelle version met à jour la page qui l'explique, le même jour.",
            ],
          },
        },
        "Écrivez la troisième dans la procédure de validation, sinon elle sera oubliée à la première urgence.",
      ],
    },
    {
      id: "sae",
      h2: "Le troisième outil qu'on confond avec la GED",
      body: [
        "Un système d'archivage électronique, ou SAE, conserve des documents figés en garantissant leur intégrité dans le temps. La fiche des Archives du Morbihan oppose clairement les deux : la GED permet de modifier et de supprimer, le SAE l'interdit en dehors d'une procédure de destruction encadrée. La GED, précise-t-elle, ne garantit pas la lisibilité à long terme.",
        "Si votre souci est de prouver dans huit ans qu'un document n'a pas bougé, ni une GED ordinaire ni une base de connaissances ne répond à la question. Pour savoir combien de temps garder quoi, consultez notre tableau des [durées de conservation](/blog/duree-de-conservation-des-documents). La CNIL rappelle de son côté que des données personnelles ne se gardent pas sans limite, où qu'elles soient rangées.",
      ],
    },
    {
      id: "ordre",
      h2: "Dans quel ordre s'équiper",
      body: [
        "Une petite équipe commence rarement par un achat. Un dossier partagé, un [plan de classement](/blog/plan-de-classement) et des noms de fichiers propres font une GED acceptable pour quinze personnes. Le logiciel se justifie quand il faut des circuits de validation, une trace des accès ou un volume que personne ne maîtrise plus.",
        "Pour la base, tout dépend de l'endroit où se trouve le savoir. S'il est à écrire, prenez un wiki. S'il dort dans des fichiers, un outil de recherche avec citations convient mieux. Notre guide [logiciel de base de connaissances](/blog/logiciel-base-de-connaissances) aide à choisir entre les deux.",
        "Synaptic est un projet de cette seconde famille : il lit les PDF, les Docx et les notes, les relie et répond en montrant ses extraits. Ce n'est pas une GED. Il ne gère ni circuit d'approbation ni archivage, et ne prétend pas remplacer la vôtre. La page [base de connaissances IA](/base-de-connaissances) en montre le principe ; une liste d'attente est ouverte pendant que nous le terminons.",
      ],
    },
  ],
  faq: [
    { q: "Quelle est la différence entre une GED et une base de connaissances ?", a: "La GED gère des fichiers : versions, droits, validation, classement. La base de connaissances fournit des explications : procédures, raisons, retours d'expérience. La première répond à « où est le document ? », la seconde à « comment fait-on ? »." },
    { q: "SharePoint est-il une GED ou une base de connaissances ?", a: "On peut s'en servir pour les deux, avec des bibliothèques de documents d'un côté et des pages de l'autre. C'est votre organisation qui décide. Séparez clairement les deux espaces, sinon la recherche mélangera tout." },
    { q: "Une GED suffit-elle pour une petite entreprise ?", a: "Souvent, si l'équipe est stable et que chacun connaît les dossiers. La base de connaissances devient utile avec les arrivées, les départs et les missions qui se ressemblent sans que personne s'en souvienne." },
    { q: "Peut-on ajouter une IA à une GED ?", a: "Oui, à condition que les droits soient respectés et que chaque réponse cite son document. Faites d'abord le tri des versions : une IA branchée sur trois versions d'un contrat peut citer la mauvaise." },
  ],
  sources: [
    { label: "Archives départementales du Morbihan, GED et SAE", url: "https://patrimoines-archives.morbihan.fr/fileadmin/Archives/Proteger/Fiches_pratiques/GED_SAE.pdf" },
    { label: "CNIL, les durées de conservation des données", url: "https://www.cnil.fr/fr/passer-laction/les-durees-de-conservation-des-donnees" },
  ],
};
