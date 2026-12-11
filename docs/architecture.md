# Architecture (état cible)

Les routes ci-dessous sont l'état visé ; elles arrivent au fil des tâches.

| Route | Rôle |
|---|---|
| `/` | accueil |
| `/merci` | confirmation d'inscription (`noindex`) |
| `/[slug]` | pages SEO issues de `content/seo/*.ts` (`dynamicParams = false`, 404 sinon) |
| `/sitemap.xml`, `/robots.txt` | `app/sitemap.ts`, `app/robots.ts` |

## Serveur et client

- Composants serveur par défaut (pages, métadonnées, contenu).
- Composants client limités aux interactions (formulaire d'inscription, éléments animés).
- L'envoi à Brevo passe par une route serveur ; la clé n'atteint jamais le navigateur.
