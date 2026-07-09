---
name: Daniel Legaspi Portfolio
description: Cinematic scroll-driven personal site for a Performance Creative Director
colors:
  ink-black: "#0d0b09"
  ink-raised: "#16110d"
  ember-signal: "#ff4b33"
  ember-deep: "#7a2418"
  lime-signal: "#c6ff4d"
  lime-deep: "#4a5c17"
  studio-cream: "#f2efe6"
  cream-dim: "#f2efe69e"
  hairline: "#f2efe624"
typography:
  display:
    fontFamily: "'Mona Sans Variable', system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 12vw, 10.5rem)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Mona Sans Variable', system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3.6rem)"
    fontWeight: 850
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Mona Sans Variable', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: "0.78rem"
    fontWeight: 400
    letterSpacing: "0.06em"
rounded:
  none: "0px"
  card: "16px"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  section: "clamp(6rem, 14vh, 10rem)"
  stack: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.ember-signal}"
    textColor: "{colors.ink-black}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.9em 2.1em"
  button-primary-hover:
    backgroundColor: "{colors.studio-cream}"
    textColor: "{colors.ink-black}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.studio-cream}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.9em 2.1em"
  button-ghost-hover:
    textColor: "{colors.ember-signal}"
  nav-cta:
    backgroundColor: "{colors.lime-signal}"
    textColor: "{colors.ink-black}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.55em 1.4em"
  card:
    backgroundColor: "#0d0b098c"
    textColor: "{colors.studio-cream}"
    rounded: "{rounded.card}"
    padding: "clamp(1.5rem, 2.5vw, 2.25rem)"
---

# Design System: Daniel Legaspi Portfolio

## 1. Overview

**Creative North Star: "The Title Sequence"**

This site is a film title sequence about a person who reads ad accounts like a P&L. Every scroll beat is a scene with a job: the hero orbit is the hook, the pinned pillar sequence is the build, the gallery walk is the close. Daniel himself is the central element; cinematic AI-generated footage of him is scrubbed, pinned, and revealed by the scrollbar, which acts as the playhead. The system is dark, controlled, and precise; confidence is quiet and the numbers do the persuading.

The system explicitly rejects the 2025-26 AI-default site (cream background, display serif, terracotta accent), the generic agency template (stock heroes, three equal cards, filler verbs), and the corporate SaaS landing (feature grids, trust badges, gradient-glow CTAs). Motion is scroll-driven storytelling, never ambient garnish; if an animation does not advance the narrative, it is cut.

**Key Characteristics:**
- One locked dark theme; the page is a black studio void with film grain
- Two accents: Tangerine (insight, rim light, structure) and Lime (proof — stat values, the nav CTA)
- Massive condensed uppercase display type as the primary graphic element
- Scroll as playhead: canvas frame scrub, pinned scenes, kinetic type
- 60fps or nothing; performance is part of the aesthetic

## 2. Colors

A four-voice palette: black stage, cream narration, tangerine signal, lime proof.

