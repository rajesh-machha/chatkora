# CHATKORA Storefront – Mockup v0.6

A responsive, interactive Next.js storefront concept for CHATKORA. This is a design/prototype baseline only; it is not a production commerce implementation.

## Technology
- Next.js 15.5.31 / React 19 / TypeScript
- OpenNext Cloudflare adapter 1.21.2
- Wrangler 4.177.0
- Cloudflare Workers deployment configuration
- Lucide React icons

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build / Cloudflare preview
```bash
npm run build
npm run preview
```
Deploy only after environment and Cloudflare service configuration have been reviewed:
```bash
npm run deploy
```

## Prototype interactions
- Responsive navigation
- Product cards and add-to-bag actions
- Shopping bag drawer with quantity controls and subtotal
- B2B enquiry modal with local demo confirmation

## Important prototype boundaries
- Product pack visuals are individual crops extracted from the user-supplied CHATKORA packaging graphics. They are raster source-art extractions, not studio product photography or print-ready packaging files.
- Displayed prices are placeholders, not approved commercial prices.
- Product availability and shelf-life claims are intentionally not asserted.
- Checkout, payment, customer accounts, inventory, order management and enquiry submission are not connected.
- The logo image in `public/brand/` is a reference crop from the approved CHATKORA Brand Identity Guidelines v1.2 page. It is not the original transparent master asset. Replace it with the approved transparent master PNG when that exact asset is available in the project working files. Do not redraw or alter the logo.

## Version
v0.2 – Balanced heritage-meets-contemporary visual refinement, 31 December 2026.

v0.3 – Product packaging concept refinement, 31 December 2026.
- Refined the 250 g glass jar concept with a clearer glass silhouette, metallic-look lid, heritage label hierarchy and weight marker.
- Refined the 200 g resealable stand-up pouch concept with visible top seal/zipper cues, label hierarchy and a small illustrative product window.
- Reworked the 15 g three-side-seal single-serve sachet into a horizontal flat-pack concept with sealed edges and easy-tear notch cue.
- Updated the B2B visual stack to reflect the single-serve sachet format.
- Preserved existing navigation, cart and B2B demo interactions.
- All pack artwork remains conceptual; final dimensions, materials, claims, artwork and regulatory declarations require approval and validation.


## v0.2 refinement notes
- Applied the balanced heritage-meets-contemporary food-commerce direction.
- Removed duplicate CHATKORA text beside the full approved logo artwork in the header.
- Updated site typography to align more closely with the brand direction: Poppins for interface emphasis, Lato for body copy, and retained Playfair Display for editorial headings.
- Refined hero messaging, spacing, visual scale, product-card hierarchy and footer brand presentation.
- Preserved the v0.1 product/cart and B2B demo interactions.
- The logo asset remains a reference crop from the approved brand artwork; replace it with the exact approved transparent master asset before production.
- Prices and product visuals remain illustrative; no checkout, payment or enquiry transmission is connected.


## v0.5 – Extracted packaging assets integrated (31 December 2026)
- Reverted the rejected v0.4 direction; v0.3 is the code baseline for this release.
- Extracted individual front-facing product visuals for the 15 g single-serving sachet, 200 g retail pouch and 250 g glass jar from the supplied CHATKORA packaging artwork.
- Replaced CSS-drawn pack concepts in product cards, cart thumbnails, homepage hero and B2B visual area with the extracted product images.
- Added source-crop fallback files alongside the transparent-cutout versions under `public/products/`.
- Kept the complete portfolio graphics out of the storefront; they are source material only.
- No packaging claims, nutritional values, FSSAI details or other product claims have been approved or newly introduced by this change. Existing placeholder prices and prototype-only commerce behaviours remain unchanged.
- Extraction quality is constrained by the supplied composite graphics. Higher-resolution isolated product renders can replace these assets later without changing the product-image integration approach.


## v0.6 asset packaging correction
This corrective package includes all six product image assets under `public/products/` referenced by the storefront. The three display assets are `chatkora-15g-sachet.webp`, `chatkora-200g-pouch.webp`, and `chatkora-250g-glass-jar.webp`; corresponding source crops are retained alongside them.


## v0.8 — Premium product image integration

Integrated the five user-supplied transparent product renders: 15 g sachet, 100 g pack, 200 g pack, 250 g glass jar and 5 kg food-service tub. The 15 g, 200 g and 250 g products remain the featured initial launch formats. The 100 g and 5 kg formats are shown separately as planned concepts, not live offers. Product claims, pricing and regulatory details remain provisional.


## v0.8 — Modern product-led hero

- Reworked the homepage hero into an editorial copy panel paired with a deep-green product stage.
- Featured the supplied 15 g sachet, 200 g pouch and 250 g glass jar renders at larger scale.
- Added format labels, subtle botanical accents, layered lighting and responsive mobile composition.
- Existing product catalogue, cart demo and B2B enquiry demo are retained.


## v0.9 — Typography and readability pass
- Increased desktop navigation and header action text sizes.
- Raised body copy, product information, buttons, footer links, modal labels and cart text for readability.
- Adjusted mobile typography separately to preserve responsive layout.
- Kept very small decorative lettering inside product artwork and ornamental elements intentionally compact.
