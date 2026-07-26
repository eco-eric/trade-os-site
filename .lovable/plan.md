## Trade OS | Frontend

Port the attached `trade-os-site-v6.html` into the app faithfully — same copy, same sections, same order — rebuilt as real React routes instead of JS-hidden `.page` divs.

### Pages (from the file's five `.page` sections)
```
/          Home     hero tableau, lead reel, shorts pan, prose blocks
/proof     Proof    big numbers, Search Console chart, job bars, lead comparison
/included  Included what's in the system, stack/pricing panel, dossier
/who       Who      who it's for / isn't for, columns, details accordions
/apply     Apply    application form + closing footer copy
```
Shared sticky teal nameplate header with chapter nav (active chapter = ink block with mustard text) and the footer live in `__root.tsx` around `<Outlet />`. Navigation is instant — no transitions, matching the original's hash switching.

### Design system
All tokens go into `src/styles.css` as semantic variables and are used everywhere — no hardcoded colors in components:
- cream `#F7F0DF`, cream-2 `#EDE2C8`, teal `#43B3AA`, teal-deep `#14524D`, mint `#C3E4DE`, mustard `#E8A626`, coral `#DD5238`, coral-ink `#B33B24`, ink `#161616`
- Global reset: `--radius: 0`, every corner square, no shadows except the permitted hard letterpress offset `4px 4px 0 #161616` on display headings (`3px 3px 0` on smaller ones, as in the file)
- Borders: 3px solid ink on all cards, panels, frames, inputs, buttons
- Fonts loaded via `<link>` in the root head: Jost 700 (display, uppercase, 0.11em, lh 1.04) and Courier Prime 700 (labels/eyebrows, 13px, 0.12em). Body is Georgia serif, 18px mobile / 19px desktop, lh 1.68. This replaces the file's Futura/Courier New fallbacks.
- Type floor: nothing under 13px — the source has a few 12.5px/15px values that get raised to 13px minimum; tap targets ≥44px tall.

### Components to build
`ChapterCard`, `Reel` (video placeholder with slate + play triangle), `ShortsPan` (horizontal snap strip of 5 color-block cards), `Btn`, `Pull` (rule-bracketed pull quote), `Exhibits` grid, `Dossier`, `StackPanel` with mustard total row, `Columns` (yes/no/plain), `Ornament` SVG, `Chart` (inline SVG line chart, copied point-for-point), `Bars`, `LeadCompare`, `Details` accordion, `FormBox`.

All video/photo slots stay as flat color blocks with typographic labels — no stock imagery, per the brief.

### Notes
- Mobile-first, single column under 720px, verified at 390px wide.
- The application form is presentational only (no backend wired) — same as the source file, which notes "wire this to your CRM." Say the word if you want submissions stored and emailed and I'll add Lovable Cloud for it.
- Each route gets its own `head()` with a unique title/description/og tags.
