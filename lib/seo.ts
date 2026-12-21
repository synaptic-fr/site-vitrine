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

// Textes de la vidéo, dupliqués dans video/src/timeline.ts : à garder synchronisés.
export const VIDEO_LINES = [
  "Le savoir de votre équipe est partout.",
  "Sauf là où vous le cherchez.",
  "Le drive. Le wiki. La mémoire de Paul.",
  "Et l'IA en ligne ? Vous ne savez pas ce qui part.",
  "C'est pour ça que nous construisons Synaptic.",
  "Vos documents forment un graphe. Sur vos postes.",
  "Des agents IA y travaillent. Chaque réponse montre ses sources.",
  "Votre vault reste sur vos postes. Votre clé dans le trousseau. Le coût affiché à chaque réponse.",
  "Une question sur l'application ? Axo vous guide.",
  "Rejoignez la liste d'attente.",
];

export const videoLd = () => ({
  ...ctx,
  "@type": "VideoObject",
  name: "Synaptic en 56 secondes",
  description: VIDEO_LINES.join(" "),
  duration: "PT56S",
  uploadDate: "2026-12-21",
  inLanguage: "fr-FR",
  contentUrl: siteUrl() + "/video/synaptic-presentation.mp4",
  thumbnailUrl: siteUrl() + "/video/synaptic-presentation-poster.jpg",
});

export const faqLd = (faq: Faq[]) => ({
  ...ctx,
  "@type": "FAQPage",
  // Les réponses encore en « [À … » ne partent pas dans les données structurées.
  mainEntity: faq.filter(({ q, a }) => !q.includes("[À ") && !a.includes("[À ")).map(({ q, a }) => ({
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
