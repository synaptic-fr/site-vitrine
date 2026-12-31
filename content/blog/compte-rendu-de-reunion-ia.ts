import type { Article } from "./types";

export const compteRenduDeReunionIa: Article = {
  slug: "compte-rendu-de-reunion-ia",
  keyword: "compte rendu de réunion avec l'IA",
  label: "Compte rendu de réunion avec l'IA",
  title: "Compte rendu de réunion avec l'IA : la méthode",
  description:
    "Compte rendu de réunion avec l'IA : un modèle à remplir, une consigne à copier, les sept points à relire et ce qu'il faut dire aux participants avant.",
  h1: "Compte rendu de réunion avec l'IA : la méthode sans rien perdre",
  lead: "Donnez à l'IA vos notes ou la transcription, un modèle à remplir et une règle : écrire « non précisé » quand l'information manque. Relisez ensuite les noms, les chiffres et surtout les décisions, car une idée lancée en séance devient facilement une décision dans le texte. Si vous enregistrez, prévenez tout le monde avant de commencer.",
  publishedAt: "2027-01-18",
  updatedAt: "2027-01-18",
  checkedAt: "2026-12-31",
  page: "assistant-ia-entreprise",
  sections: [
    {
      id: "matiere",
      h2: "Notes ou enregistrement : de quoi partir",
      body: [
        "Des notes prises à la main suffisent pour une réunion courte. Elles ont un avantage : quelqu'un a déjà trié. L'IA les met en forme, et vous repérez vite ce qu'elle ajoute.",
        "Un enregistrement garde tout, y compris les hésitations, les apartés et les phrases qu'on regrette. Il sert quand la réunion est longue ou technique, ou quand la personne qui anime ne peut pas noter. Il faut alors une transcription, puis un résumé, et chaque étape peut introduire une erreur.",
        "Un compromis marche bien : enregistrez si c'est utile, mais notez vous-même les décisions au fil de l'eau, une ligne chacune. Ces quelques lignes serviront à contrôler le texte de l'IA.",
      ],
    },
    {
      id: "modele",
      h2: "Le modèle à remplir",
      body: [
        "Un modèle fixe oblige l'IA à chercher chaque information, et vous montre les cases restées vides. L'exemple est inventé.",
        {
          table: {
            head: ["Rubrique", "Ce qu'on y met", "Exemple"],
            rows: [
              ["Réunion", "Objet, date, présents, absents", "Comité de projet du 12 janvier, 6 présents, 1 excusé"],
              ["Décisions", "Une phrase, et qui a décidé", "La mise en service est reportée au 3 mars. Décidé par la directrice de projet"],
              ["Actions", "Qui, quoi, pour quand", "Karim envoie le plan de test révisé avant le 19 janvier"],
              ["Points ouverts", "La question et qui doit y répondre", "Budget de la formation : réponse attendue du client"],
              ["Désaccords", "Les positions, sans juger", "L'équipe technique juge la date du 3 mars trop proche"],
              ["Prochaine réunion", "Date et sujets déjà connus", "26 janvier, résultats des tests"],
            ],
          },
        },
        "La ligne « désaccords » disparaît souvent des comptes rendus. C'est pourtant celle qu'on cherche six mois après, quand on se demande si quelqu'un avait prévenu.",
      ],
    },
    {
      id: "consigne",
      h2: "La consigne à copier",
      body: [
        "Collez ce texte, puis le modèle, puis vos notes ou la transcription.",
        {
          list: {
            items: [
              "Rédige le compte rendu de cette réunion en suivant le modèle, dans l'ordre des rubriques.",
              "N'utilise que le texte fourni. Si une information manque, écris « non précisé ».",
              "Classe dans « décisions » uniquement ce qui a été accepté explicitement. Une proposition sans réponse va dans « points ouverts ».",
              "Pour chaque décision et chaque action, recopie en dessous la phrase d'origine entre guillemets.",
              "N'attribue une parole à quelqu'un que si le texte le dit.",
              "Termine par la liste des mots, noms ou chiffres dont tu n'es pas sûr.",
            ],
          },
        },
        "La quatrième ligne est la plus utile. Avec la phrase d'origine sous les yeux, la relecture va vite. Vous supprimerez ces citations avant l'envoi.",
      ],
    },
    {
      id: "relire",
      h2: "Sept points à relire",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Les décisions : ont-elles été prises, ou seulement évoquées ?",
              "Les négations. « On ne livre pas en février » perd vite son « ne pas » dans une transcription.",
              "Les noms propres et les sigles du métier.",
              "Les montants, les dates et les unités.",
              "Le responsable de chaque action. « On s'en occupe » ne désigne personne.",
              "Les propos qui n'ont rien à faire dans un document diffusé : une remarque sur un collègue, une information de santé.",
              "Ce qui manque. Comparez avec l'ordre du jour, sujet par sujet.",
            ],
          },
        },
        "Pour la CNIL, une bonne pratique consiste à ne jamais reproduire telles quelles les réponses d'une IA générative. Pour un compte rendu qui engage un client, faites aussi relire par une deuxième personne présente à la réunion.",
      ],
    },
    {
      id: "informer",
      h2: "Prévenir les participants",
      body: [
        { note: "Information générale, relue le 31 décembre 2026. Pour un usage régulier, faites valider vos règles par votre DPO ou votre juriste." },
        "Le code pénal punit le fait d'enregistrer, sans le consentement de leur auteur, des paroles prononcées à titre privé ou confidentiel. Le consentement est présumé quand l'enregistrement se fait au vu et au su des personnes, qu'elles pouvaient s'y opposer et ne l'ont pas fait. Un robot discret qui rejoint l'appel ne remplit pas forcément ces conditions.",
        "Le RGPD demande en plus d'informer les personnes au moment où l'on recueille leurs données. Et le code du travail interdit de collecter une information sur un salarié par un dispositif qui n'a pas été porté à sa connaissance.",
        "Dans l'invitation, vous pouvez écrire ceci, en l'adaptant : « Cette réunion sera enregistrée pour préparer le compte rendu, avec l'outil validé par l'entreprise. L'enregistrement sera supprimé une fois le compte rendu approuvé. Si vous préférez qu'elle ne le soit pas, dites-le-moi avant. » Ajoutez un lien vers votre notice sur les données personnelles, qui donne les destinataires et les droits de chacun. Redites-le à l'oral avant de lancer l'enregistrement, et coupez-le si quelqu'un s'y oppose.",
        "Ne promettez la suppression que si vous savez la faire, sauvegardes de l'outil comprises.",
      ],
    },
    {
      id: "outil",
      h2: "Quel outil pour quel niveau de confidentialité",
      body: [
        {
          table: {
            head: ["Réunion", "Façon de faire"],
            rows: [
              ["Point d'équipe sans sujet sensible", "Notes, puis assistant fourni par l'entreprise"],
              ["Réunion avec un client", "Même chose, après avoir relu la clause de confidentialité du contrat"],
              ["Entretien individuel, sujet de santé ou de paie", "Notes à la main, sans IA en ligne"],
              ["Enregistrement qui ne doit pas sortir", "Transcription sur votre poste, avec un modèle local"],
            ],
          },
        },
        "Un compte personnel gratuit ne convient à aucune de ces lignes. Nous expliquons pourquoi dans [ChatGPT et données confidentielles](/blog/chatgpt-donnees-confidentielles). La transcription sur le poste est abordée dans [IA hors ligne](/blog/ia-hors-ligne).",
      ],
    },
    {
      id: "retrouver",
      h2: "Et le cinquantième compte rendu ?",
      body: [
        "Rangez-les tous au même endroit, avec la date en tête du nom de fichier. Au bout d'un an, la difficulté change : il ne s'agit plus d'écrire, mais de retrouver dans quelle réunion une date a été repoussée, et pourquoi.",
        "C'est pour ce moment-là que nous préparons Synaptic, une application de bureau qui interroge vos documents et montre l'extrait d'où vient chaque réponse. Elle n'enregistre pas les réunions. Si le sujet vous concerne, vous pouvez rejoindre la liste d'attente. Les critères pour comparer les solutions existantes sont dans [assistant IA d'entreprise](/assistant-ia-entreprise).",
      ],
    },
  ],
  faq: [
    { q: "Peut-on faire un compte rendu avec une IA gratuite ?", a: "Pour une réunion fictive ou publique, oui. Pour une vraie réunion de travail, utilisez l'outil fourni par l'entreprise : une transcription contient des noms, des avis et souvent des informations sur un client." },
    { q: "Faut-il l'accord des participants pour enregistrer ?", a: "Informez-les toujours avant et laissez-leur la possibilité de refuser. Enregistrer à leur insu des propos tenus à titre privé ou confidentiel est puni par le code pénal. Le cas précis se vérifie avec un juriste." },
    { q: "Combien de temps garder l'enregistrement ?", a: "Le temps utile à l'objectif annoncé. S'il sert à rédiger le compte rendu, il n'a plus de raison d'être une fois le texte approuvé. Fixez la durée à l'avance et vérifiez que la suppression est réelle." },
    { q: "Quelle différence entre compte rendu et transcription ?", a: "La transcription reprend les paroles. Le compte rendu garde ce qui servira ensuite : décisions, actions, points ouverts. Diffuser la transcription à la place du compte rendu fait lire vingt pages à chacun pour en retenir une." },
  ],
  sources: [
    { label: "Légifrance, code pénal, article 226-1", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042193566" },
    { label: "Légifrance, code du travail, article L1222-4", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006900861" },
    { label: "CNIL, informer les personnes et assurer la transparence", url: "https://www.cnil.fr/fr/conformite-rgpd-information-des-personnes-et-transparence" },
    { label: "CNIL, les durées de conservation des données", url: "https://www.cnil.fr/fr/passer-laction/les-durees-de-conservation-des-donnees" },
    { label: "CNIL, questions-réponses sur l'IA générative", url: "https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative" },
  ],
};
