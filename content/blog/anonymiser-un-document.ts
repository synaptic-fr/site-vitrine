import type { Article } from "./types";

export const anonymiserUnDocument: Article = {
  slug: "anonymiser-un-document",
  keyword: "anonymiser un document",
  label: "Anonymiser un document pour l'IA",
  title: "Anonymiser un document avant de l'envoyer à l'IA",
  description:
    "Anonymiser un document : pourquoi retirer les noms ne suffit pas, un exemple avant et après, et les indices que l'on oublie dans un fichier Word ou PDF.",
  h1: "Anonymiser un document avant de l'envoyer à une IA",
  lead: "Non, retirer les noms ne suffit pas. Un poste, une ville et une date désignent souvent une seule personne. Pour la CNIL, un texte où l'on a seulement remplacé les noms est pseudonymisé : il contient toujours des données personnelles. Avant un envoi, supprimez ce qui ne sert pas à la question, rendez le reste moins précis, puis essayez vous-même de reconnaître la personne.",
  publishedAt: "2027-02-24",
  updatedAt: "2027-02-24",
  checkedAt: "2026-12-31",
  page: "ia-rgpd",
  sections: [
    {
      id: "mots",
      h2: "Anonymiser ou pseudonymiser : la différence compte",
      body: [
        { note: "Information générale, d'après les pages de la CNIL lues le 31 décembre 2026. Ce n'est pas un avis juridique. Pour des données sensibles ou un usage régulier, consultez votre DPO." },
        {
          table: {
            head: ["", "Pseudonymiser", "Anonymiser"],
            rows: [
              ["Ce qu'on fait", "Remplacer les noms par un alias ou un numéro", "Rendre l'identification impossible en pratique"],
              ["Peut-on revenir en arrière ?", "Oui, avec une table ou en recoupant", "Non"],
              ["Le RGPD s'applique-t-il encore ?", "Oui", "Non"],
              ["Effort pour un document de travail", "Quelques minutes", "Élevé, et le texte perd une partie de son intérêt"],
            ],
          },
        },
        "Dans la vie courante, vous ferez presque toujours de la pseudonymisation. Elle réduit le risque et la CNIL la recommande parmi d'autres mesures. Elle ne vous dispense pas du reste : une raison de traiter ces données, un outil autorisé et un contrat avec le fournisseur.",
      ],
    },
    {
      id: "exemple",
      h2: "Un même paragraphe, trois fois",
      body: [
        "Le texte est inventé. Une responsable veut l'aide d'une IA pour reformuler un courrier.",
        {
          list: {
            items: [
              "**Original.** « Mme Claire Astier, 58 ans, seule acheteuse du site de Millau, est en arrêt depuis le 6 novembre après son accident sur le quai 3. Elle conteste le refus de sa prime de 1 240 €. »",
              "**Noms retirés.** « Mme X, 58 ans, seule acheteuse du site de Millau, est en arrêt depuis le 6 novembre après son accident sur le quai 3. Elle conteste le refus de sa prime de 1 240 €. »",
              "**Version réduite.** « Une salariée conteste le refus d'une prime. Elle était absente pendant une partie de la période. Rédige une réponse courtoise qui explique la règle ci-dessous. »",
            ],
          },
        },
        "La deuxième version trompe tout le monde. « Seule acheteuse du site de Millau » vaut une signature. Toute personne de l'entreprise la reconnaît, et l'on apprend au passage un accident et un arrêt de travail.",
        "La troisième donne le même courrier, ou presque. L'âge, le site, le quai et le montant n'aidaient pas à l'écrire. Vous les remettrez à la main dans le document final.",
      ],
    },
    {
      id: "criteres",
      h2: "Les trois tests des autorités européennes",
      body: [
        "Pour savoir si des données sont vraiment anonymes, la CNIL renvoie à trois critères. Ils sont faits pour des jeux de données, mais ils aident aussi à relire un document.",
        {
          table: {
            head: ["Critère", "Question à se poser", "Dans notre exemple"],
            rows: [
              ["Individualisation", "Peut-on isoler une personne ?", "Oui : « seule acheteuse »"],
              ["Corrélation", "Peut-on la relier à un autre document ?", "Oui : le registre des accidents, avec la date et le quai"],
              ["Inférence", "Peut-on déduire quelque chose sur elle ?", "Oui : un problème de santé"],
            ],
          },
        },
        "Un seul « oui » suffit pour traiter le texte comme une donnée personnelle. Ici, il y en a trois, alors que le nom a disparu.",
      ],
    },
    {
      id: "methode",
      h2: "La méthode en cinq gestes",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "**Écrivez d'abord la question.** Elle dit ce dont l'IA a besoin. Le plus souvent, un paragraphe suffit et le document reste chez vous.",
              "**Supprimez.** Tout ce qui ne change pas la réponse s'en va, noms ou pas.",
              "**Généralisez.** « 58 ans » devient « plus de 50 ans », « Millau » devient « un site régional », « le 6 novembre » devient « à l'automne ».",
              "**Remplacez.** Pour les personnes qui restent, utilisez des rôles : « la salariée », « le client A ». Gardez la table de correspondance hors de l'outil d'IA.",
              "**Faites deviner.** Donnez le résultat à un collègue qui connaît le contexte. S'il trouve de qui il s'agit, recommencez à l'étape 2.",
            ],
          },
        },
        "Méfiez-vous des valeurs rares. La CNIL prend l'exemple de l'âge, qui permet de retrouver très facilement une personne centenaire. Dans une entreprise, le salaire du directeur ou l'unique poste à mi-temps jouent le même rôle.",
      ],
    },
    {
      id: "fichier",
      h2: "Les indices cachés dans le fichier",
      body: [
        "Le texte visible n'est qu'une partie du document. Si vous envoyez le fichier au lieu de copier un passage, vérifiez aussi :",
        {
          list: {
            items: [
              "le nom du fichier : « Astier_contestation_prime.docx » ;",
              "l'auteur et l'entreprise, inscrits dans les propriétés ;",
              "les commentaires et les modifications suivies, qui gardent l'ancien texte ;",
              "les en-têtes, les pieds de page et les références de dossier ;",
              "les images : une signature, un badge, une capture d'écran avec une adresse e-mail ;",
              "les feuilles et les colonnes masquées d'un classeur.",
            ],
          },
        },
        "Dans un PDF, un rectangle noir posé sur un nom peut n'être qu'un dessin. Le texte reste dessous. Sélectionnez la zone, copiez-la et collez-la dans un éditeur : si le nom apparaît, rien n'a été retiré. Une solution sûre consiste à repartir d'un fichier vierge et à n'y coller que le texte réduit.",
      ],
    },
    {
      id: "ia-aide",
      h2: "Peut-on confier ce travail à une IA ?",
      body: [
        "Demander à un service en ligne de retirer les noms revient à lui envoyer les noms. Un modèle installé sur votre poste évite cet envoi, et peut proposer une première version. Il manquera des indices comme « seule acheteuse », car il ignore combien il y en a. Le collègue de l'étape 5 reste nécessaire.",
        "Un logiciel spécialisé repère bien les formats réguliers : numéros de téléphone, adresses e-mail, IBAN. Pour cinquante documents du même modèle, il fait gagner du temps. Contrôlez-en dix à la main avant de lui faire confiance.",
      ],
    },
    {
      id: "renoncer",
      h2: "Quand il vaut mieux ne pas envoyer",
      body: [
        "Dossiers médicaux, sanctions, plaintes, situation familiale : le risque dépasse le confort d'une reformulation. Dans ces cas, écrivez vous-même ou employez un outil qui tourne chez vous. La CNIL conseille d'ailleurs, quand on veut fournir des données personnelles ou des documents sensibles à une IA générative, de privilégier en général un déploiement sur site.",
        "Pour les autres documents, l'outil et le contrat comptent autant que le masquage. Notre article sur le [contrat de sous-traitance RGPD](/blog/contrat-sous-traitance-rgpd) liste ce qu'il faut y vérifier, et [ChatGPT et données confidentielles](/blog/chatgpt-donnees-confidentielles) compare les types de comptes.",
      ],
    },
    {
      id: "synaptic",
      h2: "Ce que nous en faisons",
      body: [
        "Nous n'annonçons pas de fonction d'anonymisation dans Synaptic. L'application, encore en préparation, garde les fichiers sur le poste et envoie seulement les extraits utiles au fournisseur d'IA que vous choisissez. Elle affiche ces extraits. S'ils contiennent un nom, le nom part avec eux. Le détail est dans [IA et RGPD](/ia-rgpd), avec la liste d'attente pour ceux que l'approche intéresse.",
      ],
    },
  ],
  faq: [
    { q: "Remplacer les noms par des initiales est-il suffisant ?", a: "Non. Des initiales avec un service et une date se devinent vite entre collègues. C'est au mieux une pseudonymisation, et le texte reste une donnée personnelle." },
    { q: "Faut-il toujours anonymiser avant d'utiliser une IA ?", a: "Le RGPD ne contient pas d'obligation générale d'anonymiser. C'est un moyen parmi d'autres. Réduire ce que vous envoyez reste utile dans tous les cas, même avec un outil validé par l'entreprise." },
    { q: "Le nom d'une entreprise est-il une donnée personnelle ?", a: "En général non, sauf s'il désigne une personne, comme dans une entreprise individuelle. Il peut en revanche être couvert par une clause de confidentialité : masquez-le pour cette raison." },
    { q: "Comment vérifier qu'un PDF est bien masqué ?", a: "Sélectionnez la zone noire, copiez et collez dans un éditeur de texte. Cherchez aussi le nom avec la fonction de recherche. Si l'un des deux le retrouve, le texte est encore dans le fichier." },
  ],
  sources: [
    { label: "CNIL, l'anonymisation de données personnelles", url: "https://www.cnil.fr/fr/technologies/lanonymisation-de-donnees-personnelles" },
    { label: "CNIL, questions-réponses sur l'IA générative", url: "https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative" },
  ],
};
