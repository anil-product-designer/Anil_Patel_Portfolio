# Portfolio Case Study Design Style

> **Single Source of Truth for Case Study Components, Tokens & Layout**  
> **Shared Stylesheet:** `css/case-study-shared.css`  
> **Applies To:** `transify-case-study.html`, `idp-case-study.html`, `trailtribe-case-study.html`, `rumble-rewards-case-study.html`, `Zenisth_DS.html`

---

## 1. Color Tokens (Per-Case-Study Theme)

All case studies share the same structural dark canvas and text hierarchy, with a project-specific accent palette defined in `:root`:

| Token Role | Violet (`transify`, `rumble-rewards`) | Teal (`idp`) | Green (`trailtribe`) |
|---|---|---|---|
| `--bg` | `#0a0a0f` | `#0a0a0f` | `#060a08` |
| `--bg2` | `#10101a` | `#10101a` | `#0b100d` |
| `--bg3` | `#16162a` | `#16162a` | `#111813` |
| `--text` | `#f1f0ff` | `#f1f0ff` | `#edfaf4` |
| `--text-muted` | `#8884a8` | `#8884a8` | `#6b9e82` |
| `--text-dim` *(decorative only)* | `#4e4c6b` | `#4e4c6b` | `#334d3e` |
| **Primary Accent** | `--violet-bright: #a855f7` | `--teal-bright: #22d3ee` | `--green-bright: #34d399` |
| `--line` | `rgba(124, 58, 237, 0.18)` | `rgba(124, 58, 237, 0.18)` | `rgba(255, 255, 255, 0.06)` |

---

## 2. Typography & Spacing Scale

| Role | Font Family | Size | Weight / Style | Notes |
|---|---|---|---|---|
| **Hero Title** (`.hero-title`) | `'Bricolage Grotesque'` / `'Syne'` (`Zenisth_DS`) | `clamp(40px, 9vw, 118px)` | `800` | Tight line-height (`0.92–0.95`) |
| **Section Title** (`.section-title`) | `'Bricolage Grotesque'` / `var(--display)` | `clamp(28px, 4.5vw, 52px)` | `800` (`700` in `Zenisth_DS`) | `margin-bottom: 24px`, `color: var(--text)` |
| **Section Eyebrow** (`.section-label`) | `'DM Mono'` | `10px` | `400`, uppercase | `letter-spacing: 0.25em`, `margin-bottom: 20px` |
| **Section Subtitle** (`.section-sub`) | `'Fraunces'` | `20px` | `300` italic | `color: var(--text-muted)`, `margin-bottom: 48px` |
| **Decision Number** (`.decision-number`) | `'Bricolage Grotesque'` | `48px` (`40px` mobile) | `800` | Decorative numeral |
| **Decision Headline** (`.decision-headline`) | `'Fraunces'` | `25px` (`20px` mobile) | `300` italic | `color: var(--text)`, `margin-bottom: 28px` |
| **Body / Rationale** (`.decision-rationale`) | `'Stage Grotesk'` / `'DM Mono'` | `15px` | `400` | `line-height: 1.75`, `color: var(--text-muted)` |

---

## 3. Complete Component Inventory (Exact Class Names)

### A. Navigation & Hero Components
| Component Name | Class Names | Used In |
|---|---|---|
| **Top Navigation Bar** | `nav`, `.nav-left`, `.nav-logo`, `.nav__links`, `.back-btn`, `.menu-toggle` | All 5 case studies |
| **Case Study Hero** | `.hero`, `.hero-bg`, `.hero-eyebrow`, `.hero-title`, `.bright`, `.line1`, `.line2`, `.line3` | `transify`, `idp`, `trailtribe`, `rumble-rewards` (`Zenisth_DS` uses `.hero`, `.hero-title`) |
| **Hero Stats / Meta Strip** | `.hero-bottom`, `.hero-stat`, `.hero-stat-num`, `.hero-stat-label` / `.hero-meta-item`, `.meta-val` | `transify`, `idp` (stats); `trailtribe`, `rumble-rewards` (meta) |

