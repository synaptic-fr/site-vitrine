import type { Article } from "./types";

export const agentSharepoint: Article = {
  slug: "agent-sharepoint",
  keyword: "agent SharePoint",
  label: "Agent SharePoint et fichiers .agent",
  title: "Agent SharePoint : que faire avant avril 2027 ?",
  description:
    "Agent SharePoint : qui peut en créer un, les étapes dans Agent Builder et le choix à faire pour chaque ancien fichier .agent avant la fin de mars 2027.",
  h1: "Agent SharePoint : le créer et préparer la fin des fichiers .agent",
  lead: "Les agents enregistrés dans un fichier .agent fonctionnent jusqu'à la fin de mars 2027. Ensuite, ils ne répondront plus, d'après la page de Microsoft lue le 31 décembre 2026. Les agents SharePoint ne disparaissent pas pour autant : ils se créent désormais dans Microsoft Copilot Agent Builder. Il vous reste à trier les anciens, car rien n'est converti sans action de votre part.",
  publishedAt: "2027-02-16",
  updatedAt: "2027-02-16",
  checkedAt: "2026-12-31",
  page: "agents-ia",
  sections: [
    {
      id: "change",
      h2: "Ce qui s'arrête, ce qui continue",
      body: [
        {
          table: {
            head: ["Élément", "Jusqu'à fin mars 2027", "Ensuite"],
            rows: [
              ["Ancien agent, fichier .agent", "Répond dans SharePoint, Teams et l'application Copilot", "Affiche un message demandant la mise à niveau"],
              ["Nouvel agent", "Se crée dans Agent Builder depuis la mi-novembre 2026, sans fichier .agent", "Inchangé"],
              ["Agent principal d'un site", "Un ancien agent peut encore tenir ce rôle", "Seul Copilot reste disponible"],
              ["Agent Copilot Studio publié dans SharePoint", "Fonctionne", "À publier vers l'application Copilot, sans le reconstruire"],
            ],
          },
        },
        "Microsoft précise que seul le format de fichier est retiré. L'icône des agents dans la navigation SharePoint disparaîtra elle aussi après mars.",
      ],
    },
    {
      id: "conditions",
      h2: "Qui peut créer un agent ?",
      body: [
        "Deux conditions, selon l'aide de Microsoft. Il faut une licence Microsoft Copilot, ou appartenir à une organisation qui a activé la facturation à l'usage pour les agents dans SharePoint. Il faut aussi le droit de modifier le site.",
        "Pour les personnes sans licence, l'accès se règle par la facturation à l'usage, avec les groupes de sécurité rattachés à la règle de facturation. Demandez à votre administrateur qui figure dans ces groupes avant d'annoncer un agent à toute l'entreprise : une partie des collègues pourrait ne pas pouvoir l'ouvrir. Nous ne donnons pas de prix ici, faute d'un tarif lu sur une page officielle pour ce cas précis.",
      ],
    },
    {
      id: "creer",
      h2: "Créer un agent, étape par étape",
      body: [
        "Les noms de menus sont ceux de l'aide en anglais ; votre interface peut les traduire.",
        {
          list: {
            ordered: true,
            items: [
              "Ouvrez une bibliothèque de documents ou une liste. Dans la barre de commandes, choisissez « Copilot », puis « Create an agent ». Vous pouvez aussi sélectionner des fichiers et passer par le clic droit.",
              "Agent Builder s'ouvre dans SharePoint. Décrivez ce que l'agent doit faire, ou remplissez l'onglet « Configure » : nom, description, consignes.",
              "Dans « Knowledge », vérifiez les sources. Retirez les dossiers entiers ajoutés par facilité.",
              "Relisez les questions suggérées. Ce sont les premières que vos collègues essaieront.",
              "Cliquez sur « Preview » et posez une question dont vous connaissez la réponse.",
              "Cliquez sur « Create ». L'agent reste privé tant que vous ne le partagez pas.",
            ],
          },
        },
        "Partager l'agent ne donne pas accès à ses documents. Chacun reçoit des réponses limitées à ce qu'il a déjà le droit de lire. Deux collègues peuvent donc obtenir deux réponses différentes à la même question, et croire à une panne. Prévenez-les.",
      ],
    },
    {
      id: "trier",
      h2: "Que faire de chaque ancien agent ?",
      body: [
        "Microsoft propose quatre voies. Nous ajoutons une cinquième ligne, que la page suggère aussi : ne pas tout garder.",
        {
          table: {
            head: ["L'agent actuel", "La voie conseillée", "À savoir"],
            rows: [
              ["Répond sur le contenu du site où il se trouve", "Utiliser directement Copilot dans SharePoint", "Chaque utilisateur doit avoir une licence Copilot"],
              ["Exécute une tâche répétée sur le site", "Le convertir en compétence (skill)", "Réservé aux personnes licenciées, et utilisable seulement dans SharePoint"],
              ["Offre des réponses ou une analyse sur mesure, avec ses consignes", "Le mettre à niveau dans Agent Builder", "Le partage est à refaire"],
              ["Vient de Copilot Studio", "Le publier vers l'application Copilot", "Pas de reconstruction"],
              ["N'a ni usage récent, ni propriétaire", "L'archiver ou le supprimer", "Prévenir le site avant"],
            ],
          },
        },
        "Prenons une équipe de 80 personnes qui retrouve quatorze fichiers .agent. Six datent d'une démonstration, cinq répondent à des questions sur leur propre site, deux portent des consignes travaillées par les ressources humaines, un résume les comptes rendus chaque vendredi. Il reste deux mises à niveau et une conversion à faire, au lieu de quatorze.",
      ],
    },
    {
      id: "migrer",
      h2: "Mettre à niveau sans mauvaise surprise",
      body: [
        "L'opération tient en deux clics : ouvrir le fichier en modification, puis choisir « Upgrade to Microsoft 365 agent ». Les ennuis viennent de ce qui l'entoure.",
        {
          list: {
            items: [
              "**Les droits ne suivent pas.** Sauf si l'agent était partagé avec toute l'organisation, il redevient privé. Notez avant qui y avait accès.",
              "**Les groupes SharePoint ne sont pas acceptés** pour le nouveau partage. Il faut des personnes, des groupes Microsoft 365 ou des adresses e-mail.",
              "**L'historique d'usage est perdu.** Exportez les chiffres dont vous avez besoin avant de commencer.",
              "**Les pages sont à modifier.** L'agent mis à niveau s'affiche dans le composant « Agent Chat » d'une page, et ne peut plus devenir l'agent principal du site.",
              "**Dans Teams, tout ou rien.** Si une conversation contient plusieurs agents, mettez-les tous à niveau en même temps. Microsoft avertit qu'un seul agent converti rend les autres inutilisables. Il faut ensuite l'ajouter de nouveau à la conversation.",
            ],
          },
        },
        "Microsoft recommande de commencer par les agents utilisés seulement dans SharePoint et dans l'application Copilot, et de garder Teams pour la fin.",
      ],
    },
    {
      id: "calendrier",
      h2: "Un calendrier pour les six semaines restantes",
      body: [
        {
          table: {
            head: ["Période", "À faire"],
            rows: [
              ["Jusqu'au 26 février", "Recenser les fichiers .agent par la recherche, les rapports d'administration et le registre des agents"],
              ["Du 1er au 5 mars", "Attribuer un propriétaire et une voie à chacun ; supprimer les essais"],
              ["Du 8 au 19 mars", "Convertir, partager, modifier les pages"],
              ["Du 22 au 26 mars", "Traiter Teams, puis faire tester par un collègue sans droits particuliers"],
            ],
          },
        },
        "Dans OneDrive, chacun regarde de son côté : les anciens agents personnels sont rangés dans « Documents », dossier « Agents ».",
      ],
    },
    {
      id: "ailleurs",
      h2: "Et si vos documents ne sont pas tous dans SharePoint ?",
      body: [
        "Un agent SharePoint a du sens quand les documents y sont, bien rangés, avec des droits à jour. S'il répond mal, vérifiez d'abord que la [recherche SharePoint](/blog/recherche-sharepoint) trouve les bons fichiers : un agent placé sur un site en désordre répondra avec les mauvais documents.",
        "Pour des dossiers qui vivent sur des postes, il faut une autre approche. C'est celle de Synaptic, que nous préparons : une application de bureau où cinq agents répondent sur vos PDF, vos Docx et vos notes. Elle ne remplacera pas un agent dans Teams, et elle n'est pas disponible avant votre échéance de mars. Ses rôles et la liste d'attente sont sur la page [agents IA](/agents-ia).",
      ],
    },
  ],
  faq: [
    { q: "Les agents SharePoint vont-ils disparaître ?", a: "Non. Microsoft retire le format de fichier .agent après mars 2027. Les nouveaux agents, créés avec Agent Builder, continuent de s'appuyer sur les contenus de SharePoint et de OneDrive." },
    { q: "La conversion d'un fichier .agent est-elle automatique ?", a: "Non. Une personne qui peut modifier le fichier doit lancer la mise à niveau, puis refaire le partage et modifier les pages où l'agent apparaissait." },
    { q: "Un agent SharePoint peut-il révéler un document confidentiel ?", a: "Il répond avec les droits de la personne qui l'interroge. Le risque vient des droits mal réglés : un fichier ouvert à tous par erreur devient plus facile à trouver. Contrôlez les partages avant d'annoncer l'agent." },
    { q: "Faut-il une licence Copilot pour utiliser un agent SharePoint ?", a: "Une licence, ou la facturation à l'usage activée par votre organisation. Copilot dans SharePoint et les compétences sont, eux, réservés aux personnes qui ont une licence." },
  ],
  sources: [
    { label: "Microsoft Learn, mettre à niveau les agents dans SharePoint et OneDrive", url: "https://learn.microsoft.com/en-us/sharepoint/upgrade-sharepoint-agents" },
    { label: "Support Microsoft, créer un agent dans SharePoint", url: "https://support.microsoft.com/en-us/office/create-and-edit-an-agent-d16c6ca1-a8e3-4096-af49-67e1cfdddd42" },
    { label: "Microsoft Learn, gérer l'accès aux agents dans SharePoint", url: "https://learn.microsoft.com/en-us/sharepoint/manage-access-agents-in-sharepoint" },
  ],
};
