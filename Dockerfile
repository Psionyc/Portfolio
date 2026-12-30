FROM oven/bun:1.5.0-distroless@sha256:68cb4fac8a13b70a8f4921ef471fef7978959debf5b7381210665a873b354df2 AS runtime

FROM node:24-trixie-slim AS build
WORKDIR /app
ENV NUXT_TELEMETRY_DISABLED=1
RUN corepack enable
COPY package.json pnpm-lock.yaml .npmrc ./
RUN pnpm install --frozen-lockfile --ignore-scripts
COPY --from=runtime /usr/local/bin/bun /usr/local/bin/bun
COPY . .
RUN bun --bun run build

FROM runtime AS final
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000
WORKDIR /app
COPY --from=build /app/.output/ ./.output/
USER 65532:65532
EXPOSE 3000
CMD [".output/server/index.mjs"]
