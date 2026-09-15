# Solidarity Café — website

Next.js 15 (App Router, TypeScript) implementation of the Claude Design project
"Solidarity Café Site". Plain CSS with BEM class names; no CSS modules, no Tailwind.

```bash
yarn install
yarn dev         # http://localhost:3000
yarn build       # static export into out/
```

## Deployment

The site is a static export (`output: "export"`), published two ways from `main`:

| Target | Workflow | URL shape |
| --- | --- | --- |
| GitHub Pages | `.github/workflows/deploy-pages.yml` | served under `/<repo>/` |
| Container image on GHCR | `.github/workflows/build-and-push.yml` | served at `/` |

`NEXT_PUBLIC_BASE_PATH` is what separates the two: the Pages workflow sets it to
`/<repo>` so assets resolve under the project-site prefix, and the Docker build
leaves it empty so the image serves the site at the root.

### Container image

`ghcr.io/larysashashuk/ua-solidarity-cafe` is a ~5 MB `scratch` image holding the
export plus the [static-web-server](https://static-web-server.net) binary.

```bash
docker run --rm -p 8080:80 ghcr.io/larysashashuk/ua-solidarity-cafe:latest
```

Tags are `<major>.<minor>.<commit-count>` (the patch slot is
`git rev-list --count HEAD`, so it always increases), an immutable
`<major>.<minor>.<commit-count>-<sha7>`, and `latest` on `main`.

Unknown paths return the exported `404.html`; this is a multi-page site, not an
SPA, so there is deliberately no catch-all fallback to the home page.
