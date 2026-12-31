import type { Article } from "./types";

export const logicielBaseDeConnaissances: Article = {
  slug: "logiciel-base-de-connaissances",
  keyword: "logiciel base de connaissances",
  label: "Choisir un logiciel de base de connaissances",
  title: "Logiciel base de connaissances : bien choisir",
  description:
    "Logiciel base de connaissances : wiki, recherche dans vos fichiers ou assistant IA ? Partez de vos documents, puis notez chaque outil sur 8 critères.",
  h1: "Logiciel base de connaissances : comment choisir selon vos documents",
  lead: "Regardez d'abord où se trouve votre savoir. S'il reste à écrire, prenez un wiki. S'il est déjà dans des PDF et des Docx, cherchez un outil qui lit ces fichiers et montre le passage d'où vient sa réponse. Les deux portent le même nom dans les comparatifs, mais ne demandent pas le même travail à l'équipe.",
  publishedAt: "2027-01-04",
  updatedAt: "2027-01-04",
  checkedAt: "2026-12-31",
  page: "base-de-connaissances",
  sections: [
    {
      id: "point-de-depart",
      h2: "Partez de vos dix dernières questions",
      body: [
        "Demandez à l'équipe les dix dernières questions posées à un collègue faute d'avoir trouvé la réponse. Pour chacune, notez où l'information se trouvait. Le résultat oriente le choix mieux qu'une liste de fonctions.",
        {
          table: {
            head: ["Où était la réponse", "Type de logiciel", "Le travail qui vous attend"],
            rows: [
              ["Dans la tête de quelqu'un", "Un wiki", "Écrire les pages, puis les tenir à jour"],
              ["Dans un PDF, un Docx ou un compte rendu", "Une recherche ou un assistant branché sur vos fichiers", "Écarter les versions périmées et contrôler les réponses"],
              ["Un peu des deux", "Un wiki pour les règles, une recherche pour les dossiers", "Décider lequel fait foi en cas de désaccord"],
              ["Nulle part", "Aucun pour l'instant", "Désigner qui sait, et lui faire écrire une première page"],
            ],
          },
        },
      ],
    },
    {
      id: "exemples",
      h2: "Trois outils, trois points de départ",
      body: [
        "**BookStack** est un wiki sous licence MIT, à installer sur votre serveur. Ses auteurs visent des utilisateurs qui savent se servir d'un traitement de texte, sans plus. Il convient si vous êtes prêts à écrire.",
        "**Docmost** est aussi un wiki. Son édition gratuite importe du Markdown, du HTML et des pages Notion. L'import de Docx et de PDF, comme la recherche dans les pièces jointes, fait partie des éditions payantes. Si vous partez de fichiers existants, cette ligne du tarif compte plus que toutes les autres.",
        "**NotebookLM**, que l'aide de Google appelle désormais Gemini Notebook, part au contraire de documents déjà écrits : PDF, Docx, Markdown, présentations. La version gratuite accepte 50 sources par carnet, de 500 000 mots ou 200 Mo chacune au maximum. Un dossier de projet y entre. Dix ans d'archives, non.",
      ],
    },
    {
      id: "grille",
      h2: "La grille de 8 critères",
      body: [
        "Donnez 0, 1 ou 2 points par critère. Un zéro sur l'un des trois premiers devrait suffire à écarter l'outil, quel que soit le total.",
        {
          table: {
            head: ["Critère", "La question à poser", "2 points si"],
            rows: [
              ["Formats lus", "Lit-il nos PDF, y compris les scans ?", "Vos fichiers passent sans conversion"],
              ["Preuve", "Voit-on le passage d'origine ?", "Un clic ouvre le document au bon endroit"],
              ["Hébergement", "Où vont les fichiers et l'index ?", "La réponse est écrite dans le contrat ou la documentation"],
              ["Droits", "Un stagiaire voit-il les dossiers de paie ?", "Les droits suivent ceux de vos dossiers"],
              ["Mise à jour", "Que se passe-t-il quand un fichier change ?", "L'index se met à jour sans intervention"],
              ["Sortie", "Que récupère-t-on en partant ?", "Un export en format ouvert, essayé par vous"],
              ["Coût complet", "Combien pour toute l'équipe, serveur compris ?", "Le calcul tient sur une ligne"],
              ["Entretien", "Qui s'en occupe, et combien d'heures par mois ?", "Une personne nommée a accepté"],
            ],
          },
        },
      ],
    },
    {
      id: "essai",
      h2: "Départager deux finalistes",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Prenez trente documents d'un même projet terminé, avec leurs doublons et leurs vieilles versions. Un échantillon trop propre fausse le test.",
              "Reprenez vos dix questions. Ajoutez-en deux dont la réponse n'est dans aucun document.",
              "Faites poser les questions par quelqu'un qui n'a pas travaillé sur le projet.",
              "Pour chaque réponse, ouvrez la source et notez : juste, incomplète, fausse ou introuvable.",
              "Regardez à part les deux questions pièges. Un bon outil dit qu'il ne trouve rien.",
            ],
          },
        },
        "Trente documents ne disent rien de la vitesse sur cent mille. Si vous avez ce volume, demandez une démonstration à cette échelle avant de signer.",
      ],
    },
    {
      id: "synaptic",
      h2: "La place de Synaptic",
      body: [
        "Synaptic appartient à la deuxième famille : il part de vos PDF, Docx et notes Markdown, et ses réponses citent les extraits utilisés. Les fichiers et l'index restent sur vos postes ; les extraits utiles à une question partent chez le fournisseur d'IA que vous choisissez. L'application n'est pas encore sortie et une liste d'attente est ouverte. La première version ne gère pas de droits par utilisateur, ce qui lui vaudrait un zéro sur ce critère. Le reste est décrit dans [base de connaissances IA](/base-de-connaissances).",
      ],
    },
  ],
  faq: [
    { q: "Quel est le meilleur logiciel de base de connaissances ?", a: "Pour écrire des procédures, un wiki comme BookStack fait l'affaire. Pour exploiter des fichiers existants, prenez un outil qui les lit et cite ses passages. Testez deux candidats sur vos propres questions avant de trancher." },
    { q: "Existe-t-il un logiciel de base de connaissances gratuit ?", a: "Oui. BookStack est sous licence MIT et Docmost a une édition communautaire gratuite. Il reste à votre charge le serveur, les sauvegardes et les mises à jour." },
    { q: "SharePoint peut-il servir de base de connaissances ?", a: "Il peut stocker les documents et les pages. Soumettez-le à la même grille que les autres, surtout sur la preuve et l'entretien, avant d'acheter un outil de plus." },
    { q: "Faut-il ranger ses fichiers avant de choisir ?", a: "Pas tout. Écartez les doublons et les versions périmées du dossier de test, puis voyez si le reste gêne les réponses. Un grand rangement préalable retarde souvent le projet." },
  ],
  sources: [
    { label: "BookStack, dépôt GitHub", url: "https://github.com/BookStackApp/BookStack" },
    { label: "Docmost, dépôt GitHub", url: "https://github.com/docmost/docmost" },
    { label: "Docmost, tarifs", url: "https://docmost.com/pricing" },
    { label: "Aide Google, sources acceptées par Gemini Notebook", url: "https://support.google.com/notebooklm/answer/16215270" },
  ],
};
