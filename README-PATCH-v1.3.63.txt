CHATKORA Storefront — v1.3.63
Feature Strip Light Sage Background & Contact Form Required-Field Layout Fix

Files:
- src/app/page.tsx
- src/app/globals.css

Changes:
1. Feature strip background changed to light sage green #F3F5D7. Existing icons,
   text, separators, spacing and responsive layout are unchanged.
2. Contact form field labels now wrap their label text and required asterisk in
   a .field-label span. This fixes the flex-column layout issue that placed the
   asterisk on a separate line. Required validation attributes are unchanged.
3. Phone number and Subject remain optional. Full name, Email address,
   I'm enquiring as, and Your message remain required.

Apply by replacing the two files at the same paths in the project.
No product assets or other sections are changed.
Validation: source-level patch prepared; Next.js build and browser visual
validation have not been run.
