# 6495prod

Static site (React 19 + TS + Vite 8 + Tailwind 4) served as prerendered static
files by nginx in Docker. Production: https://6495prod.com

## Commands

- `npm run dev` — dev server (SPA fallback, hash links `#/…` redirect to real paths)
- `npm run lint` — oxlint
- `npm run build` — `tsc -b` + `vite build` + SSR build (`dist-ssr`) + `node scripts/prerender.mjs` (per-route HTML, sitemap, robots.txt, 404.html)

## SEO

- `src/seo.ts` — `seoFor(path)` : titles, descriptions, canonical, og tags, JSON-LD ; `ALL_ROUTES`
- `src/entry-server.tsx` — `render(path)` (SSR) + `renderHead(seo)`
- `scripts/prerender.mjs` — writes `dist/<route>/index.html`, `404.html`, `sitemap.xml`, `robots.txt` ; fails the build on duplicate titles/descriptions, leftover placeholders, or a routed page rendering "Page introuvable"

## Analytics

- Matomo self-hosted (`https://matomo.automia.org`, Docker `matomo` + `matomo-db`
  sur le VPS, cf. `/home/somath/matomo/`). Site id = 1.
- `src/matomo.ts` — tracker cookieless (`disableCookies`, IP anonymisée côté
  serveur → exempté CNIL, pas de bannière), `trackPageView()` appelé à chaque
  changement de route dans `App.tsx`.
- Activé en prod via `.env.production` (`VITE_MATOMO_URL`, `VITE_MATOMO_SITE_ID`) ;
  inactif en dev.

## Content

New work = add an entry in `src/data/works.ts` — it is auto-added to the routes,
sitemap and prerendered pages.

## Deploy

- `Dockerfile` builds the image (build stage + `docker/nginx.conf` inside the container)
- `docker/6495prod.nginx-vhost.conf` is the **host** vhost template — changes
  must be applied manually on the VPS (`/etc/nginx/sites-available/…`).
