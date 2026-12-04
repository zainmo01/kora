/* scroll reveal: blocks below the fold fade and rise in as they enter view. Reduced motion: nothing is hidden. */
(function(){
if(!('IntersectionObserver' in window))return;
try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return}catch(e){}
var st=document.createElement('style');
st.textContent='.rv{opacity:0;transform:translateY(14px)}.rv.rvi{opacity:1;transform:none;transition:opacity .4s ease-out,transform .4s ease-out!important;transition-delay:var(--d,0ms)!important}';
document.head.appendChild(st);
var SEL='.hero,.hm-fav,.hl,.dayfull,#list>*,.grid>*,.tblsect,.nw,.pd>.bx,.pd>h3,.sect';
var q=[],pend=false;
var io=new IntersectionObserver(function(es){
 var n=0;es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;io.unobserve(t);t.style.setProperty('--d',Math.min(n++,5)*55+'ms');t.classList.add('rvi');
  setTimeout(function(){t.classList.remove('rv','rvi');t.style.removeProperty('--d')},900)})
},{threshold:.06,rootMargin:'0px 0px -4% 0px'});
function tag(root){
 var H=window.innerHeight,list=[];
 try{if(root.matches&&root.matches(SEL))list.push(root);list=list.concat([].slice.call(root.querySelectorAll(SEL)))}catch(e){return}
 var c=0;
 for(var i=0;i<list.length&&c<160;i++){var el=list[i];
  if(el.__rv||!el.offsetParent)continue;
  el.__rv=1;
  var r=el.getBoundingClientRect();
  if(r.top<H*.96||r.height<8)continue;
  var p=getComputedStyle(el).position;if(p==='fixed'||p==='sticky')continue;
  el.classList.add('rv');io.observe(el);c++}
}
function scan(){pend=false;var v=document.querySelectorAll('[id^="v-"]');for(var i=0;i<v.length;i++)if(v[i].offsetParent)tag(v[i])}
function sched(){if(pend)return;pend=true;requestAnimationFrame(function(){setTimeout(scan,30)})}
var mo=new MutationObserver(sched);
function start(){
 var v=document.querySelectorAll('[id^="v-"]');for(var i=0;i<v.length;i++)mo.observe(v[i],{childList:true,subtree:true});
 scan();
 document.addEventListener('click',function(){setTimeout(scan,150);setTimeout(scan,700)},true);
 window.addEventListener('load',function(){setTimeout(scan,300)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

