import type { Article } from "./types";

export const notebooklmEnterprise: Article = {
  slug: "notebooklm-enterprise",
  keyword: "NotebookLM Enterprise",
  label: "NotebookLM Enterprise",
  title: "NotebookLM Enterprise : prix, limites, droits",
  description:
    "NotebookLM Enterprise, devenu Gemini Notebook for business : 9 $ par licence et par mois, 15 licences minimum, données en Europe et piège des rôles.",
  h1: "NotebookLM Enterprise : ce qui change par rapport à la version gratuite",
  lead: "L'offre entreprise de Google apporte surtout du contrôle : comptes gérés par l'entreprise, données rangées dans votre projet Google Cloud, choix d'une région européenne, pas de partage public. Google l'affiche à 9 $ par licence et par mois, avec 15 licences au minimum. Elle demande un administrateur. À trois personnes, le compte n'y est probablement pas.",
  publishedAt: "2027-02-28",
  updatedAt: "2027-02-28",
  checkedAt: "2026-12-31",
  page: "alternative-notebooklm",
  sections: [
    {
      id: "nom",
      h2: "Trois noms pour un seul produit",
      body: [
        "NotebookLM s'appelle Gemini Notebook depuis juillet 2026. L'offre entreprise a suivi : la documentation de Google Cloud parle de « Gemini Notebook for business », et la page commerciale de « Gemini Notebook for enterprise ». Les noms techniques, eux, n'ont pas bougé. Vous croiserez encore « Cloud NotebookLM User » dans la console.",
        "Nous avons lu ces pages le 31 décembre 2026, sans tester l'offre. La documentation portait la date du 16 décembre. Si vous découvrez l'outil lui-même, commencez par [NotebookLM, c'est quoi](/blog/notebooklm-c-est-quoi).",
      ],
    },
    {
      id: "comparatif",
      h2: "Gratuit et entreprise, côte à côte",
      body: [
        {
          table: {
            head: ["", "Version gratuite", "Offre entreprise"],
            rows: [
              ["Connexion", "Compte Google personnel", "Compte géré par l'entreprise, y compris avec Microsoft Entra ID ou Okta"],
              ["Emplacement des données", "Pas de choix", "Votre projet Google Cloud, avec une région États-Unis ou Union européenne possible"],
              ["Partage", "Par e-mail ou par lien public", "Aux utilisateurs du même projet seulement"],
              ["Notebooks", "100 par personne", "500 par personne"],
              ["Sources par notebook", "50", "300"],
              ["Questions", "Quota variable selon l'usage", "500 par personne et par jour"],
              ["Historique des discussions", "Voir l'aide de Google", "Non conservé d'une session à l'autre"],
            ],
          },
        },
        "Les chiffres de la version gratuite viennent de notre relevé du 23 décembre, détaillé dans [NotebookLM gratuit](/blog/notebooklm-gratuit).",
        "La dernière ligne surprend. Dans l'offre entreprise, recharger la page ouvre une nouvelle discussion. Pour garder une réponse, il faut l'enregistrer dans une note. Prévenez les utilisateurs le premier jour, sinon ils croiront à une panne.",
      ],
    },
    {
      id: "prix",
      h2: "Le prix, et une contradiction à lever",
      body: [
        "La page commerciale affiche 9 $ par licence et par mois, avec 15 licences au minimum. Le plancher est donc de 135 $ par mois, soit 1 620 $ sur un an, même si vous n'êtes que six. Le prix est en dollars ; nous n'avons pas trouvé de tarif en euros sur les pages lues.",
        {
          table: {
            head: ["Taille de l'équipe", "Licences payées", "Coût par mois", "Coût par utilisateur réel"],
            rows: [
              ["6 personnes", "15", "135 $", "22,50 $"],
              ["15 personnes", "15", "135 $", "9 $"],
              ["40 personnes", "40", "360 $", "9 $"],
            ],
          },
        },
        "Sur l'essai gratuit, les deux pages se contredisent. La page commerciale annonce 30 jours, la documentation 14 jours avec 5 000 licences. Regardez la durée affichée dans la console au moment de l'activer, et notez la date de fin : une personne dont l'abonnement a expiré ne peut plus se connecter.",
        "Les licences sont liées à une région. Une équipe qui veut garder ses données dans l'Union européenne doit acheter un abonnement « eu ». Une licence prise pour la région globale ne servira pas.",
      ],
    },
    {
      id: "europe",
      h2: "La région européenne : ce qu'elle dit, ce qu'elle ne dit pas",
      body: [
        "Google indique que les sources ajoutées à un notebook sont stockées dans votre projet, dans la multirégion États-Unis ou Union européenne, et qu'aucun autre service Google Cloud n'y accède. Attention au réglage : en l'absence de contrainte, la documentation recommande la région globale. Le choix de l'Europe est donc à faire vous-même, avant de créer les notebooks.",
        "Le lieu de stockage n'épuise pas le sujet. Demandez aussi où se fait le calcul des réponses : Google publie des engagements séparés sur ce point. Et un hébergement en Europe ne change pas la nationalité du fournisseur, une question abordée dans [IA souveraine France](/blog/ia-souveraine-france).",
      ],
    },
    {
      id: "droits",
      h2: "Le piège des rôles",
      body: [
        "Voici le point à lire avant toute mise en service. Chaque notebook est privé au départ. Mais les droits s'héritent du projet Google Cloud. Une personne qui a le rôle « Viewer », « Editor » ou « Owner » sur le projet peut ouvrir tous les notebooks, y compris ceux qu'on ne lui a pas partagés. La documentation le signale par un avertissement.",
        "Prenons Calvade, une société fictive de 30 salariés. Le prestataire informatique a créé le projet et donné « Viewer » à toute l'équipe, pour faire simple. Le notebook de la direction sur les salaires est lisible par tous, et rien ne le montre à l'écran.",
        {
          list: {
            ordered: true,
            items: [
              "Créez un projet Google Cloud réservé à cet usage.",
              "Donnez aux utilisateurs le seul rôle « Cloud NotebookLM User ».",
              "Gardez les rôles généraux pour un ou deux administrateurs, et dites à l'équipe qu'ils peuvent tout ouvrir.",
              "N'attribuez pas à la main les rôles de propriétaire, d'éditeur ou de lecteur de notebook : l'outil s'en charge lors d'un partage.",
              "Vérifiez avec un compte de test, sur un notebook qui ne lui est pas partagé.",
            ],
          },
        },
        "Dernier détail : la personne avec qui vous partagez un notebook voit toujours ses sources. On ne peut pas partager les réponses en cachant les documents.",
      ],
    },
    {
      id: "besoin",
      h2: "L'offre répond-elle à votre besoin ?",
      body: [
        {
          table: {
            head: ["Votre situation", "Notre avis"],
            rows: [
              ["Plus de 15 personnes, déjà clientes de Google Cloud", "Oui, faites l'essai"],
              ["Obligation de garder les données dans l'Union européenne", "À étudier, avec la région « eu » et les engagements de traitement"],
              ["Moins de dix personnes, sans administrateur", "Plutôt non : le minimum de licences et la console pèsent trop"],
              ["Besoin de plus de sources, sans contrainte de données", "Regardez d'abord les abonnements individuels"],
              ["Contrat client qui interdit tout service en ligne", "Non, quelle que soit la région"],
            ],
          },
        },
        "L'organisation en carnets ne change pas non plus. Chaque question porte sur les sources du notebook ouvert. Avec 300 sources, vous irez loin sur un sujet. Pour relier dix ans de missions, il faudra choisir ce que l'on met dans chaque carnet, et s'en souvenir.",
      ],
    },
    {
      id: "autre",
      h2: "Une autre voie, encore en préparation",
      body: [
        "Notre projet, Synaptic, part de l'autre bout : une application de bureau, des fichiers qui restent sur vos postes, un graphe qui relie tous les documents, et les extraits utiles envoyés au fournisseur d'IA de votre choix. Google garde deux avances nettes : son produit est disponible, et il gère les droits par utilisateur, ce que notre première version ne fera pas. La comparaison est dans [alternative à NotebookLM](/alternative-notebooklm), où la liste d'attente est ouverte.",
      ],
    },
  ],
  faq: [
    { q: "Combien coûte NotebookLM Enterprise ?", a: "Google affiche 9 $ par licence et par mois, avec un minimum de 15 licences, soit au moins 135 $ par mois. Prix lu le 31 décembre 2026 sur la page commerciale de Google Cloud." },
    { q: "Peut-on partager un notebook avec un client ?", a: "Seulement s'il est utilisateur du même projet Google Cloud, avec une licence. L'offre entreprise ne permet ni lien public, ni partage hors du projet." },
    { q: "Peut-on se connecter sans compte Google ?", a: "Oui. L'entreprise peut relier son propre annuaire, par exemple Microsoft Entra ID, Okta ou un autre service compatible OIDC ou SAML 2.0." },
    { q: "Que deviennent les données si l'on supprime un notebook ?", a: "La documentation indique que les données sont supprimées avec le notebook, et que supprimer le projet efface tout. Exportez avant ce que vous voulez garder." },
  ],
  sources: [
    { label: "Google Cloud, présentation de Gemini Notebook for business", url: "https://docs.cloud.google.com/gemini/enterprise/notebooklm-enterprise/docs/overview" },
    { label: "Google Cloud, licences et abonnements", url: "https://docs.cloud.google.com/gemini/enterprise/notebooklm-enterprise/docs/set-up-licensing" },
    { label: "Google Cloud, page commerciale et prix", url: "https://cloud.google.com/gemini-enterprise/gemini-notebook" },
  ],
};
