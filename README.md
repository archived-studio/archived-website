# ARCHIVED — website

Studio website for ARCHIVED, an independent digital product and engineering studio.

Built with React 19, TypeScript, Vite, Tailwind CSS, Framer Motion and Three.js (3D hero). Contact inquiries are stored in Supabase.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

Create a `.env` file for the contact form:

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

If these are missing the site still works; only the contact form shows an "unavailable" message.

## Pages, titles and search

- Page titles, descriptions and the site address live in `src/seo/site.ts`.
- At build time, `vite.config.ts` writes one HTML file per page (with its own title and social preview), plus `404.html`, `sitemap.xml` and `robots.txt`.
- `vercel.json` uses `cleanUrls`, so `/services` serves `services.html` and unknown URLs return a real 404.

**Adding a page:** add the route in `src/app/router.tsx` and an entry in `pages` in `src/seo/site.ts`.

**Moving to a custom domain:** change `SITE_URL` in `src/seo/site.ts`, then redeploy.

## Structure

```
src/
  app/            router
  components/     navbar, footer
  features/       one folder per page (home, services, work, about, contact …)
  seo/            page titles/descriptions + live title updates
  lib/supabase.ts
public/
  images/         site images (WebP)
  og-image.jpg    link preview image (1200×630)
```
