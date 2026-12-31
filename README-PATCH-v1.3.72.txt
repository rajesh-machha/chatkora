CHATKORA Storefront — v1.3.72
B2B Mobile Callout / Product Image Overlap Fix

Issue:
The circular “FOR YOUR FOOD BUSINESS” callout overlapped the 5 kg tub image on mobile.

Change:
- On viewports up to 680px, moved the circular callout below the two product images.
- Increased the B2B product-stage height to provide a dedicated callout area.
- Kept the callout centred and retained its existing styling and copy.
- Desktop and tablet callout positioning is unchanged.

Regression scope:
- CSS-only adjustment; page.tsx is included unchanged for the established patch workflow.
- No product images, product sizing, product rotations, copy, navigation, forms, or business logic changed.

Apply:
Replace src/app/globals.css with the included file. The included src/app/page.tsx is unchanged and provided for reference/consistent patch packaging.

Validation:
Source-level CSS review and ZIP integrity check only. A Next.js build and browser visual regression tests have not been run.
