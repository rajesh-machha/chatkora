CHATKORA Storefront — v1.3.62
Mobile Experience Card Product Visibility Fix

Issue
On mobile, the three experience-card backgrounds used background-size: cover inside a 230px-tall card. The square background images were vertically cropped from the centre, cutting off the upper portions of the product packs.

Change
- Increased mobile experience-card height to 320px.
- Set the background image to 100% auto and aligned it to center top.
- Preserved the desktop card dimensions and background behaviour.
- Preserved card copy, typography, colour treatment, links and all other page behaviour.

Files
- src/app/globals.css — complete stylesheet, with a final mobile-only override.
- src/app/page.tsx — unchanged, included for a self-contained patch.

Apply
Extract this patch over the project root, allowing src/app/globals.css to replace the existing file. page.tsx is unchanged.

Validation
Source-level CSS inspected. Build and device/browser visual testing have not been run in this environment.
