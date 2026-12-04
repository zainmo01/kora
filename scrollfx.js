/* motion: entrance on load and on tab open, reveal on scroll. WAAPI so the site's global "no CSS transition" rule does not cancel it. Reduced motion: nothing runs. */
(function(){
if(!('IntersectionObserver' in window)||!Element.prototype.animate)return;
try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return}catch(e){}
var st=document.createElement('style');st.textContent='.rv{opacity:0}';document.head.appendChild(st);
var SEL='[id^="v-"]>*,#list>*,.nw,.tblsect,.grid>*,.pd>*,.sect',EX='.tk,.mtabs,.search,.prof:empty';
function elig(el){if(!el.offsetParent)return false;try{if(el.matches(EX))return false}catch(e){}var p=getComputedStyle(el).position;if(p==='fixed'||p==='sticky')return false;var r=el.getBoundingClientRect();return r.height>=8}
function leaf(el){try{return !el.querySelector(SEL)}catch(e){return true}}
function play(el,i,dy,dur){el.classList.remove('rv');try{el.animate([{opacity:0,transform:dy?'translateY('+dy+'px)':'none'},{opacity:1,transform:'none'}],{duration:dur||380,delay:Math.min(i,7)*50,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'})}catch(e){}}
function inView(root){var H=innerHeight,a=[],l=[].slice.call(root.querySelectorAll(SEL));for(var i=0;i<l.length;i++){var el=l[i];if(!elig(el)||!leaf(el))continue;var r=el.getBoundingClientRect();if(r.top<H&&r.bottom>0)a.push(el)}return a.slice(0,12)}
/* scroll reveal */
var io=new IntersectionObserver(function(es){var n=0;es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);play(e.target,n++,14,420)})},{threshold:.05,rootMargin:'0px 0px -4% 0px'});
function tag(root){var H=innerHeight,l=[].slice.call(root.querySelectorAll(SEL)),c=0;for(var i=0;i<l.length&&c<160;i++){var el=l[i];if(el.__rv||!elig(el)||!leaf(el))continue;el.__rv=1;var r=el.getBoundingClientRect();if(r.top<H*.96)continue;el.classList.add('rv');io.observe(el);c++}}
var pend=0;function scan(){pend=0;var v=document.querySelectorAll('[id^="v-"]');for(var i=0;i<v.length;i++)if(v[i].offsetParent)tag(v[i])}
function sched(){if(pend)return;pend=1;requestAnimationFrame(function(){setTimeout(scan,30)})}
/* load entrance: hide what is in view, release it as the splash fades */
function activeView(){var v=document.querySelectorAll('[id^="v-"]');for(var i=0;i<v.length;i++)if(v[i].offsetParent)return v[i];return null}
var loaded=0;
function entrance(){if(loaded)return;var v=activeView();if(!v)return false;var a=inView(v);if(!a.length)return false;loaded=1;
 a.forEach(function(e){e.__rv=1;e.classList.add('rv')});
 var nb=[].slice.call(document.querySelectorAll('#nav button')),go=0;
 nb.forEach(function(b){b.style.opacity='0'});
 function run(){if(go)return;go=1;a.forEach(function(e,i){play(e,i,12,380)});nb.forEach(function(b,i){b.style.opacity='';try{b.animate([{opacity:0},{opacity:1}],{duration:300,delay:i*40,easing:'ease-out',fill:'backwards'})}catch(x){}})}
 var t0=Date.now(),iv=setInterval(function(){var s=document.getElementById('rs');if(!s||!s.parentNode||/\bo\b/.test(s.className)||Date.now()-t0>1500){clearInterval(iv);run()}},30);
 return true}
function tryEntrance(n){if(loaded||n>40)return;if(entrance()===false)setTimeout(function(){tryEntrance(n+1)},100)}
/* tab open entrance */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#nav button');if(!b||!b.dataset.s)return;
 requestAnimationFrame(function(){var v=document.getElementById('v-'+b.dataset.s);if(!v||!v.offsetParent)return;var a=inView(v);a.forEach(function(el,i){el.__rv=1;if(el.classList.contains('rv'))el.classList.remove('rv');play(el,i,10,320)})});
 setTimeout(scan,150);setTimeout(scan,700)},true);
function start(){var mo=new MutationObserver(sched),v=document.querySelectorAll('[id^="v-"]');for(var i=0;i<v.length;i++)mo.observe(v[i],{childList:true,subtree:true});tryEntrance(0);setTimeout(scan,600);window.addEventListener('load',function(){setTimeout(scan,300)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

