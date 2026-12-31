import type { Article } from "./types";

export const ragLocal: Article = {
  slug: "rag-local",
  keyword: "RAG local",
  label: "RAG local : par où commencer",
  title: "RAG local : interroger vos documents chez vous",
  description:
    "RAG local : les cinq briques pour interroger vos documents sans les envoyer, un essai sur 20 fichiers et un tableau de pannes pour savoir quoi corriger.",
  h1: "RAG local : interroger vos documents sans les envoyer",
  lead: "Un RAG local cherche les passages utiles dans vos fichiers et les donne à un modèle installé sur votre machine, qui rédige la réponse. Pour essayer aujourd'hui, LM Studio ou AnythingLLM suffisent. Assembler soi-même les briques n'a d'intérêt que si vous butez sur leurs limites. Commencez avec vingt documents, pas avec tout le serveur.",
  publishedAt: "2027-01-17",
  updatedAt: "2027-01-17",
  checkedAt: "2026-12-31",
  page: "ia-locale",
  sections: [
    {
      id: "deux-chemins",
      h2: "Prêt à l'emploi ou en pièces détachées",
      body: [
        "**LM Studio** accepte des fichiers Docx, PDF et texte dans une discussion. Si le document est court, il est donné en entier au modèle. S'il est long, le logiciel passe en RAG et n'en prend que des extraits. C'est le plus rapide pour poser des questions sur un ou deux fichiers.",
        "**AnythingLLM**, sous licence MIT, crée des espaces de travail où les documents restent d'une fois sur l'autre. L'application de bureau embarque un moteur de modèles, un calcul d'index et une base de recherche. Elle affiche les sources de ses réponses.",
        "**Le montage maison** s'adresse à un développeur. Il permet de choisir le découpage, la recherche et les consignes, et oblige à tout entretenir.",
      ],
    },
    {
      id: "briques",
      h2: "Les cinq briques",
      body: [
        "Même dans une application toute faite, sachez qui fait quoi : devant une mauvaise réponse, vous chercherez au bon endroit.",
        {
          table: {
            head: ["Brique", "Son rôle", "Exemple local", "À savoir"],
            rows: [
              ["Lecture", "Sortir le texte des PDF et des Docx", "Docling, licence MIT", "Traite les tableaux et les scans, et peut tourner sans connexion"],
              ["Index", "Représenter le sens de chaque passage", "BGE-M3 ou EmbeddingGemma, avec Ollama", "Changer de modèle oblige à tout recalculer"],
              ["Stockage", "Garder les passages et les retrouver", "sqlite-vec, une extension de SQLite", "Version antérieure à la 1.0 : des ruptures sont annoncées"],
              ["Rédaction", "Écrire la réponse", "Un modèle de 4 à 8 milliards de paramètres", "C'est lui qui demande de la mémoire"],
              ["Interface", "Poser la question, voir les sources", "AnythingLLM, ou votre propre page", "Sans affichage des passages, rien n'est vérifiable"],
            ],
          },
        },
        "L'index est la brique la moins intuitive. L'article [embedding](/blog/embedding) la détaille sur un exemple, et [quel LLM local installer](/blog/llm-local) aide à choisir le modèle de rédaction.",
      ],
    },
    {
      id: "place",
      h2: "Combien de passages le modèle peut lire",
      body: [
        "Sur une machine ordinaire, Ollama règle la fenêtre du modèle à 4 096 tokens. LM Studio compte environ trois quarts de mot par token, soit à peu près 3 000 mots pour tout contenir : les consignes, la question, les passages et la réponse.",
        "Faites le calcul avec des passages de 300 mots. Cinq passages prennent 1 500 mots, la moitié de la place. Avec dix, il ne reste rien pour la question ni pour la réponse. Réduisez le nombre de passages ou agrandissez la fenêtre dans les réglages, si votre mémoire le permet. Le ratio varie selon la langue : prenez-le comme un ordre de grandeur.",
      ],
    },
    {
      id: "essai",
      h2: "L'essai sur vingt documents",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "Choisissez vingt fichiers d'un même dossier : dix faciles, cinq avec des tableaux, trois scannés, et deux versions d'un même document.",
              "Écrivez dix questions avant d'importer quoi que ce soit, et notez la bonne réponse et sa page.",
              "Ajoutez deux questions sans réponse dans les fichiers.",
              "Importez, posez les douze questions et regardez d'abord les passages retrouvés. La réponse vient après.",
              "Corrigez une seule chose à la fois, puis reposez les douze questions.",
              "Coupez le réseau et refaites un tour, pour vérifier que rien ne dépend d'un service en ligne.",
            ],
          },
        },
        "Gardez ces douze questions. Elles vous serviront à chaque changement de modèle ou de réglage.",
      ],
    },
    {
      id: "pannes",
      h2: "Lire les pannes",
      body: [
        {
          table: {
            head: ["Ce que vous voyez", "Brique en cause", "Premier essai"],
            rows: [
              ["Le bon passage n'apparaît jamais", "Lecture ou index", "Ouvrir le texte extrait : est-il lisible ?"],
              ["Un tableau donne des chiffres mélangés", "Lecture", "Passer le fichier dans Docling et comparer"],
              ["Le passage est là, la réponse est fausse", "Rédaction", "Essayer un modèle plus grand"],
              ["La réponse cite l'ancienne version", "Vos documents", "Retirer la version périmée"],
              ["Une référence exacte n'est pas trouvée", "Recherche", "Ajouter une recherche par mots"],
              ["Le modèle répond aux questions pièges", "Consignes", "Demander « non trouvé » si aucun passage ne convient"],
            ],
          },
        },
        "Un modèle de rédaction plus grand n'aide que pour la troisième ligne, et parfois pour la dernière. Pour les autres, il lira les mêmes mauvais passages.",
      ],
    },
    {
      id: "fuites",
      h2: "Par où des données peuvent encore sortir",
      body: [
        {
          list: {
            items: [
              "Un modèle hébergé choisi par erreur. Ollama en propose, et un réglage permet de les désactiver.",
              "Un fournisseur externe pour l'index. AnythingLLM calcule sur place par défaut, mais accepte aussi OpenAI ou d'autres services.",
              "Les statistiques d'usage. AnythingLLM en envoie, de façon anonyme selon l'éditeur, et l'option se coupe dans le menu de confidentialité.",
              "Le poste lui-même. L'index contient vos passages en clair : chiffrez le disque et sauvegardez-le comme les originaux.",
            ],
          },
        },
        "L'essai sans réseau montre qu'aucun service n'est indispensable. Il ne prouve pas que rien ne part quand la connexion est là. Pour des documents très sensibles, faites contrôler les connexions sortantes.",
      ],
    },
    {
      id: "suite",
      h2: "Quand passer à autre chose",
      body: [
        "Un RAG local sur un poste convient à une personne et à un corpus modeste. À plusieurs, il faut des droits, un index commun et quelqu'un pour l'entretenir. Si la qualité du petit modèle vous bloque, un compromis consiste à garder la recherche en local et à confier la rédaction à un modèle en ligne.",
        "Synaptic, que nous préparons, fait ce choix pour sa première version : fichiers, index et graphe sur le poste, extraits utiles envoyés au fournisseur que vous choisissez. Ce n'est donc pas un RAG entièrement local, et un modèle local est prévu plus tard. Le partage exact est dans [IA locale](/ia-locale). La liste d'attente est ouverte.",
      ],
    },
  ],
  faq: [
    { q: "Quel ordinateur faut-il pour un RAG local ?", a: "16 Go de mémoire permettent d'essayer avec un modèle d'environ 8 milliards de paramètres. La recherche elle-même consomme peu ; c'est la rédaction qui demande de la mémoire ou une carte graphique." },
    { q: "Un RAG local fonctionne-t-il en français ?", a: "Oui, si le modèle d'index connaît le français, ce qui est le cas de BGE-M3 et d'EmbeddingGemma. Vérifiez aussi que le modèle de rédaction répond bien en français sur vos questions." },
    { q: "Combien de documents peut-on indexer ?", a: "Cela dépend de l'outil et de la machine. Le premier obstacle est souvent la qualité : plus il y a de fichiers proches ou périmés, plus le bon passage est difficile à isoler. Augmentez par paliers." },
    { q: "Un RAG local est-il conforme au RGPD ?", a: "Il évite l'envoi à un fournisseur, ce qui simplifie l'analyse. Les autres obligations restent : une raison de traiter les données, des accès limités et une durée de conservation, y compris pour l'index." },
  ],
  sources: [
    { label: "LM Studio, discuter avec des documents", url: "https://lmstudio.ai/docs/app/basics/rag" },
    { label: "AnythingLLM, dépôt GitHub", url: "https://github.com/Mintplex-Labs/anything-llm" },
    { label: "Docling, dépôt GitHub", url: "https://github.com/docling-project/docling" },
    { label: "sqlite-vec, dépôt GitHub", url: "https://github.com/asg017/sqlite-vec" },
    { label: "Ollama, questions fréquentes", url: "https://docs.ollama.com/faq" },
    { label: "Ollama, fiche de BGE-M3", url: "https://ollama.com/library/bge-m3" },
    { label: "Ollama, fiche d'EmbeddingGemma", url: "https://ollama.com/library/embeddinggemma" },
  ],
};
