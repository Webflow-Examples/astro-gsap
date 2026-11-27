import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function initDividers() {
  const dividers = document.querySelectorAll('.divider');
  dividers.forEach(div => {
    gsap.fromTo(div,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.5,
        ease: 'var(--ease)',
        scrollTrigger: {
          trigger: div,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll('[data-gsap-reveal]');
  reveals.forEach(el => {
    gsap.fromTo(el,
      { autoAlpha: 0, y: 30 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: 'var(--ease)',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}

initDividers();
initScrollReveal();