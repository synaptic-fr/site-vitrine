import type { Article } from "./types";

export const convertirPdfEnMarkdown: Article = {
  slug: "convertir-pdf-en-markdown",
  keyword: "convertir un PDF en Markdown",
  label: "Convertir un PDF en Markdown",
  title: "Convertir un PDF en Markdown : 3 outils",
  description:
    "Convertir un PDF en Markdown avec Docling ou MarkItDown, et pourquoi Pandoc ne lit pas les PDF. Commandes, pièges et liste de contrôle après conversion.",
  h1: "Convertir un PDF en Markdown : outils et pièges",
  lead: "Pour un PDF avec des tableaux, des colonnes ou des pages scannées, prenez Docling. Pour extraire vite le texte d'un PDF simple, MarkItDown suffit. Pandoc, souvent conseillé, sait produire des PDF mais pas les lire. Si vous avez encore le fichier Word d'origine, partez de lui : le résultat sera presque toujours meilleur.",
  publishedAt: "2027-01-26",
  updatedAt: "2027-01-26",
  checkedAt: "2026-12-31",
  page: "base-de-connaissances",
  sections: [
    {
      id: "pourquoi",
      h2: "Pourquoi c'est plus difficile qu'il n'y paraît",
      body: [
        "Un PDF décrit une page à imprimer : tel caractère, à tel endroit, dans telle taille. Il ne dit pas toujours « ceci est un titre » ou « cette cellule appartient à la troisième colonne ». Le convertisseur doit le deviner d'après la mise en page. Le Markdown, lui, ne contient que cette structure : des titres, des listes, des tableaux, du texte.",
        "D'où une règle simple. Plus votre PDF ressemble à une lettre, plus la conversion sera propre. Plus il ressemble à une plaquette, plus vous aurez à corriger.",
      ],
    },
    {
      id: "outils",
      h2: "Docling, MarkItDown et Pandoc",
      body: [
        {
          table: {
            head: ["", "Docling", "MarkItDown", "Pandoc"],
            rows: [
              ["Lit les PDF", "Oui", "Oui", "Non"],
              ["Autres entrées utiles", "Docx, PPTX, XLSX, HTML, EPUB, images, audio", "Word, PowerPoint, Excel, HTML, EPUB, CSV", "Docx, ODT, PPTX, XLSX, HTML, EPUB"],
              ["PDF scannés", "Reconnaissance de caractères intégrée", "Par une extension qui appelle un modèle de vision", "Sans objet"],
              ["Tableaux et ordre de lecture", "Analysés d'après la mise en page", "Structure conservée quand elle est repérée", "Bons depuis un Docx simple"],
              ["Fonctionne sur votre poste", "Oui", "Oui pour les fichiers courants ; certaines fonctions passent par un service en ligne", "Oui"],
              ["Licence du code", "MIT", "MIT", "GPL"],
            ],
          },
        },
        "Les auteurs de MarkItDown le disent eux-mêmes : la sortie est faite pour être lue par des outils d'analyse, et ce n'est pas forcément le meilleur choix pour un document destiné à des personnes.",
      ],
    },
    {
      id: "commandes",
      h2: "Les commandes de départ",
      body: [
        "Les trois outils s'utilisent dans un terminal. Docling et MarkItDown demandent Python 3.10 ou plus récent.",
        {
          list: {
            items: [
              "**Docling** : installez avec « pip install docling », puis lancez « docling rapport.pdf ». Un fichier Markdown est créé dans le dossier courant.",
              "**MarkItDown** : installez avec « pip install 'markitdown[pdf]' », puis lancez « markitdown rapport.pdf -o rapport.md ».",
              "**Pandoc**, depuis un fichier Word : « pandoc -f docx -t markdown -o rapport.md rapport.docx ».",
            ],
          },
        },
        "Essayez d'abord sur trois fichiers représentatifs : un facile, un avec un grand tableau, un scanné. Vous saurez en un quart d'heure lequel des outils convient à votre fonds.",
      ],
    },
    {
      id: "scan",
      h2: "Votre PDF contient-il du texte ?",
      body: [
        "Ouvrez-le et essayez de sélectionner une phrase. Si le curseur dessine un rectangle sur toute la page, c'est une image : il faut passer par la reconnaissance de caractères. Docling la prend en charge. Avec MarkItDown sans extension, attendez-vous à un résultat vide ou presque.",
        "Attention aux documents mixtes, comme un contrat dont seules les annexes signées ont été scannées. La conversion semble réussie, et il manque les six dernières pages.",
      ],
    },
    {
      id: "pieges",
      h2: "Les pièges, avec leur trace dans le fichier",
      body: [
        {
          table: {
            head: ["Ce qui cloche", "Comment le voir", "Que faire"],
            rows: [
              ["Deux colonnes mélangées", "Des phrases qui changent de sujet en plein milieu", "Changer d'outil, ou convertir page par page"],
              ["En-têtes et pieds de page répétés", "Le nom de la société au milieu d'un paragraphe", "Rechercher et supprimer"],
              ["Mots coupés en fin de ligne", "« conser- vation »", "Rechercher le tiret suivi d'une espace"],
              ["Cellules fusionnées", "Des lignes de tableau décalées d'une case", "Refaire le tableau à la main"],
              ["Notes de bas de page", "Un chiffre isolé, puis une phrase sans rapport", "Les regrouper en fin de section"],
              ["Titres perdus", "Aucun dièse dans le fichier", "Les remettre : la recherche en dépend"],
            ],
          },
        },
      ],
    },
    {
      id: "controle",
      h2: "La liste de contrôle",
      body: [
        "Une conversion qui se termine sans message d'erreur ne prouve rien. Ouvrez les deux fichiers côte à côte.",
        {
          list: {
            ordered: true,
            items: [
              "Comptez les titres du sommaire et ceux du fichier Markdown.",
              "Choisissez trois montants ou dates au hasard dans le PDF, et retrouvez-les.",
              "Vérifiez le plus grand tableau, ligne par ligne sur les cinq premières.",
              "Comparez la dernière phrase des deux documents.",
              "Cherchez « ne » et « pas » autour des clauses importantes, si le fichier vient d'un scan.",
              "Notez en tête du fichier le nom du PDF d'origine et la date de conversion.",
            ],
          },
        },
        "Gardez toujours le PDF. Pour un contrat ou une facture, c'est lui le document de référence, et le Markdown n'est qu'une copie de travail.",
      ],
    },
    {
      id: "utile",
      h2: "Faut-il vraiment tout convertir ?",
      body: [
        "Convertissez ce que vous allez modifier, relier ou citer souvent : procédures, guides, notes de méthode. Laissez en PDF les archives et les pièces signées.",
        "Si votre but est seulement de poser des questions à vos documents, la conversion est inutile avec un outil qui lit les PDF lui-même. Synaptic, en cours de développement, importera les PDF et les Docx tels quels ; ses propres notes sont en Markdown, donc lisibles ailleurs. Le parcours est décrit dans [base de connaissances IA](/base-de-connaissances), avec une liste d'attente pour les équipes intéressées. Pour un essai immédiat sur votre poste, suivez notre guide du [RAG local](/blog/rag-local).",
      ],
    },
  ],
  faq: [
    { q: "Peut-on convertir un PDF en Markdown en ligne ?", a: "Des sites le proposent, mais votre fichier part alors chez eux. Pour un document de travail, préférez un outil installé sur votre poste. Docling et MarkItDown sont gratuits et sous licence MIT." },
    { q: "Pandoc convertit-il un PDF en Markdown ?", a: "Non. Le PDF ne figure pas dans la liste des formats d'entrée de Pandoc, seulement dans celle des formats de sortie. Il convient en revanche très bien pour passer d'un Docx au Markdown." },
    { q: "Comment convertir un PDF scanné ?", a: "Il faut une reconnaissance de caractères. Docling l'inclut. Relisez ensuite les chiffres et les noms propres un par un, car une lettre mal reconnue ne se voit pas dans un texte par ailleurs propre." },
    { q: "Pourquoi préférer le Markdown au PDF pour une IA ?", a: "Le Markdown garde les titres et les tableaux sous une forme simple, sans la mise en page. Un modèle s'y repère mieux, et vous pouvez vérifier d'un coup d'œil le texte exact qu'il reçoit." },
  ],
  sources: [
    { label: "Docling, dépôt GitHub", url: "https://github.com/docling-project/docling" },
    { label: "Docling, formats pris en charge", url: "https://docling-project.github.io/docling/usage/supported_formats/" },
    { label: "MarkItDown, dépôt GitHub", url: "https://github.com/microsoft/markitdown" },
    { label: "Pandoc, guide de l'utilisateur", url: "https://pandoc.org/MANUAL.html" },
    { label: "Pandoc, formats et licence", url: "https://pandoc.org/" },
  ],
};
