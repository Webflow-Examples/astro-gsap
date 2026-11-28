# Motion/accessibility review checklist

## Changes in this patch
- Reveal and pin animations gated by `prefers-reduced-motion: no-preference` and matchMedia teardown.
- Beat 3 pin, reveal, scramble and line draw share one scrubbed timeline on wider screens.
- Candle uses simplified animation; removed physics/inertia, state announcement, reduced-motion handling.
- Hero parallax is not overwritten by JS parallax; CTA pulse removed.
- Panel image reveals are progressive enhancement; content stays visible without motion.

## Verify manually before merge
- [ ] `npm run check`
- [ ] `npm run build`
- [ ] keyboard-only: links, candle button, dialog focus and Escape
- [ ] reduced motion: static candle, no pins/reveals/looping motion
- [ ] toggle reduced motion while page is open
- [ ] mobile viewport and touch drag/button
- [ ] 200% zoom and narrow widths
- [ ] JavaScript disabled: all story content remains visible
- [ ] scroll back and forth through pin and panel beats
