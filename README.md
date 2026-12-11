# site-vitrine

Site vitrine public de Synaptic (Next.js, App Router, TypeScript), en français.

## Développement

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

Node 26 (`.nvmrc`), pnpm 12.

## Variables d'environnement

Voir `.env.example` (noms seulement, jamais de valeurs dans le dépôt) :

- `NEXT_PUBLIC_SITE_URL`
- `BREVO_API_KEY`
- `BREVO_LIST_ID`
- `BREVO_DOI_TEMPLATE_ID`

## Déploiement

Sur Vercel : importer le dépôt, renseigner les variables ci-dessus dans le projet, déployer `main`.
