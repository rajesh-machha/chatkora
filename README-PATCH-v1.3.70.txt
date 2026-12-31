CHATKORA v1.3.70 — B2B Section CTA and Image Halo

Changes
1. Updated the B2B section button label to “Start a Business Enquiry”.
2. Added a soft light-green radial gradient circle behind the product imagery in the right-hand B2B visual area. The gradient is centred on the product composition and fades transparently outwards.
3. Kept the product artwork, callout, section layout, dimensions and other page content unchanged.

Files
- src/app/page.tsx
- src/app/globals.css

Regression scope
- The CSS addition is scoped to .b2b-pack-stack and its existing product/callout children.
- No other sections or shared button styles were changed.

Validation
- Source-level checks and ZIP integrity should be performed after packaging.
- No Next.js build or browser-based visual regression test is claimed by this patch.
