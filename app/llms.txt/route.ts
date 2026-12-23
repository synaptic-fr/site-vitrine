import { publishedArticles } from "@/content/blog";
import { SEO_PAGES } from "@/content/seo";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";
export const revalidate = 3600;

const SUMMARY =
  "Synaptic est une application de bureau pour Windows et macOS. Elle relie les documents de vos équipes (PDF, Docx, notes Markdown) en graphe de connaissances, indexé sur vos postes, et y fait travailler une équipe de cinq agents IA. Chaque réponse montre les extraits utilisés, les tokens et le coût. Vous utilisez votre propre clé d'API, rangée dans le trousseau du système. Dans la première version, le modèle de langage est externe ; un modèle local viendra plus tard. Synaptic est en liste d'attente.";

export function GET() {
  const base = siteUrl();
  const pages = [
    { label: "Accueil", url: `${base}/`, description: "Présentation de Synaptic et inscription à la liste d'attente." },
    ...SEO_PAGES.map((p) => ({ label: p.label, url: `${base}/${p.slug}`, description: p.description })),
    ...publishedArticles().map((a) => ({ label: a.label, url: `${base}/blog/${a.slug}`, description: a.description })),
    { label: "Mentions légales", url: `${base}/mentions-legales`, description: "Mentions légales du site." },
  ];
  const body = `# Synaptic\n\n> ${SUMMARY}\n\n## Pages\n\n${pages.map((p) => `- [${p.label}](${p.url}): ${p.description}`).join("\n")}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
