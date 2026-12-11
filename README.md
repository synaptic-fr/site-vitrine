# site-vitrine

Site vitrine public de Synaptic (Next.js, App Router, TypeScript), en français.

## Développement

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint && pnpm typecheck && pnpm test && pnpm build
pnpm check:seo  # après le build : h1, alt, canonique, description, JSON-LD, noindex
```

Node 26 (`.nvmrc`), pnpm 12.

## Variables d'environnement

Voir `.env.example` (noms seulement, jamais de valeurs dans le dépôt) :

- `NEXT_PUBLIC_SITE_URL`
- `BREVO_API_KEY`
- `BREVO_LIST_ID`
- `BREVO_DOI_TEMPLATE_ID`

Sans `BREVO_API_KEY`, l'inscription tourne en mode démo : rien n'est envoyé à Brevo et le serveur journalise `waitlist: BREVO_API_KEY absente, mode démo` (sans adresse).

L'URL du site se résout dans l'ordre : `NEXT_PUBLIC_SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, `VERCEL_URL`, `http://localhost:3000`.

## Déploiement

Sur Vercel : importer le dépôt, renseigner les variables ci-dessus dans le projet, déployer `main`.

À vérifier au premier déploiement Vercel : version de Node (26) et de pnpm (12.6).
