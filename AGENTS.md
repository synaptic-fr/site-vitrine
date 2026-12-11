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

## Contenu SEO

`content/seo/*.ts` (pages) et `lib/seo.ts` (métadonnées, bornes : title 30 à 60, description 120 à 160). À créer par les tâches suivantes.
