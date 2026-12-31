CHATKORA Storefront — v1.3.58
Contact Form Required-Field Indicator Refinement

Baseline: user-uploaded app(20261231-151902).zip

Change:
- Required asterisks remain inline beside Full name, Email address, I'm enquiring as, and Your message.
- Removed the flex-column label behaviour that could place the asterisk on a separate line.
- Added spacing above each input/select/textarea instead, preserving the form's vertical rhythm.
- Required HTML attributes and validation are unchanged.
- Phone number and Subject remain optional; no new validation requirements were introduced.

Files:
- src/app/globals.css — complete stylesheet
- src/app/page.tsx — included unchanged for a self-contained patch

Validation:
- Source inspected and CSS replacement applied.
- Next.js build and browser visual validation have not been run.
