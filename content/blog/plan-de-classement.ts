import type { Article } from "./types";

export const planDeClassement: Article = {
  slug: "plan-de-classement",
  keyword: "plan de classement",
  label: "Plan de classement : deux modèles",
  title: "Plan de classement : 2 modèles à copier",
  description:
    "Plan de classement pour vos documents d'entreprise : deux arborescences à copier, pour une ESN et un cabinet de conseil, et les règles pour qu'elles tiennent.",
  h1: "Plan de classement : un modèle pour vos documents d'entreprise",
  lead: "Un plan de classement utilisable tient en trois niveaux : l'activité, puis le client ou le thème, puis le dossier. Classez par activité plutôt que par personne ou par service, car les équipes changent plus vite que le métier. Voici deux arborescences à copier, et ce qui les fait dérailler au bout de six mois.",
  publishedAt: "2027-01-07",
  updatedAt: "2027-01-07",
  checkedAt: "2026-12-31",
  page: "base-de-connaissances",
  sections: [
    {
      id: "esn",
      h2: "Modèle 1 : une ESN ou une société de services",
      body: [
        {
          table: {
            head: ["Niveau 1", "Niveau 2", "Niveau 3"],
            rows: [
              ["01_Direction", "Juridique, Assurances, Comites", "Une année"],
              ["02_Commercial", "Appels_offres, Propositions, Partenaires", "Une consultation"],
              ["03_Clients", "Un dossier par client", "Une mission"],
              ["04_Ressources_humaines", "Recrutement, Contrats, Formation", "Une campagne ou une année"],
              ["05_Finances", "Factures_clients, Fournisseurs, Banque", "Un exercice"],
              ["06_Methodes", "Modeles, Guides, Retours_experience", "Un thème"],
              ["99_Archives", "Les mêmes noms qu'au niveau 1", "Dossiers clos"],
            ],
          },
        },
        "Dans 03_Clients, chaque mission contient toujours les quatre mêmes sous-dossiers : Contrat, Suivi, Livrables, Bilan. C'est le seul endroit où un quatrième niveau se justifie. Préparez un dossier vide à dupliquer, sinon chacun inventera le sien.",
      ],
    },
    {
      id: "cabinet",
      h2: "Modèle 2 : un cabinet de conseil",
      body: [
        "Un cabinet a moins de clients récurrents et réutilise davantage ses travaux. On classe donc par mission, sans passer par un niveau client, et on donne une vraie place à ce qui resservira.",
        {
          table: {
            head: ["Niveau 1", "Niveau 2", "Niveau 3"],
            rows: [
              ["01_Cabinet", "Juridique, Finances, Equipe", "Une année"],
              ["02_Developpement", "Prospects, Propositions, Evenements", "Un prospect ou un événement"],
              ["03_Missions", "2027_NomClient_Sujet", "Cadrage, Analyse, Livrables, Bilan"],
              ["04_Savoir_faire", "Methodes, Trames, References", "Un type de mission"],
              ["05_Secteurs", "Banque, Industrie, Sante", "Un sujet de veille"],
              ["99_Archives", "Missions closes, par année", "Une mission"],
            ],
          },
        },
        "L'année en tête du nom de mission trie les dossiers toute seule et rend l'archivage évident : en janvier, on déplace un bloc.",
      ],
    },
    {
      id: "regles",
      h2: "D'où viennent ces choix",
      body: [
        "Les services d'archives publics travaillent la question depuis longtemps et publient leurs fiches. Elles visent des communes, mais se transposent bien.",
        {
          list: {
            items: [
              "**Trois niveaux de préférence, quatre au maximum.** C'est la recommandation des Archives départementales du Tarn, qui partent du général pour aller vers le particulier.",
              "**Dix à quinze dossiers au maximum par niveau.** C'est la limite donnée par les Archives départementales du Finistère.",
              "**Ni « Divers », ni « À classer », ni dossier au nom d'une personne.** Le Finistère les range parmi les pratiques à éviter.",
              "**Des noms courts, sans accent.** Le Tarn compte 256 caractères pour le chemin complet, nom du fichier compris. OneDrive et SharePoint refusent aussi certains signes, dont les deux-points, la barre oblique et le point d'interrogation.",
            ],
          },
        },
        "Les deux services ne disent pas la même chose de la numérotation. Le Finistère la conseille pour les deux premiers niveaux ; le Tarn prévient qu'elle gêne quand il faut insérer un dossier plus tard. Nos modèles numérotent le premier niveau seulement, ce qui limite les renumérotations.",
      ],
    },
    {
      id: "droits",
      h2: "Dessinez les droits en même temps",
      body: [
        "Un dossier que tout le monde voit ne se range pas comme un dossier réservé. Placez ce qui est confidentiel au premier niveau, par exemple 04_Ressources_humaines et 05_Finances. Vous réglez alors l'accès une fois. Si des fiches de paie se cachent dans un sous-dossier de projet, quelqu'un finira par les ouvrir.",
        "Associez aussi la personne chargée du RGPD : des CV et des contrats de travail contiennent des données personnelles, avec une durée de conservation à respecter.",
      ],
    },
    {
      id: "bascule",
      h2: "Passer de l'ancien au nouveau sans tout déplacer",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Montrez le plan à trois personnes de métiers différents. Donnez-leur dix fichiers et demandez où elles les rangeraient. Deux réponses différentes pour un même fichier signalent un intitulé ambigu.",
              "Fixez une date. À partir de ce jour, les nouveaux dossiers suivent le plan.",
              "Passez l'ancienne arborescence en lecture seule. Ne déplacez un dossier que lorsqu'il redevient actif.",
              "Nommez un référent. Lui seul crée ou renomme un dossier de premier niveau.",
              "Relisez le plan après trois mois, puis une fois par an. Un dossier vide se supprime.",
            ],
          },
        },
      ],
    },
    {
      id: "limite",
      h2: "Ce qu'un plan de classement ne résout pas",
      body: [
        "Un document n'a qu'une place, alors qu'il répond à plusieurs questions. Le bilan d'une migration intéresse le client, la méthode et le recrutement. Ne le copiez pas trois fois : rangez-le dans la mission et mettez un lien ailleurs.",
        "Pour retrouver un passage sans connaître son dossier, il faut une recherche dans le contenu. Synaptic est conçu pour cela : il lit les PDF, Docx et notes tels qu'ils sont rangés et relie ceux qui parlent du même sujet. L'application n'est pas encore sortie, la liste d'attente est ouverte. Le principe est présenté dans [base de connaissances IA](/base-de-connaissances), et notre [guide de choix d'un logiciel](/blog/logiciel-base-de-connaissances) compare les familles d'outils.",
      ],
    },
  ],
  faq: [
    { q: "Qu'est-ce qu'un plan de classement ?", a: "C'est l'organisation des dossiers d'une entreprise, du général au particulier, avec la règle qui dit où va chaque document. Il s'accompagne d'une page qui explique les intitulés, les droits et la façon de nommer les fichiers." },
    { q: "Combien de niveaux faut-il ?", a: "Trois de préférence, quatre au plus selon les Archives départementales du Tarn. Si vous en avez besoin de cinq, c'est souvent qu'un intitulé de premier niveau est trop large." },
    { q: "Faut-il classer par service ou par activité ?", a: "Par activité dans la plupart des petites structures. Un service change de nom ou fusionne ; l'activité « répondre aux appels d'offres » demeure." },
    { q: "Quelle différence avec une convention de nommage ?", a: "Le plan dit dans quel dossier ranger, la convention dit comment appeler le fichier. Un nom complet, avec la date et la version, reste compréhensible même quand le fichier a quitté son dossier." },
  ],
  sources: [
    { label: "Archives départementales du Tarn, constitution d'une arborescence bureautique", url: "https://archives.tarn.fr/fileadmin/mediatheque/Archives_departementales/Documents/EtVosArchives/Arborescence_suport.pdf" },
    { label: "Archives départementales du Finistère, gérer votre arborescence", url: "https://archives.finistere.fr/sites/default/files/fp_arborescence_v2_1.pdf" },
    { label: "Microsoft, restrictions de OneDrive et SharePoint", url: "https://support.microsoft.com/en-us/office/restrictions-and-limitations-in-onedrive-and-sharepoint-64883a5d-228e-48f5-b3d2-eb39e07630fa" },
  ],
};
