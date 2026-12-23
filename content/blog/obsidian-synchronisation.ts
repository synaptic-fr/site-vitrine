import type { Article } from "./types";

export const obsidianSynchronisation: Article = {
  slug: "obsidian-synchronisation",
  keyword: "synchronisation Obsidian",
  label: "Synchronisation Obsidian",
  title: "Synchronisation Obsidian : 6 méthodes",
  description:
    "Synchronisation Obsidian entre ordinateur et téléphone : Sync, iCloud, OneDrive, Google Drive, Syncthing ou Git. Prix, compatibilité et pièges à éviter.",
  h1: "Synchronisation Obsidian : quelle méthode selon vos appareils",
  lead: "Entre appareils Apple, iCloud suffit et ne demande pas d'abonnement Obsidian. Si vous mélangez Windows, Android et iPhone, Obsidian Sync est la seule méthode que l'éditeur recommande partout, à partir de 4 $ par mois. N'utilisez jamais deux méthodes sur le même coffre.",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  checkedAt: "2026-12-23",
  page: "logiciel-prise-de-notes",
  sections: [
    {
      id: "methodes",
      h2: "Les 6 méthodes selon vos appareils",
      body: [
        "Obsidian range vos notes dans un simple dossier. Synchroniser revient donc à copier ce dossier d'un appareil à l'autre. Voici ce que dit l'aide officielle.",
        {
          table: {
            head: ["Méthode", "Recommandée sur", "Attention"],
            rows: [
              ["Obsidian Sync", "Windows, macOS, Linux, iOS, Android", "Payant"],
              ["iCloud", "macOS, iPhone, iPad", "Risque de doublons ou de fichiers abîmés sous Windows"],
              ["OneDrive", "Windows, macOS", "Limité sur Android, non pris en charge sur iPhone"],
              ["Google Drive", "Windows, macOS, Android", "Pas de prise en charge officielle, ni d'iPhone"],
              ["Syncthing", "Windows, macOS, Linux", "L'application Android officielle n'est plus maintenue"],
              ["Git", "Windows, macOS, Linux", "Synchronisation manuelle, pour profils techniques"],
            ],
          },
        },
      ],
    },
    {
      id: "sync",
      h2: "Combien coûte Obsidian Sync",
      body: [
        {
          table: {
            head: ["", "Standard", "Plus"],
            rows: [
              ["Prix en facturation annuelle", "4 $ par mois", "8 $ par mois"],
              ["Prix en facturation mensuelle", "5 $ par mois", "10 $ par mois"],
              ["Coffres synchronisés", "1", "10"],
              ["Stockage", "1 Go", "10 Go, extensible à 100 Go"],
              ["Taille maximale d'un fichier", "5 Mo", "200 Mo"],
              ["Historique", "1 mois", "12 mois"],
            ],
          },
        },
        "Les deux offres chiffrent les notes de bout en bout et acceptent un nombre illimité d'appareils. L'historique et les pièces jointes comptent dans le stockage. Si vous gardez de gros PDF, la limite de 5 Mo par fichier de l'offre Standard sera vite gênante.",
      ],
    },
    {
      id: "pieges",
      h2: "Les pièges qui font perdre des notes",
      body: [
        {
          list: {
            items: [
              "**Deux services sur un même coffre.** Obsidian le déconseille clairement, par exemple Sync et iCloud ensemble.",
              "**Les fichiers « à la demande ».** Avec OneDrive, choisissez « Toujours conserver sur cet appareil » pour le dossier du coffre.",
              "**Deux appareils modifiés en même temps.** Laissez la synchronisation finir avant de changer d'écran.",
              "**Confondre synchronisation et sauvegarde.** Une suppression se synchronise aussi. Gardez une copie séparée.",
            ],
          },
        },
      ],
    },
    {
      id: "changer",
      h2: "Changer de méthode sans rien casser",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Copiez le dossier du coffre ailleurs, sur un disque externe par exemple.",
              "Arrêtez l'ancienne méthode sur tous les appareils.",
              "Placez une seule copie, la plus récente, dans le nouveau service.",
              "Vérifiez-la sur un deuxième appareil avant de supprimer les anciennes.",
            ],
          },
        },
      ],
    },
    {
      id: "equipe",
      h2: "Synchroniser un coffre à plusieurs",
      body: [
        "Obsidian Sync permet de partager un coffre. Cela convient à un petit groupe qui se fait confiance. Au-delà, la question n'est plus de copier des fichiers, mais de savoir qui valide une note et laquelle fait foi. Notre page sur les [logiciels de prise de notes en équipe](/logiciel-prise-de-notes) aborde ce point.",
      ],
    },
  ],
  faq: [
    { q: "Peut-on synchroniser Obsidian gratuitement ?", a: "Oui, avec iCloud, OneDrive, Google Drive, Syncthing ou Git, selon vos appareils et l'espace dont vous disposez déjà." },
    { q: "Comment synchroniser Obsidian entre un PC Windows et un iPhone ?", a: "Obsidian Sync est la méthode recommandée sur les deux. iCloud sous Windows peut créer des doublons ou abîmer des fichiers, selon l'aide officielle." },
    { q: "Obsidian Sync est-il chiffré ?", a: "Oui, de bout en bout, en AES-256." },
    { q: "Peut-on utiliser Dropbox avec Obsidian ?", a: "L'aide officielle ne le cite pas parmi les méthodes recommandées et indique qu'il n'est pas pris en charge sur iPhone." },
  ],
  sources: [
    { label: "Obsidian, synchroniser ses notes", url: "https://obsidian.md/help/sync-notes" },
    { label: "Obsidian Sync", url: "https://obsidian.md/sync" },
    { label: "Obsidian Sync, offres et limites", url: "https://obsidian.md/help/sync/plans" },
    { label: "Obsidian, tarifs", url: "https://obsidian.md/pricing" },
  ],
};
