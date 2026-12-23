import { afterEach, describe, expect, it, vi } from "vitest";
import { SEO_PAGES } from "@/content/seo";
import { dateFr } from "@/lib/date";
import { ARTICLES, getArticle, publishedArticles } from "./index";

afterEach(() => vi.unstubAllEnvs());

const SUFFIX = " · Synaptic".length;
const uniq = (xs: string[]) => new Set(xs).size === xs.length;
const first = [...ARTICLES].sort((a, b) => a.publishedAt.localeCompare(b.publishedAt))[0];
const LINK = /\]\(([^)]+)\)/g;

describe("parution datée", () => {
  it("rien avant 6 h UTC, l'article à 6 h UTC", () => {
    const before = new Date(`${first.publishedAt}T05:59:59Z`);
    const at = new Date(`${first.publishedAt}T06:00:00Z`);
    expect(publishedArticles(before)).toEqual([]);
    expect(getArticle(first.slug, before)).toBeUndefined();
    expect(publishedArticles(at)).toEqual([first]);
    expect(getArticle(first.slug, at)).toBe(first);
  });
  it("le plus récent d'abord", () => {
    const dates = publishedArticles(new Date("2100-01-01")).map((a) => a.publishedAt);
    expect(dates).toHaveLength(ARTICLES.length);
    expect(dates).toEqual([...dates].sort().reverse());
  });
  it("la prévisualisation Vercel montre tout, la production non", () => {
    const old = new Date("2000-01-01");
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(publishedArticles(old)).toHaveLength(ARTICLES.length);
    vi.stubEnv("VERCEL_ENV", "production");
    expect(publishedArticles(old)).toEqual([]);
  });
});

it("dateFr écrit 1er janvier", () => {
  expect(dateFr("2027-01-01")).toBe("1er janvier 2027");
  expect(dateFr("2026-12-31")).toBe("31 décembre 2026");
});

describe("articles", () => {
  it("slugs, titres, descriptions, mots-clés et dates uniques", () => {
    for (const k of ["slug", "title", "description", "h1", "keyword", "publishedAt"] as const)
      expect(uniq(ARTICLES.map((a) => a[k])), k).toBe(true);
  });
  it.each(ARTICLES.map((a) => [a.slug, a] as const))("%s : bornes, mot-clé, liens", (_, a) => {
    const t = a.title.length + SUFFIX;
    expect(t).toBeGreaterThanOrEqual(30);
    expect(t).toBeLessThanOrEqual(60);
    expect(a.description.length).toBeGreaterThanOrEqual(120);
    expect(a.description.length).toBeLessThanOrEqual(160);
    expect(a.h1.toLowerCase()).toContain(a.keyword.toLowerCase());
    expect(a.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(a.faq.length).toBeGreaterThanOrEqual(3);
    expect(a.sources.length).toBeGreaterThanOrEqual(2);
    expect(SEO_PAGES.some((p) => p.slug === a.page)).toBe(true);
    const text = JSON.stringify(a);
    expect(text).not.toMatch(/→|\[À /);
    // Un lien vers un article pas encore paru donnerait une 404.
    for (const [, href] of text.matchAll(LINK)) {
      const known = href.startsWith("/blog/")
        ? ARTICLES.some((x) => `/blog/${x.slug}` === href && x.publishedAt < a.publishedAt)
        : SEO_PAGES.some((p) => `/${p.slug}` === href);
      expect(known, href).toBe(true);
    }
  });
});
