---
name: Geometric Pop
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#494454'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#7b7486'
  outline-variant: '#cbc3d7'
  surface-tint: '#6d3bd7'
  primary: '#6b38d4'
  on-primary: '#ffffff'
  primary-container: '#8455ef'
  on-primary-container: '#fffbff'
  inverse-primary: '#d0bcff'
  secondary: '#a43073'
  on-secondary: '#ffffff'
  secondary-container: '#fc79bd'
  on-secondary-container: '#76014e'
  tertiary: '#765700'
  on-tertiary: '#ffffff'
  tertiary-container: '#956e00'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#ffd8e7'
  secondary-fixed-dim: '#ffafd3'
  on-secondary-fixed: '#3d0026'
  on-secondary-fixed-variant: '#85145a'
  tertiary-fixed: '#ffdf9f'
  tertiary-fixed-dim: '#f9bd22'
  on-tertiary-fixed: '#261a00'
  on-tertiary-fixed-variant: '#5c4300'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
typography:
  headline-xl:
    fontFamily: Outfit
    fontSize: 61px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Outfit
    fontSize: 39px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Outfit
    fontSize: 31px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '500'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  headline-xl-mobile:
    fontFamily: Outfit
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.1'
  headline-lg-mobile:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1152px
  section-gap: 96px
  gutter: 24px
  margin-mobile: 20px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
---

## Brand & Style
The design system is built on a "Stable grid, wild decoration" philosophy. It balances the structural integrity of a traditional layout with high-energy, tactile elements that feel physical and interactive. The brand personality is optimistic, youthful, and unapologetically bold, targeting creative platforms, modern social tools, or high-engagement startups.

The design style is a hybrid of **Modern Minimalism** and **Brutalism**, utilizing heavy "ink" borders and "Pop Shadows" (hard, non-diffused drop shadows) to create a sense of depth that feels like layered paper or stickers rather than digital glass.

## Colors
The palette is rooted in a warm, "paper-like" cream background to reduce eye strain and provide a premium, tactile feel. The foreground uses a deep slate to ensure maximum legibility and "ink-heavy" contrast. 

Vibrant pops of Violet, Hot Pink, Amber, and Mint act as functional and decorative markers. Use the Primary Violet for main calls to action, while the Secondary, Tertiary, and Quaternary colors should be used for category labeling, decorative accents, and status indicators to maintain an energetic, "candy-coated" aesthetic.

## Typography
This design system uses a **Major Third (1.25)** type scale to create dramatic hierarchy. **Outfit** is utilized for headings to provide a geometric, friendly, and high-impact look. **Plus Jakarta Sans** is used for body and labels to maintain readability while echoing the rounded, modern character of the display face.

Headings should typically be set in "Ink Slate" (#1E293B). For maximum "Pop," use Quaternary or Secondary colors for specific high-lighted words within a headline.

## Layout & Spacing
The layout follows a fixed-grid philosophy with a maximum width of 1152px (6xl). This ensures the "stable grid" remains consistent on ultra-wide monitors. Spacing is generous, with 96px gaps between major sections to allow the "wild decorations" room to breathe.

On mobile, margins compress to 20px, and section gaps reduce to 48px. Components should use a strict 8px-based spacing system for internal padding to maintain a structured feel amidst the playful visuals.

## Elevation & Depth
Depth is created through **Hard Pop Shadows** rather than blurs. This mimics a physical collage or sticker aesthetic.

- **Level 1 (Static):** 4px 4px 0px #1E293B. Used for default cards and buttons.
- **Level 2 (Hover):** 6px 6px 0px #1E293B. Elements should translate -2px -2px on hover to "lift" towards the user.
- **Level 3 (Active/Pressed):** 2px 2px 0px #1E293B. Elements should translate 2px 2px from the default state to feel "pushed" into the page.

All borders are "chunky" 2px Slate (#1E293B), ensuring every element has a clear, defined boundary.

## Shapes
Shapes are exaggerated and friendly. The system uses a baseline of 16px (radius-md) for standard components, while decorative elements and primary buttons utilize a pill-shape (radius-full) to enhance the "Candy" aesthetic. Larger containers like "Sticker Cards" use 24px (radius-lg).

## Components

### Candy Button
The primary action element. Features a `radius-full` (pill) shape, 2px Slate border, and the Primary Violet fill. On hover, the button uses an elastic bounce `cubic-bezier(0.34, 1.56, 0.64, 1)` and increases the Pop Shadow depth.

### Sticker Card
Cards are white surfaces with a 2px Slate border and `radius-lg` corners. They must always feature a Pop Shadow. For a "wilder" look, randomize the Pop Shadow color using the Secondary or Tertiary palette.

### Input Fields
Inputs use `radius-sm` (8px) and a 2px Slate border. On focus, the border remains slate, but a 4px Tertiary (Amber) "glow" (non-blurred offset) appears behind the input.

### CRT Loader
A unique brand moment. When the app loads or transitions, apply a full-screen overlay with a slight green tint, scanline patterns, and a "static" flicker. The animation should mimic a vintage tube TV powering on—shrinking from a horizontal line to a full display.

### Navigation
The navigation is a fixed element in the top-right corner, designed to look like a floating "dock." Links are bold Outfit text that change to the Secondary Pink color on hover with an underline that is 4px thick.