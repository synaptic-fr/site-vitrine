import type { Faq } from "@/lib/seo";

export const SHOTS = [
  { id: "chat", axo: "/axo/22-montre.png", label: "Préparer un comité", src: "/shots/chat.jpg", alt: "Écran Chat : le CEO prépare un ordre du jour, passe la main au Product Owner, et le panneau de droite liste les quatre notes utilisées avec le coût du tour.", title: "Chaque réponse montre ses sources.", text: "Le CEO rédige, puis passe la main au Product Owner. À droite, les notes utilisées, leur statut et ce que le tour a coûté." },
  { id: "graphe", axo: "/axo/06-reflechit.png", label: "Retrouver qui sait", src: "/shots/graphe.jpg", alt: "Écran Graphe : le graphe des documents de la mission, avec la fiche du nœud Reprise de données et les notes reliées à leurs auteurs.", title: "Le savoir de l’équipe, d’un coup d’œil.", text: "Chaque document est un point, chaque lien une notion partagée. Un clic sur un nœud montre les notes reliées et qui les a écrites." },
  { id: "notes", axo: "/axo/23-termine.png", label: "Valider une note", src: "/shots/notes.jpg", alt: "Écran Notes : une note de mission marquée à relire, avec qui l’a validée, quand, et son empreinte qui ne correspond plus.", title: "Une note validée le reste tant qu’elle ne change pas.", text: "Si le contenu bouge après validation, la note repasse « à relire » et la recherche la traite comme telle." },
];

export const SECTORS = [
  { id: "esn", label: "ESN", ask: "une réponse à appel d’offres", tasks: ["Reçoit l’appel d’offres et répartit le travail.", "Retrouve dans le graphe les missions proches et leurs références.", "Rédige la réponse technique à partir des dossiers d’architecture.", "Met la proposition au format de votre charte.", "Résume l’offre en une page pour le client."] },
  { id: "conseil", label: "Cabinet de conseil", ask: "une note de synthèse pour un client", tasks: ["Cadre la question du client.", "Rassemble les livrables des missions passées sur le même sujet.", "Construit l’analyse et les tableaux à partir des sources.", "Monte la note de synthèse.", "Rédige le message d’envoi."] },
  { id: "juridique", label: "Juridique", ask: "un projet de clause", tasks: ["Reçoit la question et fixe le périmètre.", "Retrouve les contrats et notes internes qui s’y rapportent.", "Rédige le projet de clause en citant ses sources.", "Met le document au gabarit du cabinet.", "Liste les points à faire valider par un juriste."] },
  { id: "recherche", label: "Recherche et formation", ask: "un support de formation", tasks: ["Reçoit la demande et fixe le public visé.", "Rassemble articles et supports existants.", "Rédige le contenu, références comprises.", "Met le support en page.", "Écrit la présentation pour les participants."] },
];

export const ROLES = [["CEO", "#CC7C5E"], ["Product Owner", "#507A95"], ["Developer", "#4D9B8B"], ["Designer", "#8D62AE"], ["Marketer", "#D19B31"]] as const;

export const GOUVERNANCE = [
  ["Sur vos postes", "Les fichiers, l'index vectoriel et le graphe. Rien n'est hébergé chez nous."],
  ["Ce qui sort", "Les extraits d'une demande, vers le fournisseur choisi, avec votre clé."],
  ["La clé", "Dans le trousseau du système. Jamais dans un fichier ni dans un journal."],
] as const;

export const CONTEXTE = [
  ["REX migration CRM.docx", "p. 4"],
  ["Compte rendu comité 03.md", "§ 2"],
  ["Plan de reprise v2.pdf", "p. 11"],
] as const;

export const V1 = [
  "Vos documents dans un vault local, avec un éditeur Markdown.",
  "L'import des PDF et des Docx, découpés et indexés sur votre poste.",
  "Le graphe de vos documents, en 2D et en 3D.",
  "Cinq agents qui se passent la main, réponses affichées au fil de l'eau.",
  "Pour chaque réponse : les extraits utilisés, les tokens et le coût.",
  "Votre propre clé IA, rangée dans le trousseau du système.",
];

export const HOME_FAQ: Faq[] = [
  { q: "Nos documents sortent-ils de l'entreprise ?", a: "Non. Le vault, l'index et le graphe vivent sur vos postes. Pour une question, seuls les extraits utiles partent chez le fournisseur IA que vous avez choisi. La réponse affiche lesquels." },
  { q: "Qui tient la clé, et qui paie ?", a: "Vous. Synaptic utilise votre propre clé API, rangée dans le trousseau du système. Chaque demande affiche ses tokens et son coût, sans marge cachée." },
  { q: "Peut-on vérifier ce que répond l'IA ?", a: "Oui. Chaque réponse cite les passages qu'elle a utilisés, avec un score de confiance. Un clic ouvre le document source." },
  { q: "Faut-il changer nos outils ?", a: "Non. Synaptic lit vos PDF et vos Docx tels quels. Les notes restent en Markdown, lisibles par n'importe quel éditeur de texte." },
  { q: "Et quand un expert quitte l'équipe ?", a: "Ses comptes rendus, notes de mission et retours d'expérience restent dans le graphe, reliés au reste. Ceux qui arrivent l'interrogent au lieu de fouiller dix dossiers." },
];
