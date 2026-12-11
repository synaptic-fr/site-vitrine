import { describe, expect, it } from "vitest";
import { nameFrom } from "./nameFrom";

describe("nameFrom", () => {
  it("prenom.nom donne Prenom Nom", () => expect(nameFrom("jean.dupont@ex.fr")).toBe("Jean Dupont"));
  it("garde les noms composés", () => expect(nameFrom("marie-anne_le-goff@ex.fr")).toBe("Marie-Anne Le-Goff"));
  it("une initiale prend un point", () => expect(nameFrom("j.dupont@ex.fr")).toBe("J. Dupont"));
  it("ignore le suffixe +", () => expect(nameFrom("jean+liste@ex.fr")).toBe("Jean"));
  it("boîte partagée : Vous", () => expect(nameFrom("contact@ex.fr")).toBe("Vous"));
  it("rien d'utilisable : Vous", () => expect(nameFrom("1234@ex.fr")).toBe("Vous"));
  it("coupe au-delà de 26 caractères", () => expect(nameFrom("maximilienne.dupontdelaroche@ex.fr")).toHaveLength(26));
});
