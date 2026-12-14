---
name: Otávio Costa Garcia · Nutricionista
description: Editorial nutrition consultancy system pairing dark clinical authority on `/` with a warm ivory campaign surface on `/start-2027`.
colors:
  base-black: "#0e0e11"
  charcoal-surface: "#121216"
  graphite-card: "#16161b"
  elevated-ink: "#1e1e24"
  ivory-canvas: "#faf7f2"
  linen-surface: "#f2ece1"
  paper-white: "#ffffff"
  sand-elevated: "#e8dfcf"
  warm-offwhite: "#f2ede6"
  sand-secondary: "#b8b2a7"
  warm-muted: "#9b9488"
  campaign-ink: "#111114"
  campaign-secondary: "#46423b"
  campaign-muted: "#625c53"
  brand-bronze: "#cc8f46"
  champagne: "#e8c48f"
  deep-bronze: "#7d511d"
  deepest-bronze: "#633f14"
typography:
  display:
    fontFamily: "Sora, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2rem, 5.2vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Sora, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "8px"
  btn: "10px"
  md: "12px"
  lg: "16px"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  section: "clamp(4.5rem, 8.5vw, 7.5rem)"
  container-max: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.brand-bronze}"
    textColor: "{colors.base-black}"
    rounded: "{rounded.btn}"
    padding: "0.78rem 1.45rem"
  button-primary-hover:
    backgroundColor: "{colors.champagne}"
  campaign-button-primary:
    backgroundColor: "{colors.campaign-ink}"
    textColor: "{colors.ivory-canvas}"
    rounded: "{rounded.btn}"
    padding: "0.78rem 1.45rem"
  campaign-button-primary-hover:
    backgroundColor: "{colors.deep-bronze}"
    textColor: "{colors.paper-white}"
  card-surface:
    backgroundColor: "{colors.graphite-card}"
    rounded: "{rounded.lg}"
    padding: "1.65rem"
  campaign-card-surface:
    backgroundColor: "{colors.paper-white}"
    rounded: "{rounded.lg}"
    padding: "clamp(1.5rem, 3vw, 2.25rem)"
---

# Design System: Otávio Costa Garcia · Nutricionista

## Overview

**Creative North Star: "The Editorial Consultation Room"**

The visual system balances clinical authority and calm digital organization without sensationalism or supplement-store tropes. The primary site (`/`, `/privacidade`, `/descadastro`) operates in deep charcoal and bronze (`#0E0E11` / `#CC8F46`), while the seasonal campaign surface (`/start-2027`) translates the exact same typographic voice, spacing cadence, and brand symbol onto a warm ivory editorial palette (`#FAF7F2` / `#111114` / `#7D511D`) via scoped CSS custom properties.

**Key Characteristics:**
- Pure CSS token architecture (`app/tokens.css`, `app/globals.css`) with route-scoped theme overrides (`app/start-2027/start-2027.css`) and zero utility-framework bloat.
- Alternating canvas and surface bands separated by 1px hairline rules (`section--surface`).
- Strict CFN-compliant restraint: zero before-and-after imagery, zero fabricated testimonials, zero unverified numeric transformation claims, and tabular numerals across schedules, phases, and credentials.

## Colors

Warm neutrals paired with metallic bronze/champagne accents, tuned for WCAG AA+ contrast in both dark and light modes.

### Primary
- **Brand Bronze** (`#CC8F46`): Official symbol fill (`BrandSymbol`), primary CTA fill on dark surfaces, active accents, and decorative watermarks.
- **Champagne** (`#E8C48F`): Hover CTA fill (`11.7:1` with `#0E0E11`) and interactive text highlight on dark surfaces.
- **Deep Bronze** (`#7D511D`): Accessible text, icons, indices, and diagram spokes on `#FAF7F2` (`~6.1:1`) and `#FFFFFF` (`~6.8:1`) in the light campaign theme.
- **Deepest Bronze** (`#633F14`): Link hover and diagram node titles on light surfaces (`~8.4:1` on `#FAF7F2`).

### Neutral (Dark Incumbent — `/`)
- **Base Black** (`#0E0E11`): Primary page canvas and dark-button ink.
- **Charcoal Surface** (`#121216`): Alternating section surface (`section--surface`).
- **Graphite Card** (`#16161B`): Elevated cards, portal container, and form panels.
- **Elevated Ink** (`#1E1E24`): Subtle secondary surfaces and skeletons.
- **Warm Off-White** (`#F2EDE6`), **Sand Secondary** (`#B8B2A7`), **Warm Muted** (`#9B9488`): Primary, secondary, and metadata text roles on dark surfaces.

### Neutral (Light Campaign — `/start-2027`)
- **Ivory Canvas** (`#FAF7F2`): Primary campaign canvas (`--surface-light`).
- **Linen Surface** (`#F2ECE1`): Alternating section surface (`section--surface`).
- **Paper White** (`#FFFFFF`): Primary cards, dossier sheet, checkout box, and inputs wrapper.
- **Campaign Ink** (`#111114`), **Campaign Secondary** (`#46423B`), **Campaign Muted** (`#625C53`): High-contrast typography roles on ivory and white (`17.3:1`, `9.1:1`, `6.3:1`).

