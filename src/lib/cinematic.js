import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
CustomEase.create('site', '0.25, 0.46, 0.45, 0.94'); // = --ease

const GRADE = 'sepia(0.15) contrast(1.1) brightness(0.9) hue-rotate(-10deg) saturate(0.85)';

// Beat 1 — headline letters rise on load (all widths).
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const h1 = document.querySelector('.hero h1');
  const rest = document.querySelectorAll('.hero .lead, .hero .label');
  gsap.set([h1, rest], { autoAlpha: 0 });

  document.fonts.ready.then(() => {
    gsap.set(h1, { autoAlpha: 1 });
    SplitText.create(h1, {
      type: 'chars',
      autoSplit: true,
      onSplit: (self) =>
        gsap.timeline({ defaults: { ease: 'site' }, delay: 0.5 })
          .from(self.chars, { y: 60, autoAlpha: 0, duration: 1, stagger: 0.05 })
          .to(rest, { autoAlpha: 1, duration: 0.8, stagger: 0.2 }, '-=0.4'),
    });
  });
});

// Beat 2 — headline words rise as the beat enters.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const h2 = document.querySelector('#absence h2');
  gsap.set(h2, { autoAlpha: 0 });

  document.fonts.ready.then(() => {
    gsap.set(h2, { autoAlpha: 1 });
    SplitText.create(h2, {
      type: 'words',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.words, {
          y: 40, autoAlpha: 0, duration: 1, stagger: 0.12, ease: 'site',
          scrollTrigger: { trigger: h2, start: 'top 85%' },
        }),
    });
  });
});

// Tier 2 beats only (3 pinned turn, 4 sticky brotherhood).
// Under 768px or reduced motion: nothing runs, content stays stacked and complete.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
  const turn = document.getElementById('turn');
  if (turn) {
    const list = turn.querySelector('.turn-years');
    const items = gsap.utils.toArray('li', list);
    const line = turn.querySelector('.turn-line');
    const n = items.length;

    // Overlay the years in one grid cell; one visible at a time.
    gsap.set(list, { display: 'grid' });
    gsap.set(items, { gridArea: '1 / 1', autoAlpha: (i) => (i ? 0 : 1) });
    gsap.set(line, { scaleX: 0, transformOrigin: 'left center' });

    const tl = gsap.timeline({
      defaults: { ease: 'site' },
      scrollTrigger: { trigger: turn, start: 'top top', end: `+=${n * 100}%`, pin: true, scrub: true },
    });

    tl.to(line, { scaleX: 1, duration: n, ease: 'none' }, 0)
      .fromTo(turn.querySelector('.scene-bg'), { scale: 1 }, { scale: 1.1, duration: n, ease: 'none' }, 0)
      .to(turn.querySelector('.turn-wash'), { opacity: 1, duration: 0.8 }, n - 1);

    items.forEach((item, i) => {
      if (i) tl.fromTo(item, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4 }, i);
      if (i < n - 1) tl.to(item, { autoAlpha: 0, y: -30, duration: 0.4 }, i + 0.6);
    });
  }

  const stage = document.getElementById('brother-stage');
  if (stage) {
    const panels = gsap.utils.toArray('.brother-panel', stage);
    gsap.set(stage, { position: 'relative', height: '100svh' });
    gsap.set(panels, { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', autoAlpha: (i) => (i ? 0 : 1) });

    const tl = gsap.timeline({
      defaults: { ease: 'site' },
      scrollTrigger: { trigger: stage, start: 'top top', end: '+=300%', pin: true, scrub: true },
    });

    panels.forEach((panel, i) => {
      const img = panel.querySelector('img');
      if (i) tl.to(panels[i - 1], { autoAlpha: 0 }, i).to(panel, { autoAlpha: 1 }, i);
      tl.fromTo(img, { filter: `grayscale(1) ${GRADE}` }, { filter: `grayscale(0) ${GRADE}`, duration: 0.8 }, i);
    });
  }
});