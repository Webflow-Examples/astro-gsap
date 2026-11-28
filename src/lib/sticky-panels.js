import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
function initStickyPanels(){
 const container=document.querySelector('#sticky-panels');if(!container)return;
 const panels=container.querySelectorAll('[data-panel]');if(!panels.length)return;
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference) and (min-width: 992px)',()=>{
  const ctx=gsap.context(()=>panels.forEach(panel=>{
   const image=panel.querySelector('img');if(!image)return;
   gsap.fromTo(image,{scale:1.03},{scale:1,duration:1.1,ease:'var(--ease)',scrollTrigger:{trigger:panel,start:'top 85%',toggleActions:'play none none reverse'}});
  }),container);
  return ()=>ctx.revert();
 });
}
initStickyPanels();
