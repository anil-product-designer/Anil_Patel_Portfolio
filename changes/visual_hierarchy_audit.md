# Visual Hierarchy Audit — Anil Patel Portfolio

> **Auditor Role:** Senior Product Designer & Design Systems Lead  
> **Scope:** Visual hierarchy, typographic scale, contrast, focal points, and reading flow across `index.html`, `about.html`, `contact.html`, `css/styles.css`, `css/tool-stack-styles.css`, and the 5 case studies.  
> **Date:** December 29, 2026

---

## Executive Summary

Your portfolio has a strong dark-editorial aesthetic (`#0a0a0f` canvas, `#a855f7` violet accents, `Bricolage Grotesque` + `DM Mono` + `Fraunces`), **but several typographic scale inversions, low-contrast labels, and section-ordering choices flatten the visual hierarchy**. In key places, secondary elements overpower primary headlines, while section headers shrink smaller than body copy.

---

## 1. Critical Visual Hierarchy Issues (High Impact)

### 1.1 `My Tool Stack` Heading Overpowers the Hero & Lost Its Styling
- **Where:** `index.html` (`<h2>My Tool Stack</h2>`) + `css/tool-stack-styles.css` (line 44)
- **What's happening:**
  1. `css/tool-stack-styles.css` still targets `.tool-hero h1` with `font-size: clamp(52px, 10vw, 100px)` and a gradient text fill. Because `My Tool Stack` was correctly changed from `<h1>` to `<h2>` (to fix the duplicate `<h1>`), it no longer matches `.tool-hero h1` and falls back to browser default `h2` styling.
  2. Even when matched, `100px` max size is **larger than the main homepage Hero `<h1>`** (`.hero__headline` maxes out at `80px` via `clamp(40px, 7vw, 80px)`), inverting page hierarchy so a mid-page tool list screams louder than your core value proposition.
- **Recommended Fix:** Change `.tool-hero h1` → `.tool-hero h2` and scale it to `clamp(32px, 4.5vw, 52px)` so it sits clearly *below* the Hero `<h1>` (`80px`).

---

### 1.2 Section Titles Are Smaller Than Card Titles & Body Copy
- **Where:** `css/styles.css` — `.section-title`
- **What's happening:**
  - `.section-title` ("Selected Work", "Testimonials", "My Experience", "What I Specialize In", "How I Work") is `12px` (`DM Mono`, uppercase, `letter-spacing: 0.22em`).
  - Meanwhile, body text is `14px`, `.stat-label` is `13px`, and `.work-card__title` is `1.125rem` (`18px`).
  - Because `.section-title` is styled like a micro-eyebrow (`12px`), major page sections lack strong visual anchors. A user scanning the homepage jumps from `80px` hero → `48px` stats → `12px` "Selected Work" → `18px` card titles.
- **Recommended Fix:** Keep the `12px` `DM Mono` eyebrow as a `.section-eyebrow`, and pair it with a proper `28px–40px` `Bricolage Grotesque` section heading (or bump `.section-title` to `clamp(24px, 3vw, 36px)`).

---

### 1.3 `about.html` Places a 50-Photo Marquee *Above* the Page Hero
- **Where:** `about.html` — `.globe-gallery-section` appears before `.about-hero`
- **What's happening:**
  - When a recruiter clicks **About**, the very first thing above the fold is a full-width, fast-moving 50+ photo strip (`padding: 120px 0`), pushing the `<h1>` ("About me") and your story below the fold.
  - Visually, personal lifestyle photos compete with and delay your primary identity statement.
- **Recommended Fix:** Move `.about-hero` ("About me" + portrait + bio) to the top of `about.html`, and place `.globe-gallery-section` *below* `.about-hero` or after `.thinking-statement`.

---

### 1.4 Hero Tag Wall Competes With the Primary CTA
- **Where:** `index.html` — `.hero__tags` between `.hero__subheadline` and `.hero__cta`
- **What's happening:**
  - Six uppercase bordered pills (`PRODUCT DESIGN`, `B2B SaaS`, `B2C MOBILE`, `DESIGN SYSTEMS`, `AI WORKFLOWS`, `PRODUCT STRATEGY`) sit directly above `.hero__cta` (`See My Work` / `Get In Touch`).
  - Having 6 outlined boxes above 2 rectangular buttons creates visual clutter and slows the eye's path from `<h1>` → subheadline → primary CTA.
- **Recommended Fix:** Either move `.hero__tags` *below* `.hero__cta` as supporting metadata, or style them as plain muted text separated by middots (`·`) without borders so the primary CTA button owns the focal point.

---

### 1.5 Case Studies Have Uniform Visual Density (No Focal Anchors)
- **Where:** `transify-case-study.html`, `idp-case-study.html`, `trailtribe-case-study.html`
- **What's happening:**
  - These three case studies are 1,784–2,205 words long with **0 `<img>` elements** and no interactive embeds.
  - Every section is built from text blocks and bordered CSS cards, creating a flat "wall of cards" rhythm with no high-contrast visual breaks (UI screenshots, annotated flows, before/after comparisons).
