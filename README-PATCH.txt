CHATKORA v1.3.87 — Contact Form Typography Restoration & Privacy Note Refinement

Baseline: User-uploaded source archive README.zip (source tree includes src/app/page.tsx and src/app/globals.css).

Changes in src/app/globals.css:
- Contact form labels: 16px.
- Input, select and textarea text: 16px.
- Input and textarea placeholder text: 15px.
- Submit button text: 16px.
- “We’ll use these details only to respond to your enquiry.”: 14px, line-height 1.55.
- Existing required-field note remains 12px.

No JSX, form validation, field names, layout structure, footer, branding, or other sections were changed.

Apply by replacing src/app/globals.css with the file in this patch.
Validation: source-level review and ZIP integrity check. Next.js build and browser visual regression tests were not run.
