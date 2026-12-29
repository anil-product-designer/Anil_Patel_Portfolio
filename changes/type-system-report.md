# Type, Spacing & Icon System Rollout Report

> **Backup Commit:** `618dd73` (`Backup before type, spacing, and icon system rollout`)  
> **Branch:** `fix/de-ai-polish`  
> **Browser Verification:** **Not verified** — `chrome_devtools` MCP is not connected in this session, so live rendering at `1440px`, `768px`, and `375px` (overflow, heading wraps, computed spacing, and font fallback) could not be checked in a browser.

---

## 1. Files Created & Changed

| File | Change Summary |
|---|---|
| `css/type-system.css` *(new)* | Added `@font-face` rules for all 5 real `Stage Grotesk` `.otf` files (`300`, `400`, `400 italic`, `500`, `700`) with `font-display: swap`; defined type scale tokens (`h1`–`quote`), `65ch` paragraph `max-width`, `tabular-nums`, `text-wrap: balance`/`pretty`, spacing tokens (`4`–`96px`), `.icon-sm`/`.icon-md`/`.icon-lg`, `stroke-width: 1.75`, `32px` tool logos, and `44×44px` tap targets. |
| `index.html` | Removed `Syne`, standardized Google Fonts (`Bricolage Grotesque 600..800`, `DM Mono 400;500`, `Fraunces italic 400`), linked `css/type-system.css?v=1`, added `aria-hidden="true"` to decorative SVGs, updated footer heading tags. |
| `about.html` | Removed `Syne`, standardized Google Fonts (`Bricolage Grotesque`, `DM Mono`), linked `css/type-system.css?v=1`, updated footer heading tags. |
| `contact.html` | Removed `Syne`, standardized Google Fonts, linked `css/type-system.css?v=1`, fixed `h1 → h4` heading skip (`Location`, `Email`, `Phone` → `h2`), added `aria-hidden="true"` to submit arrow SVG. |
| `404.html` | Removed `Syne`, standardized Google Fonts, linked `css/type-system.css?v=1`. |
| `Zenisth_DS.html` | Removed `Syne` from `<link>` and inline CSS (`'Bricolage Grotesque'`), linked `css/type-system.css?v=1`, fixed `h2 → h4` heading skip (`Design System Inspiration`, `AI SaaS Pattern Audit` → `h3`), added `aria-hidden="true"` to decorative icons. |
| `transify-case-study.html` | Standardized Google Fonts, linked `css/type-system.css?v=1`, added `aria-hidden="true"` to decorative icons. |
| `idp-case-study.html` | Standardized Google Fonts, linked `css/type-system.css?v=1`, added `aria-hidden="true"` to decorative icons. |
| `trailtribe-case-study.html` | Standardized Google Fonts, linked `css/type-system.css?v=1`, added `aria-hidden="true"` to decorative icons. |
| `rumble-rewards-case-study.html` | Standardized Google Fonts, linked `css/type-system.css?v=1`, added `aria-hidden="true"` to decorative icons. |

---

## 2. Font Weight & Format Notes (What Was Skipped)

- **Stage Grotesk `600` (SemiBold):** Does not exist in `fonts/` (available files: `Light` `300`, `Regular` `400`, `Italic` `400 italic`, `Medium` `500`, `Bold` `700`). Used **`500` (Medium)** for `.btn`, `.nav__link`, and interactive controls instead of faking `600`.
- **WOFF2 Conversion:** Skipped converting `fonts/*.otf` to `.woff2` because no `woff2` / `fonttools` / `sfnt2woff` CLI converter is installed in this environment. Loaded the local `.otf` files directly with `font-display: swap`.
- **Live Browser Check (`1440px`, `768px`, `375px`):** Skipped / **not verified** because `chrome_devtools` MCP is disconnected in this session.

---

## 3. Copy Suggestions (For Your Approval — Not Applied)

| Page & Location | Current Line | Issue | Suggested Rewrite |
|---|---|---|---|
| `index.html` (Stats vs Hero) | Hero: `1.5+ years` / Stats: `2+ Years Experience` | Conflicting experience numbers | Pick one accurate figure (e.g. `1.5+` or `2+` in both places) |
| `index.html` (Stats) | `20+ Projects Delivered` | Unverified total | Confirm exact project count or label `20+ Screens & Flows` |
| `transify-case-study.html` | `~40% Task Clarity Improvement`, `~30% Decision Complexity Reduced` | Estimated `~%` metrics without stated study | Replace with qualitative outcome or state how it was measured |
| `rumble-rewards-case-study.html` | `~80%` behavior percentage | Estimated `~%` without citation | Add source/benchmark or frame qualitatively |
| `idp-case-study.html` | `7×` metric | Unclear baseline | Clarify what `7×` is measured against |
| `Zenisth_DS.html` | `6+ Months` / `6mo` | Fine, but verify against Oct 2025–present timeline | Confirm exact duration |
