# Onboarding — Solidarity Café website

Welcome. This repo is the public website of the **Ukrainian Solidarity Café ASBL** in Brussels
(Saturday café at Place du Jeu de Balle, cultural events, catering). It is a small, static,
multi-page site. There is no backend, no database, no auth.

Repo: `git@github.com:LarysaShashuk/ua-solidarity-cafe.git`

## The stack in one table

| Layer | Technology | Where to look |
| --- | --- | --- |
| Framework | **Next.js 15** (App Router) with **static export** | `next.config.ts`, `src/app/` |
| UI | **React 19**, function components only | `src/components/` |
| Language | **TypeScript 5**, `strict: true` | `tsconfig.json` |
| Styling | **Plain CSS with BEM** class names + CSS custom-property design tokens. No Tailwind, no CSS Modules, no CSS-in-JS | `src/styles/tokens/`, one `.css` file next to each component |
| Fonts | DM Sans via `next/font/google` | `src/app/layout.tsx` |
| Package manager | **Yarn 1 (classic)**, `yarn.lock` committed | `package.json` |
| Node | 18.18+ locally; CI and Docker use Node 22/24 | `Dockerfile`, `.github/workflows/` |
| CI | **GitHub Actions** | `.github/workflows/` |
| Hosting 1 | **GitHub Pages** (served under `/ua-solidarity-cafe/`) | `deploy-pages.yml` |
| Hosting 2 | **Docker image on GHCR** (static-web-server, from scratch, ~5 MB), deployed to a k3s cluster via Flux | `Dockerfile`, `build-and-push.yml` |
| Design source | Claude Design project "Solidarity Café Site" | tokens in `src/styles/tokens/` |

There are **three runtime dependencies** (`react`, `react-dom`, `next`) and nothing else.
There is no test runner, linter, or formatter configured yet.

## Get running

```bash
yarn install
yarn dev      # http://localhost:3000
yarn build    # static export into ./out/
```

`yarn start` exists in `package.json` but is not useful: with `output: "export"` the site is a
folder of HTML. To preview the production build, serve `out/` with any static server, e.g.
`npx serve out`.

## How the code is organised

```
src/
  app/              Next App Router: layout.tsx (header/footer shell), page.tsx (/), cafe/page.tsx (/cafe)
  components/
    ui/             Atoms: Button, Badge, Eyebrow, DisplayTitle, icons
    brand/          Logo, Cheburek, SocialIcon, FooterOrnament
    layout/         Header, Footer, NavLink, LanguageSwitcher, PageShell
    sections/       Page sections: HomeHero, CafeHero, Gallery, Reasons, VisitInfo, ...
  content/site.ts   ALL copy, links, nav, and image paths. Components receive content as props.
  styles/
    tokens/         colors.css, spacing.css, typography.css, effects.css (CSS variables, --sc-* and semantic)
    animations.css
  hooks/            useShakeOnScroll (client-side scroll animation trigger)
  lib/asset.ts      asset("/assets/x.png") prefixes the deployment base path
public/assets/      Photos, SVG produce illustrations, icons
```

### Conventions to follow

1. **One folder per component**, holding `Name.tsx` and `name.css`. The component imports its own
   CSS. Class names are BEM: `.button`, `.button--primary`, `.button__icon`. Look at
   `src/components/ui/Button/Button.tsx` as the reference example.
2. **Never hard-code colours, spacing or type.** Use the tokens from `src/styles/tokens/`
   (`var(--sc-orange)`, `var(--space-2)`, `var(--font-core)` etc.). Semantic tokens
   (`--surface-*`, `--text-*`, `--border-*`) are preferred over raw palette tokens.
3. **Copy lives in `src/content/site.ts`**, not in components. To change a headline or a photo,
   edit that file. Components are presentational and typed via props.
4. **Images are plain `<img>`** (`images.unoptimized` is set because of static export).
   Always wrap public paths in `asset()` so they work both at root and under the Pages base path.
5. **Server components by default.** Add `"use client"` only where you need hooks or browser
   events (see `useShakeOnScroll.ts`).
6. **Import alias** `@/` maps to `src/`.
7. **Routes are folders** under `src/app/`. `trailingSlash: true` is on, so `/cafe` is emitted
   as `out/cafe/index.html`. Nav links to `/about`, `/catering`, `/donate` exist in content but
   those pages are not built yet.

## The base path gotcha

The same build is deployed in two places:

- **GitHub Pages** serves it under `/ua-solidarity-cafe/`. The Pages workflow sets
  `NEXT_PUBLIC_BASE_PATH=/ua-solidarity-cafe` and `next.config.ts` turns that into
  `basePath` + `assetPrefix`.
- **The Docker image** serves it at `/`. The env var is left unset.

Locally it is unset, so the site runs at `/`. If an image works locally but 404s on Pages,
it is almost always a missing `asset()` wrapper.

## CI and deployment

**`deploy-pages.yml`** runs on every push to `main`: builds with the base path and publishes
`out/` to GitHub Pages.

**`build-and-push.yml`** runs the build on every push and PR. On `main` and `v*` tags it also
builds the Docker image and pushes it to `ghcr.io/larysashashuk/ua-solidarity-cafe`. Image tags
are `<major>.<minor>.<commit-count>` (major.minor from `package.json`, patch slot is
`git rev-list --count HEAD`), plus a `-<sha7>` variant and `latest` on main. The published tag
is shown on the Actions run summary page.

**Production (k3s)** pulls that image. To ship a new version, bump the image tag in the Flux
repo: https://github.com/aduchate/flux-vps-k3s/edit/main/clusters/production/web/releases/static/ua-solidarity-cafe.yaml

The Dockerfile is three stages: Node 24 builds the export, then the static-web-server binary and
`out/` are copied into a `scratch` image. Unknown paths return Next's `404.html` on purpose
(it is a multi-page site, not an SPA, so no fallback to index).

## Typical workflow

1. Branch off `main`, run `yarn dev`.
2. Edit content in `src/content/site.ts` or components in `src/components/`.
3. Run `yarn build` before pushing to catch type errors and export problems (the CI build job
   will fail the PR otherwise).
4. Open a PR. CI runs the build. Merge to `main` deploys Pages automatically and publishes a
   new image; production needs the Flux tag bump above.

## Things that are not here (yet)

- No tests, ESLint or Prettier config. Keep formatting consistent with existing files
  (2-space indent, double quotes, semicolons).
- No i18n. The `LanguageSwitcher` renders EN/FR/NL/UA labels but has no behaviour wired up.
- No CMS. Content changes are code changes.
