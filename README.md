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

The public resume is intentionally excluded until a version without private reference contact details is available. Add the safe PDF under `public/` and update `resumeUrl` in `data/portfolio.ts` to enable the download action.

Set `NEXT_PUBLIC_SITE_URL` to the deployed URL so canonical, sitemap and social metadata use the correct domain.
