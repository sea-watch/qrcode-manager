# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Sea-Watch communications and campaign staff (press, fundraising, campaigns), most of them not technical. They make QR codes for flyers, posters, banners and events, and check now and then how often a code has been scanned. They sign in with their Sea-Watch Keycloak account; every authenticated user in the organisation's realm has access by design.

## Product Purpose
Internal tool for creating and managing QR codes that point to editable redirects. A printed code stays valid while its destination can be changed or paused later. Success: a colleague can create a code, download it in a print-ready format and hand it to a designer or printer without help, and can later see its scan count or change where it points.

## Operating Context
- Used occasionally, around campaign and print deadlines, mostly on desktop. Sometimes checked on a phone.
- Public redirect URLs: `/q/{code}` (random code) and `/r/{slug}` (friendly slug). Every scan is counted (no CDN caching).
- QR images are exported as PNG, JPG or SVG for print and design work.
- Hosted on Netlify, with storage in Netlify Blobs and login through Sea-Watch Keycloak (OIDC).

## Capabilities and Constraints
- Create a code with a name, a target URL (http/https/tel/mailto/sms) and an optional friendly slug (letters, numbers, `-`, `_`).
- Edit the name, target and slug; pause and reactivate; delete.
- Copy the public link, copy the QR image, download it as PNG, JPG or SVG.
- Per-code visit counts; per-visit records (with a hashed IP) are kept indefinitely.
- Records are scoped per user: each person sees only the codes they created.
- Interface language: English (current copy).

## Brand Commitments
- The app must match the visual identity of https://sea-watch.org/ (Sea-Watch e.V.'s own site). The user made this binding.
- Use the official Sea-Watch logo (the mark from sea-watch.org), stored locally.

## Evidence on Hand
- Sea-Watch logo SVG taken from the sea-watch.org header.
- There is no product data, metrics or testimonials to show; none should be invented.

## Product Principles
1. Non-technical colleagues should succeed without help: plain language and obvious next steps.
2. The printed code is the product: exports must be reliable and print-ready.
3. It should be clearly a Sea-Watch tool, consistent with the public site, not a generic dashboard.
4. Destructive or public-facing changes (delete, pause, retarget) must be deliberate.
