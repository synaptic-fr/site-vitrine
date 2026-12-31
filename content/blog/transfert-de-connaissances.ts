import type { Article } from "./types";

export const transfertDeConnaissances: Article = {
  slug: "transfert-de-connaissances",
  keyword: "transfert de connaissances",
  label: "Transfert de connaissances avant un départ",
  title: "Transfert de connaissances avant un départ",
  description:
    "Transfert de connaissances avant un départ : un plan semaine par semaine sur le préavis, douze questions à poser et un contrôle fait par le successeur.",
  h1: "Transfert de connaissances : préparer le départ d'un collaborateur",
  lead: "Commencez dès l'annonce du départ, et faites travailler le successeur plutôt que le partant. Celui qui s'en va montre, celui qui reste refait la tâche et écrit la procédure. Le dernier mois sert à vérifier. Si vous attendez la dernière semaine, vous récupérerez des fichiers et des mots de passe, mais pas les raisons.",
  publishedAt: "2027-01-20",
  updatedAt: "2027-01-20",
  checkedAt: "2026-12-31",
  page: "gestion-des-connaissances",
  sections: [
    {
      id: "temps",
      h2: "De combien de temps disposez-vous ?",
      body: [
        "La durée du préavis dépend de la convention collective et du contrat. Dans celle des bureaux d'études et sociétés de conseil, souvent appelée Syntec, un ingénieur ou un cadre qui démissionne a un préavis de trois mois. Pour les employés, techniciens et agents de maîtrise, il est d'un ou deux mois selon l'ancienneté et le coefficient. Les deux parties peuvent s'entendre sur une autre durée.",
        "Retirez les congés à solder et les jours passés chez un client. Sur trois mois théoriques, il reste parfois cinq semaines utiles. Faites ce calcul le premier jour, avec la personne.",
      ],
    },
    {
      id: "trier",
      h2: "Semaine 1 : choisir ce qui mérite d'être transmis",
      body: [
        "Tout transmettre est impossible. Demandez à la personne de lister ses activités sur une page, puis classez-les ensemble.",
        {
          table: {
            head: ["Activité", "Quelqu'un d'autre sait la faire ?", "Que se passe-t-il si elle s'arrête ?", "Priorité"],
            rows: [
              ["Clôture mensuelle du client A", "Non", "Facturation bloquée au bout de 30 jours", "Haute"],
              ["Relation avec le responsable achats du client B", "En partie", "Renouvellement fragilisé au printemps", "Haute"],
              ["Script d'import des données", "Non", "Retour à une saisie manuelle", "Moyenne"],
              ["Rapport trimestriel interne", "Oui", "Un retard sans conséquence", "Basse"],
            ],
          },
        },
        "L'exemple est fictif, mais la deuxième colonne fait presque tout le travail : si personne d'autre ne sait faire, et que l'arrêt coûte cher, c'est là qu'il faut passer du temps. Profitez-en aussi pour abandonner ce qui ne sert plus.",
      ],
    },
    {
      id: "plan",
      h2: "Le plan sur trois mois",
      body: [
        {
          table: {
            head: ["Période", "Le partant", "Le successeur", "Résultat attendu"],
            rows: [
              ["Semaine 1", "Liste ses activités et ses contacts", "Assiste au tri, s'il est connu", "Cinq activités prioritaires au plus"],
              ["Semaines 2 à 4", "Fait la tâche en expliquant", "Observe, note, rédige la procédure", "Une procédure par activité prioritaire"],
              ["Semaines 5 à 8", "Regarde et corrige", "Fait la tâche lui-même", "Procédures corrigées, contacts présentés"],
              ["Semaines 9 à 11", "Ne répond qu'aux questions écrites", "Travaille seul", "Liste des trous restants"],
              ["Semaine 12", "Répond aux derniers points", "Tient le poste", "Accès repris, dossier rangé"],
            ],
          },
        },
        "Avec un mois seulement, gardez deux activités prioritaires et comptez une semaine par phase. Sans successeur désigné, confiez le rôle à un collègue, même provisoire. Un dossier écrit pour « quelqu'un, plus tard » reste vague, parce que personne ne pose de questions.",
        "Le guide du gouvernement du Nouveau-Brunswick sur le sujet va dans ce sens : les transferts les plus réussis sont ceux où le donneur et le bénéficiaire participent tous les deux activement.",
      ],
    },
    {
      id: "questions",
      h2: "Douze questions pour l'entretien",
      body: [
        "Le même guide signale un obstacle courant : la personne ne voit pas que ce qu'elle sait a de la valeur, parce que tout lui semble évident. « Qu'est-ce que je devrais savoir ? » n'obtient donc pas grand-chose. Posez des questions sur des situations.",
        {
          list: {
            ordered: true,
            items: [
              "Quelle erreur un nouveau ferait-il à coup sûr le premier mois ?",
              "Quel fichier ouvrez-vous le plus souvent, et où se trouve-t-il ?",
              "Que faites-vous qui n'est écrit nulle part ?",
              "Quelle décision passée paraît bizarre aujourd'hui, et pourquoi a-t-elle été prise ?",
              "Qui appelez-vous quand tout est bloqué ?",
              "Quel client ou fournisseur demande une approche particulière ?",
              "Qu'avez-vous essayé qui n'a pas marché ?",
              "Qu'est-ce qui revient une fois par an et qu'on oublie toujours ?",
              "Quel signe vous fait dire qu'un dossier va mal tourner ?",
              "Quel engagement oral avez-vous pris, et envers qui ?",
              "Qu'auriez-vous aimé qu'on vous dise à votre arrivée ?",
              "Qu'arrêteriez-vous de faire si cela ne tenait qu'à vous ?",
            ],
          },
        },
        "Deux séances de 45 minutes, à une semaine d'écart, donnent plus qu'une longue. Entre les deux, la personne se souvient de choses. Évitez les jugements sur les individus dans les notes : elles seront lues par d'autres.",
      ],
    },
    {
      id: "controle",
      h2: "Le contrôle : le successeur refait, sans aide",
      body: [
        "Un transfert est fini quand le successeur a mené la tâche seul, avec les documents pour seul appui. Trois épreuves simples :",
        {
          list: {
            items: [
              "Il exécute la procédure de bout en bout, sur un cas réel, pendant que le partant se tait.",
              "Il répond à trois questions qu'un client poserait, et montre le document où il a trouvé la réponse.",
              "Il explique à un tiers pourquoi une décision importante a été prise.",
            ],
          },
        },
        "Chaque échec va dans la liste des trous, à combler avant la dernière semaine. Si tout passe du premier coup, essayez un cas plus tordu, par exemple le dossier qui a posé problème l'an dernier.",
      ],
    },
    {
      id: "dernier-jour",
      h2: "Avant le dernier jour",
      body: [
        {
          list: {
            items: [
              "Les documents de travail sont dans l'espace commun, pas sur un poste ou dans une messagerie personnelle.",
              "Les comptes et abonnements au nom de la personne sont transférés, puis ses accès coupés à la date prévue.",
              "Les clients et partenaires connaissent leur nouvel interlocuteur, par un échange à trois si possible.",
              "Les engagements en cours sont écrits, avec leur échéance.",
              "Quelqu'un est chargé de relire le dossier dans trois mois et de retirer ce qui n'a servi à personne.",
            ],
          },
        },
        "Vous pouvez demander à la personne si elle accepterait un appel après son départ. Ne bâtissez pas votre plan là-dessus : elle n'y est pas tenue et aura un autre travail.",
      ],
    },
    {
      id: "suite",
      h2: "Moins dépendre du prochain départ",
      body: [
        "Un préavis bien utilisé limite la perte. Écrire au fil des missions la réduit davantage, et sans urgence. Une fiche d'une page suffit : la [capitalisation des connaissances](/blog/capitalisation-des-connaissances) en donne un exemple rempli. Pour une vue d'ensemble, de la prise de notes au partage, lisez [gestion des connaissances](/gestion-des-connaissances).",
      ],
    },
  ],
  faq: [
    { q: "Quand commencer le transfert de connaissances ?", a: "Dès que le départ est connu, et même avant pour les savoirs que détient une seule personne. La première semaine sert à trier, pas à rédiger." },
    { q: "Que faire si le collaborateur refuse de coopérer ?", a: "Réduisez la demande à deux ou trois activités et passez par l'observation, qui coûte moins d'effort que l'écriture. Expliquez à quoi cela servira et à qui. Pour un conflit, voyez avec les ressources humaines." },
    { q: "Peut-on filmer une démonstration ?", a: "Oui, avec l'accord de la personne. Une vidéo courte par geste vaut mieux qu'une heure d'écran. Ajoutez une page écrite avec les étapes, car on ne cherche pas facilement dans une vidéo." },
    { q: "Un logiciel peut-il faire le transfert à notre place ?", a: "Non. Il peut aider à retrouver ensuite ce qui a été écrit. C'est l'ambition de Synaptic, encore en préparation : garder les documents d'un expert reliés à ceux de l'équipe, et répondre aux questions en citant les passages. Ce que la personne n'a dit à personne restera perdu. Le site permet de s'inscrire sur la liste d'attente." },
  ],
  sources: [
    { label: "Code du travail numérique, préavis de démission dans la convention des bureaux d'études", url: "https://code.travail.gouv.fr/contribution/1486-quelle-est-la-duree-du-preavis-en-cas-de-demission" },
    { label: "Gouvernement du Nouveau-Brunswick, guide sur le transfert des connaissances (2010)", url: "https://www2.gnb.ca/content/dam/gnb/Departments/ohr-brh/pdf/cdt/guide_transfert_connaissances.pdf" },
  ],
};
