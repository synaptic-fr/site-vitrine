import type { Article } from "./types";

export const releveDeDecisions: Article = {
  slug: "releve-de-decisions",
  keyword: "relevé de décisions",
  label: "Relevé de décisions : le modèle",
  title: "Relevé de décisions : un modèle en 6 champs",
  description:
    "Relevé de décisions : un modèle en six champs à copier, un exemple rempli et la bonne façon de noter une décision annulée sans effacer la première.",
  h1: "Relevé de décisions : le modèle à copier et à relier",
  lead: "Un relevé de décisions garde une fiche par décision : ce qui a été décidé, quand, par qui, pourquoi, ce qui a été écarté et si c'est toujours valable. Le compte rendu raconte une réunion ; le relevé répond à une question posée un an plus tard. Quand une décision change, écrivez-en une nouvelle et reliez les deux, sans effacer l'ancienne.",
  publishedAt: "2027-02-20",
  updatedAt: "2027-02-20",
  checkedAt: "2026-12-31",
  page: "gestion-des-connaissances",
  sections: [
    {
      id: "modele",
      h2: "Les six champs",
      body: [
        "L'exemple vient d'une société inventée, Ormeval, qui installe des équipements pour des cuisines professionnelles.",
        {
          table: {
            head: ["Champ", "Ce qu'on y écrit", "Exemple"],
            rows: [
              ["1. Décision", "Une phrase complète, au présent", "D-014. Nous confions la maintenance du Nord à un sous-traitant."],
              ["2. Date et lieu", "Le jour, et la réunion ou l'échange", "Comité d'exploitation du 9 mars 2026"],
              ["3. Décideur", "Une personne, avec sa fonction", "Hélène Maurin, directrice des opérations"],
              ["4. Raison", "Ce qu'on savait ce jour-là", "Deux techniciens partis, 11 interventions en retard"],
              ["5. Options écartées", "Chacune avec son motif", "Recruter : trop long avant l'été. Réduire la zone : deux clients sous contrat."],
              ["6. Statut et liens", "En vigueur, remplacée ou abandonnée", "En vigueur. Voir le contrat de sous-traitance du 2 avril."],
            ],
          },
        },
        "Donnez un numéro à chaque décision et ne le réutilisez jamais. « D-014 » se cite dans un e-mail, un contrat ou un autre compte rendu, alors que « ce qu'on avait dit en mars » ne se retrouve pas.",
        "Les champs 4 et 5 demandent deux minutes de plus. Ce sont aussi les seuls que personne ne saura reconstituer.",
      ],
    },
    {
      id: "difference",
      h2: "Relevé, compte rendu ou procès-verbal ?",
      body: [
        {
          table: {
            head: ["", "Relevé de décisions", "Compte rendu", "Procès-verbal"],
            rows: [
              ["Unité", "Une décision", "Une réunion", "Une séance d'instance"],
              ["On y cherche", "Ce qui est valable aujourd'hui, et pourquoi", "Ce qui s'est dit et qui fait quoi", "La trace officielle"],
              ["Il change ?", "Le statut est mis à jour", "Non, une fois approuvé", "Non, une fois approuvé"],
              ["Ce qu'on oublie souvent", "Les options écartées", "Les désaccords", "Les règles propres à l'instance"],
            ],
          },
        },
        "Le relevé ne remplace pas un document imposé. Pour un comité social et économique, par exemple, le code du travail prévoit que les délibérations sont consignées dans un procès-verbal établi par le secrétaire du comité. Une association ou une société peut avoir ses propres règles dans ses statuts. Vérifiez-les avant de simplifier.",
        "Pour rédiger le compte rendu lui-même, avec ou sans enregistrement, suivez la méthode de [compte rendu de réunion avec l'IA](/blog/compte-rendu-de-reunion-ia). Le relevé vient après : on y recopie les décisions, et on ajoute la raison.",
      ],
    },
    {
      id: "annulee",
      h2: "Quand une décision est annulée",
      body: [
        "En octobre, le sous-traitant d'Ormeval ne tient pas ses délais. Le comité reprend la maintenance en interne. Le réflexe est d'ouvrir la fiche D-014 et de la corriger. On perd alors l'information la plus utile : la solution a été essayée, et elle a échoué.",
        "Les équipes de développement ont réglé ce problème depuis longtemps. Dans un article de 2011 sur les décisions d'architecture, Michael Nygard propose de garder l'ancienne décision et de la marquer comme remplacée, avec un renvoi vers la nouvelle. Il décrit ce qui arrive sans cela : un nouveau venu ne peut qu'accepter la décision passée sans la comprendre, ou la changer sans la comprendre.",
        {
          table: {
            head: ["Fiche", "Statut", "Lien", "Ce que dit la raison"],
            rows: [
              ["D-014, 9 mars 2026", "Remplacée le 12 octobre 2026", "Remplacée par D-031", "Deux départs, 11 interventions en retard"],
              ["D-031, 12 octobre 2026", "En vigueur", "Remplace D-014", "Délai moyen de 9 jours pour 5 promis ; deux embauches faites en septembre"],
            ],
          },
        },
        "Dans D-014, seuls le statut et le lien ont bougé. La raison reste celle de mars. Si quelqu'un propose un sous-traitant en 2028, il trouvera en une minute ce qui avait coincé, et pourra juger si la situation a changé.",
      ],
    },
    {
      id: "trier",
      h2: "Quelles décisions méritent une fiche ?",
      body: [
        "Tout noter tue le relevé en un mois. Nous vous proposons trois questions. Un seul oui suffit.",
        {
          list: {
            items: [
              "Est-ce coûteux ou long à défaire ?",
              "Quelqu'un d'absent sera-t-il concerné ?",
              "A-t-on hésité entre plusieurs options sérieuses ?",
            ],
          },
        },
        "Le choix d'un logiciel, un délai promis à un client, l'abandon d'une offre passent le test. L'heure de la prochaine réunion, non. Pour une équipe de dix personnes, deux à quatre fiches par mois nous paraissent un rythme tenable.",
        "Méfiez-vous des décisions prises hors réunion. Beaucoup naissent dans un couloir ou au bas d'un e-mail. Donnez à chacun le droit d'ouvrir une fiche, et demandez au décideur de la confirmer d'un mot.",
      ],
    },
    {
      id: "retrouver",
      h2: "Rendre les fiches faciles à retrouver",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Rangez une fiche par fichier, dans un seul dossier, avec le numéro et le sujet dans le nom : « D-014-maintenance-nord ».",
              "Écrivez les mots que les gens emploieront. « Maintenance », « Nord », « sous-traitant » valent mieux qu'un nom de code interne.",
              "Reliez la fiche au compte rendu, au contrat et à la décision qu'elle remplace.",
              "Tenez une page d'accueil avec les seules décisions en vigueur, classées par thème.",
              "Une fois par trimestre, relisez cette page à voix haute en réunion. Dix minutes suffisent pour repérer celles que plus personne n'applique.",
            ],
          },
        },
        "Les décisions prises pendant une mission ont aussi leur place dans le bilan de fin. Le [retour d'expérience projet](/blog/retour-d-experience-projet) peut partir de la liste des fiches remplacées : ce sont les endroits où l'équipe a appris quelque chose.",
      ],
    },
    {
      id: "ia",
      h2: "Et avec une IA ?",
      body: [
        "Un assistant peut parcourir vos anciens comptes rendus et proposer des fiches. Demandez-lui de recopier la phrase d'origine et la date, et de laisser vide le champ « raison » si le texte ne la donne pas. Il est tentant d'accepter une raison plausible. Elle serait inventée, et prise pour vraie ensuite.",
        "Nous préparons Synaptic pour ce type de question : « pourquoi avait-on choisi un sous-traitant ? ». L'application relie des notes en Markdown, des PDF et des Docx, et montre les extraits qui fondent la réponse. Elle ne dira pas pourquoi si personne ne l'a écrit. La démarche d'ensemble est dans [gestion des connaissances](/gestion-des-connaissances), où vous pouvez aussi rejoindre la liste d'attente.",
      ],
    },
  ],
  faq: [
    { q: "Qui doit tenir le relevé de décisions ?", a: "Une personne nommée, souvent celle qui prépare les réunions. Elle n'écrit pas tout : le décideur fournit la raison, et elle vérifie que les six champs sont remplis et que les liens fonctionnent." },
    { q: "Faut-il faire approuver un relevé de décisions ?", a: "Pour un usage interne, une confirmation écrite du décideur suffit en général. Si le document engage un client ou une instance, suivez les règles prévues par le contrat, les statuts ou la loi." },
    { q: "Peut-on tenir un relevé dans un tableur ?", a: "Oui, tant que la liste reste courte : une ligne par décision, une colonne par champ. Passez à une fiche par fichier quand les raisons ne tiennent plus dans une cellule ou quand vous voulez relier d'autres documents." },
    { q: "Combien de temps garder une décision remplacée ?", a: "Aussi longtemps que son sujet existe dans l'entreprise. Elle prend peu de place et évite de refaire un essai raté. Si elle contient des données personnelles, retirez-les ou fixez une durée." },
  ],
  sources: [
    { label: "Michael Nygard, Documenting Architecture Decisions (Cognitect, 2011)", url: "https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions" },
    { label: "Code du travail numérique, article L2315-34", url: "https://code.travail.gouv.fr/code-du-travail/l2315-34" },
  ],
};
