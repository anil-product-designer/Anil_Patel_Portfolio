# Typography & Icons Audit — `changes/typography-audit.md`

> **Scope:** Typography & Icons only across all 9 active pages (`index.html`, `about.html`, `contact.html`, `404.html`, `Zenisth_DS.html`, `transify-case-study.html`, `idp-case-study.html`, `trailtribe-case-study.html`, `rumble-rewards-case-study.html`).  
> **Browser Note:** `chrome_devtools` MCP is not connected in this session. Computed values at `1440px`, `768px`, and `375px` are marked **`from CSS, not verified`**, and browser screenshots in `changes/screenshots/` could not be captured.

---

## 1. Fonts

| Font Family | Weights & Styles Loaded | How It Loads | Renders or Falls Back | Loaded But Unused? |
|---|---|---|---|---|
| **Bricolage Grotesque** | `opsz,wght@12..96,200..800` | Google Fonts `<link>` on `index.html`, `about.html`, `contact.html`, `transify`, `idp`, `trailtribe`, `rumble-rewards` | **not verified** in browser (from CSS: used on display headings) | Not loaded on `404.html` or `Zenisth_DS.html` |
| **DM Mono** | `0,300; 0,400; 0,500; 1,300` | Google Fonts `<link>` on all 9 active pages | **not verified** in browser (from CSS: body on global pages & `Zenisth_DS`, labels/eyebrows on case studies) | Loaded on `transify`, `idp`, `trailtribe`, `rumble-rewards` for eyebrows/badges |
| **Fraunces** | `0,300; 0,400; 1,300; 1,400` | Google Fonts `<link>` on all 9 active pages | **not verified** in browser (from CSS: lead bio, philosophy, `.decision-headline`, `.section-sub`) | Used on all pages except `404.html` (loaded but unused on `404.html`) |
| **Syne** | `400; 600; 700; 800` | Google Fonts `<link>` on `index.html`, `404.html`, `Zenisth_DS.html` | **not verified** in browser (from CSS: used in `Zenisth_DS.html` via `--display`) | Loaded on `index.html` and `404.html` but `styles.css` uses `Bricolage Grotesque` (unused on `index.html` / `404.html`) |
| **Stage Grotesk** | Local `.otf` files exist in `fonts/` | **No `@font-face` rule in CSS**; referenced via `font-family: 'Stage Grotesk', sans-serif` in `transify`, `idp`, `trailtribe`, `rumble-rewards` | **Likely falls back to system `sans-serif`** (no `@font-face` loaded; **not verified** in browser) | N/A |

---

## 2. Text Styles (Per Active Page — `from CSS, not verified`)

