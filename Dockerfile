# Stage 1: Build Stage
FROM node:22-alpine AS build

WORKDIR /app

RUN apk add --no-cache python3 make g++ libc6-compat

RUN corepack enable
RUN corepack prepare pnpm@9.15.9 --activate

COPY pnpm-lock.yaml package.json ./


RUN pnpm install

COPY . .

ENV NODE_OPTIONS=--max-old-space-size=4096

RUN pnpm build

# Stage 2: Final Stage
FROM node:22-alpine AS final

WORKDIR /app

ENV NODE_ENV=production

COPY --from=build /app/.output .output

RUN apk add --no-cache curl


EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]
