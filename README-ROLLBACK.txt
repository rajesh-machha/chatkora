CHATKORA Storefront — v1.3.11 Rollback Patch
Rollback of v1.3.10 Product-Anchored Captions

Restore point:
The exact src/app/page.tsx and src/app/globals.css files from the user's uploaded app(7).zip, which was the source used to prepare v1.3.10.

Files included:
- src/app/page.tsx
- src/app/globals.css

Purpose:
Undo the v1.3.10 JSX restructuring and its appended product-anchored caption CSS. This restores both files byte-for-byte to the app(7).zip versions.

Important:
This rollback restores the app(7).zip baseline, not a separately reconstructed v1.3.9 state. If the local project contained additional edits made after app(7).zip, those edits will also be overwritten in these two files. Keep a copy of the current files before applying if they contain other work.

Validation:
Restored files were extracted directly from app(7).zip and packaged without further edits. No npm build or browser test was run.