### 2.1 `index.html`
| Element | Selector | File & Line | Family | 1440px | 768px | 375px | Weight | Line Height | Letter Spacing | Case | Colour | Max Line Length | Margin (Top / Bottom) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Nav logo text | `.nav__logo-text` | `styles.css:296` | `Bricolage Grotesque` | `1.125rem` (`18px`) | `1.125rem` | `1.125rem` | `800` | `1` | `-0.02em` | Mixed | `var(--violet-bright)` | `auto` | `0 / 0` |
| Nav links | `.nav__link` | `styles.css:312` | `DM Mono` | `14px` | `14px` | `14px` | `400` | `1.7` | `0.1em` | Upper | `var(--text-muted)` | `auto` | `0 / 0` |
| Hero `<h1>` | `.hero__headline` | `styles.css:424` | `Bricolage Grotesque` | `80px` (`clamp(40px,7vw,80px)`) | `52px` (`clamp(36px,10vw,52px)`) | `33.75px` (`clamp(30px,9vw,40px)`) | `800` | `0.95` | `-0.03em` | Sentence | `var(--text)` / gradient | `auto` | `0 / 32px` |
| Hero subheadline | `.hero__subheadline` | `styles.css:2355` | `DM Mono` | `18px` (`clamp(1rem,1.25vw,1.125rem)`) | `16px` | `16px` | `400` | `1.65` | normal | Sentence | `var(--text-muted)` | `60ch` | `16px / 24px` |
| Buttons | `.btn` | `styles.css:198` | `DM Mono` | `12px` | `12px` | `12px` | `400` | `1` | `0.05em` | Upper | `#ffffff` (primary) / `var(--text)` | `auto` | `0 / 0` |
| Hero plain tags | `.hero__tags--plain .hero__tag` | `styles.css:2526` | `DM Mono` | `11px` | `11px` | `11px` | `500` | `1.7` | `0.12em` | Upper | `var(--text-muted)` | `auto` | `0 / 0` |
| Stat numbers | `.stat-num` | `styles.css:558` | `Bricolage Grotesque` | `48px` (`clamp(36px,4vw,48px)`) | `36px` | `36px` | `800` | `1` | normal | Numeric | `var(--violet-bright)` | `auto` | `0 / 0` |
| Stat labels | `.stat-label` | `styles.css:565` | `DM Mono` | `13px` | `13px` | `13px` | `400` | `1.7` | `0.1em` | Upper | `var(--text-muted)` | `auto` | `0 / 0` |
| Section titles `<h2>` | `.section-title` | `styles.css` | `Bricolage Grotesque` | `44px` (`clamp(28px,4vw,44px)`) | `30.7px` | `28px` | `800` | `1.1` | `-0.02em` | Sentence | `var(--text)` | `auto` | `0 / 48px` |
| Work card title `<h3>` | `.work-card__title` | `styles.css:800` | `Bricolage Grotesque` | `18px` (`1.125rem`) | `18px` | `18px` | `700` | `1.3` | normal | Title | `var(--text)` | `auto` | `0 / 0` |
| Work card desc | `.work-card__desc` | `styles.css:814` | `DM Mono` | `14px` (`0.875rem`) | `14px` | `14px` | `400` | `1.6` | normal | Sentence | `var(--text-muted)` | `auto` | `0 / 0` |
| Tool stack `<h2>` | `.tool-hero h2` | `tool-stack-styles.css:44` | `Bricolage Grotesque` | `52px` (`clamp(32px,4.5vw,52px)`) | `34.5px` | `32px` | `800` | `1.05` | `-0.02em` | Sentence | `var(--text)` | `auto` | `0 / 0` |
| Philosophy quote | `.philosophy__text` | `styles.css:939` | `Fraunces` | `56px` (`clamp(28px,4vw,56px)`) | `34px` | `22px` | `300` italic | `1.25` | normal | Sentence | `var(--text)` | `auto` | `0 / 0` |
| Contact strip `<h2>` | `.contact-strip h2` | `styles.css:952` | `Bricolage Grotesque` | `57.6px` (`clamp(32px,4vw,60px)`) | `40px` | `26px` | `800` | `1.1` | `-0.02em` | Sentence | `var(--text)` | `1000px` | `0 / 0` |

### 2.2 `about.html`
| Element | Selector | File & Line | Family | 1440px | 768px | 375px | Weight | Line Height | Letter Spacing | Case | Colour | Max Line Length | Margin (Top / Bottom) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Nav logo & links | `.nav__logo-text`, `.nav__link` | `styles.css:296,312` | `Bricolage` / `DM Mono` | `18px` / `14px` | `18px` / `14px` | `18px` / `14px` | `800` / `400` | `1` / `1.7` | `-0.02em` / `0.1em` | Mixed / Upper | `var(--violet-bright)` / `var(--text-muted)` | `auto` | `0 / 0` |
| About `<h1>` | `.about-hero__headline` | `styles.css` | `Bricolage Grotesque` | `96px` (`clamp(48px,7vw,96px)`) | `53.8px` | `48px` | `800` | `0.95` | `-0.03em` | Sentence | `var(--text)` / gradient | `auto` | `0 / 32px` |
| Lead bio | `.about-hero__body--lead` | `styles.css` | `Fraunces` | `20.2px` (`clamp(20px,1.4vw,24px)`) | `20px` | `20px` | `300` italic | `1.65` | normal | Sentence | `var(--text)` | `720px` | `0 / 20px` |
| Bio paragraphs | `.about-hero__body` | `styles.css` | `DM Mono` | `15px` | `15px` | `15px` | `400` | `1.75` | normal | Sentence | `var(--text-muted)` | `720px` | `0 / 20px` |
| Section titles `<h2>` | `.section-title` | `styles.css` | `Bricolage Grotesque` | `44px` | `30.7px` | `28px` | `800` | `1.1` | `-0.02em` | Sentence | `var(--text)` | `auto` | `0 / 48px` |
| Experience role `<h3>` | `.experience-card__role` | `styles.css` | `Bricolage Grotesque` | `20px`–`24px` | `20px` | `18px` | `700` | `1.3` | normal | Title | `var(--text)` | `auto` | `0 / 8px` |
| Experience desc | `.experience-card__desc` | `styles.css` | `DM Mono` | `14px` | `14px` | `14px` | `400` | `1.7` | normal | Sentence | `var(--text-muted)` | `auto` | `0` (`+12px` between) |
| Spec / Work cards `<h3>` | `.specialization-card h3`, `.work-style-card h3` | `styles.css` | `Bricolage Grotesque` | `18px`–`20px` | `18px` | `18px` | `700` | `1.3` | normal | Sentence | `var(--text)` | `auto` | `0 / 12px` |

