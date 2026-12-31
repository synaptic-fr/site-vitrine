import type { Article } from "./types";

export const obsidianEnEquipe: Article = {
  slug: "obsidian-en-equipe",
  keyword: "Obsidian en équipe",
  label: "Obsidian en équipe",
  title: "Obsidian en équipe : ce qui marche, ce qui bloque",
  description:
    "Obsidian en équipe : partager un coffre à plusieurs, éviter les conflits, contourner l'absence de droits par dossier, et les conventions à écrire avant.",
  h1: "Obsidian en équipe : jusqu'où cela fonctionne",
  lead: "Oui, on peut partager un coffre Obsidian au travail, et cela fonctionne bien à deux ou cinq personnes qui écrivent chacune dans leurs notes. Deux limites arrêtent vite les équipes plus larges : tout le monde a les mêmes droits sur tout le coffre, et deux personnes ne peuvent pas écrire ensemble en direct dans une note. Obsidian Sync fixe aussi un maximum de 20 collaborateurs par coffre.",
  publishedAt: "2027-02-10",
  updatedAt: "2027-02-10",
  checkedAt: "2026-12-31",
  page: "logiciel-prise-de-notes",
  sections: [
    {
      id: "lundi",
      h2: "Lundi, 9 h 12 : deux personnes dans la même note",
      body: [
        "Inès et Marc, deux personnages inventés, ouvrent la note « Point hebdo ». Inès corrige une date. Marc, dans le train et sans réseau, réécrit le même paragraphe. Quand il retrouve une connexion, les deux versions doivent se rejoindre.",
        "Avec Obsidian Sync, le réglage par défaut fusionne les changements dans un seul fichier. Aucun texte n'est jeté, mais le paragraphe peut contenir des doublons ou une mise en forme abîmée. L'autre réglage crée un fichier de conflit à côté de la note : à vous de comparer. Il se choisit sur chaque appareil, donc dix postes peuvent se comporter de deux façons différentes.",
        "Pour les tableaux blancs (canvas) et les autres fichiers, il n'y a pas de fusion. La dernière version enregistrée remplace la précédente. Un schéma préparé à deux le même matin peut perdre le travail de l'un.",
      ],
    },
    {
      id: "limites",
      h2: "Les limites écrites dans la documentation",
      body: [
        {
          table: {
            head: ["Sujet", "Ce qui est possible avec Obsidian Sync", "Conséquence pour une équipe"],
            rows: [
              ["Droits", "Les mêmes pour tous ; seul le propriétaire invite", "Un stagiaire peut modifier ou supprimer toute note"],
              ["Écriture à plusieurs", "Pas d'édition en direct dans un même fichier", "Une note, un rédacteur à la fois"],
              ["Nombre", "20 personnes par coffre partagé", "Plafond net, à prévoir avant de grandir"],
              ["Abonnement", "Chaque collaborateur doit avoir Sync", "À partir de 4 $ par personne et par mois, en annuel"],
              ["Historique", "Un mois avec Standard, douze avec Plus", "Une suppression découverte tard peut être définitive"],
              ["Pièces jointes", "5 Mo par fichier avec Standard, 200 Mo avec Plus", "Les gros PDF restent ailleurs"],
            ],
          },
        },
        "L'application elle-même est gratuite, y compris pour un usage professionnel. Pour cinq personnes, Sync Standard revient à 5 × 4 × 12 = 240 $ par an.",
        "Drive, Git ou un serveur personnel sont d'autres façons de partager les fichiers, avec d'autres pièges. Nous les comparons dans [Obsidian et la synchronisation](/blog/obsidian-synchronisation).",
      ],
    },
    {
      id: "coffres",
      h2: "Sans droits par dossier, séparez les coffres",
      body: [
        "La question à se poser avant de créer quoi que ce soit : qui n'a pas le droit de voir quoi ? Comme un coffre partagé s'ouvre en entier, la frontière passe entre les coffres, jamais à l'intérieur.",
        {
          list: {
            items: [
              "**Un coffre commun** pour les méthodes, les modèles et le vocabulaire. Tout le monde peut le lire.",
              "**Un coffre par client sensible**, partagé avec les seules personnes de la mission.",
              "**Un coffre personnel** par personne, pour les brouillons. On y écrit librement, puis on recopie ce qui mérite d'être partagé.",
            ],
          },
        },
        "Ce découpage a un prix. Les liens entre notes et la vue graphique s'arrêtent aux bords du coffre. Sync Standard ne comprend qu'un coffre synchronisé ; rejoindre celui d'un collègue n'entre pas dans ce compte. Et quand quelqu'un quitte une mission, retirez-le du partage en sachant que les fichiers déjà copiés sur son poste y restent.",
        "Les ressources humaines, la paie et les litiges n'ont rien à faire dans ce système. Gardez-les dans un outil qui gère des droits par personne et un journal des accès.",
      ],
    },
    {
      id: "conventions",
      h2: "La note « À lire d'abord », prête à copier",
      body: [
        "Placez-la à la racine du coffre commun. Elle tient en huit lignes, et chacune évite un problème précis.",
        {
          list: {
            ordered: true,
            items: [
              "Chaque note a un responsable, écrit en haut dans la propriété « responsable ».",
              "Pour modifier la note d'un autre, on lui écrit, ou on ajoute une ligne datée à la fin.",
              "Les notes de réunion ont un seul rédacteur, désigné au début de la réunion.",
              "Un fichier par sujet. Le titre est une phrase courte, sans date, sauf pour les réunions.",
              "Trois statuts seulement : brouillon, à relire, validé.",
              "Rien ne se supprime. On déplace vers le dossier « Archives ».",
              "Pas de mot de passe, pas de données de santé, pas de salaire.",
              "Une extension s'ajoute au coffre commun après accord de la personne qui l'administre.",
            ],
          },
        },
        "La dernière ligne surprend souvent. Une extension communautaire peut lire tout le coffre, et ses réglages peuvent se synchroniser avec le reste. L'article sur [Obsidian et l'IA](/blog/obsidian-ai) montre ce que cela change pour vos notes.",
      ],
    },
    {
      id: "roles",
      h2: "Qui fait quoi dans l'équipe",
      body: [
        "Désignez un propriétaire du coffre, et un remplaçant qui sait comment reprendre la main. Si le coffre est chiffré de bout en bout, le mot de passe de chiffrement doit être rangé dans le gestionnaire de mots de passe de l'entreprise, pas dans la tête d'une seule personne.",
        "Donnez ensuite à quelqu'un une demi-heure par semaine pour regarder les notes « à relire », les fichiers de conflit et les doublons. Sans ce rôle, le coffre grossit et chacun retourne à ses notes privées. Prévoyez aussi une sauvegarde séparée : une synchronisation recopie fidèlement une erreur sur tous les postes.",
      ],
    },
    {
      id: "changer",
      h2: "Les signes qu'il faut passer à autre chose",
      body: [
        {
          table: {
            head: ["Signe", "Type d'outil à regarder"],
            rows: [
              ["Vous créez un coffre par personne pour cacher des notes", "Un wiki avec des droits par page"],
              ["Vous écrivez souvent à trois dans le même document", "Un éditeur en ligne partagé"],
              ["Des collègues refusent le Markdown", "Un outil proche d'un traitement de texte"],
              ["Vous ne savez plus dans quel coffre chercher", "Une recherche commune sur tous les documents"],
            ],
          },
        },
        "Le départ est facile : les notes sont des fichiers Markdown sur vos disques. Notre page [logiciel de prise de notes](/logiciel-prise-de-notes) compare les grandes familles.",
        "Synaptic, encore en préparation, s'intéresse au dernier signe, avec des notes en Markdown et un graphe des documents de l'équipe. Sa première version ne gérera pas non plus de droits d'accès par personne : pour ce besoin précis, un wiki reste le bon choix.",
      ],
    },
  ],
  faq: [
    { q: "Obsidian est-il gratuit pour une entreprise ?", a: "Oui. L'éditeur autorise l'usage commercial gratuit. La licence commerciale, à 50 $ par personne et par an, est un soutien facultatif. Sync et Publish sont des services payants à part." },
    { q: "Peut-on écrire à plusieurs en même temps dans Obsidian ?", a: "Pas dans le même fichier avec Obsidian Sync. Chacun modifie sa copie, et les changements apparaissent chez les autres après la synchronisation." },
    { q: "Peut-on donner un accès en lecture seule ?", a: "Non avec un coffre partagé par Sync : tous les collaborateurs ont les mêmes droits que le propriétaire, sauf celui d'inviter. Pour une lecture seule, il faut publier les notes ou utiliser un autre outil." },
    { q: "Combien de personnes peuvent partager un coffre ?", a: "Vingt au maximum avec Obsidian Sync. En pratique, l'absence de droits et d'écriture en direct se fait sentir bien avant." },
  ],
  sources: [
    { label: "Aide Obsidian, collaborer sur un coffre partagé", url: "https://obsidian.md/help/sync/collaborate" },
    { label: "Aide Obsidian, résolution des conflits", url: "https://obsidian.md/help/sync/troubleshoot" },
    { label: "Aide Obsidian, offres et limites de stockage", url: "https://obsidian.md/help/sync/plans" },
    { label: "Obsidian, prix", url: "https://obsidian.md/pricing" },
    { label: "Obsidian, licence", url: "https://obsidian.md/license" },
  ],
};
