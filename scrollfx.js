/* هتاف: scroll background. Off unless ?scroll=1 (remembered on that device; ?scroll=0 turns it off).
   Three fixed layers move with scroll: grass stripes, pitch lines, a rolling ball.
   transform only, one passive scroll listener, one rAF write per frame, no layout reads while scrolling. */
(function(){
var q=location.search,on=localStorage.getItem('kora_scrollfx')==='1';
if(/[?&]scroll=1/.test(q)){on=true;try{localStorage.setItem('kora_scrollfx','1')}catch(e){}}
if(/[?&]scroll=0/.test(q)){on=false;try{localStorage.removeItem('kora_scrollfx')}catch(e){}}
if(!on||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var C='#b11226',G='#9a6f1c';
var css=document.createElement('style');
css.textContent='#sfx{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;contain:strict}'
+'#sfx>div{position:absolute;left:0;top:0;will-change:transform;backface-visibility:hidden}'
+'#sfx .st{width:140vw;height:100%;left:-20vw;background:repeating-linear-gradient(90deg,rgba(177,18,38,.045) 0 56px,transparent 56px 112px)}'
+'#sfx .pt{width:100vw;height:160vh;left:0;top:-30vh}'
+'#sfx .pt svg{width:100%;height:100%;display:block}'
+'#sfx .bl{width:84px;height:84px}'
+'#sfx .bl svg{width:100%;height:100%;display:block}';
document.head.appendChild(css);
var el=document.createElement('div');el.id='sfx';
el.innerHTML='<div class="st"></div>'
+'<div class="pt"><svg viewBox="0 0 400 640" preserveAspectRatio="xMidYMid slice" fill="none" stroke="'+C+'" stroke-width="2" opacity=".16"><rect x="14" y="14" width="372" height="612"/><path d="M14 320h372"/><circle cx="200" cy="320" r="62"/><circle cx="200" cy="320" r="4" fill="'+C+'"/><path d="M110 14v82h180V14"/><path d="M110 626v-82h180v82"/><path d="M160 96a50 50 0 0 0 80 0"/><path d="M160 544a50 50 0 0 1 80 0"/></svg></div>'
+'<div class="bl"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#fffdf9" stroke="'+C+'" stroke-width="3" opacity=".9"/><path d="M50 30l17 12-6.5 20h-21L33 42z" fill="'+C+'" opacity=".55"/><path d="M50 30V8M67 42l22-8M60.500 62l14 18M39.500 62l-14 18M33 42L11 34" stroke="'+C+'" stroke-width="3" opacity=".5"/></svg></div>';
document.body.insertBefore(el,document.body.firstChild);
var st=el.children[0],pt=el.children[1],bl=el.children[2];
var vw=innerWidth,vh=innerHeight,max=Math.max(1,document.documentElement.scrollHeight-vh);
function size(){vw=innerWidth;vh=innerHeight;max=Math.max(1,document.documentElement.scrollHeight-vh)}
addEventListener('resize',size,{passive:true});setInterval(size,3000);
var y=-1,tick=0;
function draw(t){tick=0;guard(t||performance.now());
 var s=window.pageYOffset,p=Math.min(1,s/max);
 st.style.transform='translate3d('+(Math.sin(s/520)*28)+'px,0,0)';
 pt.style.transform='translate3d(0,'+(-s*0.14)+'px,0) rotate('+(s*0.004)+'deg)';
 /* ball runs a lazy S-curve from top right to bottom left while the page scrolls, spinning with distance */
 var x=vw*(0.78-0.62*p)+Math.sin(p*9)*vw*0.12,yy=vh*(0.14+0.62*p);
 bl.style.transform='translate3d('+x+'px,'+yy+'px,0) rotate('+(s*0.45)+'deg)'}
var lastT=0,slow=0,n=0,dead=0;
function guard(t){if(dead)return;if(lastT){var d=t-lastT;if(d<200){n++;if(d>40)slow++}}lastT=t;if(n>=24){if(slow/n>0.35){dead=1;el.style.display='none';removeEventListener('scroll',onS)}n=0;slow=0}}
function onS(){if(!tick){tick=1;requestAnimationFrame(draw)}}
addEventListener('scroll',onS,{passive:true});
draw();
})();
