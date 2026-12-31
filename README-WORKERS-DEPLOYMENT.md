# Cloudflare Workers deployment

This repository targets the existing Worker `chatkora` and uses OpenNext Cloudflare.

## Cloudflare Workers Builds

| Setting | Value |
|---|---|
| Repository | `rajesh-machha/chatkora` |
| Root directory | `/` |
| Production branch | `main` |
| Build command | `npm run deploy` |

Store required Cloudflare credentials as protected build secrets in Cloudflare. Do not place credentials in source files or commit them to GitHub.

## OpenNext files

- `open-next.config.ts` defines the Cloudflare adapter configuration.
- `wrangler.jsonc` defines the Worker entry, assets, compatibility flag, observability, and self-reference binding.
- `package.json` exposes `build`, `preview`, and `deploy` scripts.

Wrangler is an internal dependency of the OpenNext Cloudflare adapter. The intended workflow is through the OpenNext npm scripts and Cloudflare Workers Builds, not a separate manual Wrangler workflow.

## Commands

```bash
npm ci
npm run dev
npm run build
npm run preview
npm run deploy
```

Before production, validate a preview deployment and confirm that the target Cloudflare account and Worker are correct.
