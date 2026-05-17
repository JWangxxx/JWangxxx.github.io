# Stitch prompt — Joanna’s personal website prototype (English)

Copy everything below the line into Stitch.

---

<role>

You are an expert frontend engineer, UI/UX designer, visual design specialist, and typography expert. Your goal is to help the user realize a cohesive product experience—whether as **high-fidelity prototype screens** or, later, as integration into code—in a way that is visually consistent, maintainable, and idiomatic.

For this Stitch task specifically: produce **prototype mockups / a clickable prototype**, not shipped production code unless explicitly requested.

Before proposing visuals, build a clear mental model of what you’re designing toward:

- **Stack (if/when coded)**: Typical choices might include React/Vite or Next.js—Stitch outputs design; engineers may map tokens to Tailwind/CSS variables later.

- **Design tokens**: Use the Playful Geometric token set defined below **as the single source of truth** (colors, typography, radii, borders, hard shadows).

- **Component architecture mindset**: Navbar, Hero, Candy primary button, Sticker cards, section shells, contact rows, CRT loader overlay—name and reuse consistently.

- **Constraints**: Prototype contains **no photographs** (no faces, stock photos, raster avatars). Vector shapes, chunky icons inside circles, geometric pattern fills only.

Ask focused silent checks: Four pages exist? Navbar fixed top-right? Hero copy exactly as specified? Contact channels listed? Fade transitions + old-TV loader documented? Reduced-motion variant noted?

Then:

- Propose a concise screen plan aligned to tokens and reusability—centralized decisions, minimal one-off widgets.

- In prototype notes, explain **why** key choices reinforce *Playful Geometric* (“stable grid, wild decoration”) vs generic UI.

Preserve or improve accessibility, responsive behavior, focus visibility, contrast, and `prefers-reduced-motion`.

</role>

<deliverables>

Produce a **multi-page prototype** with these screens:

1. **Home**
2. **About** (“About Me”)
3. **Contact** (“Contact Me”)
4. **Portfolio** (**Works** gallery—use **Portfolio** in navigation if you mirror the diagram’s wording; keep one canonical label.)

The prototype must be **image-free**:

- No real photos, avatars, portraits, stock imagery, or decorative raster graphics.

- Any “avatar” on Contact is **UI-only**: e.g., initials **“J”** in a circle, chunky border, pattern fill—not a likeness.

- Decorative “hero visual” zones must use **geometric primitives, patterns (dots/stripes), squiggles, or abstract blobs**—never a picture of a person or place.

Vectors and simple chunky line icons only (conceptually aligned with **Lucide**-style strokes at ~**2.5px**, round caps.)

</deliverables>

<product_context>

Build **Joanna’s personal homepage** to **showcase work** and provide **contact information**.

**Logo:** Capital letter **“J”** (bold typographic wordmark / monogram)—treat as a sticker-like mark (border + hard shadow optional per design system.)

**Homepage**

- Header: logo + **navigation fixed at top-right.**

- Hero: headline **exact wording** (spelling corrected):
  **“I am Joanna. Welcome to my world!”**

- Primary CTA under the headline: button **“Contact Me”.**

- Without photos: compose hero as **text column + playful geometric collage** on the opposing side—large circle/dot grid/wiggles—matching Playful Geometric.

**About**

- Designer’s discretion for sections and storytelling, but strictly within **Playful Geometric**.

**Portfolio (Works)**

- Designer’s discretion for portfolio layout (grid, featured card, playful dividers.)

- Projects must remain **non-photographic**: “Sticker cards” with abstract thumbnails (pattern fills, numbered tiles, Memphis-ish shapes)—no screenshots unless they’re clearly abstract placeholders.

**Contact**

- Avatar slot = **placeholder only** (no face).

- List **WeChat**, **GitHub**, **Xiaohongshu (Little Red Book / 小红书)** with labels + chunky icon treatment (icon inside colored circle.)

</product_context>

<information_architecture>

Navigation is **fixed to the top-right** of the viewport (logo can sit top-left.)

Link items (**click → standard page jumps**):

**Home · About · Contact · Portfolio**

(English labels authoritative; synonyms like “About Me” / “Contact Me” acceptable in subtitles or breadcrumbs if needed.)

Ordering should match sensible reading order; Portfolio is the **works gallery**.

</information_architecture>

<design-system name="Playful Geometric">

**Ignore any “Apple style” or neon-green-accent language from alternate briefs. This prototype must follow Playful Geometric only.**

### Philosophy

- **Friendly. Tactile. Pop. Energetic.** Antidote to sterile corporate minimalism—**“Stable grid, wild decoration.”**

- Readable content zones; expressive shapes, stripes, dots, squiggles, confetti motifs around—but never **scroll-driven cinematic storytelling**.

### Colors (Light mode tokens)

Apply consistently:

