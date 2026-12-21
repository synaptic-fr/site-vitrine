import { siteUrl } from "@/lib/site";
import { CONSENT } from "@/lib/consent";

export type WaitlistResult =
  | { ok: true; demo?: boolean }
  | { ok: false; field?: "email" | "consent"; message: string };

const FAILED = "L'inscription n'a pas abouti. Réessayez dans un instant.";
// shortcut: contrôle de forme seulement ; Brevo (double opt-in) valide l'existence réelle.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validate(input: {
  email: string;
  ne_pas_remplir: string;
  consent: string;
}): { ok: true; email: string } | { ok: true; skip: true } | { ok: false; field: "email" | "consent"; message: string } {
  if (input.ne_pas_remplir) return { ok: true, skip: true }; // piège anti-robot
  const email = input.email.trim().toLowerCase();
  if (!email) return { ok: false, field: "email", message: "Indiquez votre e-mail professionnel." };
  if (!EMAIL_RE.test(email))
    return { ok: false, field: "email", message: "Cette adresse semble incomplète. Exemple : prenom.nom@entreprise.fr" };
  if (!input.consent) return { ok: false, field: "consent", message: CONSENT };
  return { ok: true, email };
}

export async function subscribe(
  email: string,
  env: NodeJS.ProcessEnv,
  fetchImpl: typeof fetch = fetch,
): Promise<WaitlistResult> {
  if (!env.BREVO_API_KEY) {
    console.warn("waitlist: BREVO_API_KEY absente, mode démo"); // sans adresse
    return { ok: true, demo: true };
  }
  try {
    const r = await fetchImpl("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
      method: "POST",
      signal: AbortSignal.timeout(10_000),
      headers: { "api-key": env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        email,
        includeListIds: [Number(env.BREVO_LIST_ID)],
        templateId: Number(env.BREVO_DOI_TEMPLATE_ID),
        redirectionUrl: `${siteUrl()}/merci?confirme=1`,
      }),
    });
    if (r.status === 201 || r.status === 204) return { ok: true };
    const body = (await r.json().catch(() => ({}))) as { code?: string };
    if (r.status === 400 && body.code === "duplicate_parameter") return { ok: true }; // ne rien révéler
    console.error("waitlist: refus Brevo", r.status, body.code ?? "sans code"); // ni adresse ni message (il peut la contenir)
    return { ok: false, message: FAILED };
  } catch {
    return { ok: false, message: FAILED }; // jamais de log : l'adresse reste hors des journaux
  }
}