### 2.3 `contact.html`
| Element | Selector | File & Line | Family | 1440px | 768px | 375px | Weight | Line Height | Letter Spacing | Case | Colour | Max Line Length | Margin (Top / Bottom) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Nav logo & links | `.nav__logo-text`, `.nav__link` | `styles.css:296,312` | `Bricolage` / `DM Mono` | `18px` / `14px` | `18px` / `14px` | `18px` / `14px` | `800` / `400` | `1` / `1.7` | `-0.02em` / `0.1em` | Mixed / Upper | `var(--violet-bright)` / `var(--text-muted)` | `auto` | `0 / 0` |
| Contact `<h1>` | `.contact-page__title` | `styles.css` | `Bricolage Grotesque` | `96px` (`clamp(48px,7vw,96px)`) | `53.8px` | `48px` | `800` | `0.95` | `-0.03em` | Sentence | `var(--text)` / gradient | `auto` | `0 / 24px` |
| Contact intro | `.contact-page__intro` | `styles.css:1007` | `Fraunces` / `DM Mono` | `20px`–`24px` | `20px` | `18px` | `300–400` | `1.7` | normal | Sentence | `var(--text-muted)` | `560px` | `0 / 64px` |
| Info group `<h4>` | `.info-group h4` | `styles.css:1034` | `DM Mono` | `11px` | `11px` | `11px` | `400` | `1.4` | `0.15em` | Upper | `var(--violet-bright)` | `auto` | `0 / 8px` |
| Form labels | `.form-group label` | `styles.css:1066` | `DM Mono` | `11px` | `11px` | `11px` | `400` | `1.4` | `0.15em` | Upper | `var(--text-muted)` | `auto` | `0 / 8px` |
| Submit & WhatsApp `.btn` | `.btn` | `styles.css:198` | `DM Mono` | `12px` | `12px` | `12px` | `400` | `1` | `0.05em` | Upper | `#ffffff` / `var(--text)` | `auto` | `0 / 0` |

### 2.4 `404.html`
| Element | Selector | File & Line | Family | 1440px | 768px | 375px | Weight | Line Height | Letter Spacing | Case | Colour | Max Line Length | Margin (Top / Bottom) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Error eyebrow | `.hero__intro` | `404.html:54` | `DM Mono` | `14px` (`0.875rem`) | `14px` | `14px` | `400` | `1.7` | `0.2em` | Upper | `var(--violet-bright)` | `auto` | `0 / 16px` |
| `<h1>` | `.hero__headline` | `styles.css:424` | `Bricolage` (fallback, not loaded on `404.html`) | `80px` | `52px` | `33.75px` | `800` | `0.95` | `-0.03em` | Sentence | `var(--text)` / gradient | `auto` | `0 / 20px` |
| Body copy | `main p` | `404.html:59` | `DM Mono` | `14px` | `14px` | `14px` | `400` | `1.7` | normal | Sentence | `var(--text-muted)` | `520px` | `0 / 32px` |

