# Full Portfolio Audit — `changes/portfolio-audit.md`

> **Audit Basis:** Direct static inspection of all 13 HTML files, 7 CSS files, 6 JS files, assets, and documentation in the workspace.  
> **Runtime Note:** Live browser execution, computed DOM styles, runtime console errors, and Lighthouse scores are **not verified** in this report because no browser DevTools session was connected.

---

## Top 10 Problems (Summary)

1. **Three case studies have zero product UI images:** `transify-case-study.html`, `idp-case-study.html`, and `trailtribe-case-study.html` contain `0` `<img>` tags (only `<figure class="decision-media-placeholder">` slots).
2. **Duplicate `Pause Gallery` button in `about.html`:** Two `.marquee-pause-btn` buttons target `.globe-gallery-section .photo-grid` (one above the Universe gallery and one above the Story grid).
3. **Orphaned / legacy HTML pages in root:** `project.html`, `globe-gallery.html`, and `my-tool-stack.html` are unlinked from any navigation or page.
4. **Render-blocking `<script>` in `<head>`:** `https://unpkg.com/lucide@latest` loads synchronously without `defer`/`async` in 12 of 13 HTML pages (`404.html` omits it).
5. **Large unoptimized image assets:** Several images exceed 350–800 KB (`assets/My Word Images/IMG_20250910_181032_221.webp` at `826.3 KB`, `assets/images/8.webp` at `480.5 KB`, `Zenisth Transify.jpg` at `425.1 KB`, `Zenisth IDP.jpg` at `363.6 KB`, `Design System.jpg` at `327.5 KB`).
6. **Three conflicting font stacks across pages:** `styles.css` uses `Bricolage Grotesque` + `DM Mono`, 4 case studies use `Bricolage Grotesque` + `Stage Grotesk`, and `Zenisth_DS.html` uses `Syne` + `DM Mono`.
7. **Skipped / jumped heading levels:** `index.html` jumps `h1 → h2 → h3`, `about.html` jumps `h1 → h2 → h3 → h4`, `contact.html` jumps `h1 → h4` (`Location`, `Email`, `Phone`), and `Zenisth_DS.html` jumps `h2 → h4` (`Design System Inspiration`).
8. **Continuous JS animation loops:** `js/architectural-bg.js` and `js/visualizer.js` run `requestAnimationFrame` continuously on every frame (though now gated by `prefers-reduced-motion`).
9. **Light mode disabled in `js/theme.js`:** `js/theme.js` strips `.light-mode` on load and hides `#theme-toggle`, leaving light-mode CSS tokens unused in production.
10. **FormSubmit one-time activation & external dependency:** `contact.html` submits via `https://formsubmit.co/ajax/...` (requires clicking the one-time activation email on first live submission); `about.html` embeds `design-system-doc.html` via an `800px` `<iframe>`.

---

## 1. Folder Structure

### Root Files
| File | Size | Purpose |
|---|---|---|
| `index.html` | 22.7 KB | Main portfolio homepage (hero, stats, about blurb, selected work, testimonials, tool stack, philosophy, contact strip, footer) |
| `about.html` | 36.5 KB | About page (bio, portrait, photo galleries, experience timeline, specializations, working style, embedded design system doc) |
| `contact.html` | 9.6 KB | Contact page (location, email + copy button, phone, FormSubmit contact form, WhatsApp pre-fill button) |
| `404.html` | 4.4 KB | Custom 404 error page with Back to Work / Go Home CTAs |
| `Zenisth_DS.html` | 74.4 KB | Case study: Zenisth AI Design System |
| `transify-case-study.html` | 79.6 KB | Case study: Zenisth Transify |
| `idp-case-study.html` | 84.0 KB | Case study: Zenisth IDP |
| `trailtribe-case-study.html` | 114.5 KB | Case study: TrailTribe App |
| `rumble-rewards-case-study.html` | 81.2 KB | Case study: Rumble Rewards |
| `design-system-doc.html` | 76.4 KB | Portfolio dark-editorial design system documentation (embedded in `about.html` via `<iframe>`) |
| `globe-gallery.html` | 19.5 KB | Legacy standalone 3D/space photo gallery (unlinked) |
| `my-tool-stack.html` | 22.4 KB | Legacy standalone Tool Stack page (unlinked; embedded into `index.html`) |
| `project.html` | 22.2 KB | Legacy/older Transify case study draft (unlinked) |
| `serve.ps1` | 3.1 KB | Local PowerShell HTTP static file server on port `8000` |
| `tool-stack.js` | 9.3 KB | Root copy/older version of `js/tool-stack.js` |
| `README.md` | 94 B | Repository title and one-line description |
| `LICENSE` | 1.1 KB | Repository license file |
| `component_rules.md` | 22.0 KB | Frontend component & CSS audit rules |
| `responsive.md` | 41.5 KB | Responsive grid, breakpoint, and typography reference |
| `microcopy_audit.md` | 20.1 KB | UX writing & microcopy audit |
| `portfolio_audit.md` | 14.6 KB | Full product designer portfolio audit |
| `portfolio_case_study_design_style.md` | 6.8 KB | Unified case study component & token reference |