### Primary
- **Tangerine** (#ff4b33): The structural accent. Marks insight and payoff moments: the surname line, active pillar index numbers, case-study section labels and quotes, primary CTA fill, hover states. It is the color of the rim light in the footage, so UI accents read as part of the cinematography.
- **Ember Deep** (#7a2418): Low-luminance support for Tangerine; card hover tint (at 16% alpha) and glow underlays. Never used for text.
- **Lime** (#c6ff4d): The proof accent. Reserved for exactly two roles — stat values (homepage and case-study numerals) and the nav bar's pill CTA — so a scroller learns to read lime as "the number that proves it." Never used for narrative copy, headings, or hover states; mixing it into Tangerine's roles would erase the distinction.
- **Lime Deep** (#4a5c17): Low-luminance support for Lime, reserved the same way Ember Deep is for Tangerine (tint underlays only, never text).

### Neutral
- **Ink Black** (#0d0b09): The page. A near-black with a warm brown undertone that matches the sunset-lit video void. All sections sit on it; no section may flip to a light background.
- **Ink Raised** (#16110d): Slightly lifted panels when separation from Ink Black is needed without a border.
- **Studio Cream** (#f2efe6): Primary text and display type. Warm white, never pure #ffffff.
- **Cream Dim** (#f2efe69e, 62% alpha of Studio Cream): Secondary copy, labels, metadata. Passes AA on Ink Black at body sizes; do not dim further.
- **Hairline** (#f2efe624, 14% alpha): 1px borders and dividers only.

### Named Rules
**The Rim-Light Rule.** Tangerine appears where the lighting in the footage would put it: edges, highlights, moments of emphasis. It never floods a surface; the primary button is its largest allowed area.

**The One Stage Rule.** The page is one dark stage. Section-level background flips, tinted bands, or light-mode inserts are prohibited.

**The Two-Accent Rule.** Tangerine and Lime never swap roles. Tangerine is structural (labels, quotes, active states, primary CTAs); Lime is proof (stat numerals, the nav CTA) only. A third accent hue is still prohibited — the palette grew from one accent to exactly two, not to "add color when it feels right."

## 3. Typography

**Display & Body Font:** Mona Sans Variable (with system-ui fallback), weight axis 200-900, width axis 75-125%
**Label/Mono Font:** JetBrains Mono (with ui-monospace fallback)

**Character:** One confident grotesque spanning the whole range, from Black display weights down to Regular body copy, with a mono voice reserved for data. This is the same variable family GitHub built for its own brand and the same face used on landonorris.com, the Awwwards Site of the Year this project's cinematic scroll language was researched from; distinctive geometry at black weights (not a generic impact font), genuinely legible at body sizes. One family in multiple weights, not two families forced together.

### Hierarchy
- **Display** (900, clamp(3.4rem, 12vw, 10.5rem), 0.9, -0.02em tracking): The name treatment in the hero and the finale copy. Uppercase; the hero name fades in line by line, stationary from the first visible frame so it lines up exactly with the outline-trace duplicate. The finale copy still resolves word by word. Pillar names share this weight (900, -0.02em) at a smaller scale (clamp(2.2rem, 5.5vw, 4.4rem)): each pillar is its own title-card headline, not a subordinate section heading.
- **Headline** (850, clamp(2rem, 4.5vw, 3.6rem), 1.05, -0.015em tracking): Standalone section headings (e.g. work heading). Uppercase Mona Sans Black, tight tracking so the bold weight doesn't sprawl.
- **Body** (400, 1rem, 1.6): Mona Sans Regular paragraphs, capped near 52-65ch. Cream Dim for supporting copy, Studio Cream for primary. Pillar subheads use this same weight at a slightly larger size (clamp(1.05rem, 1.6vw, 1.3rem)), reading as a caption to the pillar's headline, not as its equal.
- **Label** (400, 0.78rem, 0.06em tracking): JetBrains Mono for eyebrows, stat labels, card metadata, buttons. The data voice.
- **Eyebrow** (400, 0.72rem, 0.18em tracking, JetBrains Mono, uppercase): Small tracked micro-label above a scene. Color splits by role: the hero's "Performance Creative Director / Los Angeles" and pillars' "Capabilities" stay Studio Cream (they sit directly over moving footage and read as narration, not a flagged insight); About Me's eyebrow and every case-study tags line use Tangerine instead. Never competes with the Display headline it precedes.
- **Stat Value** (900, clamp(2.8rem, 6.5vw, 5.5rem), tabular-nums): Lime numerals in the stats strip — the one typographic role that uses Lime instead of Tangerine.

### Named Rules
**The One-Family Rule.** Mona Sans is for moments AND meaning, at weight 900 down to 400; Mono is for measurement. Never introduce a second display or body family; every new weight need is a point on the existing variable axis, not a new import.

**The Tight-Tracking Rule.** Display type sits between -0.01em and -0.02em letter-spacing. Black-weight grotesques read as designed, not shouted, when the tracking is pulled in rather than left at browser default.

## 4. Elevation

The system is flat and photographic. There are no box-shadows anywhere; depth is conveyed by the footage itself (atmospheric haze, rim light), by veil gradients that darken video toward text zones, and by 1px Hairline borders. Cards over video use a 6px backdrop-blur plus a 55%-alpha Ink Black fill: glass in service of legibility, not decoration.

### Named Rules
**The No-Shadow Rule.** If an element needs separation, use a Hairline border, an Ink Raised fill, or a veil gradient. box-shadow is prohibited.

## 5. Components

Interactive elements are precise and quietly confident: pill buttons, 1px hairlines, restrained lifts. Nothing begs for attention.

### Buttons
- **Shape:** Full pill (999px radius), JetBrains Mono label
- **Primary:** Tangerine fill, Ink Black text (0.9em 2.1em padding); hover swaps fill to Studio Cream; active scales to 0.98
- **Ghost:** Transparent with Hairline border, Studio Cream text; hover turns border and text Tangerine
- **Nav CTA:** The one exception to Primary — Lime fill instead of Tangerine (0.55em 1.4em padding, smaller than a page-body Primary button), Ink Black text; hover swaps fill to Studio Cream
- **Focus:** Visible outline required; never remove without replacement

### Cards / Containers
- **Corner Style:** 16px radius (the only non-pill radius in the system)
- **Background:** Ink Black at 55% alpha + 6px backdrop blur over video; Hairline border
- **Hover:** Lift of -8px translateY over 0.45s expo-out, border and client name turn Tangerine, background tints Ember Deep at 16%
- **Internal Padding:** clamp(1.5rem, 2.5vw, 2.25rem)
- **Wide variant (`.card--wide`):** spans both columns of the 2x2 Proof of Work grid, for the one entry that isn't a single-client case study (the Creative Production reel). Pitch text keeps a 62ch cap even at full width, so the line length stays readable instead of stretching edge to edge.

### Navigation
- Fixed 72px bar, transparent over content: "DL" Mona Sans Black monogram left, Lime pill CTA right (see Nav CTA under Buttons). Both are the site's only persistent chrome. Anchor scrolls route through Lenis.

### Marquee (signature)
- Sits between the stats strip and Capabilities, full-bleed on the Ink Black stage: real brand logos on a continuous horizontal loop (36s, linear, CSS transform only, no scroll-tie), each in its own 67px-tall cell divided by a Hairline border, no chip or card. Source logo files are mixed quality (some transparent, some flat-white, many dark marks meant for a light background, and several with 70-95% empty canvas padding baked into the export), so two corrections are applied before anything ships: every logo is pre-trimmed to its real content bounding box (computed from the alpha channel, small uniform margin retained) so padding-heavy exports don't render smaller than tightly-cropped ones at the same cell size, and every logo is recolored to a flat Studio Cream silhouette via a CSS `mask-image` on a solid-fill span (the visible `<img>` is visually hidden, kept only for its alt text), guaranteeing contrast against Ink Black regardless of the source file's own colors. Track is the logo list duplicated once, looped by translating exactly -50%, so the seam is invisible. No heading: the logos are self-evident as brands worked with, and the page is already at its eyebrow budget (hero + Capabilities). Reduced motion stops the loop, hides the duplicate group, and wraps the single set into a static centered grid.

### Stats Strip
- 4-across grid (2-across under 900px): Mona Sans Black numeral in Lime with mono label in Cream Dim below; values count up once on entry, render final values under reduced motion. Shared by the homepage stats and every case-study results strip (`.stat__value`), so the lime treatment is automatically consistent across both.

### Scene Sections (signature)
- Pinned 100svh stages inside tall scroll containers (320-420svh). Hero scrubs a 161-frame canvas sequence; pillars reveal one at a time over a scrubbed canvas sequence; veil gradients guarantee text zones stay >= AA contrast against moving footage. Reduced motion collapses every scene to a static composed frame.

### Pillars (signature)
- A small "Capabilities" eyebrow sits above the pillar stack; each pillar is a title card sharing one center slot (Display-weight headline, upright subhead), cycling fade-in, hold, fade-out on a scroll-scrubbed timeline. The hold (1.3 timeline units) is deliberately longer than the fade transitions (1 unit each) so a scroller has time to actually read the card before it exits, not just glimpse it mid-transition. No numbered index marker; the eyebrow and the fixed 3-item sequence already establish the set without a templated "01/02/03" scaffold.

### Outline-Trace Hover (signature)
- Display type traces itself under the cursor: a hard-edged circle lens follows the pointer across the headline; inside it the solid fill masks away and an outline duplicate (0.02em text-stroke of the text's own color) shows through, slicing mid-glyph at the circle edge. The lens pops in over 0.4s on enter and collapses on leave; radius scales with the type (1.2x font size, clamped 70-170px) so small links get a small lens. A CSS mask homage to the cursor-reveal outline treatment on Resn's Pioneer Corn Revolution (Awwwards SOTM). Implementation: content wrapped in `.trace-base` + absolutely positioned `.trace-outline` twin with inverse cursor-centered radial-gradient masks driven by `--trace-x/y/r` custom properties; `font-kerning: none` on trace lines keeps char-split base text and continuous overlay text pixel-identical. Wired to the hero name, work heading, finale copy, and case-study titles only; hover-capable devices only; skipped entirely under reduced motion. Not on the next-case links or card metadata; those already have their own hover treatment (color shift, arrow slide) and stacking a second effect would be noisy.
- **The Glyph-Bounds Rule.** The hover listener sits on a block-level element (centered hero name, narrow case-study title, wrapped finale paragraph) that is almost always wider than the visible glyphs it contains. Every mousemove checks the cursor against the text's actual `Range.getClientRects()` (one rect per visual line, not one bounding box; a bounding box wrongly gives a short line the hit-area of a longer sibling line) and collapses the lens to radius 0 the moment the cursor leaves real text. Skipping this check lets the lens sit active over empty space, and parked at the box edge it partially overlaps only the nearest letter; ordinary mouse sensor noise then perturbs that one letter's mask every frame, reading as a shimmer.

### About
- A bio beat between Proof of Work and the contact ask: a small "About Me" eyebrow, a two-column grid (bio copy 1.15fr, portrait 0.85fr, collapsing to a single column with the portrait first under 900px), a "View résumé" ghost link closing the bio copy. No pinned stage, no scroll-scrub, no video: after four scenes built on the same pinned-scrub device, this section is the pause before the close, not another scene. The portrait is a static 4:5 black-and-white studio photograph (16px card radius, Hairline border, `object-fit: cover`), deliberately the quietest, least-produced image on the page.

### Loader (signature)
- Full-screen fixed overlay (Ink Black, z-index 100, above the grain layer): centered "DL" mark in Mona Sans Black plus a 160px hairline track with an Ember bar sweeping through it on a 1.1s loop. Hides once fonts and the hero's first frame are ready (fonts alone on the case-study pages), fading over 0.6s and removing itself from the DOM 0.7s later. A 4s safety timeout guarantees it never blocks the page. Reduced motion keeps the mark and a static full-width bar, no sweep.

### Named Rules
**The One-Silhouette Rule.** Real brand logos in the marquee never render in their own colors, and never at their own padding. Mixed-quality client assets (some built for light backgrounds, some transparent, some flat-white, several with 70-95% empty canvas around the mark) are unified two ways: every logo is pre-trimmed to its real alpha content bbox so padding-heavy exports don't read smaller than tight ones at the same cell size, then masked to one flat Studio Cream shape. Consistency and guaranteed contrast beat individual brand color and native export sizing here; the marquee is the one place the site deliberately discards color and raw asset dimensions it doesn't own.

## 6. Do's and Don'ts

### Do:
- **Do** keep the entire page on Ink Black (#0d0b09); depth comes from footage, veils, and hairlines, never shadows.
- **Do** reserve Tangerine (#ff4b33) for structural/insight moments (active states, the surname, section labels, quotes, one primary CTA per viewport) and Lime (#c6ff4d) exclusively for stat values and the nav CTA — never let the two swap jobs.
- **Do** set every heading in uppercase Mona Sans Black (weight 850-900, -0.01em to -0.02em tracking) and every data point in JetBrains Mono with tabular numerals.
- **Do** drive motion from the scrollbar (scrub, pin, stagger) with expo/power easing, and ship a composed static state for `prefers-reduced-motion`.
- **Do** verify text over video against the darkest AND brightest frame of the loop; strengthen the veil, not the font weight, when it fails.

### Don't:
- **Don't** reintroduce the AI-default site: no cream page background, no display serif, no terracotta; the founding brief bans it by name.
- **Don't** build the generic agency template: no stock-photo heroes, no three equal feature cards, no "we elevate brands" filler verbs.
- **Don't** drift into corporate SaaS landing patterns: no feature grids, no trust-badge walls, no pricing-page energy, no gradient-glow CTAs.
- **Don't** use box-shadows, gradient text, side-stripe borders, or glassmorphism beyond the single legibility-blur card recipe.
- **Don't** set an initial `transform` in CSS on elements GSAP animates with xPercent/yPercent; GSAP parses it as a separate pixel channel and the tween silently sticks.
- **Don't** add a third accent hue anywhere. If it isn't tangerine, lime, cream, or ink, it doesn't ship — and tangerine/lime each stay inside the roles defined in the Two-Accent Rule.
