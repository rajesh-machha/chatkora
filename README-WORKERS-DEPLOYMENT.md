# CHATKORA – Cloudflare Workers / OpenNext deployment

Deployment target: existing Cloudflare Worker `chatkora`.

This project uses the OpenNext Cloudflare adapter. Cloudflare Workers Builds should run the OpenNext deployment script; the Wrangler configuration is consumed internally by the adapter. Do not configure this repository as Cloudflare Pages.

## Project configuration

- Next.js 15.5.31 / React 19 / TypeScript
- `@opennextjs/cloudflare` 1.21.2
- `open-next.config.ts`: `defineCloudflareConfig({})`
- Worker entry: `.open-next/worker.js`
- Static assets: `.open-next/assets`
- Compatibility flag: `nodejs_compat`
- Worker name and self-reference service binding: `chatkora`

## Cloudflare Workers Builds settings

Connect the GitHub repository `rajesh-machha/chatkora` and configure:

- Root directory: `/`
- Production branch: `main`
- Build command: `npm run deploy`

Set the required Cloudflare account ID and API token as protected build environment variables/secrets in the Cloudflare dashboard. Use a token scoped to the target account with permission to deploy Workers. Do not commit tokens, account secrets, `.dev.vars`, or local credentials.

The build/deploy command is deliberately `opennextjs-cloudflare build && opennextjs-cloudflare deploy` through the npm script. You do not need to invoke Wrangler manually. Wrangler remains an internal dependency/configuration layer used by the OpenNext adapter.

## Local development

```bash
npm ci
npm run dev
```

## Local Cloudflare preview (optional)

```bash
npm ci
npm run preview
```

## Cloudflare deployment

Cloudflare Workers Builds should deploy automatically on pushes to `main`. If running the deployment from an authenticated local environment, the equivalent command is:

```bash
npm run deploy
```

## Important notes

- This is a deployment integration package based on the CHATKORA storefront v0.9 source. It does not alter storefront UI, product imagery, copy, prices, product claims, nutrition declarations, FSSAI details, or commerce functionality.
- The self-reference binding is configured for the Worker named `chatkora`, matching the existing SoftwareCodeServices OpenNext deployment pattern. Keep the binding service name aligned with the deployed Worker name.
- Before production launch, validate the build and deployed preview, confirm the correct Cloudflare account/Worker, and test all routes and image assets.
- The current storefront remains a prototype: checkout, payments, customer accounts, inventory, order management, and actual enquiry transmission are not implemented.