### Named Rules
**The Accessible Bronze Rule.** `#CC8F46` and `#9A6A2F` are reserved for fills, strokes, icons, and large marks on dark grounds; text and `>= 3:1` non-text strokes over `#FAF7F2`/`#FFFFFF` step down to `#7D511D` or `#633F14`.

## Typography

**Display Font:** `Sora` (weights `600`, `700`, `800`) via `next/font/google`  
**Body Font:** `Inter` (weights `400`, `500`, `600`) via `next/font/google`

**Character:** Geometric clarity in headings paired with neutral, readable prose at comfortable line lengths (`54ch`–`68ch`) and `tabular-nums` on structured schedules and metadata.

### Hierarchy
- **Display (`h1`)** (`800`, `clamp(2rem, 5.2vw, 3.5rem)`, `1.06–1.08`, `-0.025em`): Hero headlines only, `text-wrap: balance`.
- **Headline (`h2`)** (`700`, `clamp(1.75rem, 3vw, 2.25rem)`, `1.15`, `-0.02em`): Section titles.
- **Title (`h3`)** (`500–700`, `1.0625rem`–`1.65rem`): Card, dossier, and track headings.
- **Body (`p`, `li`, `dd`)** (`400`, `1rem`, `1.6`): General copy capped at `62ch`–`68ch`.
- **Label (`dt`, metadata, nav)** (`500`, `0.75rem`–`0.875rem`): Form labels, specifications, and navigation links.

## Layout

Centered container (`min(72rem, calc(100% - 2 * clamp(1.25rem, 4vw, 3.5rem)))`) with generous section padding (`clamp(4.5rem, 8.5vw, 7.5rem)`). Desktop uses asymmetric 2-column grids for Hero (`1.18fr / 0.82fr` on `/start-2027`, `1.2fr / 0.8fr` on `/`), 2-column tracks/context/offer grids, and 3-column grids for phases and ecosystem summaries, collapsing cleanly to single-column stacks below `48rem`–`60rem`.

## Elevation & Depth

Surfaces are flat-by-default and rely on tonal background stepping (`canvas` -> `charcoal/linen` -> `surface/white`) and crisp `1px` hairline borders rather than drop shadows. Hover states shift border opacity/accent color (`180ms cubic-bezier(0.16, 1, 0.3, 1)`) without heavy shadow elevation.

## Shapes

Consistent soft architectural corners: `8px` (`--radius-sm`) for inputs and small tabs, `10px` (`--radius-btn`) for action buttons, `12px` (`--radius-md`) for callout boxes, `16px` (`--radius-lg`) for primary cards and panels, and `999px` (`--radius-pill`) for status tags and period pills.

## Components

### Buttons
- **Shape:** `10px` radius (`--radius-btn`), `min-height: 46px`, `padding: 0.78rem 1.45rem`, `font-weight: 600`.
- **Primary (`/`):** `#CC8F46` fill with `#0E0E11` ink; hover shifts to `#E8C48F`.
- **Primary (`/start-2027`):** `#111114` fill with `#FAF7F2` ink; hover shifts to `#7D511D` with `#FFFFFF` ink.
- **Secondary:** Transparent fill with `1px` strong border; hover shifts border to bronze and tints background.

### Cards / Dossier Panels
- **Corner Style:** `16px` (`--radius-lg`), single `1px` border (`--border-subtle` / `--border-strong`), zero drop-shadow.
- **Internal Padding:** `clamp(1.5rem, 3vw, 2.25rem)`.

### Inputs / Fields
- **Style:** `min-height: 46px`, `8px` radius, `1px solid var(--border-strong)`, background matching the canvas token (`#0E0E11` dark / `#FAF7F2` light).
- **Focus:** `2px solid var(--accent-bronze)` outline with `3px` offset (`:focus-visible`).

### Navigation
- Sticky `4.75rem` bar with `backdrop-filter: blur(12px)`, brand symbol + name/CRN on the left, horizontal section links on desktop (`>= 56rem`), and an accessible mobile drawer closing on `Escape` and restoring focus.

### Four-Pillars Diagram (`PillarsDiagram`)
- Responsive SVG (`viewBox="0 0 460 380"`) using CSS custom properties (`--diagram-*`, `vector-effect: non-scaling-stroke`) so dark and light themes both preserve `>= 3:1` structural contrast across desktop and `390px` mobile.

## Do's and Don'ts

### Do:
- **Do** isolate campaign palette overrides inside scoped route classes (`.start-2027-theme`, `:has(.start-2027-theme)`) so `/` dark mode remains untouched.
- **Do** keep `44px+` touch targets, `:focus-visible` outlines, and `prefers-reduced-motion: reduce` support across all interactive controls.
- **Do** keep commercial pricing and checkout URLs parameterized via `lib/config/` and environment variables rather than hardcoding placeholder amounts.

### Don't:
- **Don't** place eyebrows/kickers above headings on new surfaces (`NewsletterSection` carries legacy `.newsletter-eyebrow` on `/`, intentionally disabled on `/start-2027` via `editorialBelowHeading`, and not canonized as a house rule).
- **Don't** combine `1px` borders with wide ambient `box-shadow`s ("ghost cards") on panels or banners.
- **Don't** include before-and-after photos, fabricated testimonials, or guaranteed numerical weight/muscle outcomes.
