# DocuExtracts source export

This repository contains the DocuExtracts source snapshot deployed on October 17, 2026, including the blue theme, grid-aware image table extraction, editable table cells, and popup readability fix.

## Run locally

1. Install Node.js 22.13 or newer and pnpm (the exact pnpm version is in package.json).
2. Run `pnpm install --frozen-lockfile`.
3. Run `node scripts/prepare-assets.mjs` to restore the browser OCR engines, English/Tamil OCR data, and PDF worker from installed dependencies.
4. Run `pnpm dev` for local development or `pnpm build` for a production build.

The application uses Cloudflare Workers and a D1 database. See README.md for runtime setup and migrations, and COMMERCIAL_SETUP.md for payment integration. Runtime secrets must be configured separately; none are included in this export. Hosted user records, uploaded documents, contact submissions, and local database state are not exported.

Generated browser assets, loose OCR cache data, TypeScript build caches, node_modules, and deployment output are intentionally excluded. Restore browser assets with the script above before building. This GitHub repository is a source copy; it does not automatically deploy the hosted site.

Source snapshot: `813a076f7dab7be8a35e7be0b21777d514251050`.
