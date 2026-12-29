# Portfolio Motion, Transitions, Animations & Hover Reference

> **Scope:** Every CSS `transition`, `@keyframes`, `:hover` effect, stagger delay, IntersectionObserver scroll reveal, JS canvas/counter motion, and `prefers-reduced-motion` rule across `css/styles.css`, `css/tool-stack-styles.css`, `css/case-study-shared.css`, `css/visualizer-styles.css`, `js/*.js`, and the 5 case studies.

---

## 1. Core Easing Curves & Timing Philosophy

| Name | Curve / Timing | Where Used |
|---|---|---|
| **Editorial Reveal** | `cubic-bezier(0.2, 0.8, 0.2, 1)` (`0.8s`) | `.reveal`, `.revealUp`, `.reveal-text-word span`, `.project-card`, `.nav-project-card` |
| **Hero Image Ease** | `cubic-bezier(0.165, 0.84, 0.44, 1)` (`0.4s`) | `.hero__image` hover zoom |
| **Spring / Overshoot** | `cubic-bezier(0.34, 1.56, 0.64, 1)` (`0.3s–0.5s`) | `.tool-card` hover lift & `.tool-icon` scale/rotate |
| **Micro-Interaction Standard** | `ease` (`0.2s–0.3s`) | Links, buttons, pills, nav links, form inputs, copy/pause buttons |
| **Continuous Linear** | `linear infinite` (`25s–30s`) | Testimonial carousel, photo gallery marquee, tool-stack marquee |

---

## 2. CSS `@keyframes` Animations

| Keyframe | File | Duration & Easing | Motion |
|---|---|---|---|
| `wave-animation` | `css/styles.css:116` | Keyframed hand wave | Rotates waving element |
| `scrollMarquee` | `css/styles.css:877` | `30s linear infinite` (`.testimonials__track`), `25s linear infinite` (`.photo-grid`, overridden to `90s` inline on `about.html` universe gallery) | Horizontal infinite loop (`translateX(0)` → `translateX(-50%)`) |
| `revealUp` | `css/styles.css:2198` | `0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards` | Vertical entrance fade-in |
| `revealFade` | `css/styles.css:2210` | `1.2s ease forwards` | Pure opacity entrance |
| `fadeUp` | `css/tool-stack-styles.css:57` & all 5 case studies | `0.6s–0.7s` with `0.2s / 0.35s / 0.5s` delays (`forwards`) | `opacity: 0; translateY(20px–24px)` → `opacity: 1; translateY(0)` |
| `marquee` | `css/tool-stack-styles.css:252` | `28s linear infinite` (`.marquee-track`) | `translateX(0)` → `translateX(-50%)` |
| `gradientFlow` | `transify-case-study.html`, `idp-case-study.html` | Ambient gradient loop | Shifts background gradient position |
| `pulse` | `Zenisth_DS.html` | Ambient pulse | Subtle opacity/scale pulse on hero indicator |

---

## 3. Global Page Transitions & Hover Actions (`css/styles.css`)

| Selector | Transition Property, Duration & Easing | `:hover` / Active Effect |
|---|---|---|
| `body` | `background-color 0.4s ease, color 0.4s ease` | Theme surface transition |
| `a` | `color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease` | Inherited link transitions |
| `.btn` | `color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease` | `translateY(-2px)`, `box-shadow: 0 10px 20px rgba(124, 58, 237, 0.15)` |
| `.btn--secondary` | Inherits `.btn` | Border shifts to `var(--violet-bright)` |
| `.nav__logo-wrapper` | `opacity 0.2s ease` | Subtle hover feedback |
| `.nav__link` | `color 0.2s` | Color shifts to `var(--violet-bright)` |
| `.hire-me-pill` | `color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease` | Border & text highlight to `var(--violet-bright)` |
| `.menu-toggle span` | `transform 0.3s ease-in-out, opacity 0.3s ease-in-out, background-color 0.3s ease-in-out` | Hamburger → `X` morph |
| `.hero__image` | `transform 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)` | Subtle scale on `.hero__image-wrapper:hover` |
| `.stat-item` | `transform 0.3s ease, border-color 0.3s ease` | Hover lift & border highlight |
| `.work-card` | `transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease` | `translateY(-6px)`, `border-color: rgba(124, 58, 237, 0.5)`, violet shadow |
| `.work-card__image` | `transform 0.5s ease` | `scale(1.05)` on `.work-card:hover` |
| `.work-card__overlay` | `opacity 0.3s ease` | `opacity: 0` → `1` on `.work-card:hover` |
| `.work-card__title` | `color 0.2s ease` | Title color shift on `.work-card:hover` |
| `.testimonial-card` | `transform 0.3s ease, box-shadow 0.3s ease` | Hover lift & shadow |
| `.testimonials__track` | `animation: scrollMarquee 30s linear infinite` | Paused on `mouseenter` via JS (`script.js:170`) |
| `.photo-grid` | `animation: scrollMarquee 25s linear infinite` (`90s` inline on universe gallery) | Paused on `.photo-grid:hover` and via `.marquee-pause-btn` |
| `.specialization-card` | `border-color 0.2s ease, transform 0.2s ease` (`::before` accent bar: `height 0.3s ease`) | Border highlight & accent bar expansion |
| `.form-group input, textarea` | `border-color 0.2s ease, background 0.2s ease` | Focus border & surface feedback |
| `.copy-email-btn` | `background-color 0.2s ease, border-color 0.2s ease` | Darker violet tint & border on hover |
| `.marquee-pause-btn` | `color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease` | Text brightens to `var(--text)`, border to `var(--violet-bright)` |
| `.reveal` | `opacity 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)` | Delays `.reveal--delay-1..5` (`0.1s`–`0.5s`) |
| `.reveal-text-word span` | `transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)` | `translateY(110%)` → `0` (`0.08s` per word via JS) |
| `.project-card, .metric-card, .nav-project-card` | `transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.4s ease` | Cards: `translateY(-8px) scale(1.01)`; `.metric-card`: `translateY(-4px)` |

