import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function initStickyPanels() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const container = document.querySelector('#sticky-panels');
    if (!container) return;

    const panels = container.querySelectorAll('[data-panel]');
    if (panels.length < 2) return;

    // Pin the container
    ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: `+=${panels.length * 100}%`,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
    });

    // Cross-fade panels based on scroll
    panels.forEach((panel, index) => {
      const panelContent = panel.querySelector('div:last-child'); // The text overlay div
      const panelImage = panel.querySelector('img');

      // Each panel fades in/out as it enters/exits the center
      const start = `top ${100 - (100 / panels.length) * (index + 1)}%`;
      const end = `top ${100 - (100 / panels.length) * index}%`;

      // Content fade
      if (panelContent) {
        gsap.fromTo(panelContent,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: 'var(--ease)',
            scrollTrigger: {
              trigger: container,
              start: start,
              end: end,
              scrub: 0.5,
            },
          }
        );
      }

      // Image scale reveal
      if (panelImage) {
        gsap.fromTo(panelImage,
          { scale: 1.1, filter: 'grayscale(1) sepia(0.15) contrast(1.1) brightness(0.9) hue-rotate(-10deg) saturate(0.85)' },
          {
            scale: 1,
            filter: 'none',
            duration: 1,
            ease: 'var(--ease)',
            scrollTrigger: {
              trigger: container,
              start: start,
              end: end,
              scrub: 0.5,
            },
          }
        );
      }
    });
  });

  // Reduced motion: all panels visible, no pin
  mm.add('(prefers-reduced-motion: reduce)', () => {
    const panels = document.querySelectorAll('#sticky-panels [data-panel]');
    panels.forEach(panel => {
      const content = panel.querySelector('div:last-child');
      const image = panel.querySelector('img');
      if (content) content.style.opacity = '1';
      if (image) image.style.filter = 'none';
    });
  });
}

initStickyPanels();