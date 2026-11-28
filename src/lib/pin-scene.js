import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrambleTextPlugin from 'gsap/ScrambleTextPlugin';
gsap.registerPlugin(ScrollTrigger,ScrambleTextPlugin);
function initPinScene(){
 const scene=document.querySelector('#turn'); if(!scene)return;
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)',()=>{
  const content=scene.querySelector('[data-scroll-reveal="text"]'),line=scene.querySelector('.draw-line'),year=scene.querySelector('[data-scramble]');
  const tl=gsap.timeline({scrollTrigger:{trigger:scene,start:'top top',end:'+=150%',pin:true,scrub:.6,anticipatePin:1}});
  if(content)tl.fromTo(content,{autoAlpha:0,y:24},{autoAlpha:1,y:0,duration:.35},0);
  if(year)tl.to(year,{scrambleText:{text:year.getAttribute('data-scramble'),chars:'0123456789'},duration:.25},.1);
  if(line)tl.fromTo(line,{strokeDashoffset:400},{strokeDashoffset:0,duration:.4},.55);
  return ()=>{tl.scrollTrigger?.kill();tl.kill();};
 });
}
initPinScene();
