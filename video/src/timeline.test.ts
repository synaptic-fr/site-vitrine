import { test, expect } from "vitest";
import { SCENES, TOTAL, FPS } from "./timeline";

const s = (sec: number) => sec * FPS;

test("56 s, scènes contiguës", () => {
  expect(TOTAL).toBe(1680);
  SCENES.forEach((sc, i) =>
    expect(sc.from).toBe(i === 0 ? 0 : SCENES[i - 1].from + SCENES[i - 1].duration),
  );
  expect(SCENES.at(-1)!.from + SCENES.at(-1)!.duration).toBe(TOTAL);
});

test("bornes du design", () => {
  expect(SCENES.map((x) => x.from)).toEqual([0, 6, 12, 16, 20, 24, 32, 42, 48, 52].map(s));
});

test("textes exacts", () => {
  expect(SCENES.find((x) => x.id === "risque")!.lines).toEqual([
    "Et l'IA en ligne ?",
    "Vous ne savez pas ce qui part.",
  ]);
  expect(SCENES.find((x) => x.id === "controle")!.lines).toEqual([
    "Votre vault reste sur vos postes.",
    "Votre clé dans le trousseau.",
    "Le coût affiché à chaque réponse.",
  ]);
  expect(SCENES.find((x) => x.id === "cta")!.lines).toEqual([
    "Rejoignez la liste d'attente.",
  ]);
});

test("aucune promesse hors V1", () => {
  const all = JSON.stringify(SCENES);
  for (const p of [/missions isolées/i, /rien n'est validé/i, /partent avec/i, /rien ne sort/i])
    expect(all).not.toMatch(p);
});
