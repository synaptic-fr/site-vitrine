import type { Faq } from "@/lib/seo";

// Dans les textes : `[À COMPLÉTER]` et `[À CONFIRMER AVEC L'ÉQUIPE]` sont rendus en repère, `**gras**` en gras.
export type Block =
  | string
  | { note: string }
  | { list: { ordered?: boolean; items: string[] } }
  | { table: { head: string[]; rows: string[][] } };

export type SeoPage = {
  slug: string;
  label: string;
  title: string; // sans le suffixe « · Synaptic » (gabarit du layout)
  description: string;
  h1: string;
  lead: string;
  updatedAt: string; // ISO
  sections: { id: string; h2: string; body: Block[] }[];
  faq: Faq[];
};
