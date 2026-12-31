import type { Article } from "./types";

export const agentIaLocal: Article = {
  slug: "agent-ia-local",
  keyword: "agent IA local",
  label: "Agent IA local : ce qui reste chez vous",
  title: "Agent IA local : ce qui reste sur votre machine",
  description:
    "Agent IA local : modèle, outils, index, fichiers. Ce qui peut tourner sur votre machine, ce qui sort sans prévenir, et un montage prudent pour essayer.",
  h1: "Agent IA local : ce qui tourne vraiment sur votre machine",
  lead: "Oui, un agent IA peut travailler sans rien envoyer à l'extérieur, à condition que le modèle, les outils et l'index soient tous sur votre machine. Une seule brique distante, comme une recherche web, suffit à faire sortir des données. Prévoyez aussi de la mémoire : un agent en demande bien plus qu'une simple discussion.",
  publishedAt: "2027-01-06",
  updatedAt: "2027-01-06",
  checkedAt: "2026-12-31",
  page: "ia-locale",
  sections: [
    {
      id: "briques",
      h2: "Brique par brique, ce qui peut rester local",
      body: [
        "Un agent est un modèle à qui l'on donne des outils et le droit d'enchaîner plusieurs étapes. Si la notion est nouvelle pour vous, lisez d'abord [ce qu'est un agent IA](/blog/qu-est-ce-qu-un-agent-ia).",
        {
          table: {
            head: ["Brique", "Local possible ?", "Le piège"],
            rows: [
              ["Modèle", "Oui, avec Ollama ou LM Studio", "Ollama propose aussi des modèles hébergés chez lui, lancés depuis le même logiciel"],
              ["Lecture de fichiers", "Oui", "Un agent qui peut lire tout le disque lira aussi ce que vous aviez oublié"],
              ["Index des documents", "Oui", "Le calcul de l'index peut être confié à un service en ligne par défaut"],
              ["Recherche web", "Non", "Les mots de la requête partent, et ils peuvent contenir un nom de client"],
              ["Messagerie, agenda, CRM", "Rarement", "Le connecteur appelle le service en ligne, même si le modèle est local"],
              ["Journal des actions", "Oui", "Il garde en clair ce que l'agent a lu"],
            ],
          },
        },
      ],
    },
    {
      id: "memoire",
      h2: "Le frein principal : la mémoire de travail",
      body: [
        "À chaque étape, l'agent relit ses consignes, la liste de ses outils et tout ce qu'il a déjà trouvé. Il remplit vite sa fenêtre de contexte, c'est-à-dire la quantité de texte que le modèle garde sous les yeux.",
        "Avec moins de 24 Go de mémoire graphique, Ollama règle la fenêtre par défaut à 4 000 tokens environ. Sa documentation conseille au moins 64 000 pour des agents. Avec une fenêtre trop courte, l'agent peut oublier le début de sa tâche et refaire une recherche déjà faite.",
        "La fenêtre s'agrandit dans les réglages, mais elle consomme alors plus de mémoire. Sur un portable de 16 Go, restez sur des tâches de deux ou trois étapes. L'article [quel PC pour une IA locale](/blog/pc-pour-ia-locale) donne des ordres de grandeur par taille de modèle.",
      ],
    },
    {
      id: "montage",
      h2: "Un premier montage prudent",
      body: [
        "L'objectif : un agent qui cherche dans un dossier de comptes rendus et liste les décisions, en lecture seule.",
        {
          list: {
            ordered: true,
            items: [
              "Installez Ollama et choisissez un modèle qui sait appeler des outils. Tous ne le font pas ; la documentation d'Ollama prend qwen3 en exemple.",
              "Coupez les fonctions en ligne avec le réglage « disable_ollama_cloud ». Vous perdez les modèles hébergés et la recherche web, ce qui est le but.",
              "Copiez vingt comptes rendus dans un dossier à part. L'agent ne verra que cette copie.",
              "Donnez-lui l'accès par un serveur MCP de fichiers. Celui du projet MCP n'ouvre que les dossiers indiqués au lancement, et son option « --read-only » retire tous les outils d'écriture.",
              "Augmentez la fenêtre de contexte autant que votre mémoire le permet.",
              "Débranchez le réseau et lancez la tâche. Si elle aboutit, aucune brique n'a besoin d'un service en ligne.",
            ],
          },
        },
        "Ce test a une limite : un logiciel peut marcher sans réseau et envoyer des statistiques quand la connexion revient. Refaites-le après chaque extension ajoutée, et contrôlez les connexions sortantes si vos documents l'exigent.",
      ],
    },
    {
      id: "securite",
      h2: "Local ne veut pas dire sans risque",
      body: [
        "Un agent local peut effacer un fichier aussi bien qu'un agent en ligne. Il peut aussi suivre une consigne cachée dans un document reçu. Gardez la lecture seule tant que vous n'avez pas relu une vingtaine de ses résultats, et demandez une validation avant chaque écriture.",
        "Pensez enfin au poste lui-même : chiffrez le disque, car un ordinateur volé donne accès aux fichiers comme au journal de l'agent.",
      ],
    },
    {
      id: "choix",
      h2: "Quand accepter une brique distante",
      body: [
        "Un petit modèle local suit mal une tâche à dix étapes. Un compromis consiste à garder les fichiers et l'index sur le poste, et à confier la rédaction à un modèle en ligne. Des extraits sortent alors, et il faut le dire à l'équipe.",
        "Synaptic, que nous préparons, est dans ce cas pour sa première version : ce n'est pas un agent entièrement local. Un modèle local est prévu plus tard. L'application n'est pas encore sortie, la liste d'attente est ouverte. La page [IA locale](/ia-locale) détaille ce qui reste sur le poste et ce qui part.",
      ],
    },
  ],
  faq: [
    { q: "Quel modèle choisir pour un agent IA local ?", a: "Un modèle qui sait appeler des outils et qui tient dans votre mémoire avec une grande fenêtre de contexte. À taille égale, préférez celui qui suit vos consignes sur cinq essais. Notre article sur les LLM locaux donne les tailles." },
    { q: "Un agent IA local est-il gratuit ?", a: "Les logiciels cités ici se téléchargent gratuitement et il n'y a pas de facture par requête. Restent la machine, l'électricité et le temps de réglage." },
    { q: "Peut-on faire tourner un agent IA local sans carte graphique ?", a: "Oui, pour une tâche courte avec un petit modèle. Chaque étape relit tout le contexte, donc l'attente s'allonge à mesure que l'agent avance." },
    { q: "Comment savoir si mon agent envoie des données ?", a: "Coupez le réseau et relancez la même tâche. Un échec signale une brique distante. Une réussite ne prouve pas que rien ne part quand la connexion est là : pour le savoir, demandez à votre informaticien de surveiller les connexions sortantes du poste." },
  ],
  sources: [
    { label: "Ollama, questions fréquentes", url: "https://docs.ollama.com/faq" },
    { label: "Ollama, longueur de contexte", url: "https://docs.ollama.com/context-length" },
    { label: "Ollama, appel d'outils", url: "https://docs.ollama.com/capabilities/tool-calling" },
    { label: "Serveur MCP de fichiers, dépôt GitHub", url: "https://github.com/modelcontextprotocol/servers/blob/main/src/filesystem/README.md" },
    { label: "LM Studio, fonctionnement hors ligne", url: "https://lmstudio.ai/docs/app/offline" },
  ],
};
