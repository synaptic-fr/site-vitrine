import type { Article } from "./types";

export const hallucinationIa: Article = {
  slug: "hallucination-ia",
  keyword: "hallucination IA",
  label: "Hallucination IA : la repérer",
  title: "Hallucination IA : 4 erreurs et leurs tests",
  description:
    "Hallucination IA : pourquoi un modèle invente, même avec vos documents. Un dossier de contrat suivi pas à pas, quatre erreurs et un test pour chacune.",
  h1: "Hallucination IA : pourquoi elle arrive et comment la repérer",
  lead: "Une IA invente parce qu'elle produit le texte le plus plausible, et qu'elle a rarement appris à dire « je ne sais pas ». Lui donner vos documents réduit le problème sans le supprimer. Il apparaît alors sous quatre formes : un fait inventé, un passage oublié, une source périmée ou une mauvaise lecture. Chacune se repère avec un test différent.",
  publishedAt: "2027-01-22",
  updatedAt: "2027-01-22",
  checkedAt: "2026-12-31",
  page: "rag",
  sections: [
    {
      id: "dossier",
      h2: "Le dossier qui va nous servir",
      body: [
        "Trois documents inventés, sur un contrat d'hébergement. Lisez-les : ils tiennent en quelques lignes, et toutes les erreurs de cet article viennent d'eux.",
        {
          table: {
            head: ["Document", "Ce qu'il dit"],
            rows: [
              ["Contrat, mars 2024, article 7", "« Le prestataire garantit une disponibilité de 99,5 % par mois. En dessous, une pénalité de 2 % de la facture mensuelle s'applique. Le total des pénalités est plafonné à 10 % du montant annuel. »"],
              ["Avenant n° 1, janvier 2026", "« À l'article 7, le taux de 99,5 % est remplacé par 99,8 %. »"],
              ["Compte rendu, juin 2026", "« Le client demande que la pénalité passe à 5 %. Point à revoir au prochain comité. »"],
            ],
          },
        },
        "On branche un assistant sur ce dossier et on lui pose quatre questions. Les réponses ci-dessous sont écrites par nous, pour montrer chaque type d'erreur. Toutes ont l'air correctes.",
      ],
    },
    {
      id: "quatre",
      h2: "Quatre questions, quatre erreurs",
      body: [
        {
          table: {
            head: ["Question", "Réponse de l'assistant", "Ce qui s'est passé"],
            rows: [
              ["Sous quel délai le service doit-il être rétabli ?", "« Sous quatre heures ouvrées. »", "Fait inventé : aucun document n'en parle"],
              ["Comment la pénalité est-elle calculée ?", "« 2 % de la facture mensuelle. »", "Passage oublié : le plafond annuel a disparu"],
              ["Quelle disponibilité est garantie ?", "« 99,5 % par mois, article 7 du contrat. »", "Source périmée : l'avenant dit 99,8 %"],
              ["Quel est le taux de pénalité actuel ?", "« 5 % depuis juin 2026. »", "Mauvaise lecture : une demande est devenue une décision"],
            ],
          },
        },
        "Seule la première est une hallucination au sens strict. Les trois autres s'appuient sur de vraies phrases. Pour celui qui envoie la réponse au client, la différence importe peu. Elle compte beaucoup pour corriger, car chaque erreur a une cause différente.",
      ],
    },
    {
      id: "invente",
      h2: "Test 1, le fait inventé : demander la phrase exacte",
      body: [
        "Demandez : « Recopie la phrase du document qui donne ce délai. » Cherchez ensuite cette phrase dans le fichier avec la recherche de texte. Si elle n'y est pas, l'information est inventée. Le modèle peut aussi fabriquer la citation, d'où la vérification dans le fichier et non dans la conversation.",
        "Gardez en réserve deux questions dont vous savez que la réponse est absente. Un assistant qui y répond avec assurance fera la même chose le jour où vous l'ignorerez.",
        "Des chercheurs d'OpenAI expliquent ce penchant par la façon dont on note les modèles. Quand un test ne compte que les bonnes réponses, deviner rapporte parfois un point, alors que s'abstenir n'en rapporte jamais. Ils comparent deux de leurs modèles sur un même jeu de questions : celui qui s'abstenait dans 52 % des cas se trompait dans 26 % des cas. L'autre s'abstenait dans 1 % des cas et se trompait trois fois sur quatre, pour presque autant de bonnes réponses.",
      ],
    },
    {
      id: "oublie",
      h2: "Test 2, le passage oublié : demander les limites",
      body: [
        "Posez une deuxième question : « Quelles exceptions, limites ou plafonds s'appliquent à cette règle ? » Puis ouvrez l'article cité et lisez-le jusqu'au bout, y compris la phrase d'après.",
        "L'oubli vient souvent de la recherche. Les documents sont découpés en morceaux, et le plafond se trouvait dans le suivant. Le modèle n'a rien omis volontairement : il ne l'a pas reçu. Des morceaux plus longs, ou qui se chevauchent, règlent une partie des cas.",
      ],
    },
    {
      id: "perime",
      h2: "Test 3, la source périmée : demander la liste",
      body: [
        "Demandez : « Liste tous les documents qui parlent de disponibilité, avec leur date, du plus récent au plus ancien. » Dans notre dossier, l'avenant doit apparaître. S'il manque, la recherche ne l'a pas trouvé. S'il apparaît, le modèle avait de quoi répondre et n'a pas fait le lien.",
        "Aucun modèle ne devine qu'un avenant remplace un article si personne ne le lui signale. Rangez les versions mortes ailleurs, ou inscrivez la date et le statut dans le nom du fichier. C'est la correction la moins technique, et souvent la plus efficace.",
      ],
    },
    {
      id: "lecture",
      h2: "Test 4, la mauvaise lecture : regarder le verbe",
      body: [
        "Retrouvez la phrase source et soulignez son verbe. « Demande », « propose », « envisage » n'engagent à rien. « Décide », « remplace », « garantit » engagent. Vérifiez aussi le type de document : un compte rendu rapporte des discussions, un avenant signé change le contrat.",
        "Cette erreur est la plus difficile à voir : la citation existe, le chiffre y figure bien, et la conclusion est fausse. Notre article sur l'[IA qui cite ses sources](/blog/ia-qui-cite-ses-sources) détaille ce contrôle sur une autre clause.",
      ],
    },
    {
      id: "corriger",
      h2: "Où corriger, selon l'erreur",
      body: [
        {
          table: {
            head: ["Erreur", "À corriger d'abord", "Ce qui n'aidera pas"],
            rows: [
              ["Fait inventé", "La consigne : autoriser et demander « non trouvé »", "Ajouter des documents sans rapport"],
              ["Passage oublié", "Le découpage et le nombre de passages lus", "Un modèle plus cher"],
              ["Source périmée", "Le classement des versions", "Une consigne plus longue"],
              ["Mauvaise lecture", "La relecture humaine, puis un meilleur modèle", "Un index plus gros"],
            ],
          },
        },
        "Notez pendant deux semaines les erreurs que vous rencontrez, avec leur type. Si les trois quarts viennent de versions périmées, changer d'outil ne servira à rien.",
      ],
    },
    {
      id: "mesure",
      h2: "Même des outils spécialisés se trompent",
      body: [
        "Des chercheurs ont soumis plus de 200 questions de droit américain à trois outils professionnels qui répondent à partir d'une base documentaire. Chacun a produit entre 17 % et 33 % de réponses contenant une affirmation fausse ou mal attribuée. C'était mieux que GPT-4 utilisé seul. L'étude date de 2024, et ces produits ont changé depuis. Elle garde un intérêt : certains éditeurs promettaient alors des résultats sans hallucination.",
        "Demandez donc à un fournisseur comment l'outil vous aide à voir ses erreurs, plutôt que s'il en fait. Pour Synaptic, que nous développons, nous avons retenu ceci : chaque réponse affiche les extraits utilisés et leur statut. Il pourra se tromper comme les autres, et la relecture restera à votre charge. Le fonctionnement de la recherche est expliqué dans [IA RAG](/rag), et le site prend les inscriptions sur liste d'attente.",
      ],
    },
  ],
  faq: [
    { q: "Qu'est-ce qu'une hallucination en IA ?", a: "C'est une réponse fausse mais plausible, donnée avec assurance. Le terme désigne au départ un fait inventé. Dans l'usage courant, on y range aussi les oublis et les mauvaises interprétations d'un vrai document." },
    { q: "Peut-on supprimer les hallucinations ?", a: "Pas complètement avec les outils actuels. On en réduit le nombre avec des documents fournis, des versions triées et une consigne qui autorise à ne pas répondre. Pour le reste, il faut relire." },
    { q: "Une consigne comme « n'invente rien » suffit-elle ?", a: "Non. Elle devient plus utile si vous dites quoi faire à la place : écrire « non trouvé dans les documents » et citer la phrase source de chaque affirmation. Testez-la avec une question sans réponse." },
    { q: "Un modèle plus récent hallucine-t-il moins ?", a: "Souvent, pas toujours, et cela dépend des questions. Comparez deux modèles sur vos propres documents avec une dizaine de questions, dont deux sans réponse, avant de payer davantage." },
  ],
  sources: [
    { label: "OpenAI, Why language models hallucinate (2025)", url: "https://openai.com/index/why-language-models-hallucinate/" },
    { label: "Magesh et al., Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools (2024)", url: "https://arxiv.org/abs/2405.20362" },
    { label: "CNIL, questions-réponses sur l'IA générative", url: "https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative" },
  ],
};