### Subdirectories
| Folder / File | Size | Purpose |
|---|---|---|
| `css/styles.css` | 52.6 KB | Primary global stylesheet for `index.html`, `about.html`, `contact.html`, `404.html` |
| `css/case-study-shared.css` | 5.3 KB | Shared case study typography, decision cards, placeholders, nav footer, and a11y rules |
| `css/tool-stack-styles.css` | 7.3 KB | Tool Stack section grid, cards, and marquee styles |
| `css/visualizer-styles.css` | 0.9 KB | Equalizer-style visualizer pill styles |
| `css/background_styles.css` | 1.2 KB | Alternative background theme styles |
| `css/clean_styles.css` | 0.7 KB | Alternative clean theme styles |
| `css/vibrant_styles.css` | 1.1 KB | Alternative vibrant theme styles |
| `js/script.js` | 14.8 KB | Mobile nav toggle, scroll reveal, counters, testimonials, FormSubmit handler, copy email, marquee pause |
| `js/architectural-bg.js` | 4.9 KB | Fullscreen canvas grid, glow, and geometric particle animation |
| `js/hero-particles.js` | 9.1 KB | Alternative canvas particle script |
| `js/tool-stack.js` | 9.2 KB | Renders `#marquee`, `#grid-design`, `#grid-build` and observes `.tool-card` reveal |
| `js/visualizer.js` | 3.5 KB | Renders and animates `.viz-column` / `.viz-pill` audio-style visualizer |
| `js/theme.js` | 0.6 KB | Forces dark mode, clears `localStorage.theme`, hides `#theme-toggle` |
| `assets/images/` | 23 files (`0.5 KB`–`480.5 KB`) | Portfolio portraits, project covers, `ap-logo.svg`, `favicon.svg` |
| `assets/My Word Images/` | 25 files (`32.2 KB`–`826.3 KB`) | Personal gallery photos used in `about.html` |
| `changes/visual_hierarchy_audit.md` | 8.9 KB | Visual hierarchy audit document |
| `changes/transitions.md` | 9.2 KB | Complete CSS & JS motion/transition reference |
| `changes/portfolio-audit.md` | This file | Comprehensive codebase audit |
| `dev-scripts/`, `fonts/`, `Desktop Fonts/` | — | Build/fix scripts and local font files (`StageGrotesk`, etc.) |

---

## 2. Pages (All 13 HTML Pages)

### 2.1 `index.html`
- **Sections in order:** `<header>` (Nav) → `#home` (Hero) → `.summary-section` (Stats) → `#about` (About) → `#work` (Selected work) → `.testimonials` (Testimonials) → `.tool-stack-wrapper` (My tool stack) → `.philosophy` (Philosophy) → `.contact-strip` → `footer#contact`.
- **Headings:** `h1`: *I design complex products that feel simple to use.* | `h2`: *Selected work*, *Testimonials*, *My tool stack*, *Building something complex? Let's figure it out together.* | `h3`: *Zenisth Design System*, *Zenisth Transify*, *Zenisth IDP*, *TrailTribe App*, *Rumble Rewards*, *Anil Patel* | `h4`: *Navigation*, *Connect*.
- **Body copy:** Hero subheadline (*"Product designer with 1.5+ years of experience..."*), 3 About paragraphs, 5 work card descriptions, 4 JS-injected testimonial quotes, Philosophy quote.
- **Buttons:** Mobile `.menu-toggle` (`aria-label="Toggle Navigation"`), `Pause Marquee` (`button.marquee-pause-btn`).
- **Links:** `Anil Patel` (`index.html`), `Home` (`#home`), `Work` (`#work`), `About` (`#about`), `Contact` (`contact.html`), `View Resume` (Google Drive), `Let's Work Together` (`https://wa.me/918160333948`), `See My Work` (`#work`), `Get In Touch` (`contact.html`), `Read My Full Story` (`about.html`), 5 project cards (`Zenisth_DS.html`, `transify-case-study.html`, `idp-case-study.html`, `trailtribe-case-study.html`, `rumble-rewards-case-study.html`), `Start a Conversation` (`contact.html`), `Connect on LinkedIn` (LinkedIn), footer links (`#home`, `#work`, `about.html`, `contact.html`, LinkedIn, `mailto:anil.patelit8266@gmail.com`, Google Drive).

