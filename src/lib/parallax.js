function initNativeParallax() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || 'ontouchstart' in window || navigator.maxTouchPoints > 0) return;
  // Avoid writing transforms on the hero background: CSS owns its Ken Burns animation.
  const elements = Array.from(document.querySelectorAll('.native-parallax:not(.hero-bg)')).map(el => ({ el, initialCenter: 0, speed: parseFloat(el.dataset.speed) || 0 }));
  if (!elements.length) return;
  let ticking = false;
  function calculateCenters() { elements.forEach(item => { const r=item.el.getBoundingClientRect(); item.initialCenter=window.scrollY+r.top+r.height/2; }); }
  function update() { const center=window.scrollY+window.innerHeight/2; elements.forEach(({el,initialCenter,speed})=>{ el.style.transform=`translate3d(0,${(center-initialCenter)*speed}px,0)`; }); ticking=false; }
  function requestUpdate() { if(!ticking){ticking=true;requestAnimationFrame(update);} }
  calculateCenters();update();window.addEventListener('scroll',requestUpdate,{passive:true});
  window.addEventListener('resize',()=>{calculateCenters();requestUpdate();},{passive:true});
  if('ResizeObserver' in window){const observer=new ResizeObserver(()=>{calculateCenters();requestUpdate();});elements.forEach(({el})=>observer.observe(el));}
  motion.addEventListener('change',()=>{if(motion.matches){elements.forEach(({el})=>el.style.removeProperty('transform'));window.removeEventListener('scroll',requestUpdate);}});
}
initNativeParallax();
