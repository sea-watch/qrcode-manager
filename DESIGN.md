---
name: QR Code Manager · Sea-Watch
description: Sea-Watch's internal QR code tool, dressed in the sea-watch.org campaign language.
colors:
  navy: "#001f29"
  navy-soft: "#3d5662"
  sky: "#17affa"
  signal-yellow: "#ffe601"
  warm-ground: "#faf4ef"
  paper: "#ffffff"
  hairline: "rgba(0, 31, 41, 0.18)"
  green: "#2f7d4b"
  green-light: "#edf6f0"
  red: "#c4001a"
  red-deep: "#9e0015"
  red-light: "#fff0f1"
typography:
  display:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  display-mobile:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline-mobile:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  cta:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.2
  body-lg:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.5
  caption:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label-sm:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.5
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "40px"
  section: "72px"
components:
  button-primary:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.navy}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "10px 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
  button-primary-active:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "10px 22px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
  button-small:
    typography: "{typography.caption}"
    padding: "6px 12px"
    height: "36px"
  button-danger:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
  button-danger-hover:
    backgroundColor: "{colors.red-deep}"
    textColor: "{colors.paper}"
  button-slab:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "16px 32px"
    height: "64px"
    width: "100%"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "10px 14px"
    height: "48px"
  panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "24px 32px 32px"
  status-active:
    backgroundColor: "{colors.green-light}"
    textColor: "{colors.green}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
  status-paused:
    backgroundColor: "{colors.warm-ground}"
    textColor: "{colors.navy-soft}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
  form-error:
    backgroundColor: "{colors.red-light}"
    textColor: "{colors.red}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
---

# Design System: QR Code Manager · Sea-Watch

## Overview

**Creative North Star: "A Sea-Watch Page Doing an Office Job"**

The tool borrows the visual language of sea-watch.org (a binding brand commitment) and applies it to a plain office tool: a create form, a table of codes, and a sign-in field. Navy ink on a warm off-white ground, white work panels framed by heavy navy rules, signal-yellow square buttons, and the sky-blue logo hanging from the header bar. Nothing is rounded, nothing casts a shadow, and depth comes from rule weight alone.

Density is moderate and deliberate. The audience is non-technical staff who use the tool now and then, so type is large, labels are bold and plain, and every action is a bordered button with a word on it. The world rejects the generic SaaS dashboard: rounded cards, stat tiles, soft shadows and a grey ground are all absent from the build and do not belong in it.

Motion is limited to 180ms colour inversions on buttons. Confirmation feedback (such as "Copied") swaps the label in place instead of using toasts or overlays.

**Key Characteristics:**
- Warm off-white ground, white panels, navy 4px frame rules.
- Signal-yellow actions that invert to white on hover and to navy on press.
- Zero radius everywhere, no shadows; the only glow is the 4px sky focus ring.
- Inter in four weights, with bold navy headings at tight tracking.
- A hanging logo box and a full-width yellow slab CTA as the two signature moves.

## Colors

A three-ink campaign palette (navy, signal yellow, sky blue) on warm paper, with green and red held back for state.

### Primary
- **Deep Sea Navy** (navy): All text, every rule and border, the landing's full-bleed field, the pressed state of buttons, and the dialog backdrop (at 60% opacity). This is the ink of the system.
- **Signal Yellow** (signal-yellow): The fill of primary buttons and the slab CTA, plus text selection. It marks what to press and nothing else.

### Secondary
- **Rescue Sky** (sky): The colour of the official Sea-Watch logo and the 4px focus ring. Nothing else uses it.

### Tertiary
- **Safe Harbour Green** (green, on green-light): The "Active" status chip and "Copied" link feedback.
- **Alarm Red** (red, on red-light; red-deep on hover): Destructive buttons, invalid input borders, and error messages.

### Neutral
- **Warm Ground** (warm-ground): The page background, the paused-status chip fill, and the background of a row in edit mode.
- **Paper** (paper): Header bar, work panels, inputs, secondary buttons, the dialog, and the landing panel.
- **Soft Navy** (navy-soft): Secondary text such as hints, meta lines, summaries, the slug prefix, the paused-status chip, and paused-row names.
- **Hairline** (hairline): The 1px divider between table rows, the only light rule in the system.

### Named Rules
**The Contrast-Over-Fidelity Rule.** Green and red are darkened from the site's #4ba66c and #f80000 to the recorded values so state text passes WCAG AA on its own light fills. Brand fidelity never overrides legible state text.

