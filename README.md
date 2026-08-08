# Namal Tharindu Portfolio

Single-page software engineering portfolio built with Next.js, TypeScript and Tailwind CSS.

## Development

```bash
npm install
npm run dev -- -p 4000
```

Open [http://localhost:4000](http://localhost:4000).

## Verification

```bash
npm run lint
npm run build
```

## Content and assets

Portfolio content and asset paths are defined in `data/portfolio.ts`. Development placeholder assets are stored under `public/images/`.

The resume is served from `public/Namal-Tharindu-Software-Engineer-Resume.pdf` and referenced by `resumeUrl` in `data/portfolio.ts`. To replace it, swap the file (updating the path in `data/portfolio.ts` if you rename it).

Set `NEXT_PUBLIC_SITE_URL` to the deployed URL so canonical, sitemap and social metadata use the correct domain.
