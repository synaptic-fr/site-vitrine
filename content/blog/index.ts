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
import { compteRenduDeReunionIa } from "./compte-rendu-de-reunion-ia";
import { obsidianGraph } from "./obsidian-graph";
import { transfertDeConnaissances } from "./transfert-de-connaissances";
import { shadowAi } from "./shadow-ai";
import { hallucinationIa } from "./hallucination-ia";
import { agenticRag } from "./agentic-rag";
import { iaAppelDOffres } from "./ia-appel-d-offres";
import { byok } from "./byok";
import { convertirPdfEnMarkdown } from "./convertir-pdf-en-markdown";
import { meilleurAssistantIa } from "./meilleur-assistant-ia";
import { rechercheSharepoint } from "./recherche-sharepoint";
import { plateformeAgentIa } from "./plateforme-agent-ia";
import { gedOuBaseDeConnaissances } from "./ged-ou-base-de-connaissances";
import { wikiDEntreprise } from "./wiki-d-entreprise";
import { graphrag } from "./graphrag";
import { iaCabinetDeConseil } from "./ia-cabinet-de-conseil";
import { aiActPme } from "./ai-act-pme";
import { serveurMcp } from "./serveur-mcp";
import { retourDExperienceProjet } from "./retour-d-experience-projet";
import { chunking } from "./chunking";
import { methodePara } from "./methode-para";
import { conventionDeNommage } from "./convention-de-nommage";
import { formationIaObligatoire } from "./formation-ia-obligatoire";
import { obsidianEnEquipe } from "./obsidian-en-equipe";
import { prixDesTokens } from "./prix-des-tokens";
import { dustAi } from "./dust-ai";
import { rechercheSemantique } from "./recherche-semantique";
import { exporterNotionEnMarkdown } from "./exporter-notion-en-markdown";
import { iaEsn } from "./ia-esn";
import { agentSharepoint } from "./agent-sharepoint";
import { alternativeConfluence } from "./alternative-confluence";
import { contratSousTraitanceRgpd } from "./contrat-sous-traitance-rgpd";
import { quantificationLlm } from "./quantification-llm";
import { releveDeDecisions } from "./releve-de-decisions";
import { zettelkasten } from "./zettelkasten";
import { baseDeDonneesVectorielle } from "./base-de-donnees-vectorielle";
import { memoireTechnique } from "./memoire-technique";
import { anonymiserUnDocument } from "./anonymiser-un-document";
import { anythingllm } from "./anythingllm";
import { systemeMultiAgents } from "./systeme-multi-agents";
import { ocrPdfScanne } from "./ocr-pdf-scanne";
import { notebooklmEnterprise } from "./notebooklm-enterprise";
import type { Article } from "./types";

export type { Article } from "./types";
// Espace insécable devant la ponctuation double : pas de « : » seul en début de ligne.
export const ARTICLES: Article[] = JSON.parse(JSON.stringify([
  agentIa, notebooklmGratuit, creerAgentIa, llmLocal, obsidianVsNotion, agentIaGratuit,
  obsidianClaude, obsidianSynchronisation, notebooklmDefinition, pcIaLocale, obsidianAlternative,
  logicielBaseDeConnaissances, iaQuiCiteSesSources, agentIaLocal, planDeClassement, obsidianAi,
  alternativeNotionOpenSource, chatgptEntreprisePrix, capitalisationDesConnaissances, iaSouveraineFrance,
  dureeDeConservationDesDocuments, iaHorsLigne, embedding, chatgptDonneesConfidentielles, ragLocal,
  compteRenduDeReunionIa, obsidianGraph, transfertDeConnaissances, shadowAi, hallucinationIa,
  agenticRag, iaAppelDOffres, byok, convertirPdfEnMarkdown, meilleurAssistantIa,
  rechercheSharepoint, plateformeAgentIa, gedOuBaseDeConnaissances, wikiDEntreprise,
  graphrag, iaCabinetDeConseil, aiActPme, serveurMcp, retourDExperienceProjet,
  chunking, methodePara, conventionDeNommage, formationIaObligatoire, obsidianEnEquipe,
  prixDesTokens, dustAi, rechercheSemantique, exporterNotionEnMarkdown,
  iaEsn, agentSharepoint, alternativeConfluence, contratSousTraitanceRgpd, quantificationLlm,
  releveDeDecisions, zettelkasten, baseDeDonneesVectorielle, memoireTechnique, anonymiserUnDocument,
  anythingllm, systemeMultiAgents, ocrPdfScanne, notebooklmEnterprise,
]).replace(/ (?=[:;?!»])/g, "\u00a0").replace(/« /g, "«\u00a0"));

// Les pages sont régénérées au plus toutes les heures : l'article apparaît sans redéploiement.
// Les prévisualisations Vercel montrent aussi les articles à venir, pour la relecture.
export const publishedArticles = (now = new Date()): Article[] =>
  ARTICLES.filter((a) => process.env.VERCEL_ENV === "preview" || new Date(`${a.publishedAt}T06:00:00Z`) <= now)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const getArticle = (slug: string, now?: Date) => publishedArticles(now).find((a) => a.slug === slug);
