import type { Article } from "./types";

export const iaHorsLigne: Article = {
  slug: "ia-hors-ligne",
  keyword: "IA hors ligne",
  label: "IA hors ligne : que peut-on faire ?",
  title: "IA hors ligne : ce qui marche sans connexion",
  description:
    "IA hors ligne dans le train ou chez un client sans réseau : ce qui fonctionne, ce qui s'arrête, et la liste à préparer avant de couper la connexion.",
  h1: "IA hors ligne : ce qui marche sans connexion",
  lead: "Sans connexion, une IA installée sur votre ordinateur peut résumer un document, reformuler un texte, répondre sur vos fichiers et transcrire un enregistrement. Elle ne peut ni chercher sur le web ni connaître l'actualité. Tout se joue avant le départ : le modèle et les fichiers doivent déjà être sur la machine.",
  publishedAt: "2027-01-14",
  updatedAt: "2027-01-14",
  checkedAt: "2026-12-31",
  page: "ia-locale",
  sections: [
    {
      id: "train",
      h2: "Trois heures de train, un rapport à finir",
      body: [
        "C'est le cas le plus simple. Vous avez un rapport de vingt pages, vos notes et un modèle téléchargé la veille. Vous pouvez demander un résumé, un plan plus court, une version sans jargon ou les points qui se contredisent. Travaillez partie par partie : un petit modèle perd le fil sur un texte long, et la fenêtre réglée par défaut est souvent courte.",
        "Relisez les chiffres. Hors ligne, vous n'avez aucun moyen rapide de vérifier une affirmation qui ne vient pas de vos documents. Demandez donc au modèle de travailler sur le texte fourni, et laissez les questions de culture générale pour l'arrivée.",
      ],
    },
    {
      id: "client",
      h2: "Une journée chez un client sans accès au réseau",
      body: [
        "Site industriel, salle en sous-sol, Wi-Fi réservé aux salariés : vous n'avez que votre ordinateur. L'intérêt est ici de retrouver une information dans les documents de la mission. Un logiciel comme LM Studio accepte des fichiers PDF, Docx et texte dans une discussion, et sa documentation précise que le document reste sur la machine et que cette fonction marche sans internet.",
        "Avant de sortir l'outil, vérifiez deux choses avec le client : que son règlement autorise une IA sur ses documents, même locale, et que votre poste est chiffré. L'absence de réseau protège contre l'envoi, pas contre le vol.",
      ],
    },
    {
      id: "transcription",
      h2: "Un entretien à transcrire le soir même",
      body: [
        "La reconnaissance vocale fonctionne aussi sans réseau. whisper.cpp fait tourner le modèle Whisper d'OpenAI sur Windows, macOS et Linux, y compris sans carte graphique. Le modèle « small » occupe moins de 500 Mo sur le disque et environ 850 Mo de mémoire ; le plus grand, environ 3 Go et près de 4 Go de mémoire.",
        "Il s'installe en ligne de commande, ce qui demande un peu d'aisance. Prévoyez une relecture des noms propres, et prévenez les personnes avant de les enregistrer.",
      ],
    },
    {
      id: "arrete",
      h2: "Ce qui s'arrête avec la connexion",
      body: [
        {
          table: {
            head: ["Vous voulez", "Sans connexion", "Solution de repli"],
            rows: [
              ["Résumer ou reformuler un texte", "Oui", "Aucune à prévoir"],
              ["Interroger vos documents", "Oui, si les fichiers sont copiés", "Une copie locale du dossier de mission"],
              ["Transcrire un enregistrement", "Oui, avec un modèle local", "Enregistrer, puis transcrire au retour"],
              ["Chercher sur le web", "Non", "Enregistrer les pages utiles en PDF avant de partir"],
              ["Utiliser ChatGPT, Claude ou NotebookLM", "Non, ce sont des services en ligne", "Noter ses questions pour plus tard"],
              ["Lancer un modèle « cloud » d'Ollama", "Non, il tourne chez l'éditeur", "Télécharger un modèle local"],
              ["Télécharger ou mettre à jour un modèle", "Non", "Le faire la veille"],
            ],
          },
        },
      ],
    },
    {
      id: "preparer",
      h2: "La veille : la liste à cocher",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Téléchargez un modèle adapté à votre mémoire. Le choix est expliqué dans [quel LLM local installer](/blog/llm-local).",
              "Gardez-en un second, plus petit. Il répond moins bien mais chauffe moins et ménage la batterie.",
              "Copiez les documents sur le disque. Un fichier visible dans un dossier synchronisé n'est pas forcément téléchargé.",
              "Ouvrez chaque logiciel une fois. Certains téléchargent un composant au premier lancement.",
              "Coupez le Wi-Fi et posez trois vraies questions, dont une sur un document.",
              "Emportez le chargeur. Un modèle qui calcule vide une batterie bien plus vite qu'un traitement de texte.",
            ],
          },
        },
        "Ne sautez pas l'étape 5 : mieux vaut découvrir chez vous qu'il manque un fichier.",
      ],
    },
    {
      id: "confidentialite",
      h2: "Hors ligne n'est pas synonyme de confidentiel",
      body: [
        "Un logiciel peut fonctionner sans réseau et envoyer des statistiques dès que la connexion revient. Si vous choisissez le hors-ligne pour protéger des données, lisez aussi les réglages de confidentialité et coupez les fonctions en ligne. Chez Ollama, un réglage désactive les modèles hébergés et la recherche web.",
        "Synaptic, encore en préparation, ne sera qu'à moitié utilisable sans connexion dans sa première version. Lire, écrire et parcourir le graphe marcheront hors ligne ; les questions posées aux agents demanderont internet, car le modèle est chez un fournisseur. Un modèle local est prévu plus tard. La liste d'attente est ouverte. La page [IA locale](/ia-locale) fait la liste de ce qui reste sur le poste.",
      ],
    },
  ],
  faq: [
    { q: "Peut-on utiliser ChatGPT hors ligne ?", a: "Non, le service tourne sur les serveurs d'OpenAI. L'éditeur publie en revanche des modèles ouverts, comme gpt-oss, que l'on peut installer sur son ordinateur avec Ollama ou LM Studio." },
    { q: "Quelle IA fonctionne sans internet ?", a: "Tout modèle ouvert téléchargé sur votre machine et lancé par un logiciel comme LM Studio ou Ollama. Internet ne sert qu'à l'installation et aux mises à jour." },
    { q: "Une IA hors ligne est-elle moins bonne ?", a: "En général oui, parce que le modèle qui tient sur un portable est plus petit. L'écart se voit peu sur un résumé ou une reformulation, davantage sur un raisonnement long." },
    { q: "Peut-on avoir une IA hors ligne sur téléphone ?", a: "C'est possible avec de petits modèles : whisper.cpp fonctionne par exemple sur iOS et Android. Pour interroger des documents de travail, un ordinateur reste plus confortable." },
  ],
  sources: [
    { label: "LM Studio, fonctionnement hors ligne", url: "https://lmstudio.ai/docs/app/offline" },
    { label: "LM Studio, discuter avec des documents", url: "https://lmstudio.ai/docs/app/basics/rag" },
    { label: "Ollama, questions fréquentes", url: "https://docs.ollama.com/faq" },
    { label: "whisper.cpp, dépôt GitHub", url: "https://github.com/ggml-org/whisper.cpp" },
    { label: "Ollama, fiche de gpt-oss", url: "https://ollama.com/library/gpt-oss" },
  ],
};
