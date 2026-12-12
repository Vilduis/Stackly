---
name: Stackly
description: Catálogo en español de herramientas web con criterio explícito y un planificador de stack para quien empieza.
colors:
  violet-night: "oklch(0.155 0.035 318)"
  lilac-ink: "oklch(0.94 0.025 318)"
  surface-plum: "oklch(0.195 0.04 310)"
  popover-plum: "oklch(0.21 0.042 310)"
  muted-plum: "oklch(0.245 0.045 310)"
  accent-plum: "oklch(0.26 0.05 305)"
  dusk-lilac: "oklch(0.74 0.04 305)"
  ink-on-lime: "oklch(0.17 0.04 318)"
  hairline: "oklch(0.85 0.06 305 / 11%)"
  input-line: "oklch(0.85 0.06 305 / 16%)"
  grid-line: "oklch(0.85 0.08 305 / 5%)"
  signal-lime: "oklch(0.93 0.2 125)"
  freemium-violet: "oklch(0.8 0.11 300)"
  paid-rose: "oklch(0.8 0.12 10)"
  destructive-coral: "oklch(0.72 0.17 15)"
  glow-violet: "oklch(0.45 0.2 300)"
typography:
  display:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6.4vw, 4.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.6vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  section:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 3.4vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.018em"
  subsection:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2.2vw, 1.625rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    letterSpacing: "0.08em"
rounded:
  lg: "0.75rem"
  xl: "1.125rem"
  2xl: "1.5rem"
  3xl: "1.875rem"
  full: "9999px"
spacing:
  page-gutter: "1.25rem"
  page-gutter-sm: "2rem"
  page-max: "72rem"
  header-height: "4.5rem"
  card-pad: "1.5rem"
  card-pad-lg: "1.75rem"
  grid-cell: "4.5rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.ink-on-lime}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "40px"
  button-primary-lg:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.ink-on-lime}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.lilac-ink}"
    textColor: "{colors.ink-on-lime}"
    rounded: "{rounded.full}"
    height: "40px"
  button-outline:
    backgroundColor: "{colors.surface-plum}"
    textColor: "{colors.lilac-ink}"
    rounded: "{rounded.full}"
    height: "40px"
  button-ghost:
    textColor: "{colors.lilac-ink}"
    rounded: "{rounded.full}"
    height: "40px"
  chip:
    textColor: "{colors.dusk-lilac}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0 14px"
    height: "32px"
  chip-selected:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.ink-on-lime}"
    rounded: "{rounded.full}"
  badge-gratis:
    textColor: "{colors.signal-lime}"
    rounded: "{rounded.full}"
    height: "24px"
    padding: "0 10px"
  badge-freemium:
    textColor: "{colors.freemium-violet}"
    rounded: "{rounded.full}"
    height: "24px"
    padding: "0 10px"
  badge-pago:
    textColor: "{colors.paid-rose}"
    rounded: "{rounded.full}"
    height: "24px"
    padding: "0 10px"
  input:
    backgroundColor: "{colors.surface-plum}"
    textColor: "{colors.lilac-ink}"
    rounded: "{rounded.lg}"
    padding: "4px 14px"
    height: "44px"
  surface-card:
    backgroundColor: "{colors.surface-plum}"
    textColor: "{colors.lilac-ink}"
    rounded: "{rounded.xl}"
    padding: "{spacing.card-pad}"
  choice-tile:
    backgroundColor: "{colors.surface-plum}"
    textColor: "{colors.lilac-ink}"
    rounded: "{rounded.xl}"
    padding: "0 20px"
    height: "56px"
  choice-tile-selected:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.ink-on-lime}"
  cta-block:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.ink-on-lime}"
    rounded: "{rounded.3xl}"
    padding: "48px"
---

# Design System: Stackly

## Overview

**Creative North Star: "The Lamp Over the Workbench"**

Stackly is a dark violet room with one lamp on. The ground is a near-black plum, text is a pale lilac, and a single acid lime marks the thing to act on: the primary button, the selected chip, the chosen project type, the solid call-to-action block. Everything else stays quiet so a beginner's eye always lands on the next decision. Price is the only other color voice: lime for free, violet for freemium, rose for paid and for "evítalo si".

Density is moderate and calm. Pages open under a soft violet glow and a faint 4.5rem grid that fades out within the first viewport, then settle into plain bordered surfaces. Headings are bold Host Grotesk pulled slightly tight; reading text is Geist; facts that can be counted or categorized (pricing, levels, categories, commands, totals) are set in small JetBrains Mono. Buttons and chips are pills; cards are gently rounded panes lit faintly from above, like dark glass.

There is one theme. No light mode exists and none should be designed.

**Key Characteristics:**
- Near-black violet ground, pale lilac text, one lime accent for action and selection.
- Pricing semantics carried by hue: lime gratis, violet freemium, rose de pago / evítalo.
- Bold, slightly tight Host Grotesk display; Geist body; JetBrains Mono for data only.
- Hairline-bordered surfaces with an inner violet top-light and a soft, deep drop shadow.
- Atmosphere (radial glow plus faint grid) behind page headers, never behind content.
- Pill buttons and chips; motion is short, eased, and disabled under reduced motion.

