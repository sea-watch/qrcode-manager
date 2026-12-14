---
version: 1
slug: "app-admin-adminclient-tsx"
primary_target: "app/admin/AdminClient.tsx"
related_targets: ["app/page.tsx","app/globals.css"]
---

# Surface: QR Code Manager admin + sign-in landing

Mode: Operate. Comms/campaign staff (non-technical) create a QR code, download it for print, and occasionally check scans, pause a code or change its target. Occasional use, desktop first, sometimes on a phone.

Constraints: world pinned by the user, matching https://sea-watch.org/. Official Sea-Watch logo. English copy. Keep all existing functions (create, edit, pause, delete, copy link, copy/download PNG/JPG/SVG, scan counts, federated logout).

## Direction contract

THESIS: The admin is a Sea-Watch page doing an office job. It refuses the generic SaaS dashboard (rounded cards, stat tiles, soft shadows, grey ground) and uses the site's square, bold-bordered campaign language around a plain create-form-plus-table tool.

OWN-WORLD: Warm off-white #faf4ef ground. White work panels framed by 4px navy #001f29 rules. Inter throughout, bold navy headings. Signal-yellow #ffe601 square slab buttons with navy text that invert to white on hover. Sky blue #17affa only for the logo and 4px focus rings. Zero radius, no shadows. Green #4ba66c for active and red #f80000 for destructive/error states only.

STORY: Staff see their codes at a glance, make a new one in one step with plain guidance on the link it will produce, grab a print-ready file, and trust that delete/pause are deliberate.

FIRST VIEWPORT: White header bar with a 4px navy bottom rule. The logo sits in a 112px white box with 4px navy borders, hanging over the rule as on sea-watch.org, with the app name and signed-in email and Log out on the right. Below: a large bold "Your QR codes" title with a one-line count summary (codes · active · scans), then the create panel (labelled inputs, a live preview of the public link, and a full-width yellow slab "Create QR code" button), then the codes table.

FORM: User-pinned world (sea-watch.org), Operate mode, code-led. A pinned world beats the roll, so concept-seed was not run and there is no seed reference.

SIGNATURE: Hanging logo box plus yellow slab CTA with navy rule. Motion: 150–200ms colour inversions on buttons only; "Copied" feedback swaps the label in place.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
