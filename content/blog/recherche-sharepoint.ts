import type { Article } from "./types";

export const rechercheSharepoint: Article = {
  slug: "recherche-sharepoint",
  keyword: "recherche SharePoint",
  label: "Recherche SharePoint : diagnostic",
  title: "Recherche SharePoint : retrouver un document",
  description:
    "Recherche SharePoint sans résultat : quatre causes à tester (droits, indexation, nommage, requête) et la syntaxe utile, d'après Microsoft.",
  h1: "Recherche SharePoint : pourquoi vous ne trouvez pas vos documents",
  lead: "Un fichier qui existe peut manquer dans les résultats pour quatre raisons : vous n'avez pas le droit de le voir, il n'est pas dans l'index, son nom et son contenu ne disent pas ce que vous cherchez, ou votre requête est mal formée. Testez-les dans cet ordre. Un collègue et l'adresse directe du fichier suffisent pour trancher les deux premières.",
  publishedAt: "2027-01-28",
  updatedAt: "2027-01-28",
  checkedAt: "2026-12-31",
  page: "base-de-connaissances",
  sections: [
    {
      id: "test",
      h2: "Le test de deux minutes",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Demandez à un collègue qui a le fichier de vous envoyer son adresse, puis ouvrez-la.",
              "Elle ne s'ouvre pas : c'est une question de droits.",
              "Elle s'ouvre : cherchez un mot rare du document, entre guillemets, par exemple une référence de contrat.",
              "Toujours rien : le fichier n'est sans doute pas indexé, ou pas entièrement.",
              "Il apparaît : votre première requête était en cause, ou le nom du fichier.",
            ],
          },
        },
        "Demandez aussi au collègue de lancer exactement la même recherche. S'il trouve et pas vous, revenez aux droits.",
      ],
    },
    {
      id: "droits",
      h2: "Cause 1 : les droits",
      body: [
        "SharePoint ne montre dans les résultats que ce que la personne a le droit de voir. C'est voulu, et cela vaut pour un site, une bibliothèque ou un seul fichier. Rien ne vous avertit qu'un document a été écarté : la page donne l'impression qu'il n'existe pas.",
        "Demandez l'accès au propriétaire du site plutôt qu'une copie par e-mail. La copie règle votre problème du jour et crée une deuxième version.",
        "Un cas rare mérite d'être connu des administrateurs. Au-delà de 10 000 utilisateurs ou groupes de sécurité distincts ayant accès à un élément, Microsoft indique que plus personne ne peut le trouver par la recherche.",
      ],
    },
    {
      id: "index",
      h2: "Cause 2 : le fichier n'est pas dans l'index",
      body: [
        "La recherche n'explore pas les fichiers en direct. Elle interroge un index, mis à jour par des passages automatiques. Microsoft ne donne pas de durée dans les pages que nous avons lues : un document déposé ce matin peut manquer sans que rien soit cassé.",
        "Si l'attente n'y change rien, voici où regarder. Il faut les droits de propriétaire du site.",
        {
          table: {
            head: ["Ce qui manque", "Réglage à vérifier", "Valeur attendue"],
            rows: [
              ["Tout un site", "Paramètres du site, recherche et disponibilité hors connexion", "Le site peut apparaître dans les résultats"],
              ["Toute une bibliothèque", "Paramètres de la bibliothèque, paramètres avancés", "Ses éléments peuvent apparaître dans les résultats"],
              ["Les brouillons", "Gestion des versions, sécurité des brouillons", "Visibles par tout utilisateur qui peut lire les éléments"],
              ["Les pages d'un sous-site aux droits particuliers", "Visibilité des pages ASPX dans la recherche", "Toujours indexer les composants WebPart"],
              ["Une seule colonne", "Colonnes interrogeables", "La colonne n'est pas exclue"],
            ],
          },
        },
        "Le réglage du site l'emporte : s'il est sur « non », modifier la bibliothèque ne sert à rien. Avant de rendre des brouillons visibles, demandez-vous qui les lira.",
        "Après un changement, attendez le prochain passage. Un bouton permet de demander une nouvelle indexation du site ou de la bibliothèque. Prévenez l'administrateur avant de l'utiliser sur un site volumineux.",
      ],
    },
    {
      id: "taille",
      h2: "Le cas des très gros fichiers",
      body: [
        "Un fichier peut être indexé à moitié. Microsoft publie ces limites :",
        {
          list: {
            items: [
              "Au-delà de 512 Mo pour un PDF, un DOC, un DOCX, un PPT ou un PPTX, et de 150 Mo pour les autres formats, seules les propriétés du fichier sont reprises. Son contenu reste introuvable.",
              "L'analyse s'arrête à 2 millions de caractères, ou après 30 secondes.",
              "Le découpage en mots s'arrête au premier million de caractères.",
            ],
          },
        },
        "Un manuel de 3 000 pages peut donc sortir sur un mot du début et jamais sur un mot de la fin. Découpez-le par chapitre.",
        "Vérifiez aussi qu'un PDF contient du texte. Si vous ne pouvez pas y sélectionner une phrase, c'est une image, et il vaut mieux la passer à la reconnaissance de caractères avant de la déposer.",
      ],
    },
    {
      id: "nom",
      h2: "Cause 3 : le document ne dit pas de quoi il parle",
      body: [
        "« CR_v3_final.docx » ne contient ni le client, ni le sujet, ni la date. Si le texte emploie en plus un vocabulaire différent du vôtre, aucune recherche par mots ne l'attrapera. Vous tapez « résiliation », le document dit « fin de contrat ».",
        "Le remède tient en deux habitudes. Mettez dans le nom la date, le client et le type de document. Dans le corps, écrivez un titre et une première phrase avec les mots que quelqu'un d'autre utiliserait. Un [plan de classement](/blog/plan-de-classement) partagé aide aussi : quand on sait dans quel dossier regarder, la recherche n'a plus à tout faire.",
      ],
    },
    {
      id: "requete",
      h2: "Cause 4 : la requête",
      body: [
        "SharePoint comprend une syntaxe, le KQL. Ces formes couvrent l'essentiel des besoins.",
        {
          table: {
            head: ["Vous voulez", "Tapez"],
            rows: [
              ["Une expression exacte", "\"reprise de données\""],
              ["Un début de mot", "résili*"],
              ["Un type de fichier", "audit filetype:docx"],
              ["Un auteur", "author:\"Marie Durand\""],
              ["Un mot du titre", "title:avenant"],
              ["Une période", "LastModifiedTime>=2026-01-01 AND LastModifiedTime<=2026-06-30"],
              ["Deux mots proches l'un de l'autre", "pénalité NEAR(5) retard"],
              ["Exclure un mot", "migration NOT messagerie"],
            ],
          },
        },
        "Quatre erreurs reviennent souvent :",
        {
          list: {
            items: [
              "Une espace après le deux-points. « author: Durand » cherche les deux mots dans le texte, au lieu de filtrer par auteur.",
              "Des opérateurs en minuscules. AND, OR et NOT s'écrivent en majuscules.",
              "L'astérisque au début. Il ne marche qu'en fin de mot.",
              "Trop de mots. Ils doivent tous être présents : retirez-en un à la fois.",
            ],
          },
        },
      ],
    },
    {
      id: "limite",
      h2: "Quand la recherche fonctionne et ne suffit pas",
      body: [
        "Une recherche réussie donne une liste de fichiers. Il reste à les ouvrir pour trouver la phrase. Et si la question est « pourquoi avons-nous abandonné cette solution ? », aucun mot-clé évident n'existe.",
        "On passe alors à une recherche par le sens, expliquée dans [embedding](/blog/embedding), ou à un outil qui répond en montrant le passage. Synaptic vise ce second besoin, sur des PDF, des Docx et des notes placés sur vos postes ; seuls les extraits utiles à la réponse partent chez le fournisseur d'IA choisi. Il ne se branchera pas à la place de votre moteur SharePoint, et il est encore en préparation. Pour voir à quoi ressemblerait une [base de connaissances](/base-de-connaissances) bâtie sur vos fichiers, et vous inscrire sur la liste d'attente, tout est sur le site.",
      ],
    },
  ],
  faq: [
    { q: "Combien de temps avant qu'un fichier apparaisse dans la recherche ?", a: "Microsoft parle de passages automatiques réguliers, sans durée garantie dans les pages consultées. Attendez, puis testez avec un mot rare du document. S'il manque toujours le lendemain, vérifiez les réglages du site et de la bibliothèque." },
    { q: "Pourquoi mon collègue trouve-t-il le document et pas moi ?", a: "Les résultats sont filtrés selon les droits de chacun. Demandez-lui l'adresse du fichier : si vous ne pouvez pas l'ouvrir, il vous manque un accès." },
    { q: "La recherche SharePoint lit-elle le contenu des fichiers ?", a: "Oui, le contenu est indexé par défaut, dans les limites de taille publiées par Microsoft. Au-delà, seules les propriétés comme le nom ou l'auteur restent interrogeables." },
    { q: "Comment chercher dans un seul site ?", a: "Lancez la recherche depuis la page d'accueil de ce site plutôt que depuis l'accueil de SharePoint, et regardez la portée affichée avec les résultats. Vous pouvez aussi ajouter un type de fichier ou une période pour réduire la liste." },
  ],
  sources: [
    { label: "Microsoft, résultats de recherche manquants dans SharePoint Online", url: "https://learn.microsoft.com/en-us/troubleshoot/sharepoint/search/search-results-missing" },
    { label: "Microsoft, rendre le contenu d'un site interrogeable", url: "https://learn.microsoft.com/en-us/sharepoint/make-site-content-searchable" },
    { label: "Microsoft, limites de la recherche SharePoint", url: "https://learn.microsoft.com/en-us/sharepoint/search-limits" },
    { label: "Microsoft, syntaxe des requêtes par mots-clés", url: "https://learn.microsoft.com/en-us/sharepoint/dev/general-development/keyword-query-language-kql-syntax-reference" },
    { label: "Microsoft, brouillons absents de l'index", url: "https://support.microsoft.com/office/9198c307-13d6-425c-a174-542a60e410e4" },
  ],
};
