import type { Article } from "./types";

export const zettelkasten: Article = {
  slug: "zettelkasten",
  keyword: "Zettelkasten",
  label: "Zettelkasten : la méthode",
  title: "Zettelkasten : la méthode en trois notes",
  description:
    "Zettelkasten : trois notes de mission réécrites et reliées sous vos yeux, les règles qui comptent vraiment et les cas où la méthode est trop lourde.",
  h1: "Zettelkasten : la méthode expliquée avec des notes de travail",
  lead: "Le Zettelkasten consiste à écrire une idée par note, avec ses propres mots, puis à la relier à d'autres notes en disant pourquoi. Il sert à penser et à écrire, plus qu'à archiver. Il convient à une personne qui produit des textes ou des recommandations. Pour ranger les dossiers d'une équipe, il est trop lourd.",
  publishedAt: "2027-02-21",
  updatedAt: "2027-02-21",
  checkedAt: "2026-12-31",
  page: "second-cerveau",
  sections: [
    {
      id: "origine",
      h2: "Une boîte à fiches, tenue pendant quarante-cinq ans",
      body: [
        "Le mot allemand désigne une boîte à fiches. Le sociologue Niklas Luhmann a rempli la sienne d'environ 1952 à 1997. Les archives qui la conservent comptent à peu près 90 000 fiches, presque toutes manuscrites, dont 75 000 environ portent des notes de contenu.",
        "Faites la division : cela donne cinq ou six fiches par jour, week-ends compris. On cite souvent ses cinquante livres pour vendre la méthode. On cite moins le travail quotidien qui allait avec, et Luhmann était chercheur, pas chef de projet.",
      ],
    },
    {
      id: "regles",
      h2: "Ce qui fait une note de Zettelkasten",
      body: [
        "Le site zettelkasten.de, tenu par des praticiens, retient trois éléments dans chaque note : un identifiant unique, un contenu et une référence. Le reste est affaire de goût.",
        {
          table: {
            head: ["Élément", "Règle", "Erreur fréquente"],
            rows: [
              ["Identifiant", "Une adresse qui ne change pas, par exemple la date et l'heure : 202006110955", "Renommer la note et casser les liens"],
              ["Contenu", "Une seule idée, écrite avec vos mots", "Coller un extrait en se promettant de le relire"],
              ["Référence", "La source, ou rien si l'idée est de vous", "Mélanger ce qu'on a lu et ce qu'on en pense"],
            ],
          },
        },
        "Les liens s'écrivent dans le contenu, au milieu d'une phrase. « Voir aussi » n'apprend rien. « Contredit ce que j'ai vu chez le client précédent » vous donnera une raison de cliquer dans six mois.",
      ],
    },
    {
      id: "avant",
      h2: "Le point de départ : une page de notes de mission",
      body: [
        "Une consultante sort d'un atelier chez un distributeur de matériel médical. Exemple inventé. Son carnet dit ceci :",
        {
          list: {
            items: [
              "Atelier du 14/01. 9 personnes. Trop long.",
              "Les magasiniers n'utilisent pas le nouvel écran, ils notent sur papier et ressaisissent le soir.",
              "Raison : gants. L'écran ne répond pas.",
              "Le directeur pensait que c'était un refus du changement.",
              "Rappeler Sonia pour le planning.",
            ],
          },
        },
        "La première et la dernière ligne n'ont rien à faire dans un Zettelkasten. Elles vont dans le compte rendu et dans la liste de tâches. Il reste une matière qui peut resservir ailleurs, à condition de la détacher de ce client.",
      ],
    },
    {
      id: "apres",
      h2: "Les trois notes qu'elle en tire",
      body: [
        {
          table: {
            head: ["Identifiant", "Note", "Lien écrit dans la note"],
            rows: [
              ["202701141810", "Un outil ignoré n'est pas toujours un outil refusé. Avant de parler de résistance, regarder les gens travailler pendant une heure.", "« La double saisie en est souvent le signe : 202701141822 »"],
              ["202701141822", "Une ressaisie le soir montre que l'outil ne convient pas au moment du geste. Elle ne se voit pas dans les statistiques d'usage, qui comptent les saisies.", "« Même angle mort que pour les formulaires remplis après coup : 202609031120 »"],
              ["202701141835", "Une contrainte physique, comme des gants, le bruit ou le froid, passe rarement dans un cahier des charges. Personne ne pense à la dire.", "« Cause possible de 202701141810 ; à ajouter à ma liste de questions d'atelier »"],
            ],
          },
        },
        "Aucune des trois ne parle du client. La source reste dans la référence de chaque note : « atelier du 14 janvier 2027, notes personnelles ». Les règles de confidentialité de la mission s'appliquent donc encore, et un détail trop reconnaissable doit disparaître.",
        "Regardez surtout le lien vers la note de septembre. Il rapproche deux missions sans rapport apparent. Un classement par client ne l'aurait pas montré.",
      ],
    },
    {
      id: "usage",
      h2: "Ce que cela donne trois mois plus tard",
      body: [
        "La consultante prépare une proposition pour un chantier de terrain. Elle entre par la note 202701141810, suit deux liens et récupère un argument, un risque et une question à poser en atelier. Le plan de sa partie « méthode » est presque fait.",
        "C'est le but de l'exercice. Si vos notes ne nourrissent jamais un texte, une présentation ou une recommandation, vous entretenez une collection. Une bonne vérification consiste à compter, à la fin du mois, combien de notes ont servi à produire quelque chose.",
      ],
    },
    {
      id: "lourd",
      h2: "Quand la méthode est trop lourde",
      body: [
        {
          list: {
            items: [
              "**Vous cherchez surtout à retrouver des fichiers.** Un rangement par usage suffit. La [méthode PARA](/blog/methode-para) demande bien moins d'efforts.",
              "**Vos notes périment en un mois.** Un planning ou un tarif n'a pas besoin d'être réécrit avec vos mots.",
              "**Vous voulez l'imposer à une équipe.** Les auteurs de zettelkasten.de sont clairs : une boîte par personne, une personne par boîte. On n'écrit pas de la même façon pour soi et pour les autres.",
              "**Vous n'écrivez pas.** Sans texte à produire, le bénéfice arrive trop tard pour tenir l'habitude.",
            ],
          },
        },
        "Pour partager, choisissez dans votre boîte les notes qui méritent d'être lues par d'autres, réécrivez-les et publiez-les dans l'espace commun. L'opération prend du temps, et elle évite de livrer aux collègues des brouillons incompréhensibles.",
      ],
    },
    {
      id: "commencer",
      h2: "Commencer sans y passer ses soirées",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Prenez un outil qui gère les liens entre des fichiers texte. Obsidian convient, un dossier de fichiers Markdown aussi.",
              "À la fin de chaque réunion importante, écrivez une seule note. Une idée, trois à six phrases.",
              "Reliez-la à une note existante, avec une phrase qui dit pourquoi. S'il n'y en a pas encore, laissez-la seule.",
              "Au bout de trente notes, créez une page d'entrée pour chacun de vos deux ou trois grands sujets.",
              "Après deux mois, décidez : avez-vous écrit quelque chose plus vite ou mieux grâce à ces notes ?",
            ],
          },
        },
        "La vue en réseau peut aider à repérer les notes isolées ; nous l'avons décrite dans [Obsidian Graph](/blog/obsidian-graph). Ne cherchez pas un beau dessin.",
        "Avec Synaptic, en préparation, nous partons d'un autre besoin : relier des documents d'équipe qui existent déjà, sans demander à chacun d'écrire des fiches. Les deux peuvent cohabiter, puisque ses notes sont aussi en Markdown. La page [second cerveau](/second-cerveau) explique cette approche et mène à la liste d'attente.",
      ],
    },
  ],
  faq: [
    { q: "Que veut dire Zettelkasten ?", a: "C'est un mot allemand : « Zettel » désigne un bout de papier ou une fiche, « Kasten » une boîte. On parle donc d'une boîte à fiches, sur papier ou en version numérique." },
    { q: "Quelle différence entre Zettelkasten et PARA ?", a: "PARA range des dossiers selon leur usage du moment. Le Zettelkasten relie des idées, sans se soucier de l'endroit où elles sont rangées. On peut garder PARA pour les projets et quelques notes reliées pour les idées durables." },
    { q: "Faut-il numéroter ses notes comme Luhmann ?", a: "Sur papier, ses numéros du type 1, 1a, 1a1 permettaient de retrouver et d'intercaler les fiches. Avec un logiciel, un horodatage suffit. Un titre unique marche aussi, si vous ne le modifiez plus." },
    { q: "Peut-on demander à une IA d'écrire les notes ?", a: "Elle peut résumer un document, et vous pouvez garder ce résumé ailleurs. La note perd son intérêt si vous ne la formulez pas vous-même : c'est l'effort de réécriture qui fait comprendre et retenir." },
  ],
  sources: [
    { label: "zettelkasten.de, Introduction to the Zettelkasten Method", url: "https://zettelkasten.de/introduction/" },
    { label: "Niklas Luhmann-Archiv, présentation du fonds", url: "https://niklas-luhmann-archiv.de/nachlass" },
  ],
};
