---
name: Technical Archive
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#bdc8ce'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#879298'
  outline-variant: '#3e484d'
  surface-tint: '#6cd3f7'
  primary: '#6cd3f7'
  on-primary: '#003543'
  primary-container: '#269dbe'
  on-primary-container: '#002e3b'
  inverse-primary: '#006780'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#ffb873'
  on-tertiary: '#4b2800'
  tertiary-container: '#c98031'
  on-tertiary-container: '#412200'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#b7eaff'
  primary-fixed-dim: '#6cd3f7'
  on-primary-fixed: '#001f28'
  on-primary-fixed-variant: '#004e61'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#ffdcbf'
  tertiary-fixed-dim: '#ffb873'
  on-tertiary-fixed: '#2d1600'
  on-tertiary-fixed-variant: '#6a3b00'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.2'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style
The design system is centered on the concept of a "Technical Archive"—a digital repository that balances editorial elegance with engineering precision. It is designed for a Fullstack Developer who values clarity, performance, and documentation as a craft.

The aesthetic draws from modern minimalism and high-end editorial layouts. It avoids decorative trends like gradients or blurs, favoring structural integrity, generous negative space, and disciplined alignment. The emotional response should be one of quiet confidence, reliability, and meticulous attention to detail.

## Colors
The palette is monochromatic and grounded, using "Warm Graphite" shades to provide depth without the harshness of pure black. 

- **Primary (Petroleum Blue):** Reserved strictly for interactive states, key call-to-actions, and subtle technical highlights (e.g., git branch lines or status indicators).
- **Background (#121212):** The base canvas.
- **Surface (#1A1A1A):** Used for cards, code blocks, and section containers to create subtle hierarchy.
- **Text:** High-contrast white for headers ensures readability, while Zinc-toned grays for body text reduce eye strain and establish an editorial hierarchy.

## Typography
This design system utilizes **Geist** for its systematic, technical, yet highly legible personality. It mimics the clarity of developer tools while maintaining an editorial flow. **JetBrains Mono** is introduced for technical metadata and code snippets to reinforce the fullstack identity.

Headings should use tighter letter spacing and line heights to feel "locked in." Body text uses a generous 1.6 line height to facilitate long-form reading of project case studies.

## Layout & Spacing
The layout follows a strict **12-column fixed grid** on desktop, centered within the viewport. Spacing is derived from an 8px base unit.

- **Negative Space:** Sections are separated by large vertical gaps (120px+) to allow the work to breathe.
- **Alignment:** Content should be predominantly left-aligned to mirror code structure and editorial lists.
- **Mobile:** On mobile, the grid collapses to 4 columns with 20px side margins. Typography scales down slightly, but maintains the same line-height ratios.

## Elevation & Depth
In line with the "Technical Archive" style, depth is achieved through **Tonal Layering** and **Fine Outlines** rather than dramatic shadows.

- **Borders:** All interactive cards and containers use a 1px solid border (`#27272A`). 
- **Surface Lift:** When an element needs to feel "above" the background, change the background color from `#121212` to `#1A1A1A`.
- **Shadows:** Use a single, discrete shadow for hovered states: `0 4px 20px rgba(0,0,0,0.4)`. It should be barely perceptible, serving only to provide a subtle "lift" from the page.

## Shapes
A "Rounded" setting (8px to 12px) is used to soften the technical precision, making the professional portfolio feel modern and approachable rather than cold.

- **Standard Elements:** 8px radius (Buttons, Input fields).
- **Large Containers:** 12px radius (Project cards, Image containers).
- **Interactive Pills:** Use full `rounded-full` (pill-shape) for tags and status indicators.

## Components
### Buttons
- **Primary:** Solid `#0891B2` with white text. No gradients. Rectangular with 8px radius.
- **Secondary:** Transparent background with a 1px border (`#27272A`). Subtle color shift to `#FFFFFF` on hover.

### Cards
Project cards should be treated as "files." They feature a 1px border, a background of `#1A1A1A`, and a clear metadata header using `label-caps` typography.

### Input Fields
Strictly rectangular with 1px borders. Focus states should use a 1px primary color outline—never a glow or shadow.

### Code Snippets
Used for showing technical snippets. Use a darker background (`#000000`) within the `#1A1A1A` surface to create a "nested" look.

### Tags / Chips
Small, low-contrast pills. Background: `#27272A`, Text: `text-secondary`. Used for tech stack listing (e.g., React, Node.js, PostgreSQL).