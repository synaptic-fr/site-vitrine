import type { MetadataRoute } from "next";
import { SEO_PAGES } from "@/content/seo";
import { siteUrl } from "@/lib/site";

// Date fixe (pas de new Date()) : la plus récente des pages SEO.
const latest = new Date(SEO_PAGES.map((p) => p.updatedAt).sort().at(-1)!);

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [
    { url: `${base}/`, lastModified: latest },
    ...SEO_PAGES.map((p) => ({ url: `${base}/${p.slug}`, lastModified: new Date(p.updatedAt) })),
    { url: `${base}/mentions-legales`, lastModified: latest },
  ];
}
