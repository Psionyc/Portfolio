# Samuel Ige · Psyone

[Portfolio](https://psyone.dev) · [Fly preview](https://psyone-portfolio.fly.dev) · [Security research](https://psyone.dev/security)

Nuxt 4 serves Nigerian English (`ng`, HTML `en-NG`) at the root. The US English version lives under `/en`. Both use the same professional record and naira pricing. The editorial layout is the homepage. The old preview path `/concept` redirects to it.

## Development

Use Node 24.15 or later in the 24.x series and the pnpm version pinned in `package.json`. Run `corepack enable` if pnpm is unavailable. Bun 1.5 is optional for local development.

```sh
pnpm install --frozen-lockfile
pnpm dev --host 127.0.0.1 --port 3171
```

Run `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build` before deployment. Use `pnpm preview` to try the Node build. For a Bun build, run `pnpm build:bun` followed by `pnpm start:bun`. Each build selects the matching Nitro preset and native SQLite connector. Rebuild before switching runtimes.

## Editing the portfolio

- Set the name, public email address and social profile links in `app/app.config.ts`.
- Edit the page copy in `content/en/`, the project records in `content/en/projects/` and the shared locale strings in `i18n/locales/`.
- Record public results once in `app/utils/security-record.ts` for the homepage and security page. Update the snapshot date in `app/components/content/Security.vue`. Sherlock shows some Immunefi competitions too. Avoid adding their totals together.
- Review rates in `app/components/ServiceList.vue`. The services link directly to a prefilled enquiry form.
- Keep `public/Samuel-Ige-Resume.pdf`, `public/og.png`, `public/psyone.webp` and `public/llms.txt` in sync with changes to the profile.
- Motion Mini provides entrance and scroll effects. The site respects the visitor’s reduced-motion preference.

## Contact

Copy `.env.example` to `.env` for local delivery. Set `NUXT_PRIVATE_EMAIL` to `psyone@psyone.dev` and use a valid Resend sending key for `NUXT_PRIVATE_RESEND_API_KEY`. Keep both values out of source control. The verified sender is `portfolio@mails.psyone.dev` and replies go to the visitor. Without both runtime settings the form opens the visitor’s email app.

## Fly.io

The Dockerfile uses pnpm for a frozen install, builds the server with Bun and runs the bundle as UID and GID 65532 in the pinned distroless Bun image. The deployed server listens on port 3000. `GET /api/hello` is the health check.

```sh
docker compose -f docker-compose.local.yml up --build
fly config validate
fly deploy --local-only --ha=false
fly checks list
fly ips list
fly certs list
```

Use Fly secrets for the two contact settings. The Docker build context excludes local environment files. The GitHub workflow also requires a Fly deployment token authorised for the app named in `fly.toml`.

## Credits

Based on [Canvas](https://github.com/hugorcd/canvas) by [HugoRCD](https://github.com/HugoRCD) and contributors, under the [Apache 2.0 licence](LICENSE). The original template’s writing archive is retained. The Immunefi and Sherlock marks identify the respective public profiles.