**The Sky Is Reserved Rule.** Sky blue appears only in the logo and the focus ring. A sky-blue button, link or chip breaks the world.

**The Print Is Black Rule.** Exported and previewed QR images stay pure black on white (the qrcode library defaults), never navy, so scanners and printers get maximum contrast.

## Typography

**Display Font:** Inter (self-hosted via next/font, weights 400/500/600/700), falling back to the system sans stack
**Body Font:** Inter

**Character:** A single grotesque in four weights. Headings are bold with -0.02em tracking and line-height 1.1; body text is regular at 1.5. The voice is direct campaign signage, not editorial.

### Hierarchy
- **Display** (700, 3.5rem, 2.25rem under 760px): Landing headline only.
- **Headline** (700, 2.75rem, 2rem under 760px): The page title ("Your QR codes").
- **Title** (700, 1.5rem): Panel headings. Smaller bold titles at 1.375rem (dialog) and 1.25rem (empty state) follow the same treatment.
- **Body Large** (400, 1.125rem): The count summary and landing copy (max 46ch), with tabular numbers in summaries.
- **Body** (400, 1rem, line-height 1.5): Default text, inputs, buttons (at 700). Row names are 1rem/700.
- **Label** (700, 0.9375rem): Form field labels; the "(optional)" suffix drops to 500 in soft navy. The table body also sits at 0.9375rem.
- **Caption** (400, 0.875rem): Hints, signed-in line, small buttons (at 700).
- **Label Small** (700, 0.8125rem): Table column headers, mobile cell labels, status chips. Sentence case, no uppercase tracking.

### Named Rules
**The Bold Means Label Rule.** Weight 700 marks headings, labels, buttons and numbers. Weights 500 and 600 appear only on secondary emphasis (optional markers, strong inline values, confirm prompts).

**The Tabular Count Rule.** Scan counts and summary figures use tabular numerals; counts in the table are 1.125rem/700.

## Layout

A single centred column with a 1240px max width and 24px side padding (16px under 760px). The page stacks the title block, then panels, with a 40px gap (28px on mobile) and 72px top / 96px bottom padding (48px / 64px on mobile). Panels pad 32px horizontally (20px on mobile); panel headers sit at 24px top.

The create form is a three-column grid with 24px gaps, collapsing to one column at 960px. The codes table uses `table-layout: fixed` with a colgroup (name 34%, link 28%, destination 38%, QR 292px, scans 96px, actions 192px) and a 1080px minimum width inside a horizontal scroller, so the inline delete confirmation and edit mode never shift the columns. Status sits under the row name, not in its own column. Edit mode takes over the whole row on the warm ground, with a 1fr / 1fr / 2fr field grid.

Under 760px the table becomes stacked cards: the header row hides, each row becomes a grid (name and scans on top, then link, destination, QR and actions, each with a bold label) separated by 4px navy rules.

The landing is a full-bleed navy field (120px top padding, 72px on mobile) holding a white panel of at most 720px whose bottom edge is the slab CTA.

### Named Rules
**The Fixed Grid Rule.** Tables declare their column widths. State changes inside a row (confirm, edit, copied) must not reflow neighbouring columns.

## Elevation & Depth

The system is entirely flat: no box-shadows. Hierarchy comes from rule weight and ground contrast: white paper panels sit on the warm ground inside 4px navy frames, 2px navy rules mark inputs, small buttons and QR previews, and a 1px hairline separates table rows. The only overlay is the QR dialog, framed by a 4px rule over a 60% navy backdrop.

### Shadow Vocabulary
- **Focus ring** (`box-shadow: 0 0 0 4px #17affa`, or `outline: 4px solid #17affa` with no offset): Keyboard focus on inputs and the slug field. This is a state indicator, not elevation.

### Named Rules
**The Rule-Weight Rule.** Depth is three rule weights: 4px navy (frames, header, table head, slab top), 2px navy (inputs, small controls, chips), 1px hairline (row dividers). Do not add a fourth weight or a shadow.

## Shapes

Square corners everywhere (0px radius): buttons, inputs, panels, chips, the dialog, even the dot inside the status chip is an 8px square. The signature silhouette is the logo box: a 112px white square (80px on mobile) with 4px navy sides and bottom and no top border, hanging 40px below the header's bottom rule as on sea-watch.org.

## Components

