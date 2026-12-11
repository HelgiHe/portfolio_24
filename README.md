# Helgi Helgason — portfolio

Personal portfolio built with Next.js (App Router), Tailwind CSS and Framer Motion.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Structure

- `src/data/projects.ts` — single source of truth for all projects. Set `featured: true` to show a project as a large feature on the homepage; others appear under "More Work" using `summary`.
- `src/components/home` — homepage sections.
- `src/components/work` and `src/app/work/[slug]` — case study pages (not linked from the homepage yet).
- `src/app/about` — About page (not linked from the nav yet).
- `public/` — project images, stored as WebP.

## Design tokens

Colours, including the single accent, live as CSS variables in `src/app/globals.css`. Fonts are Geist Sans and Geist Mono.

`src/app/robots.txt` currently disallows all crawlers.
