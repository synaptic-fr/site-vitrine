import { describe, expect, it } from "vitest";
import { SEO_GROUPS, SEO_PAGES, getSeoPage } from "./index";

const KEYWORDS: Record<string, string> = {
  "ia-locale": "IA locale",
  "ia-souveraine": "IA souveraine",
  "alternative-chatgpt-entreprise": "ChatGPT",
  "base-de-connaissances": "base de connaissances",
  "agents-ia": "agents IA",
  "logiciel-prise-de-notes": "logiciel prise de notes",
  "second-cerveau": "second cerveau",
  "gestion-des-connaissances": "gestion des connaissances",
  "assistant-ia-entreprise": "assistant IA",
  "alternative-notebooklm": "NotebookLM",
  "alternative-notion": "Notion",
  "rag": "RAG",
  "graphe-de-connaissances": "graphe de connaissances",
  "charte-ia-entreprise": "charte IA",
  "ia-rgpd": "IA RGPD",
};
const SUFFIX = " · Synaptic".length;
const uniq = (xs: string[]) => new Set(xs).size === xs.length;

describe("pages SEO", () => {
  it("15 slugs uniques", () => {
    expect(SEO_PAGES).toHaveLength(15);
    expect(uniq(SEO_PAGES.map((p) => p.slug))).toBe(true);
    expect(SEO_PAGES.map((p) => p.slug).sort()).toEqual(Object.keys(KEYWORDS).sort());
  });
  it("titres et descriptions uniques", () => {
    expect(uniq(SEO_PAGES.map((p) => p.title))).toBe(true);
    expect(uniq(SEO_PAGES.map((p) => p.description))).toBe(true);
    expect(uniq(SEO_PAGES.map((p) => p.h1))).toBe(true);
  });
  it.each(SEO_PAGES.map((p) => [p.slug, p] as const))("%s : bornes, h1, faq, date", (slug, p) => {
    const t = p.title.length + SUFFIX;
    expect(t).toBeGreaterThanOrEqual(30);
    expect(t).toBeLessThanOrEqual(60);
    expect(p.description.length).toBeGreaterThanOrEqual(120);
    expect(p.description.length).toBeLessThanOrEqual(160);
    expect(p.h1.toLowerCase()).toContain(KEYWORDS[slug].toLowerCase());
    expect(p.faq.length).toBeGreaterThanOrEqual(3);
    expect(Number.isNaN(Date.parse(p.updatedAt))).toBe(false);
    expect(getSeoPage(slug)).toBe(p);
  });
  it("aucun repère à compléter ne reste en ligne", () => {
    for (const page of SEO_PAGES) expect(JSON.stringify(page), page.slug).not.toMatch(/\[À (COMPLÉTER|CONFIRMER)/);
  });
  it("chaque page est une fois dans le plan du footer", () => {
    expect(SEO_GROUPS.flatMap((g) => g.pages.map((p) => p.slug)).sort()).toEqual(SEO_PAGES.map((p) => p.slug).sort());
  });
  it("slug inconnu", () => expect(getSeoPage("ia-locale-x")).toBeUndefined());
});