### 2.5 `Zenisth_DS.html`
| Element | Selector | File & Line | Family | 1440px | 768px | 375px | Weight | Line Height | Letter Spacing | Case | Colour | Max Line Length | Margin (Top / Bottom) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Hero `<h1>` | `.hero-title` | `Zenisth_DS.html` | `Syne` (`var(--display)`) | `clamp(42px,6vw,84px)` | `~46px` | `42px` | `800` | `0.98` | `-0.03em` | Title | `var(--text)` | `auto` | `0 / 24px` |
| Chapter label | `.chapter-label` | `Zenisth_DS.html` | `DM Mono` | `11px` | `11px` | `11px` | `400` | `1.4` | `0.2em` | Upper | `var(--brand-light)` | `auto` | `0 / 16px` |
| Section `<h2>` | `.section-title` | `case-study-shared.css` | `Syne` (`var(--display)`) | `52px` (`clamp(28px,4.5vw,52px)`) | `34.5px` | `28px` | `700` | `1.05` | `-0.02em` | Title | `var(--text)` | `auto` | `0 / 24px` |
| Body paragraphs | `body` | `Zenisth_DS.html` | `DM Mono` (`var(--sans)`/`var(--mono)`) | `14px–15px` | `14px–15px` | `14px–15px` | `400` | `1.7` | normal | Sentence | `var(--text-muted)` | `~68ch` | `0 / 16px` |

### 2.6 `transify-case-study.html`
| Element | Selector | File & Line | Family | 1440px | 768px | 375px | Weight | Line Height | Letter Spacing | Case | Colour | Max Line Length | Margin (Top / Bottom) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Hero `<h1>` | `.hero-title` | `transify-case-study.html` | `Bricolage Grotesque` | `clamp(40px,9vw,118px)` | `69px` | `40px` | `800` | `0.92` | `-0.03em` | Mixed | `var(--text)` | `auto` | `0 / 24px` |
| Section eyebrow | `.section-label` | `case-study-shared.css:8` | `DM Mono` | `10px` | `10px` | `10px` | `400` | `1.4` | `0.25em` | Upper | `var(--violet-bright)` / `var(--text-muted)` | `auto` | `0 / 20px` |
| Section `<h2>` | `.section-title` | `case-study-shared.css:29` | `Bricolage Grotesque` | `52px` (`clamp(28px,4.5vw,52px)`) | `34.5px` | `28px` | `800` | `1.05` | `-0.02em` | Sentence | `var(--text)` | `auto` | `0 / 24px` |
| Decision headline | `.decision-headline` | `case-study-shared.css:71` | `Fraunces` | `25px` | `25px` | `20px` | `300` italic | `1.4` | normal | Sentence | `var(--text)` | `auto` | `0 / 28px` |
| Body / rationale | `.decision-rationale` | `case-study-shared.css:82` | `Stage Grotesk` (fallback `sans-serif`) | `15px` | `15px` | `15px` | `400` | `1.75` | `0.03em` | Sentence | `var(--text-muted)` | `auto` | `0 / 28px` |

### 2.7 `idp-case-study.html`
| Element | Selector | File & Line | Family | 1440px | 768px | 375px | Weight | Line Height | Letter Spacing | Case | Colour | Max Line Length | Margin (Top / Bottom) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Hero `<h1>` | `.hero-title` | `idp-case-study.html` | `Bricolage Grotesque` | `clamp(40px,9vw,118px)` | `69px` | `40px` | `800` | `0.92` | `-0.03em` | Mixed | `var(--text)` | `auto` | `0 / 24px` |
| Section eyebrow | `.section-label` | `case-study-shared.css:8` | `DM Mono` | `10px` | `10px` | `10px` | `400` | `1.4` | `0.25em` | Upper | `var(--teal-bright)` / `var(--text-muted)` | `auto` | `0 / 20px` |
| Section `<h2>` | `.section-title` | `case-study-shared.css:29` | `Bricolage Grotesque` | `52px` | `34.5px` | `28px` | `800` | `1.05` | `-0.02em` | Sentence | `var(--text)` | `auto` | `0 / 24px` |
| Decision headline | `.decision-headline` | `case-study-shared.css:71` | `Fraunces` | `25px` | `25px` | `20px` | `300` italic | `1.4` | normal | Sentence | `var(--text)` | `auto` | `0 / 28px` |
| Body / rationale | `.decision-rationale` | `case-study-shared.css:82` | `Stage Grotesk` (fallback `sans-serif`) | `15px` | `15px` | `15px` | `400` | `1.75` | `0.03em` | Sentence | `var(--text-muted)` | `auto` | `0 / 28px` |

