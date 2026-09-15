ARG SERVER_VERSION=2.36.1

# Stage 1 — build the static export.
FROM node:24-slim AS node-build
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
# NEXT_PUBLIC_BASE_PATH is deliberately left unset: the container serves the
# site at the root, unlike GitHub Pages which serves it under /<repo>/.
RUN yarn build

# Stage 2 — source the static-web-server binary.
FROM joseluisq/static-web-server:${SERVER_VERSION}-alpine AS sws

# Stage 3 — final runtime image, ~5 MB from scratch.
FROM scratch
ARG SERVER_VERSION=2.36.1
ENV SERVER_VERSION=${SERVER_VERSION}

LABEL description="Solidarity Café — website of the Ukrainian solidarity café" \
      org.opencontainers.image.source="https://github.com/LarysaShashuk/ua-solidarity-cafe"

# This is a multi-page static export (/ and /cafe/), not an SPA, so unknown
# paths must return Next's 404 page rather than fall back to the home page with
# a 200. (SERVER_FALLBACK_PAGE, the SPA option, is intentionally not set.)
ENV SERVER_ROOT=/public \
    SERVER_ERROR_PAGE_404=/public/404.html \
    SERVER_PORT=80

COPY --from=sws /usr/local/bin/static-web-server /
COPY --from=node-build /app/out /public

EXPOSE 80
STOPSIGNAL SIGQUIT

ENTRYPOINT ["/static-web-server"]
