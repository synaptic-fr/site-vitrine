// Porté de la maquette V12 : prenom.nom@… donne « Prenom Nom » ; une boîte partagée ou rien d'utilisable donne « Vous ».
const SHARED = /^(contact|info|infos|admin|hello|bonjour|team|equipe|rh|direction|support|sales|commercial|noreply|no-reply|office|accueil)$/;

export function nameFrom(email: string): string {
  const loc = email.trim().split("@")[0].split("+")[0].toLowerCase();
  if (SHARED.test(loc)) return "Vous";
  const cap = (w: string) => w.split("-").filter(Boolean).map(x => x[0].toUpperCase() + x.slice(1)).join("-");
  const parts = loc.split(/[._]+/).map(p => p.replace(/[^a-z-]+/g, "").replace(/^-+|-+$/g, "")).filter(Boolean);
  if (!parts.length) return "Vous";
  const name = parts.slice(0, 3).map(p => (p.length === 1 ? p.toUpperCase() + "." : cap(p))).join(" ");
  return name.length > 26 ? name.slice(0, 25) + "…" : name;
}
