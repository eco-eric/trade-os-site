## Goal

Lock the Trade OS shell and design system to spec, extract four reusable components, and refactor the five existing pages to use them — **without changing a single word of page copy**.

## 1. Design system (src/styles.css)

Already present and correct: the nine color tokens, `--rule: 3px`, Georgia body at 18px/19px with 1.68 line-height, `.display` (Jost 700, uppercase, 0.11em, 1.04), `.util` (Courier Prime 700, 13px, uppercase, 0.12em), global `border-radius: 0 !important`, and the letterpress `text-shadow: 4px 4px 0` helper.

Fixes to make:
- Remove `.frame--double`, which uses `box-shadow` — the only permitted shadow is the hard letterpress offset on display type.
- Audit for any remaining sub-13px font sizes and any transition/animation declarations; remove them.
- Confirm Jost 700 + Courier Prime 700 load via `<link>` in the root head (they do) and that nothing `@import`s a font URL from CSS.

## 2. Header, nav, footer to spec

- Wordmark: Jost 700, uppercase, 22px, letter-spacing 0.3em. **Fix:** the middle dot currently renders in `--teal-deep`; spec says `--cream`. Words stay `--ink`.
- Nav: centered wrapping row of five links (Home, The Proof, What's Included, Who It's For, Apply), Courier Prime 700 13px uppercase, `--cream` background, 2px ink border, 8px/11px padding, 44px minimum height. Active page `--ink` background with `--mustard` text.
- Hover/focus reveals the coral ✦ above the link, instantly (no transition) — already implemented via opacity toggle with no transition; verified as-is.
- Footer: `--ink` field, centered, "TRADE · OS" in Jost `--mustard`, then two Courier Prime lines. Matches spec; confirm sizes are ≥13px.

## 3. Reusable components (new `src/components/`)

Each is a thin wrapper over the existing CSS classes so no page's rendered output changes:

- **`ChapterCard`** — props `eyebrow`, `title`, `subtitle`. Centered box, 3px border, `--cream`, coral ✦ in top-left and top-right (existing `.card` rules).
- **`Band`** — props `variant: "teal" | "mint" | "cream-2"`, `children`. Full-bleed section with 3px top/bottom ink rules.
- **`Ornament`** — inline coral SVG divider, 132px wide: squiggle · dot · dash · dot · squiggle.
- **`Button`** — polymorphic over `<button>` and router `<Link>`. Jost 700 uppercase 14.5px, `--teal-deep` field, `--cream` text, 3px ink border, 14px/20px padding, min 44px tall; hover flips instantly to `--ink` / `--mustard`. `variant="coral"` for the coral field with ink text.

## 4. Refactor pages (copy-safe)

Replace the hand-written `.card`, `.band--*`, ornament SVG, and `.btn` markup in `index.tsx`, `proof.tsx`, `included.tsx`, `who.tsx`, and `apply.tsx` with the new components. Text nodes are moved verbatim — no rewording, no reordering, no additions.

## 5. Routing

Five routes already exist at `/`, `/proof`, `/included`, `/who`, `/apply`. Confirm navigation is instant (no fade/slide anywhere in CSS) and that the router scrolls to top on navigation.

## 6. Verification

Screenshot every route at 390px and 1280px, then check: no rounded corners, no shadows outside the letterpress offset, nothing under 13px, all tap targets ≥44px, and page text byte-identical to the current version.

Then I stop for your review before touching individual page layouts.
