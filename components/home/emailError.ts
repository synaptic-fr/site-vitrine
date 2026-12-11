// Contrôle côté client repris de la maquette ; le serveur revalide (lib/waitlist).
export const EMPTY = "Indiquez votre e-mail professionnel.";
export const BAD = "Cette adresse semble incomplète. Exemple : prenom.nom@entreprise.fr";

export function emailError(v: string): string {
  const e = v.trim();
  if (!e) return EMPTY;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) ? "" : BAD;
}
