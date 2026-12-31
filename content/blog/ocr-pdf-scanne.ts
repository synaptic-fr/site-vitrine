import type { Article } from "./types";

export const ocrPdfScanne: Article = {
  slug: "ocr-pdf-scanne",
  keyword: "OCR d'un PDF scanné",
  label: "OCR d'un PDF scanné",
  title: "OCR d'un PDF scanné : outils et contrôles",
  description:
    "OCR d'un PDF scanné sur votre poste : reconnaître un PDF image, choisir entre trois outils gratuits et contrôler les dates et les montants reconnus.",
  h1: "OCR d'un PDF scanné : le rendre lisible et interrogeable",
  lead: "Pour rendre de vieux contrats numérisés consultables, ajoutez une couche de texte invisible sur l'image avec OCRmyPDF. Le document garde son aspect, et la recherche fonctionne. Contrôlez ensuite à la main les dates, les montants et les noms : une erreur de reconnaissance ne se signale pas, et un 1 lu 7 change une échéance.",
  publishedAt: "2027-02-27",
  updatedAt: "2027-02-27",
  checkedAt: "2026-12-31",
  page: "base-de-connaissances",
  sections: [
    {
      id: "reconnaitre",
      h2: "Image, texte ou mélange des deux ?",
      body: [
        "Cherchez dans le PDF un mot que vous voyez à l'écran. Trois résultats sont possibles.",
        {
          table: {
            head: ["Résultat", "Ce que cela signifie", "À faire"],
            rows: [
              ["Le mot est trouvé, bien placé", "Le fichier contient du texte", "Rien"],
              ["Aucun résultat", "La page est une image", "Une OCR"],
              ["Trouvé sur certaines pages seulement", "Document mixte, avec des annexes scannées par exemple", "Une OCR sur les pages concernées"],
              ["Trouvé, mais le texte copié est truffé d'erreurs", "Une ancienne OCR de mauvaise qualité", "La refaire"],
            ],
          },
        },
        "Le quatrième cas passe souvent inaperçu. Le numériseur du bureau ajoute parfois une couche de texte médiocre, et la recherche rate certains contrats sans que personne sache pourquoi.",
      ],
    },
    {
      id: "outils",
      h2: "Trois outils qui tournent chez vous",
      body: [
        {
          table: {
            head: ["Outil", "Ce que vous obtenez", "Pour qui", "Limite"],
            rows: [
              ["OCRmyPDF", "Le même PDF, avec du texte cherchable", "Un dossier d'archives à traiter en une fois", "S'utilise dans un terminal"],
              ["Docling", "Un fichier Markdown structuré", "Des documents à réutiliser ou à donner à une IA", "L'aspect du document d'origine est perdu"],
              ["Paperless-ngx", "Une archive avec import, OCR et recherche", "Un petit service qui numérise chaque semaine", "Un serveur à installer et à sauvegarder"],
            ],
          },
        },
        "Paperless-ngx emploie OCRmyPDF pour la reconnaissance. Ses auteurs avertissent que les informations y sont stockées en clair et qu'il ne faut pas l'installer sur une machine en laquelle vous n'avez pas confiance.",
        "Nous avons présenté Docling dans [convertir un PDF en Markdown](/blog/convertir-pdf-en-markdown). La suite porte sur OCRmyPDF, le plus adapté à des contrats que l'on veut garder tels quels.",
      ],
    },
    {
      id: "commandes",
      h2: "Les commandes, tirées de la documentation",
      body: [
        "Remplacez les noms de fichiers par les vôtres. Travaillez sur une copie, dans un dossier à part.",
        {
          table: {
            head: ["Besoin", "Commande de la documentation"],
            rows: [
              ["Ajouter la couche de texte", "ocrmypdf input.pdf output.pdf"],
              ["Document en français", "ocrmypdf -l fra LeParisien.pdf LeParisien.pdf"],
              ["Pages de travers", "ocrmypdf --deskew input.pdf output.pdf"],
              ["Refaire une mauvaise OCR", "ocrmypdf --redo-ocr input.pdf output.pdf"],
              ["Récupérer aussi le texte seul", "ocrmypdf --sidecar output.txt input.pdf output.pdf"],
            ],
          },
        },
        "Deux points à surveiller. Sans l'option « -l fra », le logiciel suppose un texte en anglais et les accents en souffrent ; il faut avoir installé le module de langue française. Et dans l'exemple de la deuxième ligne, le nom est le même deux fois : le fichier de départ sera remplacé. Donnez deux noms différents.",
        "Par défaut, le résultat est au format PDF/A, prévu pour l'archivage. Si un PDF contient déjà du texte reconnu, la commande simple s'arrête avec une erreur au lieu de l'écraser.",
      ],
    },
    {
      id: "scan",
      h2: "La qualité se joue avant l'OCR",
      body: [
        {
          list: {
            items: [
              "**300 points par pouce au moins.** C'est le seuil conseillé pour Tesseract, le moteur utilisé par OCRmyPDF. Si l'original papier existe encore et que le scan est flou, renumérisez.",
              "**Des pages droites.** Une page penchée dégrade nettement le découpage des lignes.",
              "**Peu de bords noirs.** Ils peuvent être pris pour des caractères.",
              "**Pas d'espoir sur le manuscrit.** La documentation d'OCRmyPDF le dit nettement : l'écriture à la main n'est pas reconnue. Les mentions ajoutées en marge d'un contrat seront à saisir.",
              "**Prudence avec les tableaux et les colonnes.** Tesseract peut lire d'une colonne à l'autre et mélanger deux clauses.",
            ],
          },
        },
        "Pour des tableaux et des formulaires, OCRmyPDF accepte un second moteur, RapidOCR. Sa documentation le décrit comme souvent plus juste sur les nombres et les codes, au prix d'environ quatre fois plus de calcul par page.",
      ],
    },
    {
      id: "controle",
      h2: "Contrôler les dates et les montants",
      body: [
        "Relire quarante contrats en entier n'est pas réaliste. Relisez les valeurs qui engagent. Exemple inventé, sur un bail numérisé :",
        {
          table: {
            head: ["Valeur", "Sur l'image", "Après OCR", "Test qui la repère"],
            rows: [
              ["Date de signature", "12/01/2011", "12/07/2011", "Aucun test automatique : comparer à l'image"],
              ["Loyer annuel", "18 500,00 €", "18 50000 €", "Montant sans virgule, ou 100 fois trop grand"],
              ["Durée", "9 ans", "g ans", "Un nombre attendu, une lettre trouvée"],
              ["Référence", "BX-1058", "BX-IOS8", "Format connu : deux lettres, quatre chiffres"],
            ],
          },
        },
        "La première ligne est la plus dangereuse. La date fausse est une date possible, et aucun logiciel ne la trouvera étrange. Il faut l'œil et l'image.",
        "Un calcul pour s'organiser : 40 contrats, 6 valeurs importantes chacun, cela fait 240 valeurs. À 30 secondes par valeur, comptez deux heures. Faites-le une fois, notez les valeurs contrôlées dans un tableur, et ne vous fiez plus qu'à ce tableur pour les échéances.",
      ],
    },
    {
      id: "ordre",
      h2: "Traiter un carton d'archives sans s'y perdre",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Triez d'abord. Un contrat terminé depuis longtemps est peut-être à détruire : vérifiez la [durée de conservation](/blog/duree-de-conservation-des-documents).",
              "Essayez sur cinq documents, dont le pire. Vous connaîtrez vite la part à renumériser.",
              "Gardez les originaux dans un dossier en lecture seule. Le fichier issu de l'OCR est un nouveau fichier.",
              "Nommez les fichiers avec la date, le tiers et le type : « 2011-01-12_bail_entrepot-nord ».",
              "Lancez le lot, puis cherchez un mot courant comme « contrat » dans chaque fichier. Ceux qui ne répondent pas ont échoué.",
              "Contrôlez les valeurs qui engagent, et inscrivez qui l'a fait et quand.",
            ],
          },
        },
      ],
    },
    {
      id: "interroger",
      h2: "Poser des questions à ces contrats",
      body: [
        "Une fois le texte présent, un outil de recherche ou un assistant peut lire ces PDF. Demandez toujours la page, et ouvrez-la : la réponse reprend les erreurs de l'OCR avec la même assurance que le reste. « Quels baux finissent en 2027 ? » se traite mieux avec votre tableur qu'avec une IA.",
        "Synaptic, que nous préparons, travaillera sur des PDF, des Docx et des notes, et montrera l'extrait derrière chaque réponse. Pour des scans, prévoyez de faire l'OCR avant : nous n'annonçons pas cette fonction. La page [base de connaissances IA](/base-de-connaissances) explique ce que l'application fera de ces documents et propose une liste d'attente.",
      ],
    },
  ],
  faq: [
    { q: "Peut-on faire l'OCR d'un PDF gratuitement ?", a: "Oui. OCRmyPDF, Docling et Paperless-ngx sont open source et s'installent chez vous. Les sites gratuits demandent d'envoyer le fichier, ce qui pose problème pour un contrat." },
    { q: "L'OCR modifie-t-elle le document ?", a: "OCRmyPDF ajoute une couche de texte et crée un nouveau fichier. Certaines options, comme le redressement, retouchent aussi l'image. Conservez l'original, surtout s'il est signé." },
    { q: "Pourquoi les accents sont-ils faux après l'OCR ?", a: "Le plus souvent parce que la langue n'a pas été indiquée. Ajoutez l'option « -l fra » et vérifiez que le module de langue française est installé. Tesseract ne détecte pas la langue tout seul." },
    { q: "Une IA peut-elle corriger les erreurs d'OCR ?", a: "Elle peut rétablir des mots courants d'après le contexte. Pour un montant, une date ou un nom, elle proposera une valeur plausible, donc invérifiable sans l'image. Interdisez-lui d'y toucher." },
  ],
  sources: [
    { label: "OCRmyPDF, introduction et limites", url: "https://ocrmypdf.readthedocs.io/en/latest/introduction.html" },
    { label: "OCRmyPDF, exemples de commandes", url: "https://ocrmypdf.readthedocs.io/en/latest/cookbook.html" },
    { label: "Tesseract, améliorer la qualité du résultat", url: "https://tesseract-ocr.github.io/tessdoc/ImproveQuality.html" },
    { label: "Docling, dépôt GitHub", url: "https://github.com/docling-project/docling" },
    { label: "Paperless-ngx, dépôt GitHub", url: "https://github.com/paperless-ngx/paperless-ngx" },
  ],
};