### B. Section & Context Components
| Component Name | Class Names | Used In |
|---|---|---|
| **Section Header** | `.section-label`, `.sl-text`, `.num` / `.sl-num`, `.section-title`, `.section-sub` | All 5 case studies |
| **Context Split** | `.context-section`, `.context-grid`, `.context-left`, `.context-right`, `.context-desc`, `.role-pills`, `.tool-list`, `.tool-item`, `.tool-dot`, `.tool-name`, `.tool-tag` | `transify`, `idp` |
| **Problem & Pain Points** | `.problem-section`, `.problem-headline`, `.pain-grid`, `.pain-item`, `.pain-number`, `.pain-text` | `transify`, `idp` |
| **Research & Insights** | `.research-grid`, `.research-block`, `.research-block-title`, `.research-item`, `.insight-cards`, `.insight-card`, `.insight-num`, `.insight-text`, `.big-insight`, `.big-insight-label`, `.big-insight-text` | `transify`, `rumble-rewards` |

### C. Decision & Trade-Off Components (Unified via `css/case-study-shared.css`)
| Component Name | Class Names | Used In |
|---|---|---|
| **Decision Card** | `.decisions-section`, `.decision-card`, `.decision-meta`, `.decision-number`, `.decision-badge`, `.decision-title`, `.decision-body`, `.decision-headline`, `.decision-rationale` | `transify`, `idp`, `trailtribe`, `rumble-rewards` |
| **Decision Badges** | `.badge-purple`, `.badge-green`, `.badge-amber`, `.badge-white`, `.badge-system`, `.badge-trust` | `transify`, `idp`, `trailtribe`, `rumble-rewards` |
| **Before / After Comparison** | `.vs-box`, `.vs-before`, `.vs-after`, `.vs-label`, `.vs-text` | `transify`, `idp` |
| **Impact Trio** | `.impact-row`, `.impact-item` | `transify`, `idp`, `trailtribe`, `rumble-rewards` |
| **Principle Callout Tag** | `.principle-tag` | `transify`, `idp` |
| **Screenshot Placeholder** | `.decision-media-placeholder`, `.decision-media-placeholder__badge`, `.decision-media-placeholder__caption` | `transify`, `idp`, `trailtribe` |

### D. Flow, Scope, Edge Cases & Outcome Components
| Component Name | Class Names | Used In |
|---|---|---|
| **Principles Grid** | `.principles-grid`, `.principle-num` | `idp`, `Zenisth_DS` |
| **Workflow Steps** | `.flow-step`, `.flow-arrow` | `idp`, `Zenisth_DS` |
| **Scope Cut / Keep** | `.scope-section`, `.scope-grid`, `.scope-block-title`, `.scope-item`, `.scope-dot` | `transify`, `idp` |
| **Edge Cases Grid** | `.edge-grid`, `.edge-item`, `.edge-icon`, `.edge-name`, `.edge-desc` | `idp`, `trailtribe` |
| **Metrics & Impact** | `.impact-section`, `.impact-headline`, `.metrics-grid`, `.metric-item`, `.metric-num`, `.metric-label` | `transify`, `idp`, `trailtribe`, `rumble-rewards` |
| **Story / Reflection Angle** | `.story-section`, `.story-angle`, `.story-angle-tag`, `.story-angle-text`, `.story-angle-sub` | `transify`, `idp` |
| **Visual Spacer Box** | `.visual-box` | `transify`, `idp` |

### E. Footer & Cross-Navigation Components
| Component Name | Class Names | Used In |
|---|---|---|
| **Next / Previous Project Nav** | `.project-nav-section`, `.project-nav-grid`, `.nav-project-card`, `.nav-project-label`, `.nav-project-title`, `.nav-project-btn` | All 5 case studies |
| **Case Study Footer** | `footer`, `.footer-brand`, `.footer-meta` | All 5 case studies |
| **Scroll Reveal & Text Reveal** | `.reveal`, `.reveal--visible`, `.reveal-text` | All 5 case studies |

---

## 4. Unified Breakpoints (`css/case-study-shared.css`)

- `>= 1600px`: Larger `.project-nav-section` padding (`96px 80px`).
- `<= 1024px`: `.decision-card` gap reduces from `80px` → `48px`.
- `<= 900px`: `.decision-card` stacks to `1fr`, `.decision-media-placeholder` resets to `grid-column: 1`, `.project-nav-grid` stacks to `1fr`.
- `<= 600px`: `.decision-card` padding `32px 0`, `.decision-number` `40px`, `.decision-headline` `20px`, `.nav-project-card` padding `24px`.
