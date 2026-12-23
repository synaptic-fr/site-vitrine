import type { Article } from "./types";

export const obsidianClaude: Article = {
  slug: "obsidian-claude",
  keyword: "Obsidian et Claude",
  label: "Relier Obsidian et Claude",
  title: "Obsidian et Claude : 3 façons de les relier",
  description:
    "Relier Obsidian et Claude : ouvrir le coffre avec Claude Code, passer par un serveur MCP ou ajouter des skills. Installation, prix et précautions à prendre.",
  h1: "Obsidian et Claude : 3 façons de les faire travailler ensemble",
  lead: "Le plus simple est d'ouvrir le dossier de votre coffre Obsidian avec Claude Code : vos notes sont des fichiers Markdown, il sait donc les lire et les modifier. Pour passer par l'application Claude, il faut un serveur MCP. Dans les deux cas, sauvegardez d'abord.",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  checkedAt: "2026-12-23",
  page: "second-cerveau",
  sections: [
    {
      id: "comparatif",
      h2: "Quelle méthode choisir",
      body: [
        {
          table: {
            head: ["Méthode", "Pour qui", "Obsidian doit être ouvert"],
            rows: [
              ["Claude Code dans le dossier", "Ranger, relier et modifier beaucoup de notes", "Non"],
              ["Serveur MCP", "Interroger ses notes depuis l'application Claude", "Oui"],
              ["Skills Obsidian", "Compléter Claude Code, pour qu'il respecte la syntaxe d'Obsidian", "Non, sauf pour la ligne de commande"],
            ],
          },
        },
        "Côté prix, Claude Code n'est pas compris dans l'offre gratuite de Claude. L'offre Pro, affichée à 20 $ par mois en facturation mensuelle, l'inclut.",
      ],
    },
    {
      id: "claude-code",
      h2: "1. Ouvrir le coffre avec Claude Code",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Installez Claude Code depuis sa documentation officielle.",
              "Dans un terminal, placez-vous dans le dossier du coffre.",
              "Lancez la commande « claude ».",
              "Commencez par une demande sans risque : « Liste les notes qui parlent du projet X, sans rien modifier. »",
            ],
          },
        },
        "Un fichier CLAUDE.md à la racine du coffre décrit vos règles : où ranger une note, comment nommer un fichier, quels dossiers ne pas toucher. Claude Code le lit au démarrage.",
      ],
    },
    {
      id: "mcp",
      h2: "2. Passer par un serveur MCP",
      body: [
        "MCP est un protocole qui relie une IA à un logiciel. Pour Obsidian, la voie courante est l'extension communautaire Local REST API, sous licence MIT. Elle ouvre un accès au coffre sur votre machine, protégé par une clé, et embarque son propre serveur MCP.",
        {
          list: {
            ordered: true,
            items: [
              "Installez l'extension Local REST API dans Obsidian et activez-la.",
              "Copiez la clé affichée dans ses réglages.",
              "Ajoutez le serveur à Claude en suivant la page du projet. Elle donne la commande pour Claude Code et la marche à suivre pour l'application de bureau.",
            ],
          },
        },
        "Cette clé donne accès à vos notes : ne la rangez pas dans une note synchronisée et ne la partagez pas. L'extension n'est pas éditée par Obsidian.",
      ],
    },
    {
      id: "skills",
      h2: "3. Ajouter les skills Obsidian",
      body: [
        "L'équipe d'Obsidian publie sur GitHub des skills, des fiches d'instructions pour agents. Elles couvrent le Markdown d'Obsidian, les Bases, les Canvas et la ligne de commande. Avec elles, Claude écrit des liens, des propriétés et des encadrés dans la bonne syntaxe. Elles s'installent dans Claude Code comme un plugin, sous licence MIT.",
      ],
    },
    {
      id: "precautions",
      h2: "Quatre précautions avant de commencer",
      body: [
        {
          list: {
            items: [
              "**Sauvegardez.** Une copie du coffre, ou un dépôt Git, permet de revenir en arrière.",
              "**Relisez chaque modification** au début, surtout les suppressions et les renommages.",
              "**Écartez le confidentiel.** Les notes que Claude lit sont envoyées à son fournisseur.",
              "**Commencez petit** : un dossier de test avant le coffre entier.",
            ],
          },
        },
        "Pour une équipe, il manque encore les droits, la relecture et le suivi des coûts. C'est le sujet de notre page [second cerveau](/second-cerveau).",
      ],
    },
  ],
  faq: [
    { q: "Peut-on utiliser Claude dans Obsidian gratuitement ?", a: "Obsidian est gratuit, mais Claude Code n'est pas inclus dans l'offre gratuite de Claude. Il faut un abonnement payant ou un compte facturé à l'usage." },
    { q: "Claude voit-il toutes mes notes ?", a: "Il lit les fichiers dont il a besoin dans le dossier que vous ouvrez. Ouvrez un sous-dossier si vous voulez limiter ce qu'il peut parcourir." },
    { q: "Faut-il savoir coder ?", a: "Non, mais il faut être prêt à ouvrir un terminal et à copier quelques commandes." },
    { q: "Qu'est-ce que le MCP d'Obsidian ?", a: "C'est un serveur qui expose vos notes à une IA par le protocole MCP. Il s'agit de projets communautaires, comme l'extension Local REST API." },
  ],
  sources: [
    { label: "Claude Code, documentation", url: "https://code.claude.com/docs/en/overview" },
    { label: "Claude, tarifs", url: "https://claude.com/pricing" },
    { label: "Skills Obsidian, dépôt GitHub", url: "https://github.com/obsidianmd/obsidian-skills" },
    { label: "Obsidian Local REST API, dépôt GitHub", url: "https://github.com/coddingtonbear/obsidian-local-rest-api" },
    { label: "Obsidian, ligne de commande", url: "https://obsidian.md/cli" },
  ],
};
