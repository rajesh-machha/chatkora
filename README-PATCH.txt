CHATKORA Storefront — v1.3.30 Patch
Restore Header Link Mouse Hover Effect

Baseline: v1.3.29 — Header Active-Link Color Fix.
Changed file:
- src/app/globals.css — complete stylesheet with a final hover-state override.
Unchanged file:
- src/app/page.tsx — included unchanged.

Fix:
- Restores the original header link hover colour from the baseline stylesheet: var(--orange).
- Keeps the active section link deep green (#075D2A) with mint underline (#6FBF3D) when not hovered.
- On mouse hover, the hovered header link changes to the original orange hover colour.
- Active-section tracking and all other navigation behavior from v1.3.29 remain unchanged.
- Product shadows and all previously approved product styling remain unchanged.

Validation:
No npm build, Cloudflare preview or browser visual test was run.
