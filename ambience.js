(()=>{"use strict";
const root=document.documentElement,key="sw-cafe-bulbs";
let enabled=true;
try{enabled=localStorage.getItem(key)!=="off"}catch{}
function apply(){root.dataset.bulbs=enabled?"on":"off";const button=document.getElementById("lightsSwitch"),state=document.getElementById("lightsState");if(button){button.setAttribute("aria-checked",String(enabled));button.title=enabled?"Turn café lights off":"Turn café lights on"}if(state)state.textContent=enabled?"On":"Off"}
apply();
function ready(){
 apply();const button=document.getElementById("lightsSwitch");if(button)button.addEventListener("click",()=>{enabled=!enabled;try{localStorage.setItem(key,enabled?"on":"off")}catch{}apply()});
 window.addEventListener("storage",e=>{if(e.key===key){enabled=e.newValue!=="off";apply()}});
 const reduce=matchMedia("(prefers-reduced-motion: reduce)");
 if(reduce.matches||!("IntersectionObserver"in window))return;
 // Content remains visible even if JS or the observer fails.
 const seen=new WeakSet();
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){const el=entry.target;el.classList.add("v6-arrival");observer.unobserve(el)}}},{threshold:.10});
 function watch(){const groups=document.querySelectorAll(".category-list,.favourite-grid,.menu-grid,.mood-grid,.premium-gallery,.checkout-grid");for(const group of groups){Array.from(group.children).forEach((el,i)=>{if(seen.has(el))return;seen.add(el);el.style.setProperty("--v6-delay",String(Math.min(i%4,3)*55)+"ms");observer.observe(el)})}}
 watch();
 // Observe menu replacements following filtering or cart actions without hiding content.
 if("MutationObserver"in window){const mutations=new MutationObserver(watch);for(const el of document.querySelectorAll("#favourites,#menuItems"))mutations.observe(el,{childList:true})}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready,{once:true});else ready()
})();