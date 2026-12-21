import type { SeoPage } from "./types";

export const charteIaEntreprise: SeoPage = {
  slug: "charte-ia-entreprise",
  label: "Charte IA entreprise",
  title: "Charte IA entreprise : modèle en 10 articles",
  description:
    "Charte IA entreprise : un modèle de charte d'usage de l'IA en 10 articles (données autorisées, outils validés, vérification humaine, traçabilité), à adapter.",
  h1: "Charte IA entreprise : un modèle à copier et adapter",
  lead: "Une charte IA d'entreprise fixe ce que les équipes peuvent faire avec l'IA, avec quelles données et sous quel contrôle. Voici un modèle en dix articles, à adapter à votre organisation. Ce n'est pas un avis juridique.",
  updatedAt: "2026-12-21",
  sections: [
    {
      id: "modele",
      h2: "Modèle de charte d'usage de l'IA",
      body: [
        {
          list: {
            ordered: true,
            items: [
              "**Objet.** La charte encadre l'usage des outils d'IA générative par les collaborateurs, dans le cadre de leur travail.",
              "**Outils validés.** Seuls les outils listés par [À COMPLÉTER : service responsable] peuvent être utilisés pour des tâches professionnelles. Tout nouvel outil est soumis à validation.",
              "**Données autorisées.** Sont autorisées : [À COMPLÉTER : par exemple documents publics, textes sans donnée personnelle]. Sont interdites : données personnelles non nécessaires, secrets d'affaires, informations clients confidentielles, sauf outil validé pour ce niveau.",
              "**Confidentialité.** Aucun document confidentiel n'est envoyé à un outil non validé. Les clés d'accès sont personnelles et ne se partagent pas.",
              "**Vérification humaine.** Toute production de l'IA est relue par la personne qui l'utilise avant diffusion. Une décision qui touche une personne n'est jamais prise par l'IA seule.",
              "**Sources.** Les faits, chiffres et citations produits par l'IA sont vérifiés dans les sources d'origine.",
              "**Propriété intellectuelle.** Les contenus de tiers ne sont pas envoyés à un outil sans en avoir le droit. L'usage de contenus générés suit les règles de l'entreprise.",
              "**Traçabilité.** Les usages significatifs sont consignés : outil, date, finalité, [À COMPLÉTER : durée de conservation].",
              "**Formation et référent.** Chaque utilisateur est formé aux bons usages. [À COMPLÉTER : nom ou fonction] est le référent à contacter en cas de doute ou d'incident.",
              "**Sanctions et révision.** Le non-respect de la charte peut entraîner les mesures prévues par le règlement intérieur. La charte est revue au moins une fois par an.",
            ],
          },
        },
      ],
    },
    {
      id: "adapter",
      h2: "Ce qu'il faut adapter chez vous",
      body: [
        {
          table: {
            head: ["Point", "Question à trancher"],
            rows: [
              ["Outils", "Quels outils sont validés, et pour quels usages ?"],
              ["Données", "Quelles catégories de documents peuvent être envoyées, lesquelles jamais ?"],
              ["Responsabilités", "Qui valide un outil, qui répond aux incidents ?"],
              ["Conservation", "Combien de temps garde-t-on la trace des usages ?"],
              ["Entrée en vigueur", "Quelles instances consulter, comment informer les équipes ?"],
            ],
          },
        },
        "Selon votre situation, la charte peut être annexée au règlement intérieur ou relever d'une consultation des représentants du personnel. Faites relire le texte par votre DPO et votre conseil juridique.",
      ],
    },
    {
      id: "synaptic",
      h2: "Appliquer la charte dans les outils",
      body: [
        "Une charte vaut surtout par ce que l'outil rend visible. Dans Synaptic, chaque réponse affiche les extraits utilisés, le score de confiance, les tokens et le coût : de quoi appliquer les articles sur la vérification et la traçabilité. La clé API reste dans le trousseau du système.",
      ],
    },
  ],
  faq: [
    {
      q: "Une charte IA est-elle obligatoire ?",
      a: "Rien ne l'impose sous cette forme, mais elle donne un cadre clair aux équipes. Vérifiez avec votre conseil les obligations qui s'appliquent à votre entreprise.",
    },
    {
      q: "Que doit contenir une charte IA d'entreprise ?",
      a: "Au minimum : les outils validés, les données autorisées et interdites, la vérification humaine, la confidentialité, la traçabilité et un référent.",
    },
    {
      q: "Ce modèle de charte est-il un avis juridique ?",
      a: "Non. C'est un point de départ à adapter, que votre DPO ou votre conseil juridique doit relire.",
    },
    {
      q: "Comment faire respecter la charte au quotidien ?",
      a: "Formez les équipes, listez les outils validés et choisissez des outils qui affichent leurs sources et leurs coûts, pour que la vérification soit possible.",
    },
  ],
};
