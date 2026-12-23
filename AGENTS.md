# AGENTS.md

## Commandes

| Commande | Rôle |
|---|---|
| `pnpm dev` | serveur de développement |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` | Vitest |
| `pnpm build` | build de production |
| `pnpm check:seo` | contrôle des bornes SEO (`scripts/check-seo.mjs`) |

## Conventions

- Charte : blanc `#FFFFFF`, encre `#1C1917`, terracotta `#CC7C5E`, gris `#57514c`, bandes `#F9F9F8` / `#F0EEEA`, filets `#E2E0DD`. Polices Inter, JetBrains Mono, IM Fell English (logo) via `next/font/google`.
- Interdits : capitales en surtitre, flèche « → », emoji, dégradés décoratifs.
- Français, vouvoiement, `lang="fr"`.
- Un seul `<h1>` par page. `alt` sur toute image.
- Aucun secret dans le dépôt (`.env.example` : noms seulement).
- Aucune ligne `Co-Authored-By: Claude`, aucun « Generated with Claude Code » (la CI refuse).
- Placeholders `[À COMPLÉTER]` et `[À CONFIRMER AVEC L'ÉQUIPE]` conservés tels quels.

## Blog

- Un article : un fichier `content/blog/<slug>.ts` (type `Article`) ajouté à `ARTICLES` dans `content/blog/index.ts`. Bornes et liens testés dans `content/blog/blog.test.ts`.
- `publishedAt` programme la parution, sans redéploiement (`revalidate = 3600`). Relire les articles à venir : prévisualisation Vercel, ou `VERCEL_ENV=preview pnpm dev`.
- Un article ne renvoie que vers une page SEO ou un article déjà paru. Faits sur un produit tiers : vérifiés, et listés dans `sources`.

## Contenu SEO

`content/seo/*.ts` (pages) et `lib/seo.ts` (métadonnées, JSON-LD). Les bornes sont testées dans `content/seo/seo.test.ts` : titre 30 à 60 caractères (suffixe compris), description 120 à 160.

`pnpm check:seo` lit le HTML du build (`.next/server/app`) et vérifie : un seul `<h1>`, `alt` sur chaque image, lien canonique, meta description, JSON-LD présent et valide, `noindex` uniquement sur les pages de la liste blanche (`/merci`).
