import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';

gsap.registerPlugin(Draggable, InertiaPlugin);

function initCandleGame() {
  const candle = document.getElementById('cs-candle');
  const target = document.getElementById('cs-target');
  if (!candle || !target) return;

  const flame = document.getElementById('cs-flame');
  const glow = document.getElementById('cs-glow');
  const prompt = document.getElementById('candle-prompt');
  const msg = document.getElementById('candle-lit-msg');
  const btn = document.getElementById('candle-btn');
  const vignette = document.getElementById('candle-vignette');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lit = false;
  let draggable = null;

  function flicker() {
    gsap.to(flame, { scaleY: 1.12, scaleX: 0.88, duration: 0.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.utils.toArray('.cs-ember').forEach((e, i) =>
      gsap.timeline({ repeat: -1, repeatRefresh: true, delay: i * 0.7 })
        .fromTo(e, { x: 0, y: 0, autoAlpha: 0, scale: 1 }, { autoAlpha: 1, duration: 0.3 })
        .to(e, {
          x: () => gsap.utils.random(-35, 35),
          y: () => -gsap.utils.random(90, 170),
          scale: 0,
          autoAlpha: 0,
          duration: () => gsap.utils.random(2, 3.5),
          ease: 'power1.out',
        }, 0.2));
    gsap.to(glow, { scale: 1.25, opacity: 0.55, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }

  function ignite(animate) {
    if (lit) return;
    lit = true;
    draggable?.disable();
    btn.hidden = true;
    prompt.classList.add('d-none');
    msg.classList.remove('d-none');

    const cr = candle.getBoundingClientRect();
    const tr = target.getBoundingClientRect();
    const x = gsap.getProperty(candle, 'x') + (tr.left + tr.width / 2) - (cr.left + cr.width / 2);
    const y = gsap.getProperty(candle, 'y') + (tr.top + tr.height / 2) - (cr.top + cr.height / 2);
    const d = animate ? 0.3 : 0;

    gsap.timeline()
      .to(candle, { x, y, duration: d, ease: 'back.out(2)' })
      .to(flame, { opacity: 1, scale: 1, duration: d / 2 })
      .to(glow, { opacity: 1, scale: 1, duration: d })
      .to(vignette, { opacity: 1, duration: animate ? 1.5 : 0 }, 0)
      .add(() => animate && flicker());
  }

  function checkDrop() {
    const cr = candle.getBoundingClientRect();
    const tr = target.getBoundingClientRect();
    const cx = cr.left + cr.width / 2;
    const cy = cr.top + cr.height / 2;
    const m = 50;
    if (cx >= tr.left - m && cx <= tr.right + m && cy >= tr.top - m && cy <= tr.bottom + m) ignite(true);
  }

  if (still) {
    ignite(false); // arrives already lit
  } else {
    draggable = Draggable.create(candle, {
      type: 'x,y',
      edgeResistance: 0.65,
      bounds: { minX: -70, maxX: 30, minY: -80, maxY: 20 },
      inertia: true,
      onDragEnd: checkDrop,
    })[0];
    btn.addEventListener('click', () => ignite(true)); // tap + keyboard path
  }
}

initCandleGame();