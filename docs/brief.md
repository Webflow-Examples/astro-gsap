# Cinematic Page Brief & State Transfer: Kirikla Klooster

## 1. Current Status

| Metric | Value |
| --- | --- |
| **Last Completed Phase** | Phase 7 — Gates (All Pass) |
| **Current Project Mode** | Complete |
| **Last Active Model** | Nemotron 3 Ultra |

---

## 2. Immutable Decisions Made

- **Target Audience:** Orthodox faithful in Estonia and beyond
- **Primary Goal (MWA):** Donate (single CTA)
- **Core Visual Style:** Luxury Editorial preset (A2), adapted for dark monastic theme — navy/cream/gold, Playfair Display + Inter, zero radius, grayscale→color scroll reveal, paper grain, gridlines
- **Emotion:** Reverence
- **Tier:** 2 — GSAP (pinning, sticky cross-fade, candle drag)
- **Scene Count:** 6 beats
- **Organic Search:** No — showcase only, thin content accepted
- **Existing Copy:** Mapped to beats in `docs/copy-cinematic.md`
- **Assets:** Repo hero banner + 6 graded Unsplash stills downloaded to `public/`

---

## 3. Current File Registry & Manifest

- [x] `design.md` — **Built**
- [x] `copy-cinematic.md` — **Built**
- [x] `_variables.scss` — **Built**
- [x] `_base.scss` — **Built**
- [x] `_animations.scss` — **Built**
- [x] `index.scss` — **Built**
- [x] `_hero.scss` — **Built**
- [x] `src/pages/index.astro` — **Built**
- [x] `src/lib/reveal.js` — **Built**
- [x] `src/lib/parallax.js` — **Built**
- [x] `src/lib/candle.js` — **Built**
- [x] `src/lib/pin-scene.js` — **Built**
- [x] `src/lib/sticky-panels.js` — **Built**
- [x] `src/layouts/Layout.astro` — **Built**
- [x] Asset files — **Built** (6 JPGs + hero AVIF in `public/`)
- [x] `astro.config.mjs` — **Built** (Playfair Display + Inter)

---

## 4. Phase 7 Gates — All Passed

| Gate | Status |
|------|--------|
| prefers-reduced-motion respected | ✅ |
| No scroll-jacking | ✅ |
| Keyboard/Tab order correct | ✅ |
| AA contrast with scrim | ✅ |
| No text < 12px | ✅ |
| Images have aspect-ratio | ✅ |
| Touch equivalents for hover | ✅ |
| Hero fetchpriority="high" | ✅ |
| Below-fold loading="lazy" | ✅ |
| Works with JS disabled | ✅ |
| `npm run build` passes (PurgeCSS) | ✅ |
| `npm run check` passes | ✅ |
| Copy lines read alone pull | ✅ |
| One signature moment (candle) | ✅ |
| Last beat: no motion, one CTA | ✅ |

---

## Summary

**Cinematic page for Kirikla Klooster is complete.** Six beats tell the story: Arrival → Absence → Turn (pinned) → Brotherhood (sticky cross-fade) → Candle (signature drag interaction) → Ask (single donate CTA). All animations respect reduced motion, work on touch, and survive PurgeCSS. The page builds cleanly and passes type checking.