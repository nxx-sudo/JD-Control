---
name: JD CONTROL
description: Desktop landing for JD CONTROL, the phone-as-controller mod for Just Dance Legacy on PC.
colors:
  stage-black: "hsl(240 9% 4%)"
  spotlight-white: "hsl(240 12% 94%)"
  cue-magenta: "hsl(330 83% 48%)"
  cue-magenta-deep: "hsl(330 80% 46%)"
  on-cue: "hsl(0 0% 100%)"
  riser: "hsl(240 8% 9%)"
  monitor: "hsl(240 8% 8%)"
  wings-gray: "hsl(240 6% 63%)"
  rig-line: "hsl(240 7% 17%)"
  rig-line-lit: "hsl(240 7% 26%)"
typography:
  display:
    fontFamily: "RBNo2.1, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 7.2vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "0.01em"
  wordmark:
    fontFamily: "RBNo2.1, Segoe UI, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
  body:
    fontFamily: "Segoe UI Variable Text, Segoe UI, system-ui, -apple-system, Roboto, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Segoe UI Variable Text, Segoe UI, system-ui, -apple-system, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
  nav-label:
    fontFamily: "Segoe UI Variable Text, Segoe UI, system-ui, -apple-system, Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.5
  caption:
    fontFamily: "Segoe UI Variable Text, Segoe UI, system-ui, -apple-system, Roboto, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
rounded:
  sm: "8px"
  md: "10px"
  lg: "12px"
  toast: "14px"
spacing:
  "3": "0.75rem"
  "6": "1.5rem"
  "10": "2.5rem"
  "12": "3rem"
  "16": "4rem"
components:
  button-primary:
    backgroundColor: "{colors.cue-magenta}"
    textColor: "{colors.on-cue}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.cue-magenta-deep}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.spotlight-white}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 24px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.riser}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.wings-gray}"
    typography: "{typography.nav-label}"
    rounded: "{rounded.lg}"
    padding: "0 12px"
    height: "40px"
  button-ghost-hover:
    backgroundColor: "{colors.riser}"
    textColor: "{colors.spotlight-white}"
  header:
    backgroundColor: "hsl(240 9% 4% / 0.9)"
    height: "64px"
  toast:
    backgroundColor: "{colors.monitor}"
    textColor: "{colors.spotlight-white}"
    rounded: "{rounded.toast}"
    padding: "16px"
  toast-action:
    backgroundColor: "{colors.cue-magenta}"
    textColor: "{colors.on-cue}"
    rounded: "{rounded.lg}"
    padding: "0 12px"
    height: "32px"
---

# Design System: JD CONTROL

