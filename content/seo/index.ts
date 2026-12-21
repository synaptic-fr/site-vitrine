import { iaLocale } from "./ia-locale";
import { iaSouveraine } from "./ia-souveraine";
import { alternativeChatgpt } from "./alternative-chatgpt-entreprise";
import { baseDeConnaissances } from "./base-de-connaissances";
import { agentsIa } from "./agents-ia";
import { logicielPriseDeNotes } from "./logiciel-prise-de-notes";
import { secondCerveau } from "./second-cerveau";
import { gestionDesConnaissances } from "./gestion-des-connaissances";
import { assistantIaEntreprise } from "./assistant-ia-entreprise";
import { alternativeNotebooklm } from "./alternative-notebooklm";
import { alternativeNotion } from "./alternative-notion";
import { rag } from "./rag";
import { grapheDeConnaissances } from "./graphe-de-connaissances";
import { charteIaEntreprise } from "./charte-ia-entreprise";
import { iaRgpd } from "./ia-rgpd";
import type { SeoPage } from "./types";

export type { SeoPage } from "./types";
export const SEO_PAGES: SeoPage[] = [iaLocale, iaSouveraine, alternativeChatgpt, baseDeConnaissances, agentsIa,
  logicielPriseDeNotes, secondCerveau, gestionDesConnaissances, assistantIaEntreprise, alternativeNotebooklm, alternativeNotion, rag, grapheDeConnaissances, charteIaEntreprise, iaRgpd,
];
export const getSeoPage = (slug: string) => SEO_PAGES.find((p) => p.slug === slug);
