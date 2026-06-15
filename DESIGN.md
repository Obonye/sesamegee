---
name: Divine Editorial
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c8'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c6c6c7'
  primary: '#ffffff'
  on-primary: '#2f3131'
  primary-container: '#e2e2e2'
  on-primary-container: '#636565'
  inverse-primary: '#5d5f5f'
  secondary: '#e9c349'
  on-secondary: '#3c2f00'
  secondary-container: '#af8d11'
  on-secondary-container: '#342800'
  accent-plum: '#6b4a86'
  accent-plum-deep: '#3a2750'
  tertiary: '#ffffff'
  on-tertiary: '#3d2f00'
  tertiary-container: '#ffe08b'
  on-tertiary-container: '#7b6100'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#ffe08b'
  tertiary-fixed-dim: '#eac249'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#584400'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-hero:
    fontFamily: Playfair Display
    fontSize: 120px
    fontWeight: '400'
    lineHeight: 110px
    letterSpacing: -0.04em
  display-hero-mobile:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '400'
    lineHeight: 60px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '400'
    lineHeight: 72px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 44px
  headline-md:
    fontFamily: Raleway
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  body-lg:
    fontFamily: Raleway
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Raleway
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  margin-desktop: 80px
  margin-mobile: 24px
  gutter: 24px
  section-padding: 160px
  element-gap: 32px
---

## Brand & Style

This design system establishes a high-fashion, editorial aesthetic tailored for a premier Gospel artist. The brand personality is **Divine, Elegant, and Authoritative**, blending the spiritual significance of the message with a modern, cosmopolitan execution.

The visual style is a fusion of **Minimalism** and **High-Contrast Boldness**. It relies on expansive whitespace, dramatic typographic scales, and a "less is more" philosophy where imagery is treated as high-art. The interface acts as a silent gallery, providing a sophisticated backdrop that amplifies the artist’s presence and the cultural resonance of their work.

- **Primary Motif:** Intentional asymmetry and overlapping elements (typography over photography).
- **Tone:** Premium and professional, avoiding typical religious clichés in favor of contemporary luxury.
- **Emotional Response:** Awe, serenity, and a sense of "Modern Excellence."

## Colors

The palette is rooted in a high-contrast foundation of **Rich Black** and **Crisp White**, representing the clarity and depth of the artist’s message. 

- **Primary (White):** Used for massive headlines and primary body text to ensure maximum legibility against dark backgrounds.
- **Secondary (Gold):** Deep Gold is reserved for "Divine Accents"—interactive states, subtle borders, and prestigious labeling. It should be used sparingly to maintain its value.
- **Tertiary (Plum):** A deep, liturgical royal plum (`--plum` / `--plum-deep`) is the third voice—worship's colour of royalty. Use it even more sparingly than gold: tonal glows for depth, the odd accent or status, never as a primary text colour. Gold and plum should rarely touch at full strength; let black hold them apart.
- **Neutral (Black/Greys):** The background is a deep, rich black (#0f0f0f) to allow photography to "pop" and to create a cinematic, high-fashion atmosphere. Soft greys are used for secondary metadata and low-priority labels.

## Typography

Typography is the primary voice of this design system. We utilize a high-contrast pairing of a sophisticated Serif and a versatile, elegant Sans-Serif.

1.  **Playfair Display (Headlines):** Used for large-scale editorial statements. Its classic, high-contrast serifs evoke the refined atmosphere of high-end fashion publications.
2.  **Raleway (Body/Subheads):** A clean, elegant Sans-Serif that provides a neutral balance to the expressive serif.
3.  **Space Mono (Captions/Data):** Used for technical details like tour dates or metadata, adding a modern, precise "agency" feel to the layout.

**Scalability:** Hero text should be massive, often spanning the width of the screen or bleeding off the edges to create a sense of scale.

## Layout & Spacing

The layout philosophy is based on a **Fixed Grid** with generous, "breathing" margins. 

- **Grid:** A 12-column grid for desktop, 4-column for mobile.
- **Section Padding:** Deep vertical padding (160px+) is required between major content blocks to emphasize the "Editorial" feel and prevent the UI from feeling cluttered.
- **Alignment:** Use extreme horizontal alignment. For example, left-aligning a headline while right-aligning the body text in the adjacent column to create dynamic tension.
- **Photography:** Images should often be full-bleed or occupy at least 8 columns of the grid to maintain visual impact.

## Elevation & Depth

This design system avoids traditional shadows to maintain its flat, editorial integrity. Depth is instead achieved through:

- **Tonal Layering:** Using subtle dark-grey surfaces (#1A1A1A) on top of pure black backgrounds to define cards or containers.
- **Overlays:** Text elements should occasionally overlap image containers with "Difference" or "Multiply" blend modes to create a layered, graphic design feel.
- **Glassmorphism (Subtle):** Navigation bars use a high-blur backdrop filter (30px+) with a 10% white tint to provide a sophisticated, frosted glass effect over background imagery.
- **Borders:** Ultra-thin (0.5px - 1px) borders in Gold or Muted Grey define sections without adding visual weight.

## Shapes

To balance the bold editorial style with contemporary digital comfort, this design system utilizes **Rounded (0.5rem / 8px)** corners for all primary elements including buttons, images, and containers. 

This softening of the visual language moves away from strict architectural sharpness toward a more approachable, modern "Lifestyle" aesthetic. While the typography remains expressive and high-fashion, the rounded edges provide a sense of refined finish and premium software craftsmanship. Large containers or featured imagery should utilize the `rounded-lg` (1rem) or `rounded-xl` (1.5rem) tokens to emphasize this more fluid, high-end feel.

## Components

### Buttons
- **Primary:** Solid White background with Black text. Rounded corners (8px). All-caps typography using `label-caps`.
- **Secondary:** Transparent background with a 1px Gold border. Text in Gold. Rounded corners (8px).
- **Ghost:** Text-only with a Gold underline that expands on hover.

### Input Fields
- Underline style with subtle corner rounding on focus. No box containers. 
- Placeholder text in Muted Grey. On focus, the underline transitions from White to Gold.

### Cards (Events/Discography)
- Consistent aspect ratios for images with rounded corners (8px).
- Typography placed directly below the image with no container padding.
- Use `label-caps` for dates/categories and `headline-md` for titles.

### Lists (Tour Dates)
- Horizontal rows separated by thin 0.5px grey dividers.
- Date on the left, Venue/City in the center, and a rounded "Ticket" button on the right.
- Hover state: The entire row background shifts to a very dark grey (#111).

### Navigation
- Minimalist top bar. Left-aligned logo (Wordmark). 
- Right-aligned links in `label-caps`.
- Mobile navigation is a full-screen overlay with massive `headline-lg` links.