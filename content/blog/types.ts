import type { SeoPage } from "@/content/seo/types";

export type Article = SeoPage & {
  keyword: string; // requête visée, présente dans le h1
  publishedAt: string; // AAAA-MM-JJ, en ligne à 6 h UTC ce jour-là
  page: string; // slug de la page SEO que l'article appuie
  checkedAt: string; // jour où les sources ont été consultées
  sources: { label: string; url: string }[];
};