### 2.2 `about.html`
- **Sections in order:** `<header>` (Nav) → `.about-hero` → `.globe-gallery-section` (Universe marquee) → `.thinking-statement` → `.photo-grid-section` → `.experience` → `.specialization` → `.working-style` → `.design-system` (`<iframe>` to `design-system-doc.html`) → `#contact.contact-strip` → `footer`.
- **Headings:** `h1`: *About me* | `h2`: *I enjoy working on products...*, *My experience*, *What I specialize in*, *How I work*, *Portfolio design system*, *Have a product challenge in mind? Let’s talk.* | `h3`: 4 experience roles, 3 specialization cards, 4 working-style cards, *Anil Patel* | `h4`: 4 experience dates, *Navigation*, *Connect*.
- **Body copy:** 4 bio paragraphs (`lead` + 3 supporting), 4 experience descriptions, 3 specialization descriptions, 4 working-style descriptions, Design System intro.
- **Buttons:** `.menu-toggle`, `Pause Gallery` (appears twice).
- **Links:** Nav (`index.html`, `index.html#work`, `about.html`, `contact.html`, Google Drive, WhatsApp), Contact strip (`contact.html`, LinkedIn), Footer (`index.html`, `index.html#work`, `about.html`, `contact.html`, LinkedIn, `mailto:`, Google Drive).

### 2.3 `contact.html`
- **Sections in order:** `<header>` (Nav) → `.contact-page` (`.contact-info` + `.contact-form`) → `footer`.
- **Headings:** `h1`: *Get in touch* | `h4`: *Location*, *Email*, *Phone* | `h3`: *Anil Patel* | `h4`: *Navigation*, *Connect*.
- **Body copy:** Intro paragraph, `Ahmedabad, Gujarat / India`, `anil.patelit8266@gmail.com`, `+91 8160333948`.
- **Buttons:** `.menu-toggle`, `Copy` (`.copy-email-btn`), `Send Message` (`type="submit"`).
- **Links:** Nav (`index.html`, `index.html#work`, `about.html`, `contact.html`, Google Drive, WhatsApp), `anil.patelit8266@gmail.com` (`mailto:`), `+91 8160333948` (`tel:+918160333948`), `Message on WhatsApp` (`https://wa.me/918160333948`), Footer (`index.html`, `index.html#work`, `about.html`, `contact.html`, LinkedIn, `mailto:`, Google Drive).

### 2.4 `404.html`
- **Sections in order:** `<header>` (Nav) → `<main class="hero">` → `footer`.
- **Headings:** `h1`: *This page doesn't exist anymore.*
- **Body copy:** `Error 404` eyebrow + 1 explanation paragraph.
- **Buttons:** `.menu-toggle`.
- **Links:** Nav (`index.html`, `index.html#work`, `about.html`, `contact.html`, Google Drive, WhatsApp), `Back to Work` (`index.html#work`), `Go Home` (`index.html`).

