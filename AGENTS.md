# AGENTS.md — legacy-systems-presentation

Vite + Tailwind v4 static site deployed to GitHub Pages.

## Dev environment

- **Docker** (no local Node): `docker compose run node npm <command>`
- Build: `docker compose run node npm run build`
- Serve locally: nginx:alpine on port 8080, serves `dist/` at base path `/legacy-systems-presentation/`

## Tailwind v4

- CSS-first config via `@theme` in `css/style.css` — no `tailwind.config.js`.
- `@tailwindcss/vite` plugin handles integration.
- Dark theme always active (no `prefers-color-scheme`).

## Conventions

- `base: '/legacy-systems-presentation/'` in `vite.config.js` — required for GitHub Pages.
- Lucide icons imported individually in `js/main.js` with PascalCase keys for tree-shaking.
- All component styles use `@apply` in `css/style.css`; grids use Tailwind utility classes in HTML.
- Dark background `#0a1628` on sections `.section--deep` via CSS variable `--color-deep-bg`.

## CI

- `.github/workflows/deploy.yml` builds with `npm ci && npm run build` and deploys to GitHub Pages.

## Iceberg overlay

- Sticky `.iceberg-bg` with `margin-bottom: -100dvh` to avoid taking flow space before sections 03–05.
- SVG with `stroke="currentColor"`, CSS `opacity: 0.08` (mobile) / `0.12` (desktop) for subtle watermark.
- Parallax via `translateY` in `js/main.js`, controlled by scroll progress through `.iceberg-wrapper`.
- Sections 03–05 gradient: `#122544` → `#0a1628` → `#050b16` (descending, darker at depth).