### Buttons
Solid, square signage with a heavy rule.
- **Shape:** Square (0px), 4px navy border, 48px minimum height, 10px 22px padding, 700 weight.
- **Primary:** Signal-yellow fill, navy text.
- **Hover / Active:** Hover inverts yellow to white; press inverts to navy with white text. Transitions run on background, colour and border at 180ms with `cubic-bezier(0.22, 1, 0.36, 1)`, and are removed under reduced motion. Disabled is 55% opacity with no hover change.
- **Secondary:** White fill, inverting to navy with white text on hover and press. This is the default for row actions, downloads, Log out and Close.
- **Small:** 36px height, 6px 12px padding, 2px border, 0.875rem, 16px icons.
- **Danger:** Red fill and border with white text, darkening to red-deep on hover. Used only on the confirming delete button.
- **Slab:** The full-width CTA that forms a panel's bottom edge: 64px tall, 4px top rule only, 1.25rem label at left and an inline SVG arrow at right (space-between).
- **Segmented:** Small secondary buttons joined into one control with overlapping 2px rules (PNG / JPG / SVG / Copy). The focused segment lifts above its neighbours so the focus ring stays whole.

### Chips
- **Style:** A status chip with a 2px border in its text colour, an 8px square dot, 0.8125rem/700, and 4px 10px padding.
- **State:** "Active" is green on green-light; "Paused" is soft navy on warm ground. Paused rows also soften the name to soft navy and fade the QR preview to 50%.

### Cards / Containers
- **Corner Style:** Square (0px).
- **Background:** Paper on the warm ground.
- **Shadow Strategy:** None; see Elevation & Depth.
- **Border:** 4px navy on every side.
- **Internal Padding:** 24px top, 32px sides and bottom (20px on mobile).

### Inputs / Fields
- **Style:** White, 2px navy border, square, 48px minimum height, 10px 14px padding. The label sits above (bold) and the hint below (caption, soft navy).
- **Focus:** A 4px sky ring drawn as a box-shadow. A slug field with a fixed prefix (for example `/r/`) puts the ring on the wrapper.
- **Error:** The border turns red via `aria-invalid`. Form and list errors render as a red-light box with a 2px red border, 600-weight red text and an inline SVG alert icon.

### Navigation
- **Header:** A white bar, 76px tall (64px on mobile), with a 4px navy bottom rule. It holds the hanging logo box, the app name (1.125rem/700, hidden on mobile), and on the right the signed-in email (caption, soft navy, hidden on mobile) and a small secondary Log out button.

### Copy Link
A borderless inline button: underlined URL text (1px, thickening to 2px on hover, 4px offset) with a 16px inline SVG copy icon. On success the label swaps to "Copied" in green for 1.8s. Destination URLs clamp to three lines.

### QR Preview and Dialog
A 96px pure-black QR on white with 6px padding and a 2px navy frame, which opens a `<dialog>` with a zoom-in cursor. The dialog has a 4px navy frame, a maximum width of 420px, 28px padding, centred content and a 300px pixelated QR. It closes from a secondary button or a backdrop click.

### Inline Delete Confirm
The row's action stack is replaced in place by a short bold prompt with Danger and Cancel small buttons. Cancel takes autofocus. The fixed column widths keep the row from shifting.

### Empty State
A bold 1.25rem title with soft-navy body text (max 60ch) that tells the user where to start, inside the codes panel.

## Do's and Don'ts

### Do:
- **Do** frame every work surface with the 4px navy rule on a white panel over the warm ground (#faf4ef).
- **Do** make the primary action signal yellow with navy text, inverting to white on hover and to navy on press.
- **Do** keep every corner at 0px, including chips, dots and the dialog.
- **Do** use the 4px sky focus ring (#17affa) for every focusable element.
- **Do** use the darkened green (#2f7d4b) and red (#c4001a) for state text, never the site's lighter originals.
- **Do** declare fixed column widths on tables so in-row state changes do not shift the grid.
- **Do** keep QR images pure black on white for print.
- **Do** show feedback in place (label swaps, inline confirms) instead of with toasts.

### Don't:
- **Don't** add border-radius, box-shadows, stat tiles, or a grey ground; the brief rejected the SaaS-dashboard look.
- **Don't** use sky blue for anything except the logo and focus.
- **Don't** use green or red decoratively; they mean active/copied and destructive/error only.
- **Don't** use a typeface other than Inter.
- **Don't** tint exported QR codes navy or any brand colour.
