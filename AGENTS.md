# Repository Guide

## Commands

- Use npm; `package-lock.json` is the dependency source of truth.
- Start the local site on its documented port with `npm run dev -- -p 4000`.
- Before finishing changes, run `npm run lint` followed by `npm run build`. There is no separate test or typecheck script; the Next.js production build performs TypeScript checking.

## Structure

- This is a single-page, statically rendered Next.js App Router site. `app/page.tsx` is the main UI; there are no API routes or backend services.
- Edit reusable portfolio facts, links, skills, experience, project data, and asset paths in `data/portfolio.ts`. Some hero/about copy remains directly in `app/page.tsx`; SEO copy and social image paths remain in `app/layout.tsx`, so check both when changing positioning or identity details.
- Styling is primarily semantic custom CSS in `app/globals.css`, even though Tailwind is loaded. Preserve the existing dark technical-editorial visual system and responsive breakpoints rather than converting isolated sections to unrelated utility styling.

## Assets And Privacy

- `public/images/profile-photo.webp` is the tracked, web-optimized portrait. The source PNG is intentionally ignored; do not force-add it.
- The current resume PDF is intentionally ignored because it contains private reference contact details. Keep `portfolio.resumeUrl` null until a public-safe PDF is added; otherwise the deployed download link will be broken or expose private data.
- NomNom uses real, optimized WebP screenshots; their source PNGs are intentionally ignored. The social preview remains a placeholder SVG.

## Deployment Metadata

- Set `NEXT_PUBLIC_SITE_URL` to the real deployment origin. Its fallback in `data/portfolio.ts` feeds canonical metadata, JSON-LD, `robots.txt`, and `sitemap.xml`; leaving the fallback on a different domain produces incorrect public URLs.
