import type { Article } from "./types";

export const conventionDeNommage: Article = {
  slug: "convention-de-nommage",
  keyword: "convention de nommage des fichiers",
  label: "Convention de nommage",
  title: "Convention de nommage des fichiers : 10 exemples",
  description:
    "Convention de nommage des fichiers : une règle d'une page à diffuser, dix noms corrigés, les caractères à éviter et un plan pour traiter les anciens fichiers.",
  h1: "Convention de nommage des fichiers : la règle en une page",
  lead: "Écrivez toujours les mêmes éléments, dans le même ordre : date, type, sujet, version. Par exemple « 20270208_CR_Comite-projet-Novalia_V1.pdf ». La date à l'envers trie les fichiers toute seule, et le numéro de version remplace « final », « final2 » et « ok ». Le reste de l'article donne la règle à diffuser, dix corrections et la façon de traiter l'existant.",
  publishedAt: "2027-02-08",
  updatedAt: "2027-02-08",
  checkedAt: "2026-12-31",
  page: "base-de-connaissances",
  sections: [
    {
      id: "corriges",
      h2: "Dix noms, avant et après",
      body: [
        "Ces noms sont inventés, mais vous en avez sans doute de très proches.",
        {
          table: {
            head: ["Avant", "Après", "Ce qui n'allait pas"],
            rows: [
              ["CR réunion.docx", "20270112_CR_Comite-projet-Novalia_V1.docx", "Quelle réunion ?"],
              ["Contrat final v3 OK.pdf", "20261104_CONTRAT_Novalia-maintenance_V1.pdf", "Trois mots pour dire « validé »"],
              ["propale.pptx", "20270203_PROPOSITION_Kerval-formation_V0-2.pptx", "Ni client, ni date, ni version"],
              ["12-01-27 budget.xlsx", "20270112_BUDGET_Equipe-conseil_V1.xlsx", "Le 12 janvier ou le 1er décembre ?"],
              ["Document1.docx", "20270120_NOTE_Teletravail_V0-1.docx", "Nom donné par le logiciel"],
              ["Modifs Julie.docx", "20270122_CR_Comite-projet-Novalia_V0-2.docx", "Une personne au lieu d'un sujet"],
              ["scan0034.pdf", "20250617_FACTURE_Orion-licences.pdf", "Nom donné par le scanner"],
              ["Présentation client (2) (1).pptx", "20270126_SUPPORT_Kerval-lancement_V1.pptx", "Deux téléchargements successifs"],
              ["Procédure: arrivée / départ.docx", "20260901_PROCEDURE_Arrivee-depart_V2.docx", "« : » et « / » refusés par OneDrive"],
              ["À classer urgent.zip", "20270108_LIVRAISON_Novalia-lot2.zip", "Le nom ne dit rien du contenu"],
            ],
          },
        },
        "Deux lignes n'ont pas de version. Une facture reçue ou une livraison déjà envoyée ne changera plus : la date suffit.",
      ],
    },
    {
      id: "regle",
      h2: "La règle, prête à diffuser",
      body: [
        {
          note: "AAAAMMJJ_TYPE_Sujet-precis_V1.extension",
        },
        {
          list: {
            ordered: true,
            items: [
              "**La date** est celle du document ou de l'événement, pas celle de l'enregistrement. Année, mois, jour, sans séparateur.",
              "**Le type** est en majuscules et vient d'une liste fermée : CR, CONTRAT, PROPOSITION, FACTURE, NOTE, PROCEDURE, SUPPORT, BUDGET, LIVRAISON.",
              "**Le sujet** commence par le client ou le projet, puis deux ou trois mots. Un tiret relie les mots.",
              "**La version** est V0-1, V0-2 tant que le document se discute, V1 quand il est approuvé, V2 à la révision suivante.",
              "**Un trait de soulignement** sépare les quatre éléments. Pas d'espace, pas d'accent, pas de signe spécial.",
              "**Aucun nom de personne**, sauf si la personne est le sujet du document. Dans ce cas, vérifiez d'abord que le dossier est protégé.",
            ],
          },
        },
        "Copiez ces six lignes dans un fichier « 00_Lire_avant_de_nommer » à la racine de l'espace partagé. Neuf types suffisent pour commencer. Si quelqu'un en demande un dixième, regardez d'abord s'il ne s'agit pas d'un sujet.",
      ],
    },
    {
      id: "origine",
      h2: "Ce que nous avons repris des archivistes, et ce que nous avons changé",
      body: [
        "La fiche pratique de l'Association des archivistes français, diffusée par les Archives du Tarn, recommande la date au format AAAAMMJJ, le trait de soulignement, l'absence d'accents et d'espaces, et l'abandon des mots vagues comme « divers ». Elle conseille aussi de ne pas mettre le nom de l'agent dans celui du fichier.",
        "Pour les versions, elle propose « V0_1 », puis « V1_0 » après approbation. Nous écrivons V0-1 et V1 : le trait de soulignement ne sert ainsi qu'à séparer les éléments, ce qui facilite le tri dans un tableur. La fiche admet aussi des mentions comme « VF » pour version finale. Nous les évitons, car une version finale est souvent suivie d'une autre.",
        "Sur l'ordre, elle laisse le choix. La date en tête convient à un dossier de projet, qu'on lit comme un journal. Pour un dossier de contrats ou de procédures, mettez plutôt le sujet en tête : « Novalia-maintenance_CONTRAT_20261104_V1.pdf ». Choisissez par dossier, et notez-le.",
      ],
    },
    {
      id: "techniques",
      h2: "Les caractères et les longueurs qui bloquent",
      body: [
        "OneDrive et SharePoint refusent neuf signes dans un nom : les guillemets droits, l'astérisque, les deux-points, les chevrons ouvrant et fermant, le point d'interrogation, les deux barres obliques et la barre verticale. Un espace au début ou à la fin est également refusé. Un fichier créé sur un Mac peut donc rester bloqué au moment de la synchronisation.",
        "Le chemin complet a aussi une longueur maximale. La fiche des archivistes donne 256 caractères dans un environnement Microsoft, dossiers compris. Gardez moins de 60 caractères pour le nom du fichier, c'est notre repère. Et ne répétez pas dans le nom ce que disent déjà trois dossiers au-dessus, sauf le client : le fichier partira un jour par e-mail, sans ses dossiers.",
      ],
    },
    {
      id: "existant",
      h2: "Et les 40 000 fichiers déjà là ?",
      body: [
        "Laissez-les presque tous tranquilles. Renommer en masse casse des liens, des raccourcis et parfois des macros, pour des documents que personne n'ouvrira.",
        {
          table: {
            head: ["Fichiers", "Que faire", "Quand"],
            rows: [
              ["Nouveaux", "Appliquer la règle", "Dès la date annoncée"],
              ["Projets en cours", "Renommer les documents de référence, soit une vingtaine par projet", "Au prochain point d'équipe"],
              ["Modèles et procédures", "Tout renommer : ils sont copiés sans cesse", "La première semaine"],
              ["Dossiers clos", "Ne rien toucher, sauf le dossier lui-même", "Jamais, ou à la demande"],
              ["Fichiers reçus", "Renommer à l'arrivée, avant de ranger", "Au fil de l'eau"],
            ],
          },
        },
        "Prévenez avant de renommer un fichier partagé et essayez d'abord sur un dossier. Si vos outils gardent les anciens liens, vous le verrez en quelques minutes.",
      ],
    },
    {
      id: "tenir",
      h2: "Faire tenir la règle plus d'un mois",
      body: [
        "Une règle de nommage meurt sans bruit : personne ne la conteste, chacun fait une petite exception. Trois habitudes aident. Les modèles portent déjà un nom correct, avec la partie à remplacer visible. Une personne regarde les vingt derniers fichiers une fois par mois et corrige avec leurs auteurs. Et la règle a le droit de changer, à une date annoncée.",
        "Un bon nom ne fait pas tout. Il aide celui qui sait à peu près ce qu'il cherche. Pour quelqu'un qui arrive et demande « avons-nous déjà fait cela ? », il faut une recherche dans le contenu, comme l'explique notre page [base de connaissances](/base-de-connaissances). C'est l'usage auquel nous destinons Synaptic, encore en préparation. Les réponses y citeront leurs documents : autant que ceux-ci ne s'appellent pas « scan0034 ».",
        "Le classement des dossiers est l'autre moitié du travail : deux modèles sont à copier dans [plan de classement](/blog/plan-de-classement).",
      ],
    },
  ],
  faq: [
    { q: "Pourquoi écrire la date à l'envers ?", a: "Parce que l'ordre alphabétique devient l'ordre chronologique. « 20270112 » se place avant « 20270203 », alors que « 12-01-2027 » se mélange avec tous les 12 du mois." },
    { q: "Peut-on garder les accents et les espaces ?", a: "Les systèmes récents les acceptent en général. Les archivistes les déconseillent, parce qu'ils peuvent être mal lus en passant d'un système à l'autre. Une règle sans accent évite d'y penser." },
    { q: "Faut-il un numéro de version si l'outil garde un historique ?", a: "Dans l'espace partagé, l'historique suffit souvent pour les brouillons. Gardez le numéro pour les versions approuvées et pour tout fichier envoyé à l'extérieur, qui quitte l'historique." },
    { q: "Comment renommer beaucoup de fichiers à la fois ?", a: "Windows et macOS savent renommer une sélection. Travaillez sur une copie, contrôlez dix fichiers, puis appliquez au reste. Les fichiers liés entre eux demandent plus de prudence." },
  ],
  sources: [
    { label: "Association des archivistes français, fiche pratique « Nommer les dossiers et fichiers numériques » (Archives du Tarn)", url: "https://archives.tarn.fr/fileadmin/mediatheque/Archives_departementales/Documents/EtVosArchives/FichePratique_AAF_Nommage_V2.pdf" },
    { label: "Microsoft, restrictions de OneDrive et SharePoint", url: "https://support.microsoft.com/en-us/office/restrictions-and-limitations-in-onedrive-and-sharepoint-64883a5d-228e-48f5-b3d2-eb39e07630fa" },
  ],
};