### 2.5 `Zenisth_DS.html`
- **Sections in order:** `<nav>` → `.hero` → `.chapter` sections (`#beginning`, `#system`, `#components`, `#ai-twist`, `#evolution`, `#reflection`) → `.project-nav-section` → `footer`.
- **Headings:** `h1`: *From Zero to System. Building the Design Foundation for Zenisth AI* | `h2`: *The Blank Canvas Startup.*, *Learning Before Building.*, *Three Layers. One Source of Truth.*, *Build Once. Reuse Everywhere.*, *The Design System Needed to Work With AI.*, *Six Months. A Living System.*, *Learnings That Changed Everything.*, *All Selected Work*, *Zenisth Transify* | `h3`: *4px Base. 12-Column Grid.*, *States & Interaction Design*, *Dark Theme System*, *Design Principles*, *Design_Tokens.md* | `h4`: *Design System Inspiration*, *AI SaaS Pattern Audit*, 4 principle titles.
- **Buttons:** `#theme-toggle` (hidden by `theme.js`), `.menu-toggle`.
- **Links:** `← Back` (`index.html#work`), section anchors (`#beginning`..`#reflection`), `All Selected Work` (`index.html#work`), `Zenisth Transify` (`transify-case-study.html`).

### 2.6 `transify-case-study.html`
- **Sections in order:** `<nav>` → `.hero#overview` → `#context` → `#problem` → `.research-section` → `#decisions` (10 decisions + 10 placeholders) → `.scope-section` → `.psych-section` → `#impact` → `.story-section` → `.project-nav-section` → `footer`.
- **Headings:** `h1`: *Designing Transify Building a predictable enterprise translation workflow from intake to delivery.* | `h2`: *Enterprise translation tools behave like utilities , not workflows.*, *What existing enterprise translation tools do and where they fail?*, *What shipped. What was cut. What was postponed.*, *The result of designing for control.*, *Rumble Rewards*, *Zenisth IDP*.
- **Buttons:** `.menu-toggle`.
- **Links:** `Back` (`index.html#work`), `Zenisth Transify` (`index.html`), `#overview`, `#context`, `#decisions`, `#impact`, `Rumble Rewards` (`rumble-rewards-case-study.html`), `Zenisth IDP` (`idp-case-study.html`).

### 2.7 `idp-case-study.html`
- **Sections in order:** `<nav>` → `.hero#overview` → `#context` → `.principles-section` → `#problem` → `#workflows` (7 modules/decisions + 7 placeholders) → `#system` → `.edge-section` → `.scope-section` → `#results` → `.story-section` → `.project-nav-section` → `footer`.
- **Headings:** `h1`: *Designing IDP decision clarity under constraints.* | `h2`: *4 rules I defined before touching a frame.*, *Operations teams were doing manually what machines should be doing reliably .*, *The flow that resulted from every decision above.*, *Every system breaks. I designed for when it does.*, *What shipped. What was cut. What's next.*, *What happens when you design for trust.*, *Zenisth Transify*, *TrailTribe App*.
- **Buttons:** `.menu-toggle`.
- **Links:** `Back` (`index.html#work`), `Zenisth IDP` (`index.html`), `#overview`, `#workflows`, `#system`, `#results`, `Zenisth Transify` (`transify-case-study.html`), `TrailTribe App` (`trailtribe-case-study.html`).

### 2.8 `trailtribe-case-study.html`
- **Sections in order:** `<nav>` → `.hero#overview` → Executive Summary → `#problem` → Research & Validation → Strategic Product Direction → Product Goals & KPIs → `#product` (6 decisions + 6 placeholders) → Monetization → IA → Usability Testing → Edge Cases → Competitive Advantage → `#impact` → Founder Reflection → Final Statement → `.project-nav-section` → `footer`.
- **Headings:** `h1`: *Trail Tribe a founder-led product vision.* | `h2`: 12 section headings + *Zenisth IDP*, *Rumble Rewards*.
- **Buttons:** `.menu-toggle`.
- **Links:** `Back` (`index.html#work`), `TrailTribe` (`index.html`), `#overview`, `#problem`, `#product`, `#impact`, `Zenisth IDP` (`idp-case-study.html`), `Rumble Rewards` (`rumble-rewards-case-study.html`).

### 2.9 `rumble-rewards-case-study.html`
- **Sections in order:** `<nav>` → `.hero#overview` → Platform Overview → My Role → The Problem → Objective → Research & Insights → `#design` (Decisions) → Final Screenshot Flow → `#impact` → Key Learnings → What This Case Study Demonstrates → `.project-nav-section` → `footer`.
- **Headings:** `h1`: *Rumble Rewards pay now, rent later.* | `h2`: 9 section headings + *TrailTribe App*, *Zenisth Transify*.
- **Buttons:** `.menu-toggle`.
- **Links:** `Back` (`index.html#work`), `Rumble Rewards` (`index.html`), `#overview`, `#gamification`, `#design`, `#impact`, `TrailTribe App` (`trailtribe-case-study.html`), `Zenisth Transify` (`transify-case-study.html`).

