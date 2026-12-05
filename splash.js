/* هتاف · شاشة البداية — النظام الجديد (كريمي/كحلي/ليموني، بدون أحمر) */
(function(){
  var d=document;
  try{var o=d.getElementById('rs');if(o&&o.parentNode)o.parentNode.removeChild(o)}catch(e){}
  try{var s0=d.getElementById('splash');if(s0&&s0.parentNode)s0.parentNode.removeChild(s0)}catch(e){}
  if(d.getElementById('hs'))return;
  var CSS='#hs{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;background:#f7f4ef;display:flex;align-items:center;justify-content:center;opacity:1;transition:opacity .22s ease-out;will-change:opacity}'
   +'#hs.o{opacity:0;pointer-events:none}'
   +'#hs .hin{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding-bottom:14px}'
   +'#hs .hlogo{width:136px;height:136px;display:block;overflow:visible}'
   +'#hs .hwm{font-size:27px;font-weight:900;color:#1e2530;line-height:1;letter-spacing:.5px;font-family:inherit}'
   +'#hs .hld{width:66px;height:6px;border-radius:999px;background:#e9e3d6;overflow:hidden}'
   +'#hs .hld i{display:block;height:100%;width:42%;border-radius:999px;background:#e3f551;animation:hsl 1.15s ease-in-out infinite}'
   +'@keyframes hsl{0%{transform:translateX(-105%)}100%{transform:translateX(255%)}}'
   +'@media(prefers-reduced-motion:reduce){#hs .hld i{animation:none;width:100%}}';
  var MARK='<svg class="hlogo" viewBox="0 0 192 192" aria-hidden="true">'
   +'<circle cx="96" cy="96" r="74" fill="#1e2530"/>'
   +'<path d="M34 128c18-12 110-12 128 0" fill="none" stroke="#e3f551" stroke-width="8" opacity=".9"/>'
   +'<path d="M44 106c16-10 88-10 104 0" fill="none" stroke="#e3f551" stroke-width="8" opacity=".55"/>'
   +'<path d="M56 84c14-8 66-8 80 0" fill="none" stroke="#e3f551" stroke-width="8" opacity=".3"/>'
   +'<path d="M96 26l7.6 16.4 18 2-13.6 12 4 17.6L96 64.4 80 74l4-17.6-13.6-12 18-2z" fill="#e3f551"/>'
   +'</svg>';
  var e=d.createElement('div');e.id='hs';
  e.innerHTML='<style>'+CSS+'</style><div class="hin">'+MARK+'<div class="hwm">هتاف</div><div class="hld"><i></i></div></div>';
  (d.body||d.documentElement).appendChild(e);
  var t0=Date.now(),seen=0,done=0;
  function hide(){if(done)return;done=1;e.className='o';setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e)},260)}
  function ready(){try{return typeof D!=='undefined'&&!!D&&!!d.querySelector('#list>*')}catch(x){return false}}
  var iv=setInterval(function(){
    var now=Date.now();
    if(ready()){if(!seen)seen=now}else{seen=0}
    if((seen&&now-seen>=260&&now-t0>=1000)||now-t0>=4000){clearInterval(iv);hide()}
  },40);
})();
