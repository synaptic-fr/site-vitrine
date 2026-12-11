import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// /merci n'est pas interdit : son noindex doit rester lisible par les robots.
const BOTS = ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...BOTS.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
