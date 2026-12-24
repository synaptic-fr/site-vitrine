import { afterEach, describe, expect, it, vi } from "vitest";
import { siteUrl } from "./site";
import { articleLd, faqLd, jsonLd, organizationLd, pageMetadata } from "./seo";

afterEach(() => vi.unstubAllEnvs());

describe("siteUrl", () => {
  it("retombe sur localhost", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_URL", "");
    expect(siteUrl()).toBe("http://localhost:3000");
  });
  it("utilise VERCEL_URL", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_URL", "x.vercel.app");
    expect(siteUrl()).toBe("https://x.vercel.app");
  });
  it("VERCEL_PROJECT_PRODUCTION_URL passe avant VERCEL_URL, valeurs rognées", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", " ");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", " synaptic.fr ");
    vi.stubEnv("VERCEL_URL", "x.vercel.app");
    expect(siteUrl()).toBe("https://synaptic.fr");
  });
  it("NEXT_PUBLIC_SITE_URL l'emporte, sans slash final", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://synaptic.fr/");
    vi.stubEnv("VERCEL_URL", "x.vercel.app");
    expect(siteUrl()).toBe("https://synaptic.fr");
  });
});

describe("pageMetadata", () => {
  it("canonique", () => {
    const m = pageMetadata({ title: "T", description: "D", path: "/ia-locale" });
    expect(m.alternates?.canonical).toBe(siteUrl() + "/ia-locale");
  });
  it("sharedImage ajoute l'image OG et Twitter", () => {
    const m = pageMetadata({ title: "T", description: "D", path: "/x", sharedImage: true });
    expect(m.openGraph?.images).toEqual(["/opengraph-image"]);
    expect(m.twitter?.images).toEqual(["/opengraph-image"]);
    expect(pageMetadata({ title: "T", description: "D", path: "/x" }).openGraph?.images).toBeUndefined();
  });
  it("noindex", () => {
    const m = pageMetadata({ title: "T", description: "D", path: "/merci", noindex: true });
    expect((m.robots as { index: boolean }).index).toBe(false);
  });
});

describe("JSON-LD", () => {
  it("échappe <", () => {
    expect(jsonLd({ a: "</script>" })).not.toContain("</script>");
  });
  it("faqLd", () => {
    const l = faqLd([{ q: "a", a: "b" }, { q: "c", a: "d" }]) as Record<string, unknown>;
    expect(l["@type"]).toBe("FAQPage");
    expect((l.mainEntity as unknown[]).length).toBe(2);
  });
  it("faqLd retire les liens et le gras", () => {
    const l = faqLd([{ q: "a", a: "Voir **le** [guide](/rag)." }]) as { mainEntity: { acceptedAnswer: { text: string } }[] };
    expect(l.mainEntity[0].acceptedAnswer.text).toBe("Voir le guide.");
  });
  it("organizationLd relie le logo et la page LinkedIn", () => {
    expect(organizationLd()).toMatchObject({
      logo: siteUrl() + "/apple-icon.png",
      sameAs: ["https://www.linkedin.com/company/synaptic-fr/"],
    });
  });
  it("articleLd", () => {
    const l = articleLd({ h1: "H", description: "D", path: "/blog/x", publishedAt: "2026-12-24", updatedAt: "2026-12-25" });
    expect(l).toMatchObject({ "@type": "BlogPosting", headline: "H", datePublished: "2026-12-24", dateModified: "2026-12-25", url: siteUrl() + "/blog/x" });
  });
  it("faqLd écarte les placeholders [À …", () => {
    const l = faqLd([{ q: "a", a: "b" }, { q: "c", a: "[À COMPLÉTER]" }]) as Record<string, unknown>;
    expect(l.mainEntity as unknown[]).toHaveLength(1);
  });
});
