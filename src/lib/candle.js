import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
gsap.registerPlugin(ScrollTrigger,Draggable);
function initCandle(){
 const section=document.querySelector('#candle'),candle=document.querySelector('#cs-candle'),target=document.querySelector('#cs-target'),flame=document.querySelector('#cs-flame'),glow=document.querySelector('#cs-glow'),prompt=document.querySelector('#candle-prompt'),msg=document.querySelector('#candle-lit-msg'),button=document.querySelector('#light-candle-btn');
 if(!section||!candle||!target)return;
 let lit=false,drag=null,flicker=[];const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 function stop(){flicker.forEach(t=>t.kill());flicker=[];}
 function flick(){if(reduce.matches||!flame||!glow)return;flicker=[gsap.to(flame,{scaleY:1.06,scaleX:.94,duration:.7,repeat:-1,yoyo:true,ease:'sine.inOut'}),gsap.to(glow,{scale:1.08,opacity:.7,duration:2.4,repeat:-1,yoyo:true,ease:'sine.inOut'})];}
 function light(animate=!reduce.matches){if(lit)return;lit=true;drag?.disable();stop();if(prompt)prompt.hidden=true;if(msg){msg.hidden=false;msg.setAttribute('role','status');}if(button)button.hidden=true;
  if(!animate){gsap.set(candle,{x:0,y:0});gsap.set([flame,glow],{opacity:1,scale:1});return;}
  const cr=candle.getBoundingClientRect(),tr=target.getBoundingClientRect(),dx=tr.left+tr.width/2-(cr.left+cr.width/2),dy=tr.top+tr.height/2-(cr.top+cr.height/2);
  gsap.timeline({defaults:{ease:'var(--ease)'}}).to(candle,{x:(drag?.x??0)+dx,y:(drag?.y??0)+dy,duration:.35}).to(flame,{opacity:1,scale:1,duration:.2},'-=.05').to(glow,{opacity:1,scale:1,duration:.25},'-=.1').call(flick);
 }
 if(reduce.matches){lit=true;gsap.set(candle,{x:0,y:0});gsap.set([flame,glow],{opacity:1,scale:1});if(prompt)prompt.hidden=true;if(msg){msg.hidden=false;msg.setAttribute('role','status');}if(button)button.hidden=true;}
 else ScrollTrigger.create({trigger:section,start:'top 70%',once:true,onEnter:()=>{drag=Draggable.create(candle,{type:'x,y',edgeResistance:.7,bounds:{minX:-80,maxX:40,minY:-90,maxY:30},onDragEnd:()=>{const cr=candle.getBoundingClientRect(),tr=target.getBoundingClientRect(),cx=cr.left+cr.width/2,cy=cr.top+cr.height/2;if(cx>=tr.left-50&&cx<=tr.right+50&&cy>=tr.top-50&&cy<=tr.bottom+50)light();}})[0];}});
 button?.addEventListener('click',()=>light());reduce.addEventListener('change',()=>{if(reduce.matches){stop();drag?.disable();if(!lit)light(false);}});
}
initCandle();
