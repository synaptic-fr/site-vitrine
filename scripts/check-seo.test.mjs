import { describe, expect, it } from "vitest";
import { checkHtml, isAllowedNoindex } from "./check-seo.mjs";

const page = (body, head = "") =>
  `<html><head><link rel="canonical" href="https://x.fr/"><meta name="description" content="d">${head}</head><body>${body}</body></html>`;

describe("checkHtml", () => {
  it("accepte une page conforme", () => {
    const ld = '<script type="application/ld+json">{"a":1}</script>';
    expect(checkHtml(page('<h1>A</h1><img src="a.png" alt="a">', ld))).toEqual([]);
  });
  it("refuse deux h1", () => {
    expect(checkHtml(page("<h1>A</h1><h1>B</h1>")).join()).toMatch(/h1/);
  });
  it("refuse une img sans alt", () => {
    expect(checkHtml(page('<h1>A</h1><img src="a.png">')).join()).toMatch(/alt/);
  });
  it("refuse un JSON-LD invalide", () => {
    const ld = '<script type="application/ld+json">{oups</script>';
    expect(checkHtml(page("<h1>A</h1>", ld)).join()).toMatch(/ld\+json/);
  });
  it("refuse une page sans JSON-LD", () => {
    expect(checkHtml(page("<h1>A</h1>")).join()).toMatch(/JSON-LD absent/);
  });
  it("n'autorise noindex que pour merci", () => {
    expect(isAllowedNoindex("merci.html")).toBe(true);
    expect(isAllowedNoindex("(seo)/ia-locale.html")).toBe(false);
    expect(isAllowedNoindex("mentions-legales.html")).toBe(false);
  });
  it("refuse canonical et description manquants", () => {
    expect(checkHtml("<html><body><h1>A</h1></body></html>")).toHaveLength(3);
  });
});
