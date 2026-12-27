---
name: Lalith Sagar & Himabindu
description: The family wedding album, opened. A one-page invitation in English and Telugu, set on the couple's own prints.
colors:
  album-maroon: "#4a0f1c"
  maroon-deep: "#2e0811"
  shade: "#1e050b"
  gold-foil: "#c9a24a"
  gold-highlight: "#ecd28e"
  gold-low: "#8a6a26"
  cream: "#fbf5ea"
typography:
  display-names:
    fontFamily: "Rozha One, Ramaraja, Georgia, serif"
    fontSize: "clamp(3rem, 15vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  display-title:
    fontFamily: "Rozha One, Ramaraja, Georgia, serif"
    fontSize: "clamp(2.75rem, 13vw, 4rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
  display-date:
    fontFamily: "Rozha One, Ramaraja, Georgia, serif"
    fontSize: "clamp(2.5rem, 12vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.04em"
  display-time:
    fontFamily: "Rozha One, Ramaraja, Georgia, serif"
    fontSize: "clamp(1.875rem, 8.5vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
  display-telugu:
    fontFamily: "Ramaraja, Anek Telugu, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0em"
  lead:
    fontFamily: "Anek Telugu, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.55
  body:
    fontFamily: "Anek Telugu, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Anek Telugu, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  sm: "3px"
  pill: "999px"
spacing:
  line-gap: "10px"
  words-inline: "clamp(28px, 8vw, 44px)"
  mount: "10px"
  frame-outer: "12px"
  frame-inner: "18px"
components:
  button-foil:
    backgroundColor: "{colors.gold-foil}"
    textColor: "{colors.maroon-deep}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-line:
    backgroundColor: "{colors.shade}"
    textColor: "{colors.gold-highlight}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  lang-switch:
    backgroundColor: "{colors.maroon-deep}"
    textColor: "{colors.gold-foil}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "3px"
  lang-switch-active:
    backgroundColor: "{colors.gold-foil}"
    textColor: "{colors.maroon-deep}"
  loose-print:
    backgroundColor: "{colors.cream}"
    padding: "{spacing.mount}"
---

# Design System: Lalith Sagar & Himabindu

## Overview

**Creative North Star: "The Family Wedding Album, Opened"**

Every screen is one of the couple's own prints, filling the page, with the invitation's words set straight onto it. Scrolling turns the album: the next print rises over the last behind a gold edge, settles from a slight enlargement to rest, and its lines write in one after another. A photo never appears without its words, and no words appear without a photo behind them.

The album is made of three inks and nothing else: album maroon, gold foil and cream. Maroon lives in the photographs themselves (the covers are prints washed in maroon at the image, not in CSS) and in the short shades that sit behind the words. Gold is stamped: the display type, a double-ruled frame that draws itself around each page on load, the foil action, the photo corners on loose prints. Cream is the reading text and the mount of every loose print. It rejects the category default of a dark photo with giant script names and thin gold rules; there is no script face, and the gold rules are a frame, not ornament.

The film runs cover, invitation, coffee-bean date with countdown, Reception, Muhurtham, venue; then a sideways reel of loose prints; then a back cover on the lake photo.

**Key Characteristics:**
- Every surface is a photograph; no flat-colour section anywhere.
- Three inks only: maroon, gold foil, cream.
- Words sit on short maroon shades at the top or bottom of a print, so most of the photo stays clear.
- Every page fills the whole screen on every device; each print's `photoFocus` (config.js) keeps the couple in view where a wide screen crops it.
- Gold-stamped Rozha One for Latin display, Ramaraja for Telugu display, Anek Telugu for all text.

## Colors

Album leather and foil: a deep maroon ground that only ever shows through photographs and shades, gold for everything stamped, cream for what is read.