- **Recommended Fix:** Insert 1–2 hero product mockups or annotated flow visuals per major decision section so scanners have clear visual resting points.

---

## 2. Contrast, Color & CTA Prominence Issues

### 2.1 `.stat-label` Fails Contrast & Fades Behind Stat Numbers
- **Where:** `css/styles.css` — `.stat-label` (`color: var(--text-dim)`)
- **What's happening:**
  - In dark mode, `--text-dim` is `#4e4c6b` on `--bg` (`#0a0a0f`) / `--bg2` (`#10101a`), which yields ~2.3:1 contrast (below WCAG AA 4.5:1 for small `13px` text).
  - The bright violet numbers (`--violet-bright: #a855f7`) pop, while the labels explaining what the numbers mean (`YEARS EXPERIENCE`, `AI TOOLS SHIPPED`, `DESIGN TOKENS`, `PROJECTS DELIVERED`) nearly disappear.
- **Recommended Fix:** Change `.stat-label` color from `var(--text-dim)` to `var(--text-muted)` (`#8884a8`, ~5.5:1 contrast).

### 2.2 Header Conversion CTA (`.hire-me-pill`) Has Low Visual Weight
- **Where:** `css/styles.css` — `.hire-me-pill`
- **What's happening:**
  - `"Let's Work Together"` uses `background-color: transparent`, `color: var(--text-muted)`, and `border: 1px solid var(--line)` (`rgba(124, 58, 237, 0.18)`). It looks like a disabled or secondary tag rather than the primary persistent action in the navbar.
- **Recommended Fix:** Give `.hire-me-pill` `color: var(--text)`, a stronger border (`rgba(168, 85, 247, 0.5)`), or subtle filled tint (`rgba(124, 58, 237, 0.16)`) so it stands out from nav links without overpowering the hero `.btn`.

### 2.3 `.dim` Class Hardcodes `#ffffff`
- **Where:** `css/styles.css` (line 154) — `.dim { color: #ffffff; }`
- **What's happening:**
  - Despite being named `.dim`, it sets pure `#ffffff`, while `.bright` applies a violet gradient. Hardcoding `#ffffff` breaks light-mode themes (`--bg: #f8f8fb` would render white text on white) and creates confusing semantics.
- **Recommended Fix:** Use `color: var(--text);` for `.dim` (or rename to `.headline-primary` / `.headline-accent`).

---

## 3. Typography & Reading Rhythm Issues

### 3.1 `about.html` Body Copy Uses Display Italic Serif (`Fraunces` `24px`)
- **Where:** `css/styles.css` — `.about-hero__body` (`font-family: 'Fraunces', serif; font-style: italic; font-size: clamp(20px, 1.4vw, 24px)`)
- **What's happening:**
  - `24px` italic serif works well for a 2-line pull quote (`.philosophy__text`, `.thinking-statement`), but using it for multi-paragraph bio copy reduces scannability and blurs the distinction between narrative body text and pull-quote statements.
- **Recommended Fix:** Keep only the lead bio sentence in `Fraunces` `20–24px` italic, and render supporting bio paragraphs in clean sans/mono (`15–16px`, `line-height: 1.7`).

### 3.2 Broken Heading & Spacer Semantics in Experience Cards (`about.html`)
- **Where:** `about.html` — `.experience-card`
- **What's happening:**
  - Experience cards nest `<p>` inside `<h4>` (`<h4>October 2025 - Present <p>...</p></h4>`) and use `<p>-</p>` as a manual spacer between description paragraphs.
  - This creates uneven vertical spacing and an unnecessary `-` character floating between paragraphs.
- **Recommended Fix:** Use `<p class="experience-card__date">` + `<p class="experience-card__subtitle">` instead of nesting `<p>` inside `<h4>`, and replace `<p>-</p>` with `margin-bottom: 12px` on `.experience-card__desc`.

### 3.3 Form Input Placeholders Too Dim (`contact.html`)
- **Where:** `css/styles.css` (line 1090) — `.form-group input::placeholder` uses `color: var(--text-dim)` (`#4e4c6b`).
- **Recommended Fix:** Use `var(--text-muted)` at `0.7` opacity for better legibility while still distinguishing placeholder text from entered values.

---

## 4. Prioritized Fix Checklist

1. **Fix `.tool-hero h2` selector & scale** in `css/tool-stack-styles.css` (`clamp(32px, 4.5vw, 52px)`).
2. **Reorder `about.html`** so `.about-hero` appears *above* `.globe-gallery-section`.
3. **Increase `.stat-label` contrast** in `css/styles.css` (`var(--text-dim)` → `var(--text-muted)`).
4. **De-emphasize `.hero__tags`** (move below `.hero__cta` or remove pill borders) so `See My Work` is the undisputed hero focal point.
5. **Strengthen `.section-title` scale** or pair with a `28–36px` display heading so sections anchor the page cleanly.
6. **Replace `.dim { color: #ffffff; }`** with `var(--text)` and fix `<h4><p>` + `<p>-</p>` in `about.html` experience cards.
7. **Boost `.hire-me-pill` prominence** in the navbar and add UI screenshots to `transify`, `idp`, and `trailtribe` case studies.