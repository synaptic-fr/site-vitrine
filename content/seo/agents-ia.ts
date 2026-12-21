import type { SeoPage } from "./types";

export const agentsIa: SeoPage = {
  slug: "agents-ia",
  label: "Agents IA pour l'entreprise",
  title: "Agents IA pour l'entreprise, sur vos documents",
  description:
    "Agents IA pour l'entreprise : cinq rôles se passent le relais sur le graphe de vos documents, avec réponses sourcées, score de confiance, tokens et coût.",
  h1: "Agents IA pour l'entreprise, au travail sur vos documents",
  lead: "Un agent IA est un assistant qui prend une tâche en charge, cherche l'information et passe la main quand un autre rôle est plus utile. Dans Synaptic, cinq agents travaillent sur le graphe de vos documents.",
  updatedAt: "2026-12-11",
  sections: [
    {
      id: "roles",
      h2: "Cinq rôles, une demande",
      body: [
        "Chaque demande passe d'un rôle à l'autre selon ce qu'elle demande. Leurs consignes s'adaptent à votre secteur.",
        {
          table: {
            head: ["Rôle", "Ce qu'il prend en charge"],
            rows: [
              ["CEO", "Cadre la demande, arbitre, rédige les synthèses"],
              ["Product Owner", "Retrouve les décisions, les risques et les priorités"],
              ["Developer", "Répond sur la technique et la documentation"],
              ["Designer", "Travaille sur les parcours et les interfaces"],
              ["Marketer", "Prépare les messages et les contenus"],
            ],
          },
        },
      ],
    },
    {
      id: "confiance",
      h2: "Des réponses que vous pouvez vérifier",
      body: [
        {
          list: {
            items: [
              "La réponse s'affiche au fil de l'eau, rôle par rôle.",
              "Chaque réponse cite les extraits utilisés, avec un score de confiance.",
              "Un clic ouvre le document source.",
              "Les tokens et le coût de chaque tour sont affichés.",
            ],
          },
        },
      ],
    },
    {
      id: "assistant",
      h2: "Agent IA ou assistant IA ?",
      body: [
        "Un assistant IA répond à une question. Un agent IA se voit confier une tâche : il cherche, décide de l'étape suivante et peut passer la main. Synaptic combine les deux : vous posez une question, les agents s'organisent pour y répondre.",
      ],
    },
  ],
  faq: [
    {
      q: "Peut-on adapter les rôles à notre métier ?",
      a: "Oui. Les consignes des agents sont réglées par secteur ; la page d'accueil en montre des exemples.",
    },
    { q: "Les agents peuvent-ils modifier nos documents ?", a: "Ils rédigent dans le dossier de la mission. Pour rejoindre le socle commun, une note passe par un dossier « à relire » et attend la validation d'une personne de l'équipe." },
    { q: "Quel modèle utilisent-ils ?", a: "Celui du fournisseur que vous choisissez, avec votre propre clé API." },
  ],
};