### Primary
- **Album Maroon** (#4a0f1c): the album's colour, carried by the maroon-washed cover prints and the favicon; the reference hue for every shade.
- **Maroon Deep** (#2e0811): the page behind the sheet before a print loads, the language switch body (at 0.82 alpha), text on foil, `theme-color`.
- **Shade** (#1e050b, used as `rgba(30, 5, 11, a)`): the maroon-black behind words, laid as a gradient from 0.74–0.76 at the page edge to 0 inside the photo.

### Secondary
- **Gold Foil** (#c9a24a): the frame rules, photo corners, the ampersand, outline button border, the inactive language label.
- **Gold Highlight** (#ecd28e): all display type (names, titles, dates, times, countdown digits), the bright stop of foil gradients and the gold edge, focus rings.
- **Gold Low** (#8a6a26): the pressed-in edge of foil: the foil button border and the photo-corner inset line.

### Neutral
- **Cream** (#fbf5ea): body text on shades (secondary lines at 0.85–0.92 alpha) and the paper mount of loose prints.

### Named Rules
**The Three Inks Rule.** Maroon, gold and cream are the only colours the system adds; any other colour on screen comes from a photograph.

**The Photo Ground Rule.** No section, card or panel gets a flat colour background; words always sit on a print, darkened only by a shade that fades into the photo.

## Typography

**Display Font:** Rozha One (with Ramaraja, Georgia, serif), a heavy high-contrast didone that reads as gold stamping at size.
**Telugu Display Font:** Ramaraja (with Anek Telugu, serif), swapped in for every display role when `lang="te"`, with tracking reset to 0.
**Body Font:** Anek Telugu (with system-ui, sans-serif), one family that sets both Latin and Telugu text, so the switch never changes the reading voice.

### Hierarchy
- **Display Names** (400, clamp(3rem, 15vw, 4.5rem), 0.98, -0.01em): the couple's names, stacked, with the ampersand on its own line at 0.5em in Gold Foil. The cover narrows it to clamp(2.75rem, 12.5vw, 4.25rem).
- **Display Title** (400, clamp(2.75rem, 13vw, 4rem), 1): one page title per print (Reception, Muhurtham, venue).
- **Display Date** (400, clamp(2.5rem, 12vw, 3.25rem), 1, 0.04em): "21 · 2 · 27".
- **Display Time** (400, clamp(1.875rem, 8.5vw, 2.5rem), 1): event times under a title. Countdown digits use the display face at clamp(2.75rem, 13vw, 3.75rem).
- **Display Telugu** (Ramaraja 400, 1.5rem, 1.3): the Telugu invitation line on the cover.
- **Lead** (600, 1.25rem): the day line under a title.
- **Body** (400, 1.0625rem, 1.55; 1.7 in Telugu): invitation lines, families, closing line, measure capped at 32ch.
- **Label** (600, 0.875rem, 0.1em, uppercase): countdown unit names only; in Telugu, no uppercase, no tracking, 0.9375rem.

### Named Rules
**The Gold Display Rule.** Display type is always Gold Highlight and always on a shade; cream is never used at display size except the back-cover blessing (1.625rem).

## Layout

One page sheet, full width and `100svh` tall, on every screen. Prints are `object-fit: cover`; on landscape screens (`min-aspect-ratio: 1/1`) a portrait print is cropped top and bottom, and its `object-position` comes from the page's `photoFocus` in config.js. On landscape screens every film page but the still date page has a words column (min(42%, 620px)). The cover's sits left from the start. Every other page lands with the print filling the screen (or at 1.5× its whole-photo size, if filling would stretch a small photo past its own pixels) and its column centred on the photo over a soft radial shade. As you scroll (u = i+0.3 to i+0.68), the print pulls back to the whole photo in one half while the column glides to the other edge; the radial shade crossfades to a side shade (0.66 to 0.42 to clear) over the photo's blurred copy. Sides alternate: words left, then right. The date page stays full-bleed with its words top and bottom. An event can carry `polaroids` (config.js): small prints from the same shoot in white polaroid mounts (#fbf8f1, 8px sides, 26px foot, four per page, tilted -7°, 5°, -3°, 6°) that drop in one after another as the page pulls back; on wide screens they gather above and below the words in the column, on phones they sit as a loose row along the photo's foot. The invitation (old market), date (café), Reception (lake), Muhurtham (white temple) and venue (temple and café) pages use them. Pages with words low in the column (invitation, Muhurtham) stand their prints in a line down the column's outer edge on wide screens; on phones the row sits just above those bottom words (measured), or, with `polaroidsAt: "upper"` (Muhurtham), gathers as a staggered 2×2 in the photo's upper left. The invitation's words fill its column, so its prints stand in a line down the column's outer edge; on the still date page they sit in the open corners around the coffee beans, clear of the countdown. Phones and reduced motion keep the full-bleed print with words top and bottom. Each stage pins its sheet with `position: sticky` while the scroll drives the film.

Words are a centred single column, gap 10px (8px on the cover's top block), inline padding clamp(28px, 8vw, 44px). The top block clears the language switch (top padding max(76px, safe-area + 64px)); the bottom block sits above the home bar (bottom padding max(44px, safe-area + 36px)). The frame's two rules sit 12px and 18px in from the sheet edge.

The reel lays loose prints on one horizontal track, gap clamp(24px, 6vw, 48px), prints clamp(260px, 50svh, 520px) tall, group dividers clamp(150px, 40vw, 220px) wide. The one breakpoint is `min-aspect-ratio: 1/1` (landscape); otherwise sizes come from clamp().

## Elevation & Depth

Depth is the album's own: pages stacked and lifted off a table. Loose prints lift off the reel, the foil button sits slightly proud. Everything else is flat on the print.

**Shadow Vocabulary:**
- `0 18px 36px rgba(0, 0, 0, 0.45)`: a loose print on the reel.
- `0 8px 18px rgba(0, 0, 0, 0.32)`: the foil button at rest (hover `0 12px 22px rgba(0,0,0,0.36)`, active `0 4px 10px rgba(0,0,0,0.3)`).
- `0 1px 2px rgba(0,0,0,0.5), 0 2px 14px rgba(0,0,0,0.35)`: text shadow on all words over a print.

**The Soft Lift Rule.** Shadows are soft, black and ambient; no hard offset shadows and no coloured glows.

## Shapes

Square-cornered paper: the sheet and loose prints have no radius. Buttons and the skip link take a barely-there 3px corner; the language switch is a full pill (999px). The album frame is two SVG rects (1.5px at 0.85 opacity, 1px at 0.45 opacity, Gold Foil) drawn in real pixels so the rules stay even on every screen. Loose prints carry two triangular gold photo corners (26px, top-left and bottom-right) clipped by `clip-path: polygon`, tilted between -1.6deg and 1.8deg. Reel group labels sit between two 1px gold rules (Gold Foil at 0.6).

## Components

### Foil Button
The one action that matters, stamped in gold leaf. 48px min height, 12px 24px padding, 3px radius, 1.5px Gold Low border, a 176deg gradient Gold Highlight → Gold Foil 55% → #b48c3b, Maroon Deep label at 600 1rem with 0.02em tracking and an 18px leading SVG icon. Hover lifts 1px and deepens the shadow; active presses 1px down. Used for "Save the dates" on the cover, Muhurtham and back cover.

### Line Button
The secondary action, outlined in foil. Same geometry as the foil button, Gold Foil border, Gold Highlight label, `rgba(30,5,11,0.35)` fill; hover warms to `rgba(201,162,74,0.18)`. Used for Directions and RSVP.

### Language Switch
A fixed foil toggle top right (EN / తె). Maroon Deep pill at 0.82 alpha with a 1px gold border at 0.6; the chosen side is stamped as a Gold Highlight → Gold Foil gradient with Maroon Deep text (`aria-pressed`). Buttons 44px wide, 44px tall, label 600 0.875rem, 0.08em tracking.

### Words on a Shade
The signature: a block of centred lines at the top or bottom of a print over a pseudo-element gradient in Shade, 0.74 → 0.58 → 0 from the top (extending 26% past the words) or 0 → 0.58 → 0.76 to the bottom (30% past). Every child is a line that writes in on scroll.

### Album Frame
Two gold rules inset 12px and 18px, drawn by `stroke-dashoffset` from 1 to 0 over 2.2s on load (inner 0.3s later), sitting above everything with pointer events off.

### Gold Edge
A 2px gold line (transparent → Gold Highlight 18% → Gold Foil 82% → transparent) that leads each page as it rises, visible only while the page is mid-rise.

### Countdown
Fixed-place numerals: each digit in a 0.64em cell so the figures never jitter, a 420ms opacity cross-fade when a digit changes, unit labels below in the Label role.

### Loose Print
A photo on a 10px cream mount with gold photo corners, a slight tilt and a soft lift, on the sideways reel.

## Do's and Don'ts

### Do:
- **Do** put every word on a photograph, over a Shade gradient that fades to 0 inside the print.
- **Do** keep shades short (top or bottom of the print) so the couple stays clear in the photo.
- **Do** set display type in Gold Highlight (#ecd28e), Rozha One for Latin and Ramaraja for Telugu.
- **Do** raise each next page with a bottom-up clip led by the gold edge, the print settling from 1.14 to 1 scale, lines writing in one by one (18px rise, eased `cubic-bezier(0.16, 1, 0.3, 1)`).
- **Do** fall back under `prefers-reduced-motion`: pages cross-fade by opacity, no scale, no frame draw, no smooth scroll.
- **Do** keep tap targets at least 48px tall for actions.

### Don't:
- **Don't** add a flat-colour section, card or panel; every surface is a photo.
- **Don't** introduce a fourth ink; maroon, gold and cream only.
- **Don't** use a script face or thin decorative gold rules as ornament; gold rules belong to the frame and reel dividers.
- **Don't** show a print without its words or words without a print.
- **Don't** use hard offset shadows or coloured glows.
- **Don't** add small uppercase lines above headings; uppercase tracking is reserved for countdown unit labels.