### 2.8 `trailtribe-case-study.html`
| Element | Selector | File & Line | Family | 1440px | 768px | 375px | Weight | Line Height | Letter Spacing | Case | Colour | Max Line Length | Margin (Top / Bottom) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Hero `<h1>` | `.hero-title` | `trailtribe-case-study.html` | `Bricolage Grotesque` | `clamp(52px,8vw,118px)` | `61.4px` | `52px` | `800` | `0.92` | `-0.03em` | Mixed | `var(--text)` | `auto` | `0 / 24px` |
| Section eyebrow | `.section-label` | `case-study-shared.css:8` | `DM Mono` | `10px` | `10px` | `10px` | `400` | `1.4` | `0.25em` | Upper | `var(--green-bright)` / `var(--text-muted)` | `auto` | `0 / 20px` |
| Section `<h2>` | `.section-title` | `case-study-shared.css:29` | `Bricolage Grotesque` | `52px` | `34.5px` | `28px` | `800` | `1.05` | `-0.02em` | Sentence | `var(--text)` | `auto` | `0 / 24px` |
| Decision headline | `.decision-headline` | `case-study-shared.css:71` | `Fraunces` | `25px` | `25px` | `20px` | `300` italic | `1.4` | normal | Sentence | `var(--text)` | `auto` | `0 / 28px` |
| Body / rationale | `.decision-rationale` | `case-study-shared.css:82` | `Stage Grotesk` (fallback `sans-serif`) | `15px` | `15px` | `15px` | `400` | `1.75` | `0.03em` | Sentence | `var(--text-muted)` | `auto` | `0 / 28px` |

### 2.9 `rumble-rewards-case-study.html`
| Element | Selector | File & Line | Family | 1440px | 768px | 375px | Weight | Line Height | Letter Spacing | Case | Colour | Max Line Length | Margin (Top / Bottom) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Hero `<h1>` | `.hero-title` | `rumble-rewards-case-study.html` | `Bricolage Grotesque` | `clamp(40px,9vw,118px)` | `69px` | `40px` | `800` | `0.92` | `-0.03em` | Mixed | `var(--text)` | `auto` | `0 / 24px` |
| Section eyebrow | `.section-label` | `case-study-shared.css:8` | `DM Mono` | `10px` | `10px` | `10px` | `400` | `1.4` | `0.25em` | Upper | `var(--purple-bright)` / `var(--text-muted)` | `auto` | `0 / 20px` |
| Section `<h2>` | `.section-title` | `case-study-shared.css:29` | `Bricolage Grotesque` | `52px` | `34.5px` | `28px` | `800` | `1.05` | `-0.02em` | Sentence | `var(--text)` | `auto` | `0 / 24px` |
| Decision headline | `.decision-headline` | `case-study-shared.css:71` | `Fraunces` | `25px` | `25px` | `20px` | `300` italic | `1.4` | normal | Sentence | `var(--text)` | `auto` | `0 / 28px` |
| Body / rationale | `.decision-rationale` | `case-study-shared.css:82` | `Stage Grotesk` (fallback `sans-serif`) | `15px` | `15px` | `15px` | `400` | `1.75` | `0.03em` | Sentence | `var(--text-muted)` | `auto` | `0 / 28px` |

---

## 3. Inconsistencies Across Pages

