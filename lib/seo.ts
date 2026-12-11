import type { Metadata } from "next";
import { SITE, siteUrl } from "./site";

export type Faq = { q: string; a: string };

export function pageMetadata(p: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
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
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description },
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

export const faqLd = (faq: Faq[]) => ({
  ...ctx,
  "@type": "FAQPage",
  mainEntity: faq.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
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
