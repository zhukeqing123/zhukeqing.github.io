---
name: Crimson Editorial
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#37393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#debfc1'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#a58a8c'
  outline-variant: '#574143'
  surface-tint: '#ffb2ba'
  primary: '#ffb2ba'
  on-primary: '#67001f'
  primary-container: '#b73e54'
  on-primary-container: '#ffe3e5'
  inverse-primary: '#a9334a'
  secondary: '#fab4b8'
  on-secondary: '#4f2227'
  secondary-container: '#6a383c'
  on-secondary-container: '#e7a3a7'
  tertiary: '#d1c79d'
  on-tertiary: '#373012'
  tertiary-container: '#b5ab83'
  on-tertiary-container: '#463f20'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffd9dc'
  primary-fixed-dim: '#ffb2ba'
  on-primary-fixed: '#400010'
  on-primary-fixed-variant: '#881a34'
  secondary-fixed: '#ffdadb'
  secondary-fixed-dim: '#fab4b8'
  on-secondary-fixed: '#350e13'
  on-secondary-fixed-variant: '#6a383c'
  tertiary-fixed: '#eee3b7'
  tertiary-fixed-dim: '#d1c79d'
  on-tertiary-fixed: '#211b02'
  on-tertiary-fixed-variant: '#4e4727'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
  border-soft: '#E88E8C'
  accent-hover: '#F99AAC'
typography:
  display-hero:
    fontFamily: Playfair Display
    fontSize: 120px
    fontWeight: '700'
    lineHeight: 110%
    letterSpacing: -0.02em
  display-hero-mobile:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 110%
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 120%
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 130%
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 140%
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 160%
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 160%
  label-caps:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 100%
    letterSpacing: 0.1em
  label-md:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 100%
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-mobile: 20px
  section-padding-desktop: 120px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

This design system is crafted for a high-impact, personal brand that balances professional authority with a warm, editorial sensibility. The brand persona is **confident, sophisticated, and intellectual**, moving away from standard corporate aesthetics toward a "boutique" or "gallery" feel. 

The chosen style is **Minimalist Editorial with High-Contrast accents**. It relies on large-scale typography and a bold, monochromatic-adjacent color story to create depth without the need for photography. Visual interest is generated through abstract geometric motifs, subtle rose-particle backgrounds, and precise line-work. The absence of images is compensated for by the dramatic interplay between the creamy headlines and the deep burgundy canvas, evoking the feeling of a premium physical publication.

## Colors

The palette is anchored in a sophisticated "Rose and Burgundy" spectrum, departing from traditional UI neutrals to create an immersive, warm environment.

- **Primary (#B73E54):** The foundational canvas. It should be used for large surface areas to establish the brand's warmth.
- **Secondary (#381015):** Used for structural grounding—navigation bars, deep panels, and areas requiring high visual density.
- **Tertiary (#F9EDC1):** The "Creamy Yellow" reserved exclusively for high-level typographic impact and primary headlines.
- **Neutral (#FFFFFF):** Pure white, used strictly for body copy and high-legibility labels.
- **Named Colors:**
    - `border-soft` (#E88E8C) is a desaturated rose used for hairline dividers and container outlines.
    - `accent-hover` (#F99AAC) provides a luminous highlight for interactive states and focus indicators.

## Typography

The typography system creates a rhythmic contrast between the **authoritative, serif elegance** of Playfair Display and the **utilitarian clarity** of DM Sans.

- **Headlines:** Use Playfair Display for all emotional and structural markers. The `display-hero` size is intended to be the primary visual element of the site, often replacing the need for imagery.
- **Body & UI:** DM Sans provides a neutral, modern counterpoint. It ensures that data-heavy sections like the timeline and skill grids remain highly readable.
- **Styling Note:** Use `label-caps` for section overlines (e.g., "01 / ABOUT") to enhance the editorial "magazine" aesthetic.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop to maintain the precise composition of an editorial spread. 

- **Desktop (1440px):** Content is contained within a 1200px max-width, 12-column grid. Large vertical "breathing room" (120px+) between sections is mandatory to preserve the premium feel.
- **Mobile Adaptations:** At the 768px breakpoint, the grid transitions to a single-column flow with 20px side margins. Typography scales down significantly to ensure the hero headline does not overflow.
- **Rhythm:** Use an 8px base unit for internal component spacing (`stack` variables), but use fluid, large-scale padding for section transitions to create a sense of "pacing" during scroll.

## Elevation & Depth

This design system avoids heavy shadows, instead using **Tonal Layers and Soft Outlines** to convey hierarchy.

- **Surfaces:** Depth is achieved by placing `#381015` (Secondary) cards or panels atop the `#B73E54` (Primary) background. 
- **Outlines:** Use `border-soft` at 1px thickness for all card boundaries and timeline strokes. This creates a "blueprint" or "etched" look that feels more intentional than blurred shadows.
- **Interaction:** Upon hover, elements do not "lift" (shadow); instead, they transition their border color or background tint toward `accent-hover`, emphasizing a flat but responsive digital surface.

## Shapes

The shape language is **Refined and Structured**. While the brand is "warm," it maintains a professional edge through controlled geometry.

- **Radius:** A standard 0.5rem (8px) radius is applied to cards and buttons to soften the interface without making it appear "bubbly" or juvenile.
- **Geometric Accents:** Decorative motifs should use perfectly sharp circles or 45-degree angled lines, contrasting the soft-rounded corners of the functional UI components.
- **Timeline Nodes:** Use small, solid circular nodes on the vertical experience line to maintain a minimalist, infographic feel.

## Components

### Buttons
- **Primary:** Solid `#B73E54` (or a slightly darker variation if on a light surface) with `tertiary` (Cream) text. Rounded corners at 8px.
- **Ghost:** `border-soft` 1px outline with white text. Transition to `accent-hover` on interaction.

### Timeline (Work Experience)
- A single 1px vertical line in `border-soft`. 
- Dates and Role titles in Playfair Display; bullet points in DM Sans. 
- Use the dark secondary color for the "container" of each experience block to differentiate from the main background.

### Chips (Skills)
- Small, low-profile containers with 1px `border-soft`. No fill.
- Text in `label-md` using white or `accent-hover`.

### Cards (Learning & Exploration)
- Deep panels using `#381015` with a subtle 1px border.
- Generous internal padding (32px) to ensure typography has room to "breathe."

### Navigation
- A fixed, slim bar using the `#381015` background.
- Links utilize `label-caps`. The active state or hover state should trigger a color shift to `accent-hover` (#F99AAC) with a subtle underline.