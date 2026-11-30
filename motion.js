/* هتاف: smooth motion. CSS only for most things, tiny JS for the gliding tab marker and live progress. */
(function(){
if(window.__km)return;window.__km=1;
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(rm)return;
var E='cubic-bezier(.22,1,.36,1)';
var st=document.createElement('style');
st.textContent=
'@keyframes kmIn{from{opacity:0;transform:translate3d(0,10px,0)}to{opacity:1;transform:none}}'
+'@keyframes kmSl{from{opacity:0;transform:translate3d(-28px,0,0)}to{opacity:1;transform:none}}'
+'.view.on{animation:kmIn .32s '+E+'}'
+'.screen.on{animation:kmSl .3s '+E+'}'
+'#list .m,#tbl tr,.nw{animation:kmIn .4s '+E+' backwards}'
+'#list .m:nth-child(2){animation-delay:.03s}#list .m:nth-child(3){animation-delay:.06s}#list .m:nth-child(4){animation-delay:.09s}#list .m:nth-child(5){animation-delay:.12s}#list .m:nth-child(n+6){animation-delay:.15s}'
+'.m,.dt,.pill,nav button{transition:background-color .2s,color .25s,border-color .25s,transform .15s}'
+'.m:active,.dt:active,.pill:active{transform:scale(.98)}'
+'nav button svg{transition:transform .35s '+E+'}nav button.on svg{transform:translateY(-2px) scale(1.12)}'
+'#kmk{position:absolute;top:-1px;right:0;height:3px;background:var(--g);width:0;transform:translate3d(0,0,0);transition:transform .42s '+E+',width .42s '+E+';pointer-events:none;will-change:transform}'
+'#kmk::after{content:"";position:absolute;left:50%;top:-3px;width:9px;height:9px;margin-left:-4.5px;background:var(--gold);transform:rotate(45deg)}'
+'@media(min-width:900px){nav{position:relative}#kmk{top:auto;bottom:0}#kmk::after{top:auto;bottom:-3px}nav button.on{border-bottom-color:transparent!important}}'
+'.kmp{position:relative;height:3px;background:var(--line);margin:7px 0 0;grid-column:1/-1;overflow:visible}'
+'.kmp i{position:absolute;right:0;top:0;height:100%;width:100%;background:var(--g);transform:scaleX(0);transform-origin:right;transition:transform 1.1s '+E+'}'
+'.kmp b{position:absolute;top:-3px;right:0;width:9px;height:9px;margin-right:-4.5px;background:var(--gold);transform:translate3d(0,0,0) rotate(45deg);transition:right 1.1s '+E+'}'
+'@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}';
document.head.appendChild(st);
var nav=document.getElementById('nav');
if(nav){var k=document.createElement('i');k.id='kmk';nav.appendChild(k);
 var first=1;
 function place(){var b=nav.querySelector('button.on');if(!b)return;
  var navR=nav.getBoundingClientRect(),r=b.getBoundingClientRect();
  var x=r.left-navR.left;
  if(first){k.style.transition='none'}
  /* marker is anchored at right:0, so move by distance from the right edge (RTL safe) */
  var fromRight=navR.right-r.right;
  k.style.width=r.width+'px';k.style.transform='translate3d('+(-fromRight)+'px,0,0)';
  if(first){void k.offsetWidth;k.style.transition='';first=0}}
 new MutationObserver(function(){place()}).observe(nav,{attributes:true,subtree:true,attributeFilter:['class']});
 addEventListener('resize',place);setTimeout(place,300);setTimeout(place,1500);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(place)}
/* live match progress: a line fills and a marker glides to the current minute */
function pct(m){var t=(m.querySelector('.mid .st')||{}).textContent||'';var x=t.match(/(\d+)(?:\+(\d+))?/);if(!x){return /استراحة/.test(t)?50:null}
 var n=+x[1]+(+x[2]||0);return Math.max(2,Math.min(100,n/90*100))}
function prog(root){(root||document).querySelectorAll('.m').forEach(function(m){
 var live=m.querySelector('.mid.live');var p=m.querySelector('.kmp');
 if(!live){if(p)p.remove();return}
 var v=pct(m);if(v==null)return;
 if(!p){p=document.createElement('div');p.className='kmp';p.innerHTML='<i></i><b></b>';m.appendChild(p);
  void p.offsetWidth}
 var i=p.firstChild,b=p.lastChild;void p.offsetWidth;i.style.transform='scaleX('+(v/100)+')';b.style.right=v+'%'})}
var lst=document.getElementById('list');
if(lst){new MutationObserver(function(){prog(lst)}).observe(lst,{childList:true});prog(lst)}
document.addEventListener('click',function(){setTimeout(function(){prog()},400)});
})();
