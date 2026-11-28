import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
function initReveals() {
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  const ctx=gsap.context(()=>{
   document.querySelectorAll('.divider').forEach(el=>gsap.fromTo(el,{scaleX:0},{scaleX:1,duration:1,ease:'var(--ease)',scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none reverse'}}));
   document.querySelectorAll('[data-gsap-reveal]').forEach(el=>gsap.fromTo(el,{autoAlpha:0,y:20},{autoAlpha:1,y:0,duration:.7,ease:'var(--ease)',scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none reverse'}}));
  }); return ()=>ctx.revert();
 });
}
initReveals();
