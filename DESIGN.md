# Design: "Casa"

The public site is a Barragán house. Every section is a wall of flat colour meeting another at a hard edge, on lime-washed stucco, crossed by one raking sun shadow. Source of truth: `src/app/(frontend)/styles.css`.

## Palette (CSS custom properties)

| Token | Light | Dark | Text on it |
|---|---|---|---|
| `--stucco` (page ground) | #F3F1EE | #17121A | `--ink` |
| `--plaster` (raised surfaces) | #FBFAF8 | #201925 | `--ink` |
| `--rosa` | #D0346C | #9E2657 | white (4.8:1) |
| `--ochre` | #E9A72B | #C48A22 | #1E1517 (8.5:1) |
| `--violet` | #5B3F8C | #3F2A66 | white (8.3:1) |
| `--indigo` | #1F3D7A | #142A58 | white (10.4:1) |
| `--night` (footer) | #1E1517 | #0F0B10 | white |
| `--ink` / `--ink-soft` | #1E1517 / #5B4E50 | #F2ECEA / #B9ADB2 | |
| `--accent` (links on stucco) | #B0285A | #F28DB3 | |

Color strategy: Full palette, committed at wall scale (whole regions, never scattered accents). Light/dark: light is the courtyard by day (founders reading in offices); dark is the same courtyard at night, walls deepened. Chosen with the header toggle, stored in localStorage, system default otherwise.

## Walls

`.wall` + `.wall--rosa|ochre|violet|indigo|night|stucco` redefine `--bg`, `--ink`, `--ink-soft`, `--line`, `--accent`, `--door`, `--door-ink`, so any component placed on a wall adapts. Page heads use `.page-head` (rosa by default) plus `--violet`, `--indigo` or `--ochre`. Room colours: About rosa, Experience violet, Services ochre, Blog indigo, Contact ochre, everything else rosa.

`.sunlit` adds the sun: one skewed `::after` plane of `--sun` behind content. With `animation-timeline: scroll()` it travels as the page scrolls (transform only; static under reduced motion or without support).

## Type

- Display: Bricolage Grotesque 800 (`--font-display`), one static weight. Headlines: line-height ~1, tracking -0.03em, balanced. Max display 6rem.
- Text: Schibsted Grotesk variable (`--font-body`), 17.5px / 1.62, measure 68ch.
- Both self-hosted through `next/font`. No third font family.

## Components

- Doorways (buttons): rectangles, no radius, 2px border. `.btn--primary` fills with the wall's `--door`.
- Niche: a square/portrait opening cut into a wall (`.niche`), inset shadow on the top-left reveal; holds the portrait or the YK monogram.
- Stair (`.stair` / `.step`): one coloured slab per section, each indented one step further (`--i`), unequal widths.
- Ledger (`.ledger`): latest posts as rows (date/category · title · excerpt), not cards.
- Lintels: content slabs (services, cases, forms, callouts) are plaster with a 8–12px coloured top band; never coloured side borders.
- No radius anywhere. Shadows always carry offset and blur. No glass, no gradient text, no kicker above headings.

## Performance rules

Stylesheet inlined (`experimental.inlineCss`), two font files (~22 KB display + 46 KB text), no decorative JavaScript, no images for decoration. Lighthouse target: 100 SEO / Accessibility / Best Practices, 95+ Performance.