### 2.10 `design-system-doc.html` *(Embedded in `about.html`)*
- **Sections in order:** `<nav>` → Hero → `#colors` → `#typography` → `#spacing` → `#components` → `#effects` → `#motion` → `#code`.
- **Headings:** `h1`: *Everything you need to build this.* | `h2`: 7 section headings.
- **Links:** `Back` (`index.html#work`), `Design System Doc` / `Portfolio` (`index.html`), `#colors`..`#code`, `Hire Me` (`https://wa.me/918160333948`).

### 2.11 `globe-gallery.html` *(Orphaned)*
- **Sections:** Canvas/gallery container, 1 `<img>`, `h`/`button`/`a` count = `0`.

### 2.12 `my-tool-stack.html` *(Orphaned)*
- **Sections:** `.tool-stack-wrapper` (`h1: My Tool Stack`, `#marquee`, `#grid-design`, `#grid-build`), `0` buttons/links.

### 2.13 `project.html` *(Orphaned legacy Transify draft)*
- **Sections:** `<nav>`, Hero (`h1: Zenisth Transify document automation.`), 3 `.section-title` blocks (`Unifying Disjointed Tools`, `Prioritized Dashboard`, `Impact & Delivery`), Project Nav (`index.html#work`, `idp-case-study.html`).

---

## 3. Typography

- **Loading:** Google Fonts `<link>` in `<head>` for `Bricolage Grotesque`, `DM Mono`, `Fraunces`, and `Syne` (on `index.html`, `Zenisth_DS.html`); `Stage Grotesk` is referenced in `transify`, `idp`, `trailtribe`, and `rumble-rewards` (`fonts/StageGrotesk-*.otf` exists locally, `@font-face` not loaded in `styles.css`).

| Style / Selector | Font Family | Desktop Size | Mobile Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|---|
| `.hero__headline` (`styles.css`) | `Bricolage Grotesque` | `clamp(40px, 7vw, 80px)` | `clamp(36px, 10vw, 52px)` (`<=768`), `clamp(30px, 9vw, 40px)` (`<=480`) | `800` | `0.95` | `-0.03em` |
| `.hero__subheadline` (`styles.css`) | Inherited (`DM Mono`) | `clamp(1rem, 1.25vw, 1.125rem)` | Scales via `clamp` | `400` | `1.65` | normal |
| `.section-title` (`styles.css`) | `Bricolage Grotesque` | `clamp(28px, 4vw, 44px)` | Scales via `clamp` | `800` | `1.1` | `-0.02em` |
| `.philosophy__text` (`styles.css`) | `Fraunces` | `clamp(28px, 4vw, 56px)` | `clamp(22px, 5.5vw, 34px)` (`<=768`) | `300` italic | `1.25` | normal |
| `.about-hero__body--lead` (`styles.css`) | `Fraunces` | `clamp(20px, 1.4vw, 24px)` | Scales via `clamp` | `300` italic | `1.65` | normal |
| `.about-hero__body` (`styles.css`) | `DM Mono` | `15px` | `15px` | `400` | `1.75` | normal |
| Case study `.hero-title` | `Bricolage Grotesque` / `Syne` | `clamp(40px, 9vw, 118px)` | Scales via `clamp` | `800` | `0.92–0.95` | `-0.02em` to `-0.03em` |
| Case study `.section-title` (`case-study-shared.css`) | Inherited | `clamp(28px, 4.5vw, 52px)` | Scales via `clamp` | `800` (`700` in `Zenisth_DS`) | `1.05` | `-0.02em` |
| Case study `.decision-headline` (`case-study-shared.css`) | `Fraunces` | `25px` | `20px` (`<=600px`) | `300` italic | `1.4` | normal |
| Case study `.decision-rationale` (`case-study-shared.css`) | `Stage Grotesk` / `DM Mono` | `15px` | `15px` | `400` | `1.75` | `0.03em` |

---

## 4. Visual System

