import { afterEach, describe, expect, it, vi } from "vitest";
import { subscribe, validate } from "./waitlist";

const env = { BREVO_API_KEY: "k", BREVO_LIST_ID: "7", BREVO_DOI_TEMPLATE_ID: "3" } as unknown as NodeJS.ProcessEnv;
const res = (status: number, body: unknown = {}) =>
  Promise.resolve(new Response(status === 204 ? null : JSON.stringify(body), { status }));

afterEach(() => vi.restoreAllMocks());

describe("validate", () => {
  it("refuse une adresse invalide", () => {
    expect(validate({ email: "abc", ne_pas_remplir: "", consent: "1" })).toEqual({
      ok: false,
      field: "email",
      message: "Cette adresse semble incomplète. Exemple : prenom.nom@entreprise.fr",
    });
  });
  it("refuse une adresse vide", () => {
    expect(validate({ email: "  ", ne_pas_remplir: "", consent: "1" })).toEqual({
      ok: false,
      field: "email",
      message: "Indiquez votre e-mail professionnel.",
    });
  });
  it("normalise trim et minuscules", () => {
    expect(validate({ email: "  Jean@Ex.FR ", ne_pas_remplir: "", consent: "1" })).toEqual({ ok: true, email: "jean@ex.fr" });
  });
  it("refuse sans consentement", () => {
    expect(validate({ email: "jean@ex.fr", ne_pas_remplir: "", consent: "" })).toEqual({
      ok: false,
      field: "consent",
      message: "Cochez la case pour rejoindre la liste.",
    });
  });
  it("l'erreur d'adresse passe avant celle du consentement", () => {
    expect(validate({ email: "", ne_pas_remplir: "", consent: "" })).toMatchObject({ field: "email" });
  });
  it("piège rempli : succès silencieux à ignorer", () => {
    expect(validate({ email: "a@b.fr", ne_pas_remplir: "http://spam", consent: "" })).toEqual({ ok: true, skip: true });
  });
});

describe("subscribe", () => {
  it("sans clé : démo, pas de fetch", async () => {
    const f = vi.fn();
    expect(await subscribe("a@b.fr", {} as NodeJS.ProcessEnv, f)).toEqual({ ok: true, demo: true });
    expect(f).not.toHaveBeenCalled();
  });
  it("sans clé : avertit sans l'adresse", async () => {
    const w = vi.spyOn(console, "warn").mockImplementation(() => {});
    await subscribe("secret@ex.fr", {} as NodeJS.ProcessEnv, vi.fn());
    expect(w).toHaveBeenCalledWith("waitlist: BREVO_API_KEY absente, mode démo");
  });
  it("timeout : message d'échec, signal transmis", async () => {
    const f = vi.fn((_u: string, init?: RequestInit) => {
      expect(init?.signal).toBeInstanceOf(AbortSignal);
      return Promise.reject(new DOMException("timeout", "TimeoutError"));
    });
    expect(await subscribe("a@b.fr", env, f as unknown as typeof fetch)).toEqual({
      ok: false,
      message: "L'inscription n'a pas abouti. Réessayez dans un instant.",
    });
  });
  it("envoie le bon POST", async () => {
    const f = vi.fn(() => res(201));
    await subscribe("a@b.fr", env, f);
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.brevo.com/v3/contacts/doubleOptinConfirmation");
    expect(init.method).toBe("POST");
    expect(init.headers).toMatchObject({ "api-key": "k", "content-type": "application/json", accept: "application/json" });
    expect(JSON.parse(init.body as string)).toMatchObject({
      email: "a@b.fr",
      includeListIds: [7],
      templateId: 3,
      redirectionUrl: expect.stringMatching(/\/merci\?confirme=1$/),
    });
  });
  it.each([201, 204])("%i donne ok", async (s) => {
    expect(await subscribe("a@b.fr", env, () => res(s))).toEqual({ ok: true });
  });
  it("doublon : même succès", async () => {
    expect(await subscribe("a@b.fr", env, () => res(400, { code: "duplicate_parameter" }))).toEqual({ ok: true });
  });
  it("500 : erreur", async () => {
    expect(await subscribe("a@b.fr", env, () => res(500))).toEqual({
      ok: false,
      message: "L'inscription n'a pas abouti. Réessayez dans un instant.",
    });
  });
  it("refus Brevo : statut et code journalisés, jamais l'adresse", async () => {
    const e = vi.spyOn(console, "error").mockImplementation(() => {});
    const r = await subscribe("secret@ex.fr", env, () => res(401, { code: "unauthorized", message: "Key not found secret@ex.fr" }));
    expect(r.ok).toBe(false);
    expect(JSON.stringify(e.mock.calls)).toContain("401");
    expect(JSON.stringify(e.mock.calls)).toContain("unauthorized");
    expect(JSON.stringify(e.mock.calls)).not.toContain("secret@ex.fr");
  });
  it("fetch qui lève : erreur, et l'adresse n'est jamais journalisée", async () => {
    const spies = (["log", "info", "warn", "error", "debug"] as const).map((m) =>
      vi.spyOn(console, m).mockImplementation(() => {}),
    );
    const r = await subscribe("secret@ex.fr", env, () => Promise.reject(new Error("réseau secret@ex.fr")));
    expect(r.ok).toBe(false);
    for (const s of spies) expect(JSON.stringify(s.mock.calls)).not.toContain("secret@ex.fr");
  });
});
