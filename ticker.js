/* هتاف: شريط متحرك في الرئيسية — لف مستمر بلا نهاية، ويرجع لوحده لو الصفحة اتعملها تحديث */
(function(){
if(window.__ktick)return;window.__ktick=1;
var host=document.getElementById('v-matches');if(!host)return;
var css=document.createElement('style');
css.textContent='#tk{overflow:hidden;background:var(--g);color:#fff;height:26px;margin:0 0 8px;display:flex;align-items:center;direction:ltr}'
+'#tk .r{display:flex;white-space:nowrap;will-change:transform;flex:0 0 auto;direction:ltr}'
+'#tk .r>*{direction:rtl;unicode-bidi:isolate}'
+'#tk b{padding:0 10px;font-size:12px;font-weight:800;opacity:.72}'
+'#tk span{padding:0 10px;font-size:12.5px;font-weight:700}'
+'#tk i{font-style:normal;opacity:.45;font-size:9px}'
+'#tk .tr{display:inline-flex;direction:rtl;gap:6px;align-items:center;padding:0 10px;font-size:12.5px;font-weight:700}#tk .tr em{font-style:normal;font-weight:800}#tk .tr u{text-decoration:none;opacity:.6}'
+'#tk#tk{height:auto!important;min-height:38px!important;padding:10px 8px 6px!important;box-sizing:border-box!important}'
+'#tk#tk .r{align-items:center;overflow:visible!important}'
+'#tk#tk b,#tk#tk span,#tk#tk i,#tk#tk .tr{line-height:1.5}'
;
document.head.appendChild(css);
var box=document.createElement('div');box.id='tk';box.innerHTML='<div class="r"></div>';
var rail=box.firstChild,last='',X=0,W=0,SPEED=1.6;
function place(){if(!document.body.contains(box)){var h=document.getElementById('v-matches');if(h){h.insertBefore(box,h.firstChild);W=0}}}
place();
function esc(s){return String(s==null?'':s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function hm(t){try{return new Intl.DateTimeFormat('ar-EG-u-nu-latn',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(t))}catch(e){return ''}}
function items(){
 var DD=(typeof D!=='undefined')?D:null;if(!DD||!DD.leagues)return null;
 var out=[],L=DD.leagues,now=Date.now(),all=[];
 var sc=(L.egy&&L.egy.scorers)||[];
 sc=sc.filter(function(s){return s&&s.g>0}).sort(function(a,b){return b.g-a.g}).slice(0,8);
 if(sc.length){out.push('h|هدافين مصر');sc.forEach(function(s){var nm=(typeof pn==='function')?pn(s.n):s.n;out.push('i|'+nm+' '+s.g)})}
 for(var k in L){(L[k].matches||[]).forEach(function(m){all.push({m:m,t:new Date(m.date).getTime()})})}
 var res=all.filter(function(x){return x.m.status==='post'&&x.m.home_score!=null}).sort(function(a,b){return b.t-a.t}).slice(0,8);
 if(res.length){out.push('h|آخر النتائج');res.forEach(function(x){out.push('r|'+x.m.home_ar+'|'+x.m.home_score+'|'+x.m.away_score+'|'+x.m.away_ar)})}
 var up=all.filter(function(x){return x.m.status==='pre'&&x.t>now-6e5}).sort(function(a,b){return a.t-b.t}).slice(0,8);
 if(up.length){out.push('h|بعد كده');up.forEach(function(x){out.push('i|'+x.m.home_ar+' × '+x.m.away_ar+' '+hm(x.t))})}
 return out.length>2?out:null;
}
function render(){
 var it=items();if(!it)return;
 var sig=it.join('|');if(sig===last)return;last=sig;
 var html=it.map(function(x){var p=x.indexOf('|'),t=x.slice(0,p),v=x.slice(p+1);if(t==='r'){var q=v.split('|');return '<span class="tr"><bdi>'+esc(q[0])+'</bdi><em dir="ltr">'+esc(q[1])+'</em><u>-</u><em dir="ltr">'+esc(q[2])+'</em><bdi>'+esc(q[3])+'</bdi></span><i>•</i>'}return t==='h'?'<b>'+esc(v)+'</b>':'<span>'+esc(v)+'</span><i>•</i>'}).join('');
 rail.innerHTML=html+html;W=0;X=0;
}
function vis(){box.style.display='flex'}
function measure(){var w=rail.scrollWidth/2;if(w>0)W=w}
function loop(){
 place();
 if(W<=0){measure()}
 if(W>0){X-=SPEED;if(X<=-W)X+=W;rail.style.transform='translateX('+X+'px)'}
 requestAnimationFrame(loop);
}
render();vis();
try{new MutationObserver(function(){place()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
window.addEventListener('resize',function(){W=0});
setInterval(function(){place();render();vis();if(W<=0)measure()},1000);
requestAnimationFrame(loop);
})();
