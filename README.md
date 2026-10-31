# Theo Wallace’s website

Next.js 15 App Router, React 19, and TypeScript. The design system lives in `styles/ds/`; site content lives in `data/`.

## Local development

```sh
npm ci
npm run dev
```

## Release checks

```sh
npm run lint
npx tsc --noEmit
npm run build
npm run start
# In another terminal:
npm run check:seo
```

The SEO smoke check verifies all nine sitemap pages, unique branded titles, self-referencing canonical URLs, descriptions, social metadata, JSON-LD, one H1 per page, internal links, image endpoints, robots.txt, and real 404 responses. Run it against production after deployment:

```sh
npm run check:seo -- https://www.theojw.com
```

## Production and search

GitHub’s `main` branch deploys to the existing Vercel project. The canonical origin is `https://www.theojw.com`, matching the domain served by production. Keep `data/site.ts`, generated canonical URLs, and the sitemap aligned if the primary domain changes.

Each service has a static, linked detail page under `/services/`. Add services in `data/services.ts`; their pages and sitemap entries are generated automatically. Use factual project evidence and useful scope descriptions rather than keyword repetition or unsupported claims.

Fonts are self-hosted in `public/fonts/` with their SIL Open Font Licenses. Social preview images use a local font too.

Search Console verification can be enabled with the existing property’s HTML verification token in the Vercel `GOOGLE_SITE_VERIFICATION` environment variable, followed by a deployment. DNS verification also works without code changes. An authenticated property owner can submit `https://www.theojw.com/sitemap.xml` and inspect the home and service URLs. The public sitemap and robots discovery work independently of Search Console access. Deployment does not guarantee indexing or rankings.

The contact form prepares a draft in the visitor’s mail application; it clearly asks the visitor to send the draft there. The email address is also available directly.
