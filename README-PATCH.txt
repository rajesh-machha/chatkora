CHATKORA Storefront v1.3.50 — Hamburger Menu Text Position Stability Patch

Purpose
- Prevent menu labels from shifting when a navigation item is clicked or becomes active.
- Keep the active/hover treatment colour-only.
- Remove the active pseudo-element underline that was being introduced as an additional flex item.
- Keep icon position fixed; no vertical transform on hover/active.

Files
- src/app/globals.css — complete stylesheet, with v1.3.50 overrides appended.
- src/app/page.tsx — unchanged from v1.3.49; included for a self-contained patch.

Apply
1. Back up the existing files.
2. Extract this ZIP into the project root and overwrite the matching files.
3. Run npm run dev and test all four mobile menu items.

Validation
- Source-level inspection only. No Next.js build or browser interaction test was run.
