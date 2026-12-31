import type { Article } from "./types";

export const obsidianAi: Article = {
  slug: "obsidian-ai",
  keyword: "Obsidian AI",
  label: "Obsidian AI : quelle extension",
  title: "Obsidian AI : 3 extensions comparées",
  description:
    "Obsidian AI : Copilot, Smart Connections ou Local GPT ? Ce que fait chaque extension, ce qu'elle lit dans votre coffre et où partent vos notes.",
  h1: "Obsidian AI : quelles extensions choisir, et où vont vos notes",
  lead: "Pour retrouver des notes proches sans rien envoyer en ligne, installez Smart Connections. Pour discuter avec votre coffre ou lui faire modifier des notes, prenez Copilot. Pour corriger ou résumer un passage avec un modèle installé sur votre poste, Local GPT suffit. Les trois sont des extensions de la communauté, non éditées par Obsidian.",
  publishedAt: "2027-01-08",
  updatedAt: "2027-01-08",
  checkedAt: "2026-12-31",
  page: "second-cerveau",
  sections: [
    {
      id: "trajet",
      h2: "Le trajet de vos notes, extension par extension",
      body: [
        {
          table: {
            head: ["Extension", "Ce qu'elle fait", "Où vont les notes", "Licence"],
            rows: [
              ["Smart Connections", "Affiche les notes proches de celle que vous écrivez, et cherche par le sens", "Elles restent sur l'appareil : le modèle de recherche est fourni avec l'extension", "Code consultable, options Pro payantes"],
              ["Copilot", "Discute avec le coffre, crée et modifie des notes, garde un contexte par projet", "Vers le modèle que vous choisissez : le vôtre, un modèle local, ou ceux de l'éditeur", "AGPL-3.0, offre payante en option"],
              ["Local GPT", "Agit sur le texte sélectionné : résumer, corriger, continuer, lister les actions", "Vers le fournisseur configuré, par exemple Ollama sur votre poste", "MIT"],
            ],
          },
        },
        "Aucune des trois n'est « locale » ou « en ligne » par nature, sauf Smart Connections dans son réglage d'origine. Pour les deux autres, tout dépend du modèle que vous branchez.",
      ],
    },
    {
      id: "smart-connections",
      h2: "Smart Connections, pour retrouver",
      body: [
        "L'extension calcule une empreinte de chaque note et affiche, dans un panneau, celles qui se ressemblent. Il n'y a ni clé d'API ni autre logiciel à installer. Une seconde vue permet de chercher par le sens dans tout le coffre.",
        "Elle ne rédige pas de réponse, et c'est ce qui la rend facile à adopter : vous voyez une liste de notes, vous décidez. Ses auteurs préviennent qu'une note contenant exactement les mots cherchés peut ne pas sortir. Gardez donc la recherche classique d'Obsidian pour un nom propre ou une référence.",
      ],
    },
    {
      id: "copilot",
      h2: "Copilot, pour discuter et déléguer",
      body: [
        "La version 4 fait travailler des agents dans Obsidian : OpenCode, Claude Code ou Codex. L'extension fonctionne sans abonnement Copilot si vous apportez votre propre accès, clé d'API, compte Claude ou ChatGPT, ou modèle local. Les agents demandent un ordinateur ; sur mobile, il reste une discussion simple.",
        {
          list: {
            items: [
              "Avec votre propre accès, les messages et les notes jointes vont chez votre fournisseur. L'éditeur de Copilot indique ne pas les recevoir.",
              "Avec les modèles hébergés de l'offre payante, la requête passe par ses serveurs. Il annonce un traitement sans conservation ni entraînement.",
              "Avec les modèles gratuits d'OpenCode Zen, un avertissement s'affiche : ce fournisseur peut conserver les messages ou s'en servir pour l'entraînement. N'y mettez rien de professionnel.",
            ],
          },
        },
        "Si vous utilisez déjà Claude, l'article [relier Obsidian et Claude](/blog/obsidian-claude) décrit des méthodes qui se passent de cette extension.",
      ],
    },
    {
      id: "local-gpt",
      h2: "Local GPT, pour les petites retouches",
      body: [
        "Vous sélectionnez un paragraphe, vous choisissez une action, le résultat s'insère dessous ou remplace le texte. L'extension demande d'en installer une seconde, AI Providers, où l'on déclare le modèle.",
        "Elle peut aussi tenir compte des notes liées et de PDF. Pour des notes en français, sa documentation conseille le modèle bge-m3, plus lent mais plus précis que celui prévu pour l'anglais. Le choix du modèle de rédaction est traité dans [quel LLM local installer](/blog/llm-local).",
      ],
    },
    {
      id: "securite",
      h2: "Une extension peut lire plus que vos notes",
      body: [
        "Une extension d'Obsidian hérite des accès de l'application. D'après l'aide officielle, elle peut lire des fichiers de votre ordinateur, se connecter à internet et installer d'autres programmes. Obsidian analyse chaque version publiée, mais recommande un audit indépendant avant d'installer une extension sur des données sensibles.",
        "Pour un usage professionnel, voici une façon raisonnable de commencer :",
        {
          list: {
            ordered: true,
            items: [
              "Créez un coffre de test avec une copie de quelques notes sans enjeu.",
              "Installez une seule extension à la fois.",
              "Regardez dans ses réglages quel modèle est choisi, et s'il est en ligne.",
              "Sauvegardez avant d'autoriser l'écriture. Un agent qui renomme cent notes va vite.",
              "Excluez les dossiers clients tant que personne n'a validé l'usage.",
            ],
          },
        },
      ],
    },
    {
      id: "equipe",
      h2: "Et à plusieurs ?",
      body: [
        "Ces extensions sont pensées pour un coffre personnel. Chacun a ses réglages, sa clé et son modèle, et personne ne voit ce que les autres envoient. Pour des documents d'équipe, en PDF et en Docx autant qu'en notes, le besoin change. C'est celui que vise Synaptic, qui range aussi les notes en Markdown et n'est pas encore disponible (la liste d'attente est ouverte). La démarche est expliquée dans [second cerveau et IA](/second-cerveau).",
      ],
    },
  ],
  faq: [
    { q: "Quelle est la meilleure extension d'IA pour Obsidian ?", a: "Smart Connections pour retrouver des notes, Copilot pour discuter et faire modifier, Local GPT pour retoucher un passage. Commencez par la première : elle ne change pas vos fichiers et n'envoie rien par défaut." },
    { q: "Peut-on utiliser une IA gratuite dans Obsidian ?", a: "Oui. Smart Connections et Local GPT s'installent gratuitement, et Copilot marche sans abonnement avec un modèle local. Avec une clé d'API, c'est le fournisseur du modèle qui vous facture." },
    { q: "Obsidian AI fonctionne-t-il hors ligne ?", a: "Smart Connections, oui. Copilot et Local GPT aussi, s'ils sont reliés à un modèle installé sur votre poste. Avec un modèle en ligne, il faut une connexion à chaque demande." },
    { q: "Mes notes servent-elles à entraîner une IA ?", a: "Cela dépend du fournisseur du modèle, pas d'Obsidian. Lisez ses conditions, et méfiez-vous des modèles proposés gratuitement en ligne." },
  ],
  sources: [
    { label: "Copilot for Obsidian, dépôt GitHub", url: "https://github.com/logancyang/obsidian-copilot" },
    { label: "Smart Connections, dépôt GitHub", url: "https://github.com/brianpetro/obsidian-smart-connections" },
    { label: "Local GPT, dépôt GitHub", url: "https://github.com/pfrankov/obsidian-local-gpt" },
    { label: "Aide Obsidian, sécurité des extensions", url: "https://help.obsidian.md/plugin-security" },
  ],
};
