import type { Metadata } from "next";
import { SITE, siteUrl } from "./site";

export type Faq = { q: string; a: string };

export function pageMetadata(p: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  // Pages sans opengraph-image propre : un openGraph explicite écrase celle de la racine.
  sharedImage?: boolean;
}): Metadata {
  const url = siteUrl() + p.path;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      siteName: SITE.name,
      title: p.title,
      description: p.description,
      url,
      ...(p.sharedImage && { images: ["/opengraph-image"] }),
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.description,
      ...(p.sharedImage && { images: ["/opengraph-image"] }),
    },
    robots: p.noindex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

// Échappe < pour qu'un « </script> » dans les données ne ferme pas la balise.
export const jsonLd = (obj: object): string => JSON.stringify(obj).replace(/</g, "\\u003c");

const ctx = { "@context": "https://schema.org" };

export const organizationLd = () => ({
  ...ctx,
  "@type": "Organization",
  name: SITE.name,
  url: siteUrl(),
  logo: `${siteUrl()}/apple-icon.png`,
  sameAs: [SITE.linkedin],
});

export const websiteLd = () => ({
  ...ctx,
  "@type": "WebSite",
  name: SITE.name,
  url: siteUrl(),
  inLanguage: "fr-FR",
});

export const softwareLd = () => ({
  ...ctx,
  "@type": "SoftwareApplication",
  name: SITE.name,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Windows, macOS",
  inLanguage: "fr-FR",
  description:
    "Application de bureau qui relie les documents de vos équipes en graphe de connaissances et y fait travailler une équipe d'agents IA, fichiers gardés sur vos postes.",
});

// Les liens et le gras de Inline n'ont pas leur place dans les données structurées.
const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replaceAll("**", "");

export const faqLd = (faq: Faq[]) => ({
  ...ctx,
  "@type": "FAQPage",
  // Les réponses encore en « [À … » ne partent pas dans les données structurées.
  mainEntity: faq.filter(({ q, a }) => !q.includes("[À ") && !a.includes("[À ")).map(({ q, a }) => ({
    "@type": "Question",
    name: plain(q),
    acceptedAnswer: { "@type": "Answer", text: plain(a) },
  })),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  ...ctx,
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: siteUrl() + it.path,
  })),
});

export const articleLd = (p: {
  h1: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
}) => ({
  ...ctx,
  "@type": "BlogPosting",
  headline: p.h1,
  description: p.description,
  url: siteUrl() + p.path,
  mainEntityOfPage: siteUrl() + p.path,
  image: `${siteUrl()}/opengraph-image`,
  inLanguage: "fr-FR",
  datePublished: p.publishedAt,
  dateModified: p.updatedAt,
  author: { "@type": "Organization", name: SITE.name, url: siteUrl() },
  publisher: { "@type": "Organization", name: SITE.name, url: siteUrl() },
});

export const webPageLd = (p: {
  title: string;
  description: string;
  path: string;
  dateModified: string;
}) => ({
  ...ctx,
  "@type": "WebPage",
  name: p.title,
  description: p.description,
  url: siteUrl() + p.path,
  inLanguage: "fr-FR",
  dateModified: p.dateModified,
});