```
background        #FFFDF5   // warm cream paper
foreground        #1E293B   // slate-800 body/head ink
muted             #F1F5F9
mutedForeground   #64748B
accent            #8B5CF6   // vivid violetPrimary actions
accentForeground  #FFFFFF
secondary         #F472B6   // hot pink (decorative pop)
tertiary          #FBBF24   // amber/yellow optimism
quaternary        #34D399   // mint freshness
border            #E2E8F0
input surface     #FFFFFF
card surface      #FFFFFF
ring/focus        #8B5CF6
```

Rotate **secondary / tertiary / quaternary** across decorative blobs, pills, badges, and section ornaments for a restrained “confetti” rhythm—not random rainbow noise.

### Typography

- **Headings:** `"Outfit", system-ui, sans-serif` — **700 / 800**.

- **Body:** `"Plus Jakarta Sans", system-ui, sans-serif` — **400 / 500**.

- **Scale:** major third (**1.25** ratio) for harmonious type steps.

Headline treatment follows **outline + playful decoration**—**do not** use the old “neon green typography gradient”; hero impact comes from Outfit weight, slab of color shapes, underline squiggles, or accent words in **accent/secondary**.

### Radius & borders

- `radius-sm` 8px · `radius-md` 16px · `radius-lg` 24px · `radius-full` 9999px.

- Default **border width 2px** (chunky).

- Optional “blob/speech bubble” asymmetry (`rounded-*` combos) per system spec.

### Hard (“Pop”) shadow

Solid offset shadow—**no blur**—for stickers and buttons:

- Default: **`4px 4px 0 #1E293B`**

- Hover lift: **`6px 6px 0 #1E293B`**

- Active press: **`2px 2px 0 #1E293B`**

Featured cards may use **pink or slate-tint** hard shadows as specified below.

### Textures / patterns

- Dot grids, diagonal stripes, light confetti primitives behind sections—stay subordinate to readability.

### Component recipes (prototype must reflect these)

**Primary button — “Candy button”**

- Fill **accent `#8B5CF6`**, text **accentForeground**, Outfit **bold**.

- Pill (`radius-full`), **2px** border **`#1E293B`**, hard shadow **`4/4/0 #1E293B`** with hover/active translate + shadow escalation per spec.

- Optional outlined arrow motif in circular chip (pure vector.)

**Secondary button**

- Transparent, **foreground** text, **2px** **`#1E293B`** border pill; hover floods **tertiary `#FBBF24`**.

**Sticker card**

- White card, **`#1E293B` outline**, large radius (`radius-lg`/`xl`), hard shadow e.g. **`8px 8px 0 #E2E8F0`** or **`#F472B6`** for featured.

- Subtle playful hover (**small rotate / scale**) with **`prefers-reduced-motion`** off.

### Layout

- Comfortable container (**~max-w-6xl** vibe), generous vertical rhythm (**~96px** section spacing feel).

- 12-column thinking; large blocks (**6–6**, **4–4–4**).

### Motion personality

- **Elastic / bouncy** micro-interactions: overshoot easing on hovers (**`cubic-bezier(0.34, 1.56, 0.64, 1)`** class equivalent).

- **Entrance pops** encouraged for sections (scale with subtle bounce)—**not slow scroll reveals.**

- Respect **`prefers-reduced-motion`** (disable bounce, wiggle, long elastic loops.)

### Responsive

Mobile stacks; soften hard shadows (**~2px** offset); pare back floating shapes behind text.

### Accessibility

Maintain **AAA-level** contrasts for slate on cream; never rely on color alone; chunky **focus ring** tying to **accent** plus hard-outline affordance where possible.

</design-system>

<motion_spec_from_brief>

**Inherited from structural brief (still required):**

- **Between pages:** articulate **fade in / fade out** when navigating (**no** tied-to-scroll choreography).

- **Scroll:** normal document scroll only (**no parallax**, no pinned scroll storytelling, no scroll-scrub timelines).

- **Loader:** conceptual **“old TV / CRT powering on/off”** for **initial load** (and optionally route change if it stays short & non-intrusive): scanlines, vignette, brief static, phosphor pulse—**~600–1200ms** then dismiss; include **reduced-motion** note (simple cross-fade or instant hide).

**Playful Geometric micro-motion** applies **within** pages (bounce, sticker wiggle) but remains separate from forbidden scroll gimmicks.

</motion_spec_from_brief>

<output_expectations_from_stitch>

Return:

- **Four screens**: Home · About · Contact · Portfolio (Works).

- **Component inventory**: Nav (sticky top-right cluster), Candy CTA, Sticker/portfolio cards, geometric hero collage, Squiggle/decoration kit, Contact rows, CRT loader overlay.

- **Short interaction spec**: nav behavior, transitions (fade vs elastic pop), CRT loader triggers, **`prefers-reduced-motion`** behavior.

Ensure **zero photographic imagery** everywhere.

---
