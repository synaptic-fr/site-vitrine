import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = ".next/server/app";

export function isIndexable(html) {
  return !/<meta[^>]+name="robots"[^>]*noindex/i.test(html);
}

// Renvoie la liste des fautes d'une page HTML (vide = conforme).
export function checkHtml(html) {
  const faults = [];
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) faults.push(`${h1} balises <h1> (1 attendue)`);
  if ((html.match(/<img\b[^>]*>/g) ?? []).some((t) => !/\balt=/.test(t))) faults.push("<img> sans alt");
  if (!/<link[^>]+rel="canonical"/.test(html)) faults.push('<link rel="canonical"> manquant');
  if (!/<meta[^>]+name="description"/.test(html)) faults.push('<meta name="description"> manquant');
  for (const m of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      faults.push("JSON-LD (ld+json) invalide");
    }
  }
  return faults;
}

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return htmlFiles(p);
    return e.name.endsWith(".html") && !/^(_not-found|_global-error)/.test(e.name) ? [p] : [];
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let checked = 0;
  const lines = [];
  for (const file of htmlFiles(ROOT)) {
    const html = readFileSync(file, "utf8");
    if (!isIndexable(html)) continue;
    checked++;
    for (const f of checkHtml(html)) lines.push(`${file}: ${f}`);
  }
  if (checked === 0) lines.push(`${ROOT}: aucune page vérifiée (build manquant ?)`);
  if (lines.length) {
    console.error(lines.join("\n"));
    process.exit(1);
  }
  console.log(`check-seo: ${checked} pages OK`);
}
