import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrambleTextPlugin from 'gsap/ScrambleTextPlugin';

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

function initPinScene() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const pinScene = document.querySelector('#turn');
    if (!pinScene) return;

    // Pin the scene
    ScrollTrigger.create({
      trigger: pinScene,
      start: 'top top',
      end: '+=200%',
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
    });

    // Scramble text for 2025
    const scrambleEl = pinScene.querySelector('[data-scramble]');
    if (scrambleEl) {
      gsap.to(scrambleEl, {
        scrambleText: {
          text: scrambleEl.getAttribute('data-scramble'),
          chars: '0123456789',
          revealDelay: 0.3,
        },
        duration: 1.5,
        ease: 'var(--ease)',
        scrollTrigger: {
          trigger: pinScene,
          start: 'top 60%',
          toggleActions: 'play none none reverse',
        },
      });
    }

    // Draw line animation
    const linePath = pinScene.querySelector('.draw-line');
    if (linePath) {
      gsap.fromTo(linePath,
        { strokeDashoffset: 400 },
        {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: 'var(--ease)',
          scrollTrigger: {
            trigger: pinScene,
            start: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // Fade in text content
    const content = pinScene.querySelector('[data-scroll-reveal="text"]');
    if (content) {
      gsap.fromTo(content,
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: 'var(--ease)',
          scrollTrigger: {
            trigger: pinScene,
            start: 'top 55%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  });
}

initPinScene();