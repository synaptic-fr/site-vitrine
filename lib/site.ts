export const SITE = { name: "Synaptic", locale: "fr_FR" } as const;

// Ne plante jamais au build : repli sur VERCEL_URL puis localhost.
export function siteUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
  return url.replace(/\/+$/, "");
}