## Colors

A low-chroma plum night with one high-chroma lime signal and two soft pricing tints. OKLCH is canonical; the frontmatter values are the source of truth.

### Primary
- **Signal Lime** (signal-lime): primary buttons, selected chips and choice tiles, the solid CTA blocks, focus rings, caret, link underlines on hover, the active nav underline, filled level pips, the stack totals line, and the "gratis" badge and "úsalo si" lists. Text on lime is always Ink on Lime.

### Secondary
- **Freemium Violet** (freemium-violet): the freemium pricing badge (15% tint background, full-strength text) and the top bar of the brand mark. Never a button fill.

### Tertiary
- **Paid Rose** (paid-rose): the "de pago" pricing badge and every "evítalo si" label and list marker. It means caution, not error.
- **Destructive Coral** (destructive-coral): invalid fields and destructive actions only.

### Neutral
- **Violet Night** (violet-night): page ground; also the translucent sticky header bar (72%, 88% once stuck).
- **Surface Plum** (surface-plum): cards, choice tiles, input fill (at 80%).
- **Popover Plum** (popover-plum): floating bars and popovers.
- **Muted Plum / Accent Plum** (muted-plum, accent-plum): hover fills for ghost and outline controls.
- **Lilac Ink** (lilac-ink): primary text, and the fill of the secondary button.
- **Dusk Lilac** (dusk-lilac): secondary text, placeholders, unselected chip text, mono data labels.
- **Ink on Lime** (ink-on-lime): text on any lime or lilac fill.
- **Hairline / Input Line** (hairline, input-line): 1px borders on surfaces and dividers; slightly stronger on inputs, chips and outline buttons.
- **Grid Line / Glow Violet** (grid-line, glow-violet): atmosphere only.

### Named Rules
**The One Lamp Rule.** Lime is the only action color. If something is lime, it is clickable-primary, selected, or "gratis/úsalo si". Never use lime for decoration.

**The Price Has a Hue Rule.** Lime = gratis, violet = freemium, rose = de pago. These three hues are reserved for pricing and criterion polarity; don't reuse violet or rose for unrelated status.

## Typography

**Display Font:** Host Grotesk (with ui-sans-serif, system-ui)
**Body Font:** Geist (with ui-sans-serif, system-ui)
**Label/Mono Font:** JetBrains Mono (with ui-monospace)

**Character:** A sturdy, slightly compressed-feeling bold grotesk for headings sits against a neutral, highly legible body face; the mono is a quiet instrument readout for facts.

### Hierarchy
- **Display** (700, clamp 2.5rem to 4.75rem, line-height 1, -0.022em): the home hero h1 only.
- **Headline** (700, clamp 2rem to 3.25rem, 1.05, -0.02em): h1 of interior pages via the page header.
- **Section** (700, clamp 1.625rem to 2.5rem, 1.1, -0.018em): h2 section headings, with an optional Dusk Lilac lede below at max-w-xl.
- **Subsection** (700, clamp 1.25rem to 1.625rem, 1.2): h3 within long pages.
- **Title** (700, 1.25rem, tight tracking): tool names in cards and stack rows.
- **Body** (400, 1rem, 1.5): running text and page ledes (1.125rem on sm+), capped near 42rem.
- **Body Small** (400, 0.875rem): card taglines, button text, nav.
- **Label** (JetBrains Mono 500, 0.6875rem, 0.08em, uppercase): categories, levels, counts, table row labels, criterion headings ("Úsalo si" / "Evítalo si"). Commands and stack summaries use the same face at 0.75rem without uppercase.

### Named Rules
**The Mono Means Data Rule.** JetBrains Mono appears only on values a reader could count, filter or copy: categories, pricing, levels, totals, commands. Never on prose, buttons or headings of narrative sections.

**The Balanced Head Rule.** h1 to h3 are text-wrap: balance; ledes are text-wrap: pretty.

## Layout

A single centered column, max 72rem wide, with 1.25rem gutters (2rem from sm). The sticky header is 4.5rem tall and scroll padding respects it. Interior pages open with a page header capped at 48rem (optional back link, h1, lede), then sections separated by generous top space (around 7rem before a closing CTA block). Card grids are 1 to 3 columns with 0.75rem to 1rem gaps. The stack planner is a two-column split on lg (25rem choice list, fluid result surface) and stacks on mobile. Touch targets reach 40px on small screens (chips grow from 32px to 40px).

## Elevation & Depth

Depth is lit glass on a dark ground: surfaces carry a 1px hairline border, a faint violet radial highlight at the top edge, an inset 1px top light, and a soft deep shadow that pools below. The page header area adds atmosphere (two violet radial glows plus a masked 4.5rem grid) behind the first viewport only. Lime blocks are flat: color alone lifts them.

