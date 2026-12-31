import { agentIa } from "./agent-ia-definition";
import { notebooklmGratuit } from "./notebooklm-gratuit";
import { creerAgentIa } from "./creer-un-agent-ia";
import { llmLocal } from "./llm-local";
import { obsidianVsNotion } from "./obsidian-vs-notion";
import { agentIaGratuit } from "./agent-ia-gratuit";
import { obsidianClaude } from "./obsidian-claude";
import { obsidianSynchronisation } from "./obsidian-synchronisation";
import { notebooklmDefinition } from "./notebooklm-c-est-quoi";
import { pcIaLocale } from "./pc-pour-ia-locale";
import { obsidianAlternative } from "./obsidian-alternative";
import { logicielBaseDeConnaissances } from "./logiciel-base-de-connaissances";
import { iaQuiCiteSesSources } from "./ia-qui-cite-ses-sources";
import { agentIaLocal } from "./agent-ia-local";
import { planDeClassement } from "./plan-de-classement";
import { obsidianAi } from "./obsidian-ai";
import { alternativeNotionOpenSource } from "./alternative-notion-open-source";
import { chatgptEntreprisePrix } from "./chatgpt-entreprise-prix";
import { capitalisationDesConnaissances } from "./capitalisation-des-connaissances";
import { iaSouveraineFrance } from "./ia-souveraine-france";
import { dureeDeConservationDesDocuments } from "./duree-de-conservation-des-documents";
import { iaHorsLigne } from "./ia-hors-ligne";
import { embedding } from "./embedding";
import { chatgptDonneesConfidentielles } from "./chatgpt-donnees-confidentielles";
import { ragLocal } from "./rag-local";
import type { Article } from "./types";

export type { Article } from "./types";
// Espace insécable devant la ponctuation double : pas de « : » seul en début de ligne.
export const ARTICLES: Article[] = JSON.parse(JSON.stringify([
  agentIa, notebooklmGratuit, creerAgentIa, llmLocal, obsidianVsNotion, agentIaGratuit,
  obsidianClaude, obsidianSynchronisation, notebooklmDefinition, pcIaLocale, obsidianAlternative,
  logicielBaseDeConnaissances, iaQuiCiteSesSources, agentIaLocal, planDeClassement, obsidianAi,
  alternativeNotionOpenSource, chatgptEntreprisePrix, capitalisationDesConnaissances, iaSouveraineFrance,
  dureeDeConservationDesDocuments, iaHorsLigne, embedding, chatgptDonneesConfidentielles, ragLocal,
]).replace(/ (?=[:;?!»])/g, "\u00a0").replace(/« /g, "«\u00a0"));

// Les pages sont régénérées au plus toutes les heures : l'article apparaît sans redéploiement.
// Les prévisualisations Vercel montrent aussi les articles à venir, pour la relecture.
export const publishedArticles = (now = new Date()): Article[] =>
  ARTICLES.filter((a) => process.env.VERCEL_ENV === "preview" || new Date(`${a.publishedAt}T06:00:00Z`) <= now)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const getArticle = (slug: string, now?: Date) => publishedArticles(now).find((a) => a.slug === slug);
