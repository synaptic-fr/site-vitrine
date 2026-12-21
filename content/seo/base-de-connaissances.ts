import type { SeoPage } from "./types";

export const baseDeConnaissances: SeoPage = {
  slug: "base-de-connaissances",
  label: "Base de connaissances IA",
  title: "Base de connaissances IA, faite de vos documents",
  description:
    "Base de connaissances IA : Synaptic relie vos PDF, Docx et notes Markdown dans un graphe, et des agents y répondent en citant leurs sources.",
  h1: "Une base de connaissances IA qui se construit avec vos documents",
  lead: "Synaptic transforme vos PDF, vos Docx et vos notes en une base de connaissances interrogeable. Les documents qui parlent de la même chose sont reliés dans un graphe, et des agents IA y répondent en citant leurs sources.",
  updatedAt: "2026-12-11",
  sections: [
    {
      id: "etapes",
      h2: "De vos dossiers à une base interrogeable",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "**Importez.** Glissez vos PDF et vos Docx. Ils sont découpés et indexés sur votre poste.",
              "**Écrivez.** Prenez vos notes dans l'éditeur Markdown, au même endroit que vos documents.",
              "**Reliez.** Le graphe montre ce qui se rapproche, d'un projet à l'autre, en 2D ou en 3D.",
              "**Interrogez.** Posez une question ; la réponse cite les passages utilisés.",
            ],
          },
        },
      ],
    },
    {
      id: "notes",
      h2: "Un logiciel de prise de notes, et plus",
      body: [
        "Vos notes sont des fichiers Markdown dans un dossier à vous. Vous pouvez les ouvrir avec n'importe quel éditeur de texte, et partir quand vous voulez.",
        "Ce qui change, c'est le graphe et les agents : une note n'est plus perdue dans un dossier, elle est reliée à ce qui parle du même sujet.",
      ],
    },
    {
      id: "second",
      h2: "Un second cerveau pour l'équipe",
      body: [
        "Le second cerveau est souvent un outil personnel. Synaptic l'applique au savoir d'une équipe : comptes rendus, retours d'expérience, notes de mission. Quand un expert part, ses documents restent reliés au reste.",
      ],
    },
  ],
  faq: [
    { q: "Quels formats sont pris en charge ?", a: "PDF, Docx et Markdown dans la première version." },
    {
      q: "Faut-il réorganiser nos dossiers ?",
      a: "Non. Synaptic lit vos documents tels quels ; le graphe se construit à partir de leur contenu.",
    },
    {
      q: "Peut-on récupérer ses notes ?",
      a: "Oui. Ce sont des fichiers Markdown sur votre poste. Ils restent lisibles sans Synaptic.",
    },
  ],
};