---

## 4. Tool Stack Transitions & Hovers (`css/tool-stack-styles.css`)

| Selector | Transition / Animation | `:hover` / Stagger |
|---|---|---|
| `.hero-label`, `.tool-hero h2`, `.hero-sub` | `fadeUp` `0.6s` (`0.2s` delay), `0.7s` (`0.35s` delay), `0.7s` (`0.5s` delay) | Entrance on load |
| `.tool-card` | `opacity 0.5s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.3s, box-shadow 0.3s, background-color 0.4s ease` | Hover: `translateY(-6px) scale(1.03)`, `border-color: var(--violet-bright)`, glow shadow. Stagger delays: `0.00s` to `0.68s` (`+0.04s` per child `1..18`) |
| `.tool-card::before` | `opacity 0.3s` | `opacity: 1` on `.tool-card:hover` |
| `.tool-icon` | `box-shadow 0.3s` | Violet glow on `.tool-card:hover` |
| `.tool-icon img, .tool-icon svg` | `transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)` | `scale(1.1) rotate(-3deg)` on `.tool-card:hover` |
| `.marquee-track` | `marquee 28s linear infinite` | Pauses on `.marquee-section:hover` and `.marquee-pause-btn` |

---

## 5. Case Study Shared Motion (`css/case-study-shared.css` & Case Studies)

| Selector | Transition / Animation | `:hover` / Reveal |
|---|---|---|
| `.reveal` | `opacity 0.7s ease, transform 0.7s ease` | `.reveal.reveal--visible` → `opacity: 1; transform: translateY(0)` |
| `.nav-project-card` | `transform 0.25s ease, border-color 0.25s ease, background-color 0.25s ease` | `translateY(-4px)` & accent border on hover |
| Interactive cards/buttons in case studies | Explicit `transform`, `background-color`, `border-color`, `color`, `box-shadow` (`0.2s–0.3s ease`) | Subtle lift / accent border highlight (no `transition: all`) |

---

## 6. JavaScript-Driven Motion (`js/*.js`)

| Script | Mechanism | Parameters / Timing |
|---|---|---|
| [script.js](file:///c:/Users/acera/Downloads/Anil_Patel_Portfolio-main/Anil_Patel_Portfolio-main/js/script.js) | `IntersectionObserver` (`.reveal, .reveal-text`) | `threshold: 0.05`, `rootMargin: '0px 0px -20px 0px'`; word stagger `0.08s * index` |
| [script.js](file:///c:/Users/acera/Downloads/Anil_Patel_Portfolio-main/Anil_Patel_Portfolio-main/js/script.js) | `requestAnimationFrame` counter (`.counter`) | `2000ms` duration at `60fps`, cubic ease-out (`1 - (1 - progress)^3`), `threshold: 0.5` |
| [script.js](file:///c:/Users/acera/Downloads/Anil_Patel_Portfolio-main/Anil_Patel_Portfolio-main/js/script.js) | Marquee pause controls | Hover pause on `#testimonialTrack` + click toggle on `.marquee-pause-btn` |
| [tool-stack.js](file:///c:/Users/acera/Downloads/Anil_Patel_Portfolio-main/Anil_Patel_Portfolio-main/js/tool-stack.js) | `IntersectionObserver` (`.tool-card`) | `threshold: 0.1` adds `.visible` |
| [architectural-bg.js](file:///c:/Users/acera/Downloads/Anil_Patel_Portfolio-main/Anil_Patel_Portfolio-main/js/architectural-bg.js) | `requestAnimationFrame` canvas | Continuous subtle background architectural grid/particles |
| [visualizer.js](file:///c:/Users/acera/Downloads/Anil_Patel_Portfolio-main/Anil_Patel_Portfolio-main/js/visualizer.js) | `requestAnimationFrame` pill visualizer | Audio-style equalizer bar loop (`css/visualizer-styles.css`: `opacity 0.1s ease, transform 0.1s ease`) |

---

## 7. Reduced Motion (`@media (prefers-reduced-motion: reduce)`)

Implemented across `css/styles.css` and all 5 case studies:
- Sets `animation-duration: 0.01ms !important`, `animation-iteration-count: 1 !important`, `transition-duration: 0.01ms !important`, and `scroll-behavior: auto !important`.
- Stops `.marquee-track`, `.testimonials__track`, and `.photo-grid` (`animation: none !important`).
- Forces `.reveal`, `.reveal-text-word span`, and `Zenisth_DS` hero elements to `opacity: 1 !important; transform: none !important;` so all content remains immediately visible.
