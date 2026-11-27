# Design Spec — Kirikla Klooster (Cinematic Page)

## Tier: 2 — GSAP
**Reason:** Beats 3–5 require pinning, sticky cross-fade panels, and scroll-synced drag state. CSS cannot express this choreography.

## Preset: A2 — Luxury Editorial (adapted for dark monastic theme)
Emotion: **reverence**. Base palette stays navy/cream/gold; preset tokens override where listed.

---

### 1. Color & Shape (→ `_variables.scss`)

| Token | Value | Destination |
|-------|-------|-------------|
| accent gold | `#D4AF37` | `$primary` (was `#C9A227`) |
| background navy | `#0F1B2E` | `$body-bg` (kept) |
| foreground cream | `#F4EDE0` | `$body-color` (kept) |
| muted-foreground | `#8A847B` | `$secondary` (was `#1A2B45`) |
| border subtle | `rgba(244,237,224,.12)` | `$border-color` |
| border strong | `#F4EDE0` | `$card-border-color`, `$input-border-color` |
| radius | `0` everywhere | `$border-radius`, `-sm`, `-lg`, `$btn-border-radius`, `$input-border-radius`, `$card-border-radius` |
| surface | `rgba(8,17,31,.6)` | `$secondary` for cards (transparent glass) |

**Note:** Gold `#D4AF37` as text only on navy/charcoal. On cream it fails AA — use for lines, borders, fills.

---

### 2. Shadows (→ `index.scss` `:root`)

| Token | Value |
|-------|-------|
| `--shadow-hero` | `0 8px 32px rgba(0,0,0,.4)` |
| `--shadow-feature` | `0 4px 24px rgba(0,0,0,.3), inset 0 0 0 1px rgba(244,237,224,.06)` |
| `--shadow-card` | `0 2px 8px rgba(0,0,0,.2)` |
| `--shadow-card-hover` | `0 8px 24px rgba(0,0,0,.35)` |
| `--shadow-btn` | `0 4px 16px rgba(212,175,55,.25)` |
| `--shadow-btn-hover` | `0 8px 24px rgba(212,175,55,.4)` |

---

### 3. Buttons (→ `_buttons.scss`)

| Token | Value |
|-------|-------|
| weight | `500` (`$btn-font-weight`) |
| padding-x | `2.5rem` (`$btn-padding-x`) |
| primary CTA | `.btn.btn-dark` (navy fill, cream text, gold slide) |
| text style | uppercase, `0.75rem`, `letter-spacing: .2em` |
| transition | `var(--dur-ui)` with `var(--ease)`; remove hover lift |
| gold slide | gold layer `translateX(-100%) → 0` on hover, text above it (`.btn-dark::before`) |
| secondary | transparent, 1px cream border; hover fills cream, text inverts (`.btn-outline-light`) |
| focus | `1px` gold ring |

**Keep** `.btn-primary { color: $black }` — gold needs dark text.

---

### 4. Inputs, Cards, Navbar (→ `_variables.scss` / `index.scss`)

| Token | Value |
|-------|-------|
| input background | `transparent` |
| input text | `#F4EDE0` |
| input focus border | `$primary` |
| input focus ring | `none` |
| input padding-x | `0` |
| input shape | bottom border only, `height: 3rem` |
| placeholder | Playfair Display italic, `$secondary` |
| card shape | transparent background, top border only (1px subtle), padding 2–3rem |
| card featured | `4px` gold top border |
| navbar dark | text `rgba(244,237,224,.8)`; hover/active `$primary`; brand `#F4EDE0`; brand hover `$primary` |
| navbar toggler border | `rgba(244,237,224,.16)` |

---

### 5. Type (→ `_base.scss` / `index.scss` `:root`)

| Token | Value |
|-------|-------|
| body font | **Inter 400** (replaces Verdana) |
| heading font | **Playfair Display 400** (300 for contrast, italic for emphasis) — replaces Fraunces |
| `--fs-display` | `clamp(3rem, 9vw, 8rem)` |
| hero line-height | `.9`, tight tracking (`letter-spacing: -0.02em`) |
| section headlines (h2) | `clamp(2.5rem, 6vw, 4.5rem)` |
| subsections (h3) | `clamp(1.5rem, 3vw, 2.25rem)` |
| body | `1.0625rem`, `line-height: 1.625` |
| label | `0.75rem`, uppercase, `letter-spacing: .25em` |
| micro text | `12px` (`.micro`) |
| drop cap | Playfair, ~4.5rem, `line-height: .8`, float left (`.drop-cap::first-letter`) |
| vertical label | `writing-mode: vertical-rl`, desktop only (`.label-vertical`) |
| gold italic word | italic `$primary`, dark sections only (`.em-gold`) |

---

### 6. Texture, Images, Layout (→ `index.scss`)

| Token | Value |
|-------|-------|
| paper grain | `--grain-opacity: .025` on `body::after` (fixed, pointer-events: none) |
| gridlines | four fixed `1px` lines, `rgba(244,237,224,.12)`, desktop only (`.gridlines`) |
| image default | `grayscale(1)`, aspect-ratio `3/4` or `4/5`, `--shadow-feature` (`.img-editorial`) |
| image reveal | `grayscale(0)` + `scale(1.05)` over `var(--dur-media)` via `animation-timeline: view()` (`.img-editorial`; scroll-driven in `_animations.scss`) |
| decorative line | `1px`, `2rem–3rem` wide, `$primary`, before labels (`.rule`) |
| content width | max `1600px` (`.container-wide`) |
| section padding | `5rem` mobile → `8rem` desktop (Bootstrap `py-*` in markup) |
| grid | 12-col, asymmetric (7/5, 4/4/4), offset starts, bottom-left aligned |
| section rhythm | alternate `bg-body` and `bg-dark-subtle`; `border-top` between |

