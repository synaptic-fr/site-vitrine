import { afterEach, describe, expect, it, vi } from "vitest";
import { siteUrl } from "./site";
import { faqLd, jsonLd, pageMetadata } from "./seo";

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
});
