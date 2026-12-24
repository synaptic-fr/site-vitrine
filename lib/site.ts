export const SITE = { name: "Synaptic", locale: "fr_FR", linkedin: "https://www.linkedin.com/company/synaptic-fr/" } as const;

// Ne plante jamais au build : repli sur VERCEL_URL puis localhost.
export function siteUrl(): string {
  const { NEXT_PUBLIC_SITE_URL: site, VERCEL_PROJECT_PRODUCTION_URL: prod, VERCEL_URL: vercel } = process.env;
  const url =
    site?.trim() ||
    (prod?.trim() && `https://${prod.trim()}`) ||
    (vercel?.trim() && `https://${vercel.trim()}`) ||
    "http://localhost:3000";
  return url.replace(/\/+$/, "");
}
