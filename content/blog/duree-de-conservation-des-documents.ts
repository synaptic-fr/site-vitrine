import type { Article } from "./types";

export const dureeDeConservationDesDocuments: Article = {
  slug: "duree-de-conservation-des-documents",
  keyword: "durée de conservation des documents",
  label: "Durée de conservation des documents",
  title: "Durée de conservation des documents en 2027",
  description:
    "Durée de conservation des documents d'entreprise : factures, contrats, paie, livrables. Le tableau pour 2027, avec le délai fiscal qui passe de 6 à 10 ans.",
  h1: "Durée de conservation des documents : le tableau pour 2027",
  lead: "Gardez dix ans vos pièces comptables et, depuis le 1er janvier 2027, vos pièces fiscales. Comptez cinq ans pour les contrats commerciaux et les doubles des bulletins de paie. Le délai fiscal était de six ans : la loi du 25 juin 2026 l'allonge, y compris pour des documents déjà dans vos archives. Ne détruisez donc rien de 2021 sans avoir vérifié.",
  publishedAt: "2027-01-13",
  updatedAt: "2027-01-13",
  checkedAt: "2026-12-31",
  page: "gestion-des-connaissances",
  sections: [
    {
      id: "tableau",
      h2: "Le tableau par type de document",
      body: [
        { note: "Information générale, relue le 31 décembre 2026. Une convention collective, un secteur réglementé ou un contrat peuvent imposer plus long. Faites valider vos durées par votre expert-comptable ou votre juriste." },
        {
          table: {
            head: ["Document", "Durée", "À partir de"],
            rows: [
              ["Livres et registres comptables, factures, bons de commande", "10 ans", "La clôture de l'exercice"],
              ["Pièces utiles à un contrôle fiscal", "10 ans, contre 6 auparavant", "La date de la pièce, ou la dernière opération inscrite au registre"],
              ["Comptes annuels", "10 ans", "La clôture de l'exercice"],
              ["Contrat commercial et correspondance commerciale", "5 ans", "La fin du contrat, par prudence"],
              ["Contrat conclu en ligne avec un consommateur, dès 120 €", "10 ans", "La livraison ou la prestation"],
              ["Relevés bancaires", "5 ans", "La date du document, par prudence"],
              ["Double du bulletin de paie", "5 ans", "La remise du bulletin, par prudence"],
              ["Registre unique du personnel", "5 ans", "Le départ du salarié"],
              ["Contrats de travail, primes, soldes de tout compte", "5 ans", "Le départ du salarié, par prudence"],
              ["Statuts de la société", "5 ans", "La radiation du registre du commerce"],
              ["CV d'un candidat non retenu", "2 ans au maximum", "La fin du recrutement, par prudence ; plus tôt s'il demande l'effacement"],
            ],
          },
        },
        "La mention « par prudence » signale un point de départ que nous proposons. Les fiches officielles donnent alors la durée sans préciser quand elle commence.",
      ],
    },
    {
      id: "fiscal",
      h2: "Le délai fiscal passe de six à dix ans",
      body: [
        "L'article 36 de la loi du 25 juin 2026 contre les fraudes sociales et fiscales modifie l'article L102 B du livre des procédures fiscales. Il vise les livres, registres, documents et pièces que l'administration peut demander ou contrôler, et les justificatifs de TVA déduite.",
        "La règle de transition tient en une phrase : le nouveau délai s'applique aux documents dont le délai de conservation expire après le 1er janvier 2027. Il faut donc regarder quand l'ancien délai de six ans aurait pris fin, et non la date à laquelle vous faites le tri.",
        {
          table: {
            head: ["Pièce", "Fin de l'ancien délai", "Règle fiscale applicable"],
            rows: [
              ["Facture du 15 octobre 2020", "15 octobre 2026", "Délai déjà expiré, pas d'allongement"],
              ["Facture du 10 mars 2021", "10 mars 2027", "Dix ans, donc jusqu'au 10 mars 2031"],
              ["Facture du 5 janvier 2027", "Sans objet", "Dix ans, donc jusqu'au 5 janvier 2037"],
            ],
          },
        },
        "Attention à la première ligne. Pour un commerçant ou une société commerciale, cette facture est aussi une pièce comptable, que le code de commerce impose de garder dix ans. Elle reste donc dans l'archive. L'allongement change surtout la vie de ceux qui n'appliquaient que la règle fiscale, et des documents fiscaux qui ne sont pas des pièces comptables.",
        "À la date de notre relecture, la fiche de Service Public indiquait encore six ans. Elle portait la mention « vérifié le 1er juillet 2024 », avant la loi. Le texte publié sur Légifrance l'emporte.",
      ],
    },
    {
      id: "livrables",
      h2: "Et les livrables de mission ?",
      body: [
        "Nous n'avons pas trouvé de texte général qui fixe une durée pour un rapport, une maquette ou un compte rendu. Un repère existe : entre commerçants, les actions en justice se prescrivent en principe par cinq ans. Garder les livrables et les preuves de leur validation pendant cinq ans après la fin de la mission permet de répondre à une contestation.",
        "Regardez aussi le contrat. Il peut demander la restitution ou la destruction des documents du client à la fin, ce qui passe avant vos habitudes d'archivage. Ce qui a de la valeur pour la suite, la méthode et les leçons, mérite une fiche à part : c'est l'objet de notre article sur la [capitalisation des connaissances](/blog/capitalisation-des-connaissances).",
      ],
    },
    {
      id: "rgpd",
      h2: "Le RGPD joue dans l'autre sens",
      body: [
        "Les durées ci-dessus sont des minimums, ou des repères de preuve. Pour les données personnelles, il existe aussi un maximum : le temps nécessaire à l'objectif. Garder « au cas où » n'est pas une justification.",
        "La CNIL distingue la base active, où l'équipe travaille, et l'archivage intermédiaire, où un dossier clos attend la fin d'une obligation légale. Une facture passe ainsi dix ans en archive sans que le service commercial y ait accès. La séparation peut se faire par un espace distinct ou par des droits limités.",
      ],
    },
    {
      id: "methode",
      h2: "Une règle par dossier, une date sur chaque archive",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Suspendez les destructions prévues en 2027 le temps de revoir vos durées fiscales. Vérifiez aussi les suppressions automatiques de vos logiciels.",
              "Pour chaque type de document, écrivez la durée, l'événement de départ et le texte ou la raison.",
              "À l'archivage, ajoutez l'année de destruction au nom du dossier : « 2021_Factures_detruire_2032 » se comprend sans tableur. L'exercice 2021 clos au 31 décembre donne une fin au 31 décembre 2031.",
              "Quand deux durées s'appliquent, gardez la plus longue pour les pièces concernées, et seulement pour elles.",
              "En cas de litige ou de contrôle, gelez le dossier.",
              "Une fois par an, détruisez ce qui est échu et notez-le.",
            ],
          },
        },
        "Une facture reçue sous forme électronique se conserve sous cette forme : l'imprimer pour l'archiver ne suffit pas au regard du texte fiscal.",
        "Le tri a un autre effet utile : une recherche ne remonte plus des versions mortes. C'est aussi vrai pour les outils d'IA sur documents, dont Synaptic, que nous préparons : le tri des versions périmées reste à votre charge. Pour replacer ce travail dans une démarche plus large, voyez [gestion des connaissances](/gestion-des-connaissances).",
      ],
    },
  ],
  faq: [
    { q: "Combien de temps garder les factures d'une entreprise ?", a: "Dix ans à partir de la clôture de l'exercice, au titre du code de commerce. La règle fiscale prévoit elle aussi dix ans depuis 2027, comptés à partir de la date de la pièce." },
    { q: "Le nouveau délai de dix ans vaut-il pour les anciens documents ?", a: "Oui, si leur délai de six ans expirait après le 1er janvier 2027. Une pièce de mars 2021 est concernée. Une pièce d'octobre 2020 ne l'est pas au titre fiscal, mais elle peut rester due au titre comptable." },
    { q: "Peut-on numériser puis jeter le papier ?", a: "Le texte fiscal permet de conserver sur support informatique des pièces reçues sur papier, et un arrêté fixe les conditions de numérisation des factures. Vérifiez-les avec votre expert-comptable avant de jeter les originaux." },
    { q: "Combien de temps conserver un contrat terminé ?", a: "Cinq ans pour un contrat commercial courant. Comptez trente ans pour l'achat ou la vente d'un bien immobilier, selon la fiche de Service Public." },
  ],
  sources: [
    { label: "Légifrance, loi du 25 juin 2026, article 36", url: "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000054309787" },
    { label: "Légifrance, livre des procédures fiscales, article L102 B au 1er janvier 2027", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054566874/2027-01-01" },
    { label: "Légifrance, code de commerce, article L123-22", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006219327/" },
    { label: "Légifrance, code de commerce, article L110-4", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000027725867/" },
    { label: "Service Public Entreprendre, délais de conservation", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F10029" },
    { label: "CNIL, les durées de conservation des données", url: "https://www.cnil.fr/fr/passer-laction/les-durees-de-conservation-des-donnees" },
  ],
};
