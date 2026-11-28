import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrambleTextPlugin from 'gsap/ScrambleTextPlugin';
import { CustomEase } from 'gsap/CustomEase';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, CustomEase, SplitText);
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
    const year = turn.querySelector('[data-scramble]');
    const line = turn.querySelector('.turn-line');
    const text = turn.querySelector('.turn-text');

    gsap.set(year, { autoAlpha: 0 });
    gsap.set(line, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(text, { autoAlpha: 0, y: 30 });

    gsap.timeline({
      defaults: { ease: 'site' },
      scrollTrigger: { trigger: turn, start: 'top top', end: '+=150%', pin: true, scrub: true },
    })
      .to(year, { autoAlpha: 1, duration: 0.1 })
      .to(year, { scrambleText: { text: year.dataset.scramble, chars: '0123456789', speed: 0.5 }, duration: 1 })
      .to(line, { scaleX: 1, duration: 1 })
      .to(text, { autoAlpha: 1, y: 0, duration: 0.7 });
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