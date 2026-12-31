# CHATKORA Storefront

Next.js storefront prototype deployed to the existing Cloudflare Worker `chatkora` using the OpenNext Cloudflare adapter.

## Stack

- Next.js 15.5.31
- React 19.1.0
- TypeScript 5
- `@opennextjs/cloudflare` 1.21.2
- Cloudflare Workers

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Build and deploy

The project is configured for Cloudflare Workers through OpenNext. `wrangler.jsonc` is consumed internally by the adapter; no separate manual Wrangler workflow is required.

```bash
npm run build
npm run preview
npm run deploy
```

For Cloudflare Workers Builds, connect `rajesh-machha/chatkora`, use `/` as the root directory, select `main` as the production branch, and set the build command to:

```bash
npm run deploy
```

Configure the Cloudflare account credentials required by Workers Builds as protected secrets in the Cloudflare dashboard. Never commit API tokens, account secrets, `.dev.vars`, or local credentials.

## Cloudflare configuration

- Worker name: `chatkora`
- Worker entry: `.open-next/worker.js`
- Static assets: `.open-next/assets`
- Compatibility flag: `nodejs_compat`
- Self-reference service binding: `WORKER_SELF_REFERENCE` → `chatkora`

Keep the service binding name aligned with the deployed Worker. Confirm the account, Worker name, compatibility date, and bindings in the Cloudflare dashboard before production deployment.

## Storefront scope

This is a frontend prototype. Product images are stored under `public/products/`. Displayed prices are placeholders. Checkout, payment processing, customer accounts, inventory, order management, and live B2B enquiry submission are not connected.

Packaging claims, nutritional values, FSSAI details, shelf-life statements, and other product declarations are provisional and must be validated before publication or sale.

## Release notes

**v0.9 storefront baseline** — Modern product-led hero, supplied product renders, and typography/readability refinements.

**Worker integration v1.2 Clean** — Documentation consolidated; deployment instructions and project configuration are presented in one consistent place. Storefront UI and product assets are unchanged from the v0.9-based integration package.