- **Display Font:** `Syne` on `Zenisth_DS.html` vs `Bricolage Grotesque` on all other pages (and `404.html` loads `Syne` while `styles.css` requests `Bricolage Grotesque`).
- **Body Font:** `DM Mono` on `index.html`, `about.html`, `contact.html`, `404.html`, `Zenisth_DS.html` vs `Stage Grotesk` (no `@font-face` loaded!) on `transify`, `idp`, `trailtribe`, `rumble-rewards`.
- **Hero `<h1>` Mobile Minimum:** `trailtribe-case-study.html` starts at `52px` (`clamp(52px,8vw,118px)`), whereas `transify`, `idp`, `rumble-rewards` start at `40px`, and `index.html` drops to `30px` at `<=480px`.

---

## 4. Type Scale (Unique Font Sizes in CSS)

- **Micro / Eyebrows:** `9px` (`tool-stack-styles.css`), `10px` (`.section-label`, `.hero-label`), `11px` (`.work-card__meta`, `.form-group label`, `.footer__bottom`, `.nav-project-label`, `.hero__tags--plain .hero__tag`), `12px` (`.btn`, `.hero__tag`, `0.75rem`).
- **Body / UI:** `13px` (`.stat-label`, `.nav-project-btn`, `0.8125rem`), `14px` (`0.875rem`, base `body`, `.nav__link`, `.work-card__desc`), `15px` (`.decision-rationale`, `.about-hero__body`), `16px` (`1rem`), `17px`, `18px` (`1.125rem`, `.work-card__title`, `.decision-title`).
- **Subheads / Quotes:** `20px` (`.section-sub`, `.decision-headline` mobile), `24px`, `25px` (`.decision-headline`), `26px`, `32px`, `40px`, `48px` (`.decision-number`).
- **Fluid `clamp()`:** `clamp(1rem,1.25vw,1.125rem)`, `clamp(20px,1.4vw,24px)`, `clamp(28px,4vw,44px)`, `clamp(28px,4.5vw,52px)`, `clamp(32px,4.5vw,52px)`, `clamp(36px,4vw,48px)`, `clamp(40px,7vw,80px)`, `clamp(48px,7vw,96px)`, `clamp(40px,9vw,118px)`.

---

## 5. Icons Inventory

