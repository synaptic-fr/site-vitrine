import type { SeoPage } from "./types";

export const gestionDesConnaissances: SeoPage = {
  slug: "gestion-des-connaissances",
  label: "Gestion des connaissances",
  title: "Gestion des connaissances en entreprise avec l'IA",
  description:
    "Gestion des connaissances en entreprise : capter, organiser, retrouver, partager. Synaptic relie vos documents en graphe et des agents IA y répondent.",
  h1: "Gestion des connaissances : capter, organiser, retrouver, partager",
  lead: "La gestion des connaissances (knowledge management) est la façon dont une entreprise capte, organise et partage ce que ses équipes savent. Un logiciel de gestion des connaissances comme Synaptic outille ces gestes sur vos propres documents.",
  updatedAt: "2026-12-21",
  sections: [
    {
      id: "cycle",
      h2: "Le cycle de la gestion des connaissances",
      body: [
        "Le savoir d'une entreprise se perd à chaque étape où personne n'a le temps de le ranger. Le cycle compte quatre étapes, et Synaptic en outille chacune.",
        {
          table: {
            head: ["Étape", "Le problème courant", "Ce que Synaptic outille"],
            rows: [
              ["Capter", "Le savoir reste dans les têtes et les e-mails", "Éditeur Markdown, import de PDF et de Docx"],
              ["Organiser", "Les dossiers ne reflètent plus l'activité", "Graphe 2D et 3D construit à partir du contenu"],
              ["Retrouver", "On ne sait pas où chercher", "Questions aux agents IA, réponses sourcées"],
              ["Partager", "Le savoir part avec ceux qui partent", "Documents reliés entre eux, en fichiers lisibles"],
            ],
          },
        },
      ],
    },
    {
      id: "outil",
      h2: "Ce que fait un logiciel de gestion des connaissances",
      body: [
        {
          list: {
            items: [
              "Il rassemble les documents au même endroit, quel que soit leur format.",
              "Il montre les liens entre eux, sans que personne ait à les tracer à la main.",
              "Il permet de poser une question et de remonter à la source de la réponse.",
              "Il laisse l'entreprise maîtriser où vivent ses données.",
            ],
          },
        },
        "Dans Synaptic, les fichiers, l'index et le graphe restent sur vos postes. Chaque réponse affiche ses extraits, son score de confiance, ses tokens et son coût.",
      ],
    },
    {
      id: "limites",
      h2: "Ce qu'il reste à votre charge",
      body: [
        "Un outil ne remplace pas l'habitude de documenter. Désignez ce qui mérite d'être noté, et par qui. Synaptic est en préparation pour Windows et macOS ; dans la première version, le modèle qui rédige est externe, avec votre clé API. La première version ne gère pas de droits d'accès par utilisateur : chaque note indique son propriétaire et qui l'a validée.",
      ],
    },
  ],
  faq: [
    {
      q: "Qu'est-ce que la gestion des connaissances ?",
      a: "C'est l'ensemble des pratiques qui permettent à une entreprise de capter, organiser, retrouver et partager le savoir de ses équipes.",
    },
    {
      q: "Qu'est-ce qu'un logiciel de gestion des connaissances ?",
      a: "C'est un outil qui rassemble les documents d'une organisation et permet de les retrouver. Synaptic y ajoute un graphe et des agents IA qui citent leurs sources.",
    },
    {
      q: "Quelle différence avec une base de connaissances ?",
      a: "La base de connaissances est le contenu ; la gestion des connaissances est la démarche pour l'alimenter et la faire vivre. Voir la page base de connaissances IA.",
    },
    {
      q: "Quels documents peut-on intégrer ?",
      a: "PDF, Docx et Markdown dans la première version, importés tels quels, sans réorganiser vos dossiers.",
    },
  ],
};