- **Colors (Dark Mode — Active):** `--bg: #0a0a0f`, `--bg2: #10101a`, `--bg3: #16162a`, `--violet: #7c3aed`, `--violet-bright: #a855f7`, `--violet-dim: #4c1d95`, `--violet-glow: rgba(124, 58, 237, 0.15)`, `--text: #f1f0ff`, `--text-muted: #8884a8`, `--text-dim: #4e4c6b` (decorative only), `--line: rgba(124, 58, 237, 0.18)`.
  - *Case study accents:* `trailtribe` uses `--bg: #060a08`, `--green-bright: #34d399`; `idp` adds `--teal-bright: #22d3ee`.
- **Colors (Light Mode — Disabled by `js/theme.js`):** `--text: #1A1A24`, `--text-muted: #4A4660`, `--text-dim: #7A7596`, `--violet-bright: #6d28d9`, `--header-bg: rgba(248, 248, 251, 0.95)`.
- **Flagged Hardcoded Values:** `#7c3aed` and `#ffffff` on `.btn` (`styles.css`), `#fbbf24` / `#888` inline fallbacks, `#020408` on `.globe-gallery-section` (`about.html`).
- **Spacing, Radius, Shadows, Grid, Max-Widths, Breakpoints:**
  - Spacing scale: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 112, 120, 160` px.
  - Radii: `2px` (`.btn`), `4px` (`.hero__tag`), `8px` (`.nav__logo-img`, `.tool-icon`, `.decision-media-placeholder`), `12px` (`.work-card`, `.nav-project-card`), `999px`/`9999px` (pills).
  - Grid: 12-col (`.grid` in `styles.css`), `gap: var(--gutter)` (`24px`), `max-width: 1920px` (`.container`), `1100px` (`.grid-wrapper`), `1120px` (`.project-nav-grid`).
  - Breakpoints: `min-width: 1600px`, `max-width: 1280px` (`styles.css`), `1024px`, `900px`, `768px`, `600px`, `480px` (`styles.css`).

---

## 5. Motion

| Selector / Function | File & Line | Duration | Easing | Delay | Trigger |
|---|---|---|---|---|---|
| `body` | `css/styles.css:113` | `400ms` | `ease` | `0s` | Theme change |
| `a`, `.btn`, `.hire-me-pill` | `css/styles.css:147,210,346` | `var(--t-ui)` (`200ms`) | `var(--ease-out)` (`cubic-bezier(.23,1,.32,1)`) | `0s` | Hover / focus |
| `.btn:active`, `.hire-me-pill:active`, `.copy-email-btn:active`, `.marquee-pause-btn:active` | `css/styles.css` | `var(--t-press)` (`120ms`) | `var(--ease-out)` | `0s` | Press (`:active`) |
| `.hero__image` | `css/styles.css:491` | `0.4s` | `cubic-bezier(0.165, 0.84, 0.44, 1)` | `0s` | `.hero__image-wrapper:hover` |
| `.work-card`, `.work-card__overlay` | `css/styles.css:709,748` | `var(--t-ui)` (`200ms`) | `var(--ease-out)` | `0s` | `.work-card:hover` |
| `.work-card__image` | `css/styles.css:732` | `0.5s` | `ease` | `0s` | `.work-card:hover` |
| `.testimonials__track` | `css/styles.css:853` | `30s` | `linear` | `0s` | Continuous (`scrollMarquee infinite`), pauses on `mouseenter` |
| `.reveal` | `css/styles.css:2245` | `var(--t-reveal)` (`500ms`) | `var(--ease-out)` | `.reveal--delay-1..5` (`0.1s–0.5s`) | `IntersectionObserver` (`threshold: 0.05`) |
| `.reveal-text-word span` | `css/styles.css:2317` | `var(--t-reveal)` (`500ms`) | `var(--ease-out)` | `0.08s * wordIndex` (`script.js:76`) | `IntersectionObserver` |
| `.tool-card` | `css/tool-stack-styles.css` | `var(--t-reveal)` (`500ms`) / `var(--t-ui)` (`200ms`) | `var(--ease-out)` | `0.00s–0.68s` entrance only (`:not(:hover)`) | `IntersectionObserver` (`tool-stack.js:192`) |
| `.nav-project-card` | `css/case-study-shared.css` | `var(--t-ui)` (`200ms`) | `var(--ease-out)` | `0s` | Hover (`@media (hover: hover)`) / `:active` (`120ms`) |
| `.counter` | `js/script.js` | `1000ms` (`60fps`) | Cubic ease-out | `0s` | `IntersectionObserver` (`threshold: 0.5`) |
| `#architectural-bg` | `js/architectural-bg.js` | Continuous `rAF` | Linear | `0s` | Page load (single frame if reduced motion) |
| `.viz-pill` | `js/visualizer.js` | Continuous `rAF` | Sine wave | `0s` | Page load (single frame if reduced motion) |

