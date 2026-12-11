import { describe, expect, it } from "vitest";
import { BAD, EMPTY, emailError } from "./emailError";

describe("emailError", () => {
  it("vide", () => expect(emailError("  ")).toBe(EMPTY));
  it("incomplète", () => expect(emailError("jean@acme")).toBe(BAD));
  it("valide, espaces autour", () => expect(emailError(" jean.dupont@acme.fr ")).toBe(""));
});
