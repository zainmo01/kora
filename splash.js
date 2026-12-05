/* هتاف · شاشة البداية v3 — ظهور مقصود، ثبات، وخروج ناعم من غير فلاش ولا نقلة */
(function(){
 var d=document,doc=d.documentElement;
 try{
  if(!d.getElementById('hs-boot')){
   var b=d.createElement('style');b.id='hs-boot';
   b.textContent='html{background:#f7f4ef;scrollbar-gutter:stable}html.hs-lock{overflow:hidden}';
   (d.head||doc).appendChild(b);
  }
 }catch(e){}
 try{var o=d.getElementById('rs');if(o&&o.parentNode)o.parentNode.removeChild(o)}catch(e){}
 try{var s0=d.getElementById('splash');if(s0&&s0.parentNode)s0.parentNode.removeChild(s0)}catch(e){}
 if(d.getElementById('hs'))return;
 var CSS='#hs{position:fixed;inset:0;z-index:2147483000;background:#f7f4ef;display:flex;align-items:center;justify-content:center;'
  +'opacity:1;contain:paint;will-change:opacity;transition:opacity .28s ease-in}'
  +'#hs.o{opacity:0;pointer-events:none}'
  +'#hs .hin{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding-bottom:14px;'
  +'opacity:0;transform:translateY(10px) scale(.97);will-change:opacity,transform;'
  +'transition:opacity .42s ease-out,transform .5s cubic-bezier(.2,.75,.25,1)}'
  +'#hs.in .hin{opacity:1;transform:none}'
  +'#hs.o .hin{opacity:0;transform:translateY(-8px) scale(1.015);transition:opacity .26s ease-in,transform .28s ease-in}'
  +'#hs .hlogo{width:136px;height:136px;display:block;overflow:visible}'
  +'#hs .hwm{font-size:27px;font-weight:900;color:#1e2530;line-height:1;letter-spacing:.5px;font-family:inherit}'
  +'#hs .hsub{font-size:12px;font-weight:800;letter-spacing:.7px;color:#8d95a3;margin-top:-6px}'
  +'#hs .hld{width:66px;height:6px;border-radius:999px;background:#e9e3d6;overflow:hidden}'
  +'#hs .hld i{display:block;height:100%;width:42%;border-radius:999px;background:#e3f551;animation:hsl 1.15s ease-in-out infinite}'
  +'@keyframes hsl{0%{transform:translateX(-105%)}100%{transform:translateX(255%)}}'
  +'@media(prefers-reduced-motion:reduce){#hs .hin{transform:none;transition:opacity .2s}'
  +'#hs .hld i{animation:none;width:100%}}';
 var MARK='<svg class="hlogo" viewBox="0 0 192 192" aria-hidden="true">'
  +'<circle cx="96" cy="96" r="96" fill="#1e2530"/>'
  +'<path d="M96 37.5 C99.75 59.25 109.5 69.75 131.25 73.5 C109.5 77.25 99.75 87.75 96 109.5 C92.25 87.75 82.5 77.25 60.75 73.5 C82.5 69.75 92.25 59.25 96 37.5 Z" fill="#e3f551"/>'
  +'<path d="M47.25 133.5 Q96 117.75 144.75 133.5" fill="none" stroke="#e3f551" stroke-width="10.5" stroke-linecap="round"/>'
  +'<path d="M59.25 160.5 Q96 145.5 132.75 160.5" fill="none" stroke="#e3f551" stroke-width="10.5" stroke-linecap="round"/>'
  +'</svg>';
 var e=d.createElement('div');e.id='hs';
 e.innerHTML='<style>'+CSS+'</style><div class="hin">'+MARK+'<div class="hwm">هتاف</div><div class="hsub">Hitaf</div><div class="hld"><i></i></div></div>';
 (d.body||doc).appendChild(e);
 try{doc.classList.add('hs-lock')}catch(x){}
 var raf=window.requestAnimationFrame||function(f){return setTimeout(f,16)};
 function enter(){try{if(!/\bin\b/.test(e.className))e.classList.add('in')}catch(x){}}
 raf(function(){raf(enter)});setTimeout(enter,80);
 var t0=Date.now(),seen=0,done=0,fontsOk=!d.fonts;
 if(d.fonts&&d.fonts.ready){try{d.fonts.ready.then(function(){fontsOk=true},function(){fontsOk=true})}catch(x){fontsOk=true}}
 function ready(){try{return typeof D!=='undefined'&&!!D&&!!d.querySelector('#list>*')&&fontsOk}catch(x){return false}}
 function hide(){
  if(done)return;done=1;
  try{doc.classList.remove('hs-lock')}catch(x){}
  try{e.classList.add('o')}catch(x){}
  setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e)},320);
 }
 var iv=setInterval(function(){
  var now=Date.now();
  if(ready()){if(!seen)seen=now}else{seen=0}
  if((seen&&now-seen>=220&&now-t0>=900)||now-t0>=4200){clearInterval(iv);setTimeout(hide,0);setTimeout(hide,600)}
 },40);
 d.addEventListener('visibilitychange',function(){if(d.hidden&&!done){clearInterval(iv);hide()}});
})();
