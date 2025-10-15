# Repository Guidelines

## Project Structure & Module Organization
- `app/` holds the Nuxt application: UI pieces in `components/`, route shells in `pages/`, reusable logic in `composables/`, and shared styles/assets under `assets/`.
- `content/` stores Markdown-driven sections surfaced via `@nuxt/content`; author new entries with front matter for titles and ordering.
- `public/` exposes static files (favicons, manifest, social images) served verbatim.
- `server/` contains API handlers, email templates, and route middleware; co-locate supporting utilities beside each handler.
- Localization strings live in `i18n/`; update locale JSON/YAML in tandem with content changes.

## Build, Test, and Development Commands
- `pnpm install` syncs dependencies (required after pulling lockfile updates).
- `pnpm dev` runs the Nuxt dev server with HMR at the configured port.
- `pnpm build` produces the production bundle in `.output/`; pair with `pnpm preview` to smoke-test the build.
- `pnpm generate` builds static assets for edge deployments.
- `pnpm lint` and `pnpm lint:fix` enforce ESLint rules; run before every PR.
- `pnpm typecheck` runs `tsc --noEmit` to catch typing regressions early.

## Coding Style & Naming Conventions
- Follow the repo `.editorconfig`: 2-space indentation, LF endings, UTF-8 encoding, trailing newline.
- Prefer composition-friendly Vue components with `<script setup lang="ts">` and PascalCase filenames.
- Keep composables and utilities in kebab-case files exporting camelCase functions.
- ESLint extends `@nuxt/eslint-config`; resolve warnings instead of suppressing them.

## Testing Guidelines
- Add integration or unit tests with Vitest + Nuxt test utils (create `tests/**/*.spec.ts`).
- Mirror component names in test filenames (`Button.spec.ts`) and arrange describe blocks by feature.
- Run `pnpm lint` and `pnpm typecheck` at minimum; include Vitest coverage when backend logic changes.

## Commit & Pull Request Guidelines
- Follow concise, present-tense messages (`feat: add hero carousel`, `fix(contact): guard API errors`).
- Reference issue IDs when relevant and mention any config or schema migrations.
- PRs must summarize changes, list verification steps (`pnpm build`, `pnpm lint`), and attach UI screenshots for visible updates.
- Request review from a maintainer and wait for green CI before merging.

## Environment & Deployment Notes
- Copy `.env.example` to `.env` for local secrets; never commit secrets.
- Use `pnpm deploy` (wrapping `nuxthub deploy`) once builds pass locally.
- Docker assets (`Dockerfile`, `docker-compose.local.yml`) support parity testing; rebuild images after dependency changes.
