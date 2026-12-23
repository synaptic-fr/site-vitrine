# Architecture

| Route | Rôle |
|---|---|
| `/` | accueil |
| `/[slug]` (`app/(seo)/[slug]`) | 15 pages SEO issues de `content/seo/*.ts` (`dynamicParams = false`, 404 sinon) |
| `/blog`, `/blog/[slug]` | articles de `content/blog/*.ts`, visibles à partir de `publishedAt` (6 h UTC) ; 404 avant |
| `/mentions-legales` | mentions légales et confidentialité |
| `/merci` | confirmation d'inscription (dynamique, `noindex`) |
| 404 | `app/not-found.tsx` |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt` |
| images OG | `app/opengraph-image.tsx` et `app/(seo)/[slug]/opengraph-image.tsx` |

## Serveur et client

- Composants serveur par défaut (pages, métadonnées, contenu).
- Îlots client limités aux interactions : formulaire d'inscription (`components/home/WaitlistForm.tsx`), éléments animés de l'accueil, bouton de copie du lien (`app/merci/CopyLink.tsx`).
- L'inscription passe par une Server Action (`app/actions.ts`), sans route serveur dédiée ; la clé Brevo n'atteint jamais le navigateur.
