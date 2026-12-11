// Les deux formulaires et Axo sont dans des îlots séparés : un événement window les relie.
export type AxoState = "salue" | "pret" | "ecoute" | "reflechit" | "passe" | "hesite";
export const AXO_EVENT = "synaptic:axo";
export const setAxo = (s: AxoState) => window.dispatchEvent(new CustomEvent<AxoState>(AXO_EVENT, { detail: s }));