Scope: the desktop, laptop and tablet landing only. Source in `web/` (React, Vite, Tailwind), built into `docs/home/`. The phone controller in `docs/` (`index.html`, `mobile.js`) is **out of scope**: it has its own hand-written CSS and is not bound by these tokens. What both surfaces share is listed under [Shared Brand](#shared-brand).

Token source of truth: the HSL channel triplets on `:root` in `web/src/index.css` (consumed by Tailwind as `hsl(var(--token))`, the shadcn/ui convention). The frontmatter above mirrors them; if the two ever disagree, the CSS wins and this file is stale.

## Overview

**Creative North Star: "The Stage Before the Song"**

The moment just before a Just Dance track starts. The lights are already up, the performer is already on their mark, and the only thing left is the cue. The landing is that moment. It is not an empty stage and it is not a show in progress. It is set, lit and waiting for one action. The game's own lettering names the product under the light, one sentence says what it does, and a single magenta cue starts it: download.

That makes the page quiet by design. It has one screen and no second section, and its whole job is to send a desktop visitor to the GitHub release. It is dark because the desktop panel this product ships with is near-black, not because dark looks technical. Depth comes from tonal steps of one cool near-black, never from glow. Motion happens once: the cast steps on in order when the page loads, and then nothing moves on its own again. The right half of the hero is the set itself. It is a reserved 4:3 space that stays dark and empty until the real image exists, and nothing stands in for it.

The page explicitly rejects the template's gradient headline, glowing blob and card collage, the defaults of the shadcn landing it was cut from.

**The Set Stage Rule.** The stage is ready before the visitor arrives: on every desktop and tablet viewport from 1024×640 up (and portrait tablets at 800 px or more), the name, the pitch, the Download button and the version line sit fully inside the first viewport, with no horizontal scroll, in all three languages. The `hero-media` slot keeps its 4:3 space from the `lg` breakpoint (1024 px) and **holds nothing** (no placeholder, gradient, pattern or stock image) until the user supplies the image. Test: render at 1024×640, 1366×768, 1920×1080 and 820×1180 with `?lang=pt`. The bottom of `#download + p` must be ≤ `innerHeight`, and `[data-slot=hero-media]` must have no children and no background.

**The One Cue Rule.** Magenta fill means "get the release" and nothing else. Exactly one magenta-filled control exists in the page, `#download`. The release toast's action is the only other one, because it opens the same release. Test: every element whose computed `background-color` is Cue Magenta (or Cue Magenta Deep on hover) links to the GitHub release.

**The Single Entrance Rule.** The entrance plays once, on load, in at most three steps: name, then pitch, then actions. It never plays again on scroll, on hover or on a language change, and with reduced motion it does not play at all. Test: `document.querySelectorAll('.rise').length ≤ 3`, all inside the hero, and no scroll-, intersection- or timer-driven animation anywhere.

**Key Characteristics:**
- One screen, one primary action, one entrance.
- Cool near-black ground in tonal steps, flat surfaces, hairline borders.
- RBNo2.1 Black reserved for the product name; Segoe UI Variable for everything a person reads.
- Magenta is rare on purpose: the download, the focus ring, text selection.
- Real data only: the version comes from the published GitHub release, never a guess.

## Colors

One cool near-black ground stepped in barely-violet neutrals, with a single saturated Just Dance magenta held back for the cue.

The page is **dark only, by decision**: `color-scheme: dark` sits on `:root` and `<meta name="color-scheme" content="dark">` is in the `<head>`, so scrollbars, form controls and the first paint match before CSS loads (Baseline widely available). There is no light theme and no toggle. If one is ever added, follow the `dark-mode` guide: keep these raw values, switch them with `light-dark()`, and add the `prefers-color-scheme` fallback.

### Primary
- **Cue Magenta** (`cue-magenta`): the Download button fill, the release toast's action, the focus ring (`--ring`) and the text selection tint at 45 % alpha. White on it measures 4.61:1. The ring against Stage Black measures 4.32:1, above the 3:1 required for non-text contrast.
- **Cue Magenta Deep** (`cue-magenta-deep`): the hover and press state of every magenta fill. It is *darker* than the rest state, so the cue presses in rather than lights up, and white on it measures 5.06:1. (The old 54 % lightness hover measured 4.07:1, failed AA and was replaced on 30-nov.)
- **On Cue** (`on-cue`): the white used for text and icons on magenta, and for selected text.

### Neutral
- **Stage Black** (`stage-black`): the page ground, the `html` canvas and the scrollbar track. Near-black with a cool violet cast (oklch ≈ 14 % 0.004 286).
- **Spotlight White** (`spotlight-white`): the name, headings and primary text. 17.19:1 on Stage Black.
- **Wings Gray** (`wings-gray`): the pitch, the version line, ghost nav links and the toast description. 7.23:1 on Stage Black and 6.62:1 on Riser. The version line uses it at full strength in every state: the pending copy ("Checking the latest version") is a real sentence, and at the old 60 % alpha it measured 3.24:1 (fixed 30-nov).
- **Riser** (`riser`): the one raised tone. It is the hover surface of outline and ghost buttons. Never use it as a card fill.
- **Monitor** (`monitor`): the release toast's surface, one step under Riser.
- **Rig Line** (`rig-line`): hairlines. The header's bottom border (at 70 %), the outline button's border and the scrollbar thumb.
- **Rig Line Lit** (`rig-line-lit`): the outline button's border on hover.

**The Rare Cue Rule.** Magenta covers well under 5 % of any viewport. If a second magenta area appears that is not the download, a focus ring or a selection, it is wrong.

**The No Gray-on-Gray Rule.** All readable text meets 4.5:1 against the surface it sits on, in every state (loading, pending, disabled-looking). Express quietness through size and position, not by fading text with alpha.

**The Mix-in-Oklab Rule.** Prefer the existing tokens and their alpha forms (`/70`, `/90`, `/45`). If a new tint or shade is ever needed, mix with `color-mix(in oklab, …)`. Never mix in `oklch`: these neutrals have chroma below 0.02, and Chromium treats that hue as 0°, which tints them pink.

## Typography

**Display Font:** RBNo2.1 Black (self-hosted `.otf`, `font-display: swap`), falling back to Segoe UI and system-ui.
**Body Font:** Segoe UI Variable Text, falling back to Segoe UI, system-ui, -apple-system and Roboto.

**Character:** RBNo2.1 Black is the game-poster face, condensed, heavy and all caps. It is used only to say the product's name. Segoe UI Variable is the Windows voice the visitor's PC already speaks, so everything readable feels native to the machine they are about to install on.

### Hierarchy
- **Display** (400, `clamp(3.5rem, 7.2vw, 6rem)`, line-height 0.92, tracking 0.01em, `text-wrap: balance`): "JD CONTROL" in the hero, nothing else. It measures 57.6 px on an 800 px tablet, 73.7 px at 1024 px and reaches its 96 px cap from about 1333 px. Max ÷ min = 1.71, inside the 2.5× limit that keeps 200 % zoom possible.
- **Wordmark** (400, 22 px, line-height 1, tracking 0.02em): the name in the header, as a link home.
- **Body** (400, 1.125rem rising to 1.25rem from `md`, line-height 1.625, `text-wrap: pretty`, max 32rem): the single pitch sentence. 32rem keeps the measure well under 80 characters.
- **Label** (500, 1rem): button text. The Download button raises it to 600 so the cue reads first.
- **Nav Label** (500, 15 px): GitHub, Docs and Discord in the header. Hidden visually (but kept for screen readers) below 480 px, where only the icons remain.
- **Caption** (400, 13 px, tabular numerals): the version line under Download. `tabular-nums` keeps the version from shifting as it resolves.

**The Name-Only Rule.** RBNo2.1 appears only where the words are "JD CONTROL". The file is a demo cut with ASCII glyphs only, so it must never set copy that is translated (es/pt accents would fall back mid-word).

**The Unitless Leading Rule.** Line heights are unitless numbers (0.92, 1, 1.5, 1.625) so they scale with the font size. Never set them in px or rem.

## Layout

- **Container:** centered, 1.5rem inline padding, capped at 1280 px from the `2xl` breakpoint.
- **Header:** sticky, 64 px, wordmark at the start, navigation at the end, `z-40`.
- **Hero:** a grid filling `100svh − 4rem` with the content centered vertically and 4rem block padding. Below `lg` (1024 px) it is one column and the media slot is hidden. From `lg` up it splits into two equal columns (`minmax(0,1fr)` ×2) with a 4rem gap (3rem when stacked). The text column is capped at 36rem.
- **Rhythm** (Tailwind scale): 0.75rem between buttons and between Download and its version line, 1.5rem from the name to the pitch, 2.5rem from the pitch to the actions. Tight groups, generous separation.
- **Actions:** Download (with the version line under it) and Repository sit in one row that wraps (`flex-wrap`), never two stacked full-width bars.
- `svh` sizes the hero so mobile and tablet browser chrome never pushes the cue below the fold.

## Elevation & Depth

Flat. Depth is tonal: Stage Black → Monitor → Riser, separated by Rig Line hairlines. There are no shadows at rest and no glows anywhere.

### Shadow Vocabulary
- **Toast lift** (`box-shadow: 0 12px 32px -12px rgba(0,0,0,0.7)`): only on the release toast. It floats above the page and needs an offset, soft-blurred shadow to read as temporary.

The sticky header uses `backdrop-filter: blur(12px)` over Stage Black at 90 %. This is functional, not decorative: it keeps the nav legible over content that scrolls under it on short viewports.

**The No-Glow Rule.** No colored halos, no zero-offset shadows, no gradient blobs. If something needs emphasis, give it size, weight or the one magenta fill.

## Shapes

Gently rounded and consistent. Every control uses the 12 px radius (`--radius: 0.75rem`), the toast uses 14 px, and the keyboard focus outline is drawn at 8 px with a 3 px offset so it reads as a ring around the control rather than a second border. Borders are 1 px hairlines in Rig Line. There are no pills, no circles and no sharp-cornered boxes.

## Components

### Buttons
Tactile and decisive. Real anchors styled as buttons (they navigate to GitHub), with a press that answers the finger or the mouse.
- **Shape:** gently rounded (12 px). Large size (hero) is 48 px tall with 24 px inline padding. Default (nav) is 40 px with 12 px padding.
- **Primary (Download):** Cue Magenta fill, On Cue text and a Lucide download icon at 20 px with a 2.25 stroke. Label at 600.
- **Hover:** fill deepens to Cue Magenta Deep. Background, border and text color transition over 150 ms ease-out.
- **Press:** `scale(0.97)` over 150 ms. Removed under `prefers-reduced-motion` (`motion-reduce:active:scale-100`); the color change stays.
- **Focus:** 2 px Cue Magenta outline, 3 px offset, 8 px radius, via `:focus-visible` only.
- **Outline (Repository):** transparent with a Rig Line border and Spotlight White text. On hover the border lights to Rig Line Lit and the fill becomes Riser.
- **Ghost (nav links):** no fill, Wings Gray text with an 18 px icon. On hover the fill becomes Riser and the text Spotlight White.

### Navigation
The header bar described in Layout, with three ghost links (GitHub, Docs, Discord), each opening in a new tab with `rel="noreferrer noopener"`, inside `<nav aria-label>`. Below 480 px the labels become visually hidden and the icons carry the links.

### Version line (signature)
A single caption under Download that states the real published version and the requirement ("Versión 0.2 BETA · Windows 10/11"). It resolves from the GitHub releases API and announces changes through `aria-live="polite"`. While loading it shows the pending sentence ("Checking the latest version") in the same Wings Gray. If the API fails it points to the releases page ("Every version is on the releases page") instead of guessing a number.

### Release toast
A Sonner toast at the bottom right (24 px offset) that announces the newest release once per release tag, 1.4 s after load, and stays 9 s. It uses the Monitor surface, Rig Line border, 14 px radius and Toast lift. The title is 14 px semibold, the description 13 px in Wings Gray, and the action button is a compact 32 px Cue Magenta button that opens the release. Dismissing it or letting it close marks the tag as seen.

### Hero media slot
`[data-slot="hero-media"]`, `aria-hidden`, a 4:3 box shown from `lg` (1024 px) up. It is the set waiting for its image (see The Set Stage Rule). When the user's image arrives, it fills the slot at 4:3 with explicit `width`/`height` so nothing shifts, and keeps a text alternative if it carries meaning.

## Do's and Don'ts

### Do:
- **Do** keep exactly one magenta-filled control per screen (The One Cue Rule). The toast action is the only allowed second one.
- **Do** check every new text color at 4.5:1 against its surface (3:1 for display text ≥ 24 px and for focus rings and component boundaries).
- **Do** use `text-wrap: balance` on the name and other short headings, and `text-wrap: pretty` on running copy, never on `*`.
- **Do** keep every fluid size inside a `clamp()` whose max is no more than 2.5× its min.
- **Do** opt motion in with `@media (prefers-reduced-motion: no-preference)` for anything new; keep color transitions even when motion is reduced.
- **Do** theme the browser's own surfaces from the palette: selection (Cue Magenta 45 % with On Cue text), focus ring, `scrollbar-color` and `text-underline-offset: 3px` on links.
- **Do** show real data only: the version from the published release, and no invented counts, testimonials or download numbers.

### Don't:
- **Don't** fill the hero media slot with a placeholder, gradient, mesh, blob, mock screenshot or generated image before the user's own reference exists.
- **Don't** use gradient text, glows, glass cards or a card collage. They are the template defaults this page was cut away from.
- **Don't** fade readable text with alpha to make it "quiet" (`text-muted-foreground/60` measured 3.24:1).
- **Don't** set any copy other than "JD CONTROL" in RBNo2.1.
- **Don't** add an eyebrow or kicker label above the name, or a second section below the hero.
- **Don't** replay the entrance or add scroll-triggered reveals.
- **Don't** mix colors `in oklch` with these neutrals.

## Shared Brand

What the landing shares with the phone controller (`docs/`) and the Windows panel. The controller implements these with its own hard-coded values and is otherwise out of scope here.
- **Name:** JD CONTROL, always in capitals, set in RBNo2.1 Black where the font is loaded.
- **Ground:** cool near-black (landing `hsl(240 9% 4%)`; the controller uses its own `#08080a`).
- **Accent:** Just Dance magenta, reserved for the main action.
- **Icons:** drawn line icons (Lucide, plus the Radix GitHub mark and an authored Discord SVG), never emoji or Unicode glyphs.
- **Font file:** the same `RBNo2.1-Black.otf` demo cut (ASCII only), self-hosted next to each surface.

## Known Debt

Measured against Modern Web Guidance on 30-nov and accepted for now. These are deliberate, not open questions, and should be fixed together in one pass with a rebuild of `docs/home/`.
- **Fluid display size uses viewport units only.** `clamp(3.5rem, 7.2vw, 6rem)` has no font-relative term, so the middle range ignores the user's text size. Target: `clamp(3.5rem, 1rem + 5.4vw, 6rem)`, which keeps the ends and the 1.71 ratio.
- **px font sizes.** Wordmark 22 px, nav 15 px, caption 13 px and toast 14/13 px should be expressed in rem (1.375rem, 0.9375rem, 0.8125rem, 0.875rem/0.8125rem) so they follow the browser's font-size preference. Do not set a root font size.
- **Fixed control heights.** Buttons (`h-9`, `h-10`, `h-12`), the 64 px header and the 32 px toast action use fixed heights. Under WCAG 1.4.12 text spacing they should become `min-height` with the same values.
- **Scrollbar thumb contrast.** The Rig Line thumb on a Stage Black track measures 1.36:1. The guide asks for 3:1, so the target is a thumb around `hsl(240 6% 40%)` (3.21:1). `scrollbar-color` is progressive enhancement.
- **Forced Colors.** Filled buttons rely only on a background, which Windows High Contrast removes. Add `border: 1px solid transparent` to filled variants so a system-colored boundary appears.
- **Reduced motion is subtractive.** `.rise` declares the animation and cancels it with `animation: none` under `reduce`. Target: apply it only inside `@media (prefers-reduced-motion: no-preference)`.
- **Toast colors are hard-coded.** `App.tsx` repeats Monitor, Rig Line and Spotlight White as literal `hsl(...)` strings. They should read the CSS custom properties.
- **Fallback font metrics.** The display could add `font-size-adjust: cap-height from-font` (Baseline 2024) so the Segoe UI fallback matches RBNo2.1's cap height during the swap.
