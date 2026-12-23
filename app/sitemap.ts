import type { MetadataRoute } from "next";
import { publishedArticles } from "@/content/blog";
import { SEO_PAGES } from "@/content/seo";
import { siteUrl } from "@/lib/site";

export const revalidate = 3600;

// Date fixe (pas de new Date()) : la plus récente des pages SEO.
const latest = new Date(SEO_PAGES.map((p) => p.updatedAt).sort().at(-1)!);

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const articles = publishedArticles();
  return [
    { url: `${base}/`, lastModified: latest },
    ...SEO_PAGES.map((p) => ({ url: `${base}/${p.slug}`, lastModified: new Date(p.updatedAt) })),
    // Vide avant le premier article : /blog n'entre dans le sitemap qu'avec du contenu.
    ...articles.slice(0, 1).map((a) => ({ url: `${base}/blog`, lastModified: new Date(a.publishedAt) })),
    ...articles.map((a) => ({ url: `${base}/blog/${a.slug}`, lastModified: new Date(a.updatedAt) })),
    { url: `${base}/mentions-legales`, lastModified: latest },
  ];
}