### Shadow Vocabulary
- **Surface rest** (`box-shadow: 0 1px 0 0 oklch(1 0 0 / 4%) inset, 0 24px 48px -24px oklch(0.05 0.03 310 / 70%)`): every card and panel.
- **Floating bar** (`box-shadow: 0 16px 40px -12px oklch(0.05 0.03 310 / 80%)`): the sticky compare bar on popover plum.

### Named Rules
**The Lit From Above Rule.** Surfaces brighten at the top edge (radial violet at 9% plus inset white at 4%) and shadow softly below. Shadows are always blurred and negatively spread; no hard offset shadows.

**The Atmosphere Stays Up Top Rule.** Glow and grid sit behind page headers and fade within ~44rem; content surfaces never carry their own glow.

## Shapes

Two shape families. Interactive controls (buttons, chips, badges, icon buttons) are full pills. Containers use gentle curves from one 0.75rem base: inputs at 0.75rem, cards and choice tiles at 1.125rem, large lime CTA blocks at 1.875rem. Borders are 1px hairlines. Level is drawn as three small vertical pill pips, filled lime up to the tool's level.

## Components

### Buttons
Confident, compact pills.
- **Shape:** full pill (9999px); heights 32 / 40 / 48px.
- **Primary:** Signal Lime fill, Ink on Lime text, semibold 0.875rem; hover mixes 18% white into the lime.
- **Secondary:** Lilac Ink fill with dark text; hover goes to white. Used for the skip link.
- **Outline:** Surface Plum at 60% with input-line border; hover tints the border lime at 45% and fills muted plum.
- **Ghost:** no fill; muted plum on hover.
- **Focus / Active:** lime border plus 3px lime ring at 50%; pressed state nudges down 1px.

### Chips
- **Style:** 32px pill (40px on mobile), JetBrains Mono 0.75rem, 1px input-line ring, Dusk Lilac text; hover fills muted plum.
- **State:** aria-pressed turns it solid lime with Ink on Lime text. Used for filters, compare toggles, and stack alternatives (with a tool logo inset left).

### Pricing and Level Badges
- **Pricing:** 24px pill, tinted fill at 12 to 15% of the pricing hue with full-strength text.
- **Level:** 24px outline pill with three pips plus the level name.

### Cards / Containers
- **Corner Style:** 1.125rem.
- **Background:** violet top-light over Surface Plum.
- **Shadow Strategy:** Surface rest (see Elevation).
- **Border:** 1px hairline; linked cards turn the border lime at 40% on hover or inner focus and lift 2px (motion-safe only).
- **Internal Padding:** 1.5rem, 1.75rem for feature cards, 0.875rem for compact pair links.

### Inputs / Fields
- **Style:** 44px tall, 0.75rem radius, input-line border, Surface Plum fill, lime caret, Dusk Lilac placeholder.
- **Focus:** lime border plus 3px lime ring at 50%.
- **Error / Disabled:** coral border and 20% coral ring; disabled at 50% opacity.

### Navigation
- **Style:** sticky translucent bar over Violet Night with 14px backdrop blur; gains a hairline bottom border when stuck. Links are 0.875rem Dusk Lilac, Lilac Ink on hover; the current page is Lilac Ink with a 2px lime underline offset 8px. A primary lime pill ("Armar mi stack") closes the bar on sm+.

### Stack Planner (signature)
A radio list of project types as 56px choice tiles (Surface Plum, hairline border; checked turns fully lime with dark text and a mono level readout), beside a surface listing the recommended stack. Each row carries the tool name in bold Title, its category as mono data, a pricing badge, and a round swap button that reveals alternative chips. Rows enter with a 0.5s staggered rise and de-blur (55ms per step); the footer totals line is lime mono with tabular numbers.

### CTA Block
A solid Signal Lime panel (1.875rem radius, 2rem to 3rem padding) with Ink on Lime text and a bold heading; hover lightens the lime and nudges the arrow right.

## Do's and Don'ts

### Do:
- **Do** keep lime for exactly three jobs: primary action, selected state, and "gratis/úsalo si".
- **Do** set every count, category, level, price and command in JetBrains Mono; keep prose in Geist.
- **Do** build containers from the surface recipe: 1px hairline, 1.125rem radius, violet top-light, soft deep shadow.
- **Do** make buttons, chips and badges full pills.
- **Do** put atmosphere (glow plus faint grid) only behind page headers.
- **Do** gate hover lifts and entrance motion behind prefers-reduced-motion: no-preference, and keep lime focus rings visible on every control.

### Don't:
- **Don't** design a light theme; Stackly is dark only.
- **Don't** add kicker or eyebrow labels above headings.
- **Don't** use violet or rose for anything but freemium and de pago / evítalo.
- **Don't** use hard offset shadows or flat drop shadows; depth is soft and lit from above.
- **Don't** set prose, buttons or narrative headings in mono.
