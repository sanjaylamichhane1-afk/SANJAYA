# SANGAN Café — Design System (Phase 1)

## Brand
- Name: SANGAN Café
- Tagline: "A Little Escape, A Lot of Comfort."
- Personality: Elegant, Minimalist, Organic, Contemporary, Welcoming, Premium but accessible.

## Colours
| Token | Hex | Use |
|---|---|---|
| --color-forest | #263D32 | Primary, headings, dark surfaces |
| --color-cream | #E9E1D1 | Background |
| --color-coffee | #A66F45 | Accent, CTAs, links |
| --color-sage | #C5C6A0 | Badges, secondary accents |
| --color-white | #FFFFFF | Surfaces |
| --color-dark | #292B27 | Body text |

## Typography
- Headings: Cormorant Garamond (300–700)
- Body: DM Sans (300–700)
- Scale: display / h1–h4 / body-lg / body / body-sm / caption

## Spacing
8px base scale: --space-1 … --space-32. Section vertical padding clamp(3rem,6vw,6rem).

## Radii
sm 4px, md 8px, lg 16px, xl 24px, pill 999px, full 50%.

## Shadows
xs → xl elevation scale; inset for inputs.

## Motion
Durations: fast 150ms, base 250ms, slow 400ms, xslow 700ms. Easings: standard, emphasized, decelerate, accelerate. Reduced-motion respected.

## Breakpoints
sm 480, md 768, lg 1024, xl 1280, 2xl 1536.

## Components
Buttons (primary/secondary/ghost/link), Navbar, Card, Image styles, Grid, Section, Divider, Badge, Input, Footer.

## Files
- assets/css/foundations/tokens.css — CSS variables
- assets/css/foundations/typography.css — typography hierarchy
- assets/css/components/components.css — reusable component styles
- assets/svg/logo.svg — editable SVG logo
- docs/design-system.md — this document

## Project structure
```
sangan-cafe/
├── index.html
├── assets/
│   ├── css/
│   │   ├── foundations/
│   │   │   ├── tokens.css
│   │   │   └── typography.css
│   │   ├── components/
│   │   │   └── components.css
│   │   └── main.css
│   ├── js/
│   │   └── main.js
│   ├── images/
│   ├── fonts/
│   └── svg/
│       └── logo.svg
├── pages/
├── docs/
│   └── design-system.md
└── README.md
```
Homepage not built yet (Phase 2).
