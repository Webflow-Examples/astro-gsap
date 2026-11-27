import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { Physics2DPlugin } from 'gsap/Physics2DPlugin';

gsap.registerPlugin(ScrollTrigger, InertiaPlugin, Physics2DPlugin, Draggable);

function initCandleGame() {
  const candle = document.getElementById('cs-candle');
  const target = document.getElementById('cs-target');
  const flame = document.getElementById('cs-flame');
  const glow = document.getElementById('cs-glow');
  const prompt = document.getElementById('candle-prompt');
  const msg = document.getElementById('candle-lit-msg');
  const lightBtn = document.getElementById('light-candle-btn');
  if (!candle || !target) return;

  let lit = false;
  let draggable = null;

  const mm = gsap.matchMedia();

  // Reduced motion: show lit candle immediately
  mm.add('(prefers-reduced-motion: reduce)', () => {
    if (candle) {
      gsap.set(candle, { x: 0, y: 0 });
      gsap.set(target, { opacity: 1 });
    }
    if (flame) gsap.set(flame, { opacity: 1, scale: 1 });
    if (glow) gsap.set(glow, { opacity: 1, scale: 1 });
    if (prompt) prompt.classList.add('d-none');
    if (msg) msg.classList.remove('d-none');
    if (lightBtn) lightBtn.style.display = 'none';
    lit = true;
    startFlicker();
  });

  // Full interaction for users without reduced motion
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    ScrollTrigger.create({
      trigger: '#candle',
      start: 'top 70%',
      once: true,
      onEnter: enableInteraction,
    });
  });

  function enableInteraction() {
    if (lit) return;

    // Enable drag
    draggable = Draggable.create(candle, {
      type: 'x,y',
      edgeResistance: 0.65,
      bounds: { minX: -80, maxX: 40, minY: -90, maxY: 30 },
      inertia: true,
      onDragEnd: checkDrop,
    })[0];

    // Touch/keyboard fallback button
    if (lightBtn) {
      lightBtn.addEventListener('click', snapAndIgnite);
      lightBtn.style.display = 'inline-flex';
    }
  }

  function checkDrop() {
    if (!draggable || lit) return;

    const cr = candle.getBoundingClientRect();
    const tr = target.getBoundingClientRect();
    const cx = cr.left + cr.width / 2;
    const cy = cr.top + cr.height / 2;
    const margin = 50;

    if (cx >= tr.left - margin && cx <= tr.right + margin &&
        cy >= tr.top - margin && cy <= tr.bottom + margin) {
      snapAndIgnite();
    }
  }

  function snapAndIgnite() {
    if (lit) return;
    lit = true;

    if (draggable) draggable.disable();
    if (lightBtn) lightBtn.style.display = 'none';

    const cr = candle.getBoundingClientRect();
    const tr = target.getBoundingClientRect();
    const dx = (tr.left + tr.width / 2) - (cr.left + cr.width / 2);
    const dy = (tr.top + tr.height / 2) - (cr.top + cr.height / 2);
    const nx = draggable ? draggable.x + dx : 0;
    const ny = draggable ? draggable.y + dy : 0;

    const tl = gsap.timeline({
      defaults: { ease: 'var(--ease)' },
    });
    tl.to(candle, { x: nx, y: ny, duration: 0.4, ease: 'back.out(1.5)' })
      .to(flame, { opacity: 1, scale: 1, duration: 0.2 }, '+=0.05')
      .to(glow, { opacity: 1, scale: 1, duration: 0.3 }, '-=0.1')
      .call(startFlicker);

    if (prompt) prompt.classList.add('d-none');
    if (msg) msg.classList.remove('d-none');
  }

  function startFlicker() {
    gsap.to(flame, {
      scaleY: 1.12,
      scaleX: 0.88,
      duration: 0.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
    gsap.to(flame, {
      physics2D: { velocity: 0.8, angle: 90, acceleration: 0.4 },
      duration: 2,
      repeat: -1,
    });
    gsap.to(glow, {
      scale: 1.25,
      opacity: 0.55,
      duration: 1.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }
}

initCandleGame();