---

## 6. Reduced Motion, Touch & Keyboard Focus

- **Covered:**
  - `@media (prefers-reduced-motion: reduce)` in `css/styles.css` and all 5 case studies stops animations/transitions and keeps `.reveal` / `.reveal-text-word span` / `Zenisth_DS` hero elements visible (`opacity: 1`).
  - `js/script.js`, `js/architectural-bg.js`, and `js/visualizer.js` check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` (skipping counter animation and `rAF` loops).
  - `:focus-visible` outlines (`2px solid var(--violet-bright)`) and `:active { transform: scale(0.97) }` on buttons/cards.
  - `@media (hover: hover)` / `@media (hover: none)` guards prevent sticky hover lifts on touch devices.
  - `24px` minimum tap targets on buttons and nav links.
- **Missing / Not Verified:**
  - No skip-to-content link (`<a href="#main">`) on any page.
  - Keyboard focus ring contrast and tab-order walkthrough in a live browser: **not verified**.

---

## 7. Accessibility

- **Alt Text:** `0` missing `alt` attributes on `index.html`, `about.html`, `contact.html`, `404.html`, `my-tool-stack.html`, and `js/tool-stack.js` (`aria-hidden="true"` on inline SVGs).
- **Contrast Ratios:** Readable `--text-dim` labels were moved to `--text-muted` (`#8884a8` on `#0a0a0f`); exact computed WCAG contrast ratios across all gradients/overlays in a live browser are **not verified**.
- **Heading Order:** `h1` count is `1` on all main pages; however, `index.html` (`h1 → h2 → h3`), `about.html` (`h1 → h2 → h3 → h4`), `contact.html` (`h1 → h4`), and `Zenisth_DS.html` (`h2 → h4`) skip intermediate heading levels.
- **Labels:** All form inputs in `contact.html` have `<label for="...">`; `.menu-toggle`, `.copy-email-btn`, and `.marquee-pause-btn` have accessible text or `aria-label`.

---

## 8. Performance

- **Images:** Mix of `.webp`, `.jpg`, `.png`, and `.svg`. Largest files: `assets/My Word Images/IMG_20250910_181032_221.webp` (`826.3 KB`), `assets/images/8.webp` (`480.5 KB`), `assets/images/Zenisth Transify.jpg` (`425.1 KB`), `assets/images/Zenisth IDP.jpg` (`363.6 KB`), `assets/images/Design System.jpg` (`327.5 KB`).
- **Lazy Loading:** All `<img>` tags across all HTML pages have `loading="lazy"` (`noLazy=0`).
- **Render-Blocking Files:** `https://unpkg.com/lucide@latest` in `<head>` (without `defer`/`async`) on 12 pages; `js/theme.js` in `<head>` on `index.html` and the 5 case studies; Google Fonts `<link>` stylesheets.
- **Continuous Loops:** `#architectural-bg` (`architectural-bg.js`), `.viz-pill` (`visualizer.js`), and `.testimonials__track` (`scrollMarquee 30s linear infinite`) run continuously unless `prefers-reduced-motion: reduce` is enabled.

---

## 9. Bugs

- **Duplicate / Conflicting CSS:** `css/styles.css` and `css/case-study-shared.css` are cleanly separated, but `Zenisth_DS.html` still has out-of-order `@media` breakpoints (`768px` after `600px`) inside its inline `<style>`.
- **Duplicate UI Control:** `about.html` renders two `Pause Gallery` buttons targeting `.globe-gallery-section .photo-grid`.
- **Orphaned Pages:** `project.html`, `globe-gallery.html`, and `my-tool-stack.html` remain in the root directory unlinked.
- **Broken Local Links / Images:** `0` broken local `href` or `src` paths across the 9 active pages.
- **Runtime Console Errors:** **not verified** (no live browser DevTools session connected).