| Page | Location | Source | Width × Height | Stroke Width | Colour | Gap to Text | Alignment | Tap Target |
|---|---|---|---|---|---|---|---|---|
| `index.html` | Navbar logo | `assets/images/ap-logo.svg` (`<img>`) | `34px × 34px` | N/A (SVG img) | White + dark portrait | `10px` (flex gap) | `center` | Full `.nav__logo-wrapper` (`>=34px`) |
| `index.html` | About CTA (`L167`) & 5 Work cards (`L193–283`) | Inline `<svg>` (arrow-right) | `20×20` (About) / `14×14` (Work), overridden by `styles.css` `1em × 1em` | `2` | `currentColor` (`#fff` / `var(--text)`) | `&nbsp;` / `6px` | `vertical-align: middle` | `.btn` (`>=44px`) / whole `.work-card` |
| `index.html` | Tool Stack (`#marquee`, `#grid-design`, `#grid-build`) | `js/tool-stack.js`: 9 `<img>` + 8 inline `<svg aria-hidden="true">` | `38px × 38px` inside `60×60` `.tool-icon` | N/A / `viewBox 0 0 48 48` | `filter: invert(1)` / brand fill | `14px` | `center` | Non-interactive card |
| `about.html` | Navbar logo | `assets/images/ap-logo.svg` (`<img>`) | `34px × 34px` | N/A | White + dark portrait | `10px` | `center` | Full `.nav__logo-wrapper` |
| `contact.html` | Navbar logo | `assets/images/ap-logo.svg` (`<img>`) | `34px × 34px` | N/A | White + dark portrait | `10px` | `center` | Full `.nav__logo-wrapper` |
| `contact.html` | Submit button (`L140`) | Inline `<svg>` (arrow-right) | `20px × 20px` (`1em` in `styles.css`) | `2` | `currentColor` (`#fff`) | `8px` | `middle` | `.btn` (`>=44px`) |
| `404.html` | Navbar logo | `assets/images/ap-logo.svg` (`<img>`) | `34px × 34px` | N/A | White + dark portrait | `10px` | `center` | Full `.nav__logo-wrapper` |
| `Zenisth_DS.html` | Theme toggle (`L1528–1529`) | Inline `<svg>` (sun/moon) | `20px × 20px` | `2` | `currentColor` | Icon-only | `center` | Hidden by `theme.js` |
| `Zenisth_DS.html` | Chaos cards (4) + Flow arrows (4) + other sections (`22` total) | `data-lucide` | `24×24` (`.card-icon`) / `1em` (`.flow-arrow`) | `2` | `currentColor` | `12px` | `flex-shrink: 0` | Decorative |
| `transify-case-study.html` | `.back-btn`, `L2004`, `6` `data-lucide` (psych + metric-num) | Inline `<svg>` + `data-lucide` | `16×16` (`.nav-back`), `24×24` (`.psych-icon`), `1em` (`.metric-num`) | `2` | `currentColor` | `8px` | `middle` | `.back-btn` (`min-height: 24px`) |
| `idp-case-study.html` | `.back-btn`, `9` `.edge-icon`, `2` `.scope-block-title`, `2` `data-lucide`, `2` `.nav-project-btn` | Inline `<svg>` + `data-lucide` | `16×16` (nav), `24×24` (`.edge-icon`), `20×20` (scope), `1em` (`.metric-num`) | `2` | `currentColor` | `8px` | `middle` | `.back-btn` (`>=24px`), `.nav-project-card` (`>100px`) |
| `trailtribe-case-study.html` | `.back-btn`, `.hero-mountain` (`400×280`), `6` `.integration-icon`, `6` `.integration-arrow`, `6` `.flow-item-icon`, `5` `.chain-arrow`, `edge-icon`s (`52` total) | Inline `<svg>` | `16×16` (nav), `20×20` (flow/integration/arrows) | `2` | `currentColor` | `8px` | `middle` | `.back-btn` (`>=24px`) |
| `rumble-rewards-case-study.html` | `.back-btn`, `.hero-phone` (`220×420`), `19` `data-lucide` (`benefit-icon`, `benefit-arrow`, `impact-icon`, `dem-icon`) | Inline `<svg>` + `data-lucide` | `16×16` (nav), `24×24` (cards), `1em` (arrows) | `2` | `currentColor` | `8px` | `middle` | `.back-btn` (`>=24px`) |

---

## 6. Flags

- **Text under `14px`:** `9px`, `10px`, `11px`, `12px`, `13px` across eyebrows (`.section-label`), tags (`.hero__tag`), `.btn`, `.stat-label`, `.work-card__meta`, `.form-group label`, `.footer__bottom`.
- **Line length over `75` characters:** `.contact-strip h2` (`max-width: 1000px`), `.about-hero__body` (`max-width: 720px` at `15px` `DM Mono` can exceed `75ch`), and case study `.decision-rationale` where no `ch` cap is set (`not verified` exact char-per-line at `1440px`).
- **Line height under `1.4` on body text:** None on body text (`1.6–1.75` across all pages); `.hero__headline` (`0.95`) and `.section-title` (`1.05–1.1`) are display headings only.
- **Contrast below WCAG AA:** `.hero__tag-sep` (`opacity: 0.6`) and `.sep` (`opacity: 0.4`) are decorative separators; all readable body/label text uses `var(--text)` or `var(--text-muted)` (`#8884a8` on `#0a0a0f`). Exact rendered contrast over gradients/overlays: **not verified**.
- **Tap targets under `44px`:** `.copy-email-btn`, `.marquee-pause-btn`, `.nav__link`, `.footer__links a`, and `.back-btn` currently enforce `min-height: 24px` (WCAG 2.2 AA minimum), which is **under `44px`** (Apple/WCAG AAA target).
- **Headings that wrap badly on mobile (`375px`):** `trailtribe-case-study.html` `.hero-title` minimum is `52px` (`clamp(52px,8vw,118px)`), which is large for `375px` viewports (**not verified** visually without browser).

---

## 7. Screenshots (`changes/screenshots/`)

- **not verified** — `chrome_devtools` MCP is not connected in this session, so screenshots at `1440px` and `375px` could not be captured into `changes/screenshots/`.
