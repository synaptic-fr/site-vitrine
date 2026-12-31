import type { Article } from "./types";

export const methodePara: Article = {
  slug: "methode-para",
  keyword: "méthode PARA",
  label: "Méthode PARA",
  title: "Méthode PARA en équipe : l'adapter à vos clients",
  description:
    "Méthode PARA : projets, domaines, ressources et archives appliqués à des dossiers de travail. Exemple pour une équipe avec plusieurs clients, et cas limites.",
  h1: "Méthode PARA : ranger ses notes par usage",
  lead: "La méthode PARA range tout dans quatre dossiers : projets, domaines, ressources, archives. On classe selon l'usage que l'on a du document aujourd'hui, et non selon son sujet. Elle marche très bien pour une personne. Dans une équipe qui a plusieurs clients, il faut la modifier sur deux points : la place du client et le partage.",
  publishedAt: "2027-02-07",
  updatedAt: "2027-02-07",
  checkedAt: "2026-12-31",
  page: "second-cerveau",
  sections: [
    {
      id: "quatre",
      h2: "Les quatre dossiers, avec des exemples de bureau",
      body: [
        "Tiago Forte, qui a créé la méthode, distingue les catégories par leur durée de vie. Un projet a un but et une fin. Un domaine demande une attention permanente.",
        {
          table: {
            head: ["Dossier", "Ce qu'on y met", "Exemple dans un cabinet"],
            rows: [
              ["Projets", "Un travail en cours, avec un résultat attendu", "Audit Novalia, à rendre le 30 avril"],
              ["Domaines", "Une responsabilité sans date de fin", "Recrutement, comptabilité, relation avec Novalia"],
              ["Ressources", "Un sujet utile, sans échéance", "Réglementation bancaire, modèles de présentation"],
              ["Archives", "Tout ce qui n'est plus actif", "Audit Novalia, une fois rendu"],
            ],
          },
        },
        "L'erreur la plus fréquente consiste à prendre un domaine pour un projet. Forte raconte que des dirigeants lui montrent une liste de projets où aucun ne peut se terminer, comme « recrutement ». Le test tient en une question : pourrez-vous un jour cocher la case ? « Recrutement » non, « recruter une analyste avant juin » oui.",
      ],
    },
    {
      id: "document",
      h2: "Un même document, quatre places dans sa vie",
      body: [
        "Suivons une grille d'entretien. En février, vous l'écrivez pour l'audit Novalia : elle va dans le projet. En mai, l'audit est rendu, et tout le dossier part aux archives. En juin, un collègue la redemande : elle est utile ailleurs, vous en déposez une version nettoyée dans les ressources, sous « Trames d'entretien ». En septembre, une nouvelle mission commence, et une copie revient dans un projet.",
        "Ce trajet montre l'intérêt de la méthode : le document se rapproche quand on en a besoin et s'éloigne ensuite. Il montre aussi son point faible, la copie. En septembre, la grille existe à trois endroits. Décidez que la version des ressources fait foi, et notez son origine en haut des autres.",
      ],
    },
    {
      id: "clients",
      h2: "Où mettre le client ?",
      body: [
        "PARA ne prévoit pas de niveau « client », et c'est là que les équipes de conseil hésitent. Trois possibilités :",
        {
          table: {
            head: ["Choix", "Avantage", "Problème"],
            rows: [
              ["Un dossier par client, avec PARA à l'intérieur", "Les droits se règlent client par client", "Les ressources communes se dispersent"],
              ["PARA au premier niveau, le client dans le nom du projet", "Simple, tout le travail en cours se voit d'un coup d'œil", "Les droits se règlent projet par projet"],
              ["Le client dans les domaines, ses missions dans les projets", "Fidèle à la méthode", "Deux endroits à ouvrir pour un même client"],
            ],
          },
        },
        "Nous prendrions la deuxième solution pour une équipe de moins de dix personnes où chacun peut tout voir. Dès que certains clients exigent un accès limité, la première s'impose, car la confidentialité passe avant l'élégance du rangement.",
        "Cela donne, pour la deuxième solution : « 1_Projets / Novalia_audit_2027-04 », « 1_Projets / Kerval_formation_2027-03 », « 2_Domaines / Recrutement », « 3_Ressources / Trames_entretien », « 4_Archives / 2026 ». Les noms de clients sont inventés. La date de fin dans le nom du projet rappelle qu'il en a une.",
      ],
    },
    {
      id: "partage",
      h2: "Ce qui se partage, et quand",
      body: [
        "On pourrait croire qu'il faut un seul PARA pour toute l'équipe. Forte recommande l'inverse : chacun garde ses notes dans ses propres dossiers, et un projet passe dans l'espace commun quand plusieurs personnes y travaillent. Rendre une note compréhensible pour les autres prend du temps, autant le réserver à ce qui servira.",
        "Il conseille aussi d'écrire les règles de l'équipe sur une page et de nommer une personne qui veille dessus. Voici ce que nous y mettrions :",
        {
          list: {
            ordered: true,
            items: [
              "Un projet a une date de fin et un responsable. Sinon, c'est un domaine.",
              "Un projet devient commun dès qu'une deuxième personne y contribue.",
              "Celui qui rend le livrable déplace le dossier aux archives dans la semaine.",
              "Avant d'archiver, on sort ce qui resservira : une trame, une fiche, une liste de contacts utiles.",
              "Les contrats, la paie et les documents signés ne suivent pas PARA. Ils ont leur propre classement.",
            ],
          },
        },
        "La cinquième règle évite un accident. Un contrat que l'on doit garder plusieurs années ne se range pas selon qu'il est « actif » ou non. Pour ces pièces, un [plan de classement](/blog/plan-de-classement) stable convient mieux, avec les [durées de conservation](/blog/duree-de-conservation-des-documents).",
      ],
    },
    {
      id: "coince",
      h2: "Quatre cas où la méthode coince",
      body: [
        {
          list: {
            items: [
              "**Le projet sans fin.** Une maintenance de trois ans reste dans les projets et finit par contenir tout. Coupez-la en lots annuels, ou traitez-la comme un domaine.",
              "**Le dossier « Ressources » qui déborde.** On y range tout ce qui semble intéressant. Fixez une règle d'entrée : je peux citer le travail qui s'en servira.",
              "**Les archives que personne n'ouvre.** Le savoir du cabinet s'y trouve, trié par année, donc introuvable par sujet.",
              "**Deux personnes, deux classements.** Le même document est une ressource pour l'une et un domaine pour l'autre. Dans l'espace commun, une seule personne tranche.",
            ],
          },
        },
        "Le troisième cas est le plus coûteux pour une équipe de conseil. Un rangement par usage facilite le travail en cours et cache le passé. Il faut donc une bonne recherche en complément, ou une fiche de synthèse sortie du dossier avant l'archivage.",
      ],
    },
    {
      id: "vendredi",
      h2: "Commencer un vendredi après-midi",
      body: [
        "Ne triez pas dix ans de fichiers. Créez les quatre dossiers et déplacez tout l'existant dans « Archives / Avant 2027 ». Recréez ensuite seulement vos projets en cours, en y ramenant les documents dont vous avez besoin. Ce qui n'a pas été ramené au bout de trois mois était bien à sa place.",
        "Avant de déplacer un espace partagé, prévenez les autres et vérifiez les liens et les raccourcis : un dossier qui change de place peut casser les deux.",
        "PARA est une façon de tenir un [second cerveau](/second-cerveau), ces notes que l'on garde pour les retrouver plus tard. Synaptic, l'application que nous préparons, aborde la question des archives par un autre côté : relier les documents par leurs notions communes, quel que soit le dossier. Elle n'est pas encore disponible.",
      ],
    },
  ],
  faq: [
    { q: "Que signifie PARA ?", a: "Projects, Areas, Resources, Archives. En français : projets, domaines de responsabilité, ressources et archives." },
    { q: "Quelle différence entre un domaine et une ressource ?", a: "Vous êtes responsable d'un domaine : si vous l'abandonnez, quelque chose se dégrade. Une ressource vous intéresse ou vous sert, sans obligation." },
    { q: "PARA fonctionne-t-il avec Notion, Obsidian ou Google Drive ?", a: "Oui. La méthode ne dépend pas d'un outil, puisqu'elle repose sur quatre dossiers. Utilisez les mêmes noms partout pour passer de l'un à l'autre sans réfléchir." },
    { q: "Combien de sous-dossiers faut-il ?", a: "Le moins possible : un dossier par projet, par domaine ou par sujet, puis les fichiers. Si vous créez un troisième niveau, vérifiez d'abord que le projet n'en cache pas deux." },
  ],
  sources: [
    { label: "Forte Labs, la méthode PARA par son auteur", url: "https://fortelabs.com/blog/para/" },
    { label: "Forte Labs, utiliser PARA dans une organisation", url: "https://fortelabs.com/blog/team-knowledge-management-how-to-use-para-in-your-organization" },
  ],
};
