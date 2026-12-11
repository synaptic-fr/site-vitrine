import { iaLocale } from "./ia-locale";
import { iaSouveraine } from "./ia-souveraine";
import { alternativeChatgpt } from "./alternative-chatgpt-entreprise";
import { baseDeConnaissances } from "./base-de-connaissances";
import { agentsIa } from "./agents-ia";
import type { SeoPage } from "./types";

export type { SeoPage } from "./types";
export const SEO_PAGES: SeoPage[] = [iaLocale, iaSouveraine, alternativeChatgpt, baseDeConnaissances, agentsIa];
export const getSeoPage = (slug: string) => SEO_PAGES.find((p) => p.slug === slug);