---

### 7. Motion (→ `index.scss` `:root` / `_animations.scss`)

| Token | Value |
|-------|-------|
| `--ease` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` — never `ease-in`, never `ease-in-out` |
| `--dur-ui` | `500ms` |
| `--dur-color` | `700ms` |
| `--dur-media` | `1800ms` |
| reveal | fade-up, slow; `var(--ease)` replaces `ease-in-out`; `@keyframes fade-in-up` removes `filter: blur(4px)`; `.scroll-animate { animation: fade-in-up var(--dur-ui) var(--ease) both }` |
| GSAP default ease | map to `--ease` via `gsap.defaults({ ease: "var(--ease)" })` or CustomEase equivalent |
| GSAP durations | map `--dur-ui` → `0.5`, `--dur-color` → `0.7`, `--dur-media` → `1.8` |

---

### 8. Adaptations (Required)

1. **Grayscale→color** is hover-only in preset. Drive it by scroll with `animation-timeline: view()`; keep hover for `(hover: hover)`.
2. **Gold `#D4AF37`** as text only on navy/charcoal. On cream use for lines, borders, fills.
3. **Gold italic words** only on dark sections.
4. **Vertical labels & gridlines**: desktop only (`@media (min-width: 992px)`).
5. **Reduced motion**: keep color changes, drop scale and slide transforms.
6. **No hover lift on buttons** — gold slide only.
7. **Scrim over hero media** — `--scrim: linear-gradient(rgba(8,17,31,.7), rgba(8,17,31,.3))`.
8. **Scene height**: `100svh` (not `100vh`) in `_hero.scss` and scene rules.

---

### 9. Assets (from repo + graded stock — downloaded)

| Beat | Asset | Type | Aspect | Source | File | Size |
|------|-------|------|--------|--------|------|------|
| 1 | `banner-2700.avif` | Hero still | 21:9 | Repo | `public/banner-2700.avif` | 1.1 MB |
| 2 | Dark forest mist | Still | 3:2 | Unsplash | `public/beat2-forest-mist.jpg` | 2.3 MB |
| 3 | Rila monastery chapel | Still | 3:2 | Unsplash | `public/beat3-monastery-chapel.jpg` | 3.9 MB |
| 4a | Golden candelabra candles | Still | 2:3 | Unsplash | `public/beat4a-icons-candles.jpg` | 9.4 MB |
| 4b | Hands dipping candle wicks | Still | 2:3 | Unsplash | `public/beat4b-hands-candle.jpg` | 0.6 MB |
| 4c | Sunrise misty lake | Still | 3:2 | Unsplash | `public/beat4c-dawn-misty.jpg` | 3.3 MB |
| 5/6 | Single lit candle in dark | Still | 2:3 | Unsplash | `public/beat5-candle-lit.jpg` | 1.5 MB |

**Style lock:** All stills to be graded at build (CSS `filter: grayscale(1) sepia(0.15) contrast(1.1) brightness(0.9) hue-rotate(-10deg) saturate(0.85)`) — deep navy shadows, warm gold highlights, muted cream midtones, film grain overlay via `body::after`. No faces. Full-bleed beats (1,2,3,6) cropped to 21:9 via `object-fit: cover`; sticky panels (4a,4b,4c) at native 2:3/3:2 in `.img-editorial` frames.

**Video:** None. Ken Burns via CSS `animation-timeline` on beats 1–2.

---

### 10. File Map (what changes where)

| File | Changes |
|------|---------|
| `_variables.scss` | Override `$primary`, `$secondary`, `$border-color`, radii, `$btn-*`, `$input-*`, `$card-*`, `$navbar-dark-*` |
| `_base.scss` | Font families: body → Inter, headings → Playfair Display |
| `_buttons.scss` | Replace yellow-primary rules; implement `.btn-dark` gold slide, `.btn-outline-light`, remove hover lift |
| `_animations.scss` | Edit `@keyframes fade-in-up` (remove blur, use `var(--ease)`); wrap `.scroll-animate` in `@media (prefers-reduced-motion: no-preference)`; add grayscale→color scroll-driven keyframes |
| `index.scss` | `:root` tokens (colors, shadows, durations, ease, grain, gridlines, type scales, image classes, layout utils) |
| `_hero.scss` (create) | Hero scrim, type scale, parallax, letterbox if needed |
| `src/pages/index.astro` | Full rebuild beat by beat per storyboard |
| `src/lib/*.js` | GSAP modules for beats 3–5 (pin, sticky panels, candle) inside `matchMedia` |

---

### 11. Open Decisions (to resolve in build)

- Playfair Display + Inter loading: use Astro `Font` provider or self-host? (current: Google Fonts via `astro:assets`)
- Candle drag: reuse existing `candle.js` (GSAP Draggable) or rewrite with new tokens?
- PurgeCSS: ensure all GSAP-toggled classes exist in `.astro` markup or SCSS.