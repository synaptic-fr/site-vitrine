import type { Article } from "./types";

export const alternativeConfluence: Article = {
  slug: "alternative-confluence",
  keyword: "alternative à Confluence",
  label: "Alternative à Confluence",
  title: "Alternative à Confluence : 5 options comparées",
  description:
    "Alternative à Confluence : Confluence Cloud, XWiki, Docmost, Outline ou BookStack, selon l'hébergement voulu et ce que l'import reprend de l'historique.",
  h1: "Alternative à Confluence : 5 options avant la fin de Data Center",
  lead: "Si vous devez garder l'historique des pages et les droits sur vos propres serveurs, essayez d'abord XWiki. Si le cloud d'Atlassian vous convient, Confluence Cloud est la voie la plus courte. Docmost et Outline conviennent aux équipes qui veulent un wiki plus léger, et BookStack à celles qui acceptent de recopier. Rien ne presse à la semaine : Confluence Data Center passe en lecture seule le 28 mars 2029, selon la page d'Atlassian lue le 31 décembre 2026.",
  publishedAt: "2027-02-17",
  updatedAt: "2027-02-17",
  checkedAt: "2026-12-31",
  page: "base-de-connaissances",
  sections: [
    {
      id: "dates",
      h2: "Le calendrier d'Atlassian",
      body: [
        {
          table: {
            head: ["Date", "Ce qui change pour Data Center"],
            rows: [
              ["30 mars 2026", "Plus de vente aux nouveaux clients"],
              ["30 mars 2028", "Dernier jour où un client existant peut acheter de nouveaux abonnements ou des extensions"],
              ["28 mars 2029", "Fin des abonnements : le produit et ses applications passent en lecture seule"],
            ],
          },
        },
        "D'ici à 2029, Atlassian maintient le support technique et corrige les failles critiques. Un renouvellement reste possible, au prorata, sans dépasser la date de fin. L'éditeur évoque une maintenance prolongée pour certains clients, au cas par cas : ne bâtissez pas un plan dessus sans réponse écrite.",
        "Après la date, vos pages resteront lisibles, mais sans correctif de sécurité. Atlassian déconseille fortement de laisser une telle instance reliée à Internet.",
      ],
    },
    {
      id: "comparatif",
      h2: "Les cinq options, vues par l'import",
      body: [
        "La plupart des comparatifs opposent les éditeurs de texte. Après des années de pages, la question qui coûte cher est ailleurs : qu'est-ce qui arrive de l'autre côté ?",
        {
          table: {
            head: ["Option", "Hébergement", "Licence du code", "Import d'un espace Confluence", "Historique des pages et droits"],
            rows: [
              ["Confluence Cloud", "Chez Atlassian", "Propriétaire", "Parcours prévu par l'éditeur", "À vérifier avec Atlassian sur votre instance"],
              ["XWiki", "Chez vous possible", "LGPL 2.1", "Oui, à partir d'un export XML", "Oui, tous les deux"],
              ["Docmost", "Chez vous possible", "Édition communautaire open source", "Oui, à partir d'un export HTML, dès l'offre Business", "Offre Enterprise seulement"],
              ["Outline", "En ligne ou chez vous", "BSL 1.1", "Oui, à partir d'un export HTML, selon l'édition", "Non mentionnés ; auteurs et commentaires exclus"],
              ["BookStack", "Chez vous", "MIT", "Aucun trouvé dans les pages que nous avons lues", "Sans objet"],
            ],
          },
        },
        "Quatre options sur cinq peuvent tourner sur vos serveurs. Une seule annonce, sans offre supérieure à acheter, la reprise des révisions et des permissions : XWiki.",
      ],
    },
    {
      id: "details",
      h2: "Ce qu'il faut savoir sur chacune",
      body: [
        {
          list: {
            items: [
              "**Confluence Cloud.** Vos équipes gardent leurs habitudes. Atlassian prévient que les capacités du cloud diffèrent de celles de Data Center : dressez la liste de vos extensions avant de signer.",
              "**XWiki.** La documentation de l'import cite les utilisateurs, les groupes, les pages avec leurs révisions, les commentaires, les pièces jointes, les étiquettes et les permissions. Prévoyez un administrateur à l'aise : l'import passe par des extensions à configurer.",
              "**Docmost.** L'offre Business est affichée à 6 $ par personne et par mois en paiement annuel, avec 10 personnes au minimum, soit 720 $ par an au plancher. L'import garde la mise en forme, l'arborescence, les liens internes, les images, les pièces jointes et les schémas Draw.io.",
              "**Outline.** L'import est réservé aux éditions Cloud, Business et Enterprise. Il laisse de côté les macros, les extensions, les mises en page à plusieurs colonnes, les commentaires et le nom des auteurs. La licence BSL se lit avant un usage particulier, par exemple la revente d'un service.",
              "**BookStack.** Gratuit et simple, il range tout en livres, chapitres et pages. Si vos arborescences Confluence comptent six niveaux, il faudra les aplatir.",
            ],
          },
        },
      ],
    },
    {
      id: "choisir",
      h2: "Décider en trois questions",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "**Le contenu peut-il quitter vos serveurs ?** Si un contrat ou une règle interne l'interdit, Confluence Cloud sort de la liste, ainsi que la version en ligne d'Outline.",
              "**Aurez-vous besoin de prouver qui a écrit quoi, et quand ?** Pour une procédure de qualité ou un dossier réglementé, l'historique compte. Pour des notes de réunion de 2019, sans doute pas.",
              "**Combien de vos pages dépendent d'une macro ?** Un tableau dynamique ou un formulaire ne survivra pas à un export HTML. S'il y en a peu, refaites-les. S'il y en a beaucoup, le coût de la migration est là.",
            ],
          },
        },
        "Dans le doute sur la deuxième question, gardez un export XML complet de l'ancienne instance, rangé et daté. Il suffira le plus souvent à retrouver qui avait écrit quoi, et vous pourrez choisir l'outil le plus agréable pour la suite.",
      ],
    },
    {
      id: "essai",
      h2: "Tester sur un espace difficile",
      body: [
        "L'espace de démonstration migre toujours bien. Prenez celui que personne ne veut toucher, exportez-le, importez-le dans deux outils et comptez.",
        {
          table: {
            head: ["À contrôler", "Comment", "Seuil d'alerte"],
            rows: [
              ["Nombre de pages", "Comparer les deux totaux", "Une seule page manquante sans explication"],
              ["Pièces jointes", "En ouvrir dix, dont un gros PDF", "Un fichier illisible"],
              ["Liens internes", "Suivre vingt liens au hasard", "Plus de deux liens morts"],
              ["Macros", "Lister celles qui s'affichent en texte brut", "Une macro utilisée chaque semaine"],
              ["Droits", "Se connecter avec le compte d'un stagiaire", "Une page réservée qui s'ouvre"],
            ],
          },
        },
        "La dernière ligne passe avant les autres. Des droits perdus à l'import peuvent ouvrir à toute l'entreprise un espace réservé à la direction, et personne ne viendra vous le signaler.",
      ],
    },
    {
      id: "menage",
      h2: "Trier avant de migrer",
      body: [
        "Une migration est la meilleure occasion de ne pas tout emporter. Triez les espaces en trois lots : ceux que l'on consulte, que l'on migre ; ceux qui ont une valeur de preuve, que l'on exporte et que l'on archive ; les autres, que l'on supprime après accord de leur propriétaire. Les règles pour garder le nouveau wiki en vie sont dans [wiki d'entreprise](/blog/wiki-d-entreprise).",
        "Il reste un cas où changer de wiki ne règle rien : quand le savoir se trouve dans des PDF et des Docx que personne n'a recopiés. Nous préparons Synaptic pour ces équipes-là. Ce n'est pas un remplaçant de Confluence, car il ne propose ni page partagée en ligne, ni droits par utilisateur dans sa première version. Il relie des documents existants et répond en citant ses extraits. Son principe est décrit dans [base de connaissances IA](/base-de-connaissances), avec une liste d'attente.",
      ],
    },
  ],
  faq: [
    { q: "Quand Confluence Data Center s'arrête-t-il ?", a: "Le 28 mars 2029, d'après Atlassian. Le produit passe alors en lecture seule. Les clients existants peuvent acheter des extensions jusqu'au 30 mars 2028. Information lue le 31 décembre 2026." },
    { q: "Quelle alternative gratuite à Confluence peut-on héberger soi-même ?", a: "XWiki et BookStack sont open source, et Docmost a une édition communautaire gratuite. Seul XWiki combine, dans les documents que nous avons lus, un code libre et un import qui reprend l'historique et les droits." },
    { q: "Peut-on récupérer les macros Confluence ?", a: "Rarement telles quelles. L'import d'Outline les exclut, et un export HTML n'en garde que l'affichage. Faites la liste des macros utilisées chaque semaine et prévoyez leur remplacement une par une." },
    { q: "Combien de temps prévoir pour une migration ?", a: "L'import est la partie courte. Comptez surtout le tri des espaces, la vérification des droits et la reprise des macros. Un essai sur un seul espace difficile donne une estimation bien plus fiable qu'une moyenne trouvée en ligne." },
  ],
  sources: [
    { label: "Atlassian, fin de vie de Data Center", url: "https://www.atlassian.com/licensing/data-center-end-of-life" },
    { label: "XWiki, déroulement de l'import Confluence", url: "https://xwiki.org/xwiki/bin/view/documentation/extensions/admin/confluence/import-process" },
    { label: "XWiki, licence", url: "https://www.xwiki.org/xwiki/bin/view/Main/License" },
    { label: "Docmost, import et export", url: "https://docmost.com/docs/user-guide/import-export" },
    { label: "Docmost, tarifs", url: "https://docmost.com/pricing" },
    { label: "Outline, import depuis Confluence", url: "https://docs.getoutline.com/s/guide/doc/confluence-importer-UGCiYLYgBd" },
    { label: "Outline, dépôt GitHub", url: "https://github.com/outline/outline" },
    { label: "BookStack, site officiel", url: "https://www.bookstackapp.com/" },
  ],
};
