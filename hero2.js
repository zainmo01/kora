/* home hero: slides through live matches, latest results and next matches, one every 3s. Pauses on touch/hover. */
(function(){
var orig=window.heroCard;if(typeof orig!=='function'||window.__hero2)return;window.__hero2=1;
var RM=false;try{RM=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
var css=document.createElement('style');
css.textContent='#hero .hc{overflow:hidden;position:relative;margin-bottom:12px}#hero .hk{display:flex;direction:ltr;will-change:transform}#hero .hs{flex:0 0 100%;min-width:0;direction:rtl}#hero .hs .hero{margin-bottom:0}#hero .hd{position:absolute;left:0;right:0;bottom:19px;display:flex;justify-content:center;gap:4px;direction:ltr;pointer-events:none}#hero .hd i{display:block;width:12px;height:3px;background:#fff;opacity:.35}#hero .hd i.on{opacity:1}';
document.head.appendChild(css);
var idx=0,n=0,paused=false,timer=null,busy=false,sig='';
function key(m){return m.mid||(m.lg+'_'+m.date+'_'+m.home)}
function pick(ms){
 var now=Date.now(),live=ms.filter(function(x){return x.status==='in'});
 var post=ms.filter(function(x){return x.status==='post'&&x.home_score!=null}).sort(function(a,b){return new Date(b.date)-new Date(a.date)}).slice(0,4);
 var pre=ms.filter(function(x){return x.status==='pre'&&new Date(x.date)>=now-9e5}).sort(function(a,b){return new Date(a.date)-new Date(b.date)}).slice(0,4);
 return live.concat(pre.slice(0,1),post,pre.slice(1)).slice(0,10)}
function slidesFor(list){
 if(list&&list.length>=2)return pick(list);
 /* single-match call (home.js favourite hero): keep it first, fill the rest from the full set */
 var base=[];try{if(typeof all==='function')base=all()}catch(e){}
 if(!base.length)return list||[];
 var first=(list||[]).slice(0,1);
 var rest=pick(base).filter(function(m){return !first.some(function(y){return key(y)===key(m)})});
 return first.concat(rest).slice(0,10)}
function slideHtml(m){var el=document.getElementById('hero');orig([m]);var h=el.innerHTML;
 if(window.KSTAGE){var st=KSTAGE(m);if(st)h=h.replace(/(<div class="hlg">.*?)(<\/div>)/,'$1 · '+st+'$2')}
 return h}
window.heroCard=function(list){
 var el=document.getElementById('hero');if(!el)return orig(list);
 var L=slidesFor(list);
 if(!L||L.length<2){sig='';n=0;return orig(list||[])}
 var html=L.map(slideHtml),s=html.join('~');
 if(s===sig&&el.querySelector('.hk'))return;
 var keep=(sig&&el.querySelector('.hk'))?Math.min(idx,L.length-1):0;sig=s;n=L.length;idx=keep;
 el.innerHTML='<div class="hc"><div class="hk">'+html.map(function(h){return '<div class="hs">'+h+'</div>'}).join('')+'<div class="hs">'+html[0]+'</div></div><div class="hd">'+L.map(function(_,i){return '<i'+(i===idx?' class="on"':'')+'></i>'}).join('')+'</div></div>';
 el.querySelector('.hk').style.transform='translateX(-'+idx*100+'%)';
 start()};
function dots(){var d=document.querySelectorAll('#hero .hd i');for(var i=0;i<d.length;i++)d[i].className=(i===(idx%n))?'on':''}
function go(to,anim){var k=document.querySelector('#hero .hk');if(!k)return;
 var from=-idx*100;idx=to;dots2(to);
 if(!anim||RM){k.style.transform='translateX(-'+to*100+'%)';return}
 busy=true;var a=k.animate([{transform:'translateX('+from+'%)'},{transform:'translateX(-'+to*100+'%)'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'});
 k.style.transform='translateX(-'+to*100+'%)';
 a.onfinish=a.oncancel=function(){busy=false;if(idx>=n){idx=0;k.style.transform='translateX(0)';dots()}}}
function dots2(i){var d=document.querySelectorAll('#hero .hd i');for(var j=0;j<d.length;j++)d[j].className=(j===(i%n))?'on':''}
function step(){if(paused||busy||document.hidden||!n)return;var k=document.querySelector('#hero .hk');if(!k)return;
 var h=document.getElementById('hero');if(!h.offsetParent)return;go(idx+1,true)}
function start(){if(timer||RM)return;timer=setInterval(step,3000)}
document.addEventListener('touchstart',function(e){if(e.target.closest&&e.target.closest('#hero')){paused=true;tx=e.touches[0].clientX}},{passive:true});
var tx=0;
document.addEventListener('touchend',function(e){if(!paused)return;var t=e.changedTouches[0];var dx=t.clientX-tx;
 if(Math.abs(dx)>45&&n){var to=dx<0?(idx+1)%n:(idx-1+n)%n;go(to,true);idx=to}
 setTimeout(function(){paused=false},2500)},{passive:true});
document.addEventListener('mouseover',function(e){if(e.target.closest&&e.target.closest('#hero'))paused=true},true);
document.addEventListener('mouseout',function(e){if(e.target.closest&&e.target.closest('#hero'))paused=false},true);
try{if(typeof matches==='function'&&document.getElementById('hero')&&typeof D!=='undefined'&&D)matches()}catch(e){}
})();
