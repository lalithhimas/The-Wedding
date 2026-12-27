# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Wedding guests of Lalith Sagar and Himabindu: family elders, relatives and friends in India (Andhra Pradesh, Telugu-speaking) and friends abroad. Almost all open the link on a phone, from a WhatsApp message, often more than once: first to feel invited, later to check the time, find the venue and RSVP.

## Product Purpose

A one-page digital wedding invitation that replaces (or accompanies) the printed card. Success: a guest knows whose wedding it is, who is inviting them, when and where each event happens, can open directions in one tap, and can RSVP on WhatsApp. It should also feel personal, carried by the couple's own pre-wedding photographs.

## Positioning

It is the couple's own invitation, built around their own pre-wedding shoot, including the coffee-bean photo that spells the date "21·2·27". A template site cannot reproduce that.

## Operating Context

- Shared as a link over WhatsApp, with a link preview image (`og:image`).
- Hosted on GitHub Pages at https://lalithhimas.github.io/The-Wedding/ (repo `lalithhimas/The-Wedding`, `main` branch). Static files only, no build step, no server.
- `_config.yml` excludes `Photography/` from the published site (GitHub Pages has a 1 GB site limit).
- `admin/index.html` is a separate, noindex photo-admin tool that commits to the repo using a GitHub token. It is not part of the invitation and must keep working.

## Capabilities and Constraints

- All content lives in `config.js` (`window.WEDDING`) so the couple can edit text without touching markup. Keep that contract.
- **Confirmed events** (both at PPR Convention, Madanapalle, Andhra Pradesh):
  - Reception: Saturday, 20 February 2027, 5 pm – 9 pm
  - Muhurtham: Sunday, 21 February 2027, 3 am – 4 am (the wedding date; the countdown targets this date)
- **Past:** Engagement, Monday, 16 November 2026, Nimmanapalli. Not shown on the page (the couple removed the line on 27 Dec 2026).
- **Unconfirmed, hidden until filled in `config.js`:** Mehendi, Haldi and Sangeet dates, WhatsApp RSVP number (the current `919876543210` is a placeholder), Google Maps share link, stay and weather notes, Instagram URL, music.
- **Languages:** English and Telugu, with a switch. The Telugu text is drafted by Claude and **must be checked by a native speaker before launch**.
- Pre-wedding photos are under `images/couple pics/` (about 32 MB). Three are 8192 px originals (`ADHI0069`, `ADHI0074`, `ADHI0178`). Publish web-sized copies, not the originals.

## Brand Commitments

- Names: groom **Lalith Sagar**, bride **Himabindu**. Hashtag **#Himalithed**.
- Hosts: Smt. Rupa Sree Devagudi & Shri Vidya Sagar Devagudi.
- Groom's parents: Smt. Rupa Sree Devagudi & Shri Vidya Sagar Devagudi. Bride's parents: Smt. Vasantha Kadiri & Shri Sreenivasulu Kadiri.
- The couple asked for their photos to carry the page as backgrounds, instead of flat colour fields.
- The coffee-bean date photo (`ADHI0069.JPG` in colour, `ADHI0074.JPG` in black and white) is the date motif.

## Evidence on Hand

Pre-wedding shoot in `images/couple pics/`, in four settings:
- **Old-town market and doorway** (white shirt, pink half-saree): `091dbf54…`, `0b0ad9cf…`, `151bafa2…`, `1a53d215…` (black-and-white hands), `1d9976ae…`, `94d4f813…`, `Snapseed.jpg` (hands), `f277fb23…`
- **White marble temple** (maroon kurta, pink silk saree): `0a4b9413…`, `7db00489…` (black-and-white), `8a524ba9…`, `IMG_0049`, `IMG_0050`, `IMG_0054`, `a2cd9ade…` (black-and-white close-up), `bb812672…`, `f0279c1f…`
- **Lakeside at dusk** (black suit, black gown): `675500d1…`, `ADHI0178` (high-res), `IMG_0043`, `cb79696e…`
- **Café**: `7fee878f…`, `a6617287…`, plus the coffee-bean date (`ADHI0069`, `ADHI0074`)

There are no testimonials, quotes or love-story text. Do not invent a "how we met" story.

## Product Principles

1. The facts come first: who, when, where and RSVP must be findable in seconds on a phone.
2. The couple's photographs carry the feeling. Nothing decorative competes with them.
3. Elders read it too: Telugu, large legible text, no gesture they have to discover.
4. Show only confirmed facts. Empty slots stay hidden, never placeholder text.
5. Everything is editable from `config.js`.

## Accessibility & Inclusion

Mobile-first, readable in bright daylight, text kept legible over photos, respects `prefers-reduced-motion`, works on mid-range Android phones over mobile data (so images must be compressed).
