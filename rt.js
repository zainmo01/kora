/* هتاف: تحديث حي. صفحة الماتش والقوايم والترتيب بيتحدثوا لوحدهم من غير ريفريش */
(function(){
 function sig(){try{return JSON.stringify(D&&D.leagues||{})}catch(e){return ''}}
 function openScr(){return document.querySelector('.screen.on')}
 function inMatch(){try{return !!CURM}catch(e){return false}}
 function upd(){try{var g=D&&D.generated_at;var e=document.getElementById('upd');if(e&&g)e.textContent='آخر تحديث: '+hm(g)+' '+full(g)}catch(e){}}
 function keep(fn){var sc=document.scrollingElement||document.documentElement,y=sc?sc.scrollTop:0;
  try{fn()}catch(e){}
  try{if(sc&&sc.scrollTop!==y)sc.scrollTop=y}catch(e){}}
 var last='';
 function sync(){if(typeof D==='undefined'||!D)return;var s=sig();if(s===last)return;last=s;upd();
  try{if(window.HF_LIVE365){window.HF_LIVE365.apply();window.HF_LIVE365.poll()}}catch(e){}
  keep(function(){render();if(inMatch()&&typeof drawMatch==='function')drawMatch()})}
 var L0=window.load;
 if(L0)window.load=function(f){var p=L0.apply(this,arguments);if(p&&p.then)p.then(sync,function(){});return p};
 var S0=window.liveSync;
 if(S0)window.liveSync=function(){var r=S0.apply(this,arguments);if(r&&r.then)r.then(function(){setTimeout(sync,150)},function(){});else setTimeout(sync,150);return r};
 last=sig();
 setInterval(function(){if(document.hidden||typeof D==='undefined'||!D)return;
  if(typeof liveSync==='function'){try{liveSync()}catch(e){}}
  sync()},45000);
})();

/* pass23: fast score refresh, only while a match is in play */
(function(){
 var busy=false,FAST=15000;
 function inLeagues(){var s={};try{for(var k in D.leagues){if(!ESPN_SLUG[k])continue;var ms=(D.leagues[k]||{}).matches||[];for(var i=0;i<ms.length;i++){if(ms[i].status==='in'){s[k]=1;break}}}}catch(e){}return Object.keys(s)}
 function tick(){
  if(document.hidden||busy||typeof D==='undefined'||!D||typeof LIVE==='undefined'||typeof applyLive!=='function')return;
  var ks=inLeagues();if(!ks.length)return;
  busy=true;
  var now=new Date(),days=[ymd(now)];if(now.getUTCHours()<5)days.push(ymd(new Date(now.getTime()-864e5)));
  var jobs=[];ks.forEach(function(k){days.forEach(function(dy){jobs.push([k,dy])})});
  Promise.all(jobs.map(function(j){
   return fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/'+ESPN_SLUG[j[0]]+'/scoreboard?dates='+j[1]+'&limit=100')
    .then(function(r){return r.ok?r.json():null}).catch(function(){return null})
  })).then(function(all){
   var got=false;
   all.forEach(function(d){if(!d)return;(d.events||[]).forEach(function(ev){
    var comp=(ev.competitions||[])[0]||{},cs=comp.competitors||[];
    var h=cs.filter(function(c){return c.homeAway==='home'})[0],a=cs.filter(function(c){return c.homeAway==='away'})[0];
    if(!h||!a)return;var ty=(ev.status&&ev.status.type)||{},st=ty.state||'pre';
    LIVE[ev.id]={st:st==='in'||st==='post'?st:'pre',hs:st==='pre'?null:(parseInt(h.score,10)||0),as:st==='pre'?null:(parseInt(a.score,10)||0),dt:ty.shortDetail||''};got=true})});
   if(got)LIVE_AT=Date.now();
   if(got&&applyLive()){
    try{if(typeof CURM!=='undefined'&&CURM&&document.querySelector('.screen.on'))drawMatch();else if(!document.querySelector('.screen.on'))render();titleBadge()}catch(e){}
   }
  }).then(function(){busy=false},function(){busy=false});
 }
 setInterval(tick,FAST);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(tick,300)});
})();

/* pass25: goal moment. Lights a card for one beat when a live score really goes up. */
(function(){
 var prev=null,pend=[];
 function snap(){var o={};try{for(var k in D.leagues){var ms=(D.leagues[k]||{}).matches||[];for(var i=0;i<ms.length;i++){var m=ms[i];if(m.status==='in')o[k+'_'+m.date+'_'+m.home]=(m.home_score||0)+(m.away_score||0)}}}catch(e){}return o}
 function mark(el){if(!el||el.querySelector(':scope>.gtag'))return false;el.classList.add('goalfx');var t=document.createElement('span');t.className='gtag';t.textContent='جول';el.appendChild(t);
  setTimeout(function(){try{t.remove();el.classList.remove('goalfx')}catch(e){}},2600);return true}
 function show(mid){
  var done=false;
  document.querySelectorAll('.m[data-m="'+mid+'"],.hero[data-m="'+mid+'"]').forEach(function(e){if(e.offsetParent!==null&&mark(e))done=true});
  try{if(typeof CURM!=='undefined'&&CURM&&CURM.mid===mid){var s=document.querySelector('#sc-match .sc.n');if(s&&mark(s.closest('.hero')||s))done=true}}catch(e){}
  return done}
 function tick(){
  if(typeof D==='undefined'||!D||!D.leagues)return;
  var cur=snap();
  if(prev){for(var k in cur){if(prev[k]!==undefined&&cur[k]>prev[k])pend.push({mid:k,t:Date.now()})}}
  prev=cur;
  pend=pend.filter(function(p){if(show(p.mid))return false;return Date.now()-p.t<4000});
 }
 setInterval(tick,700);
})();
/* pass33: a re-render never moves the page. Keeps the top of the viewport still, even if heights change. */
(function(){
 var R=window.render;if(typeof R!=='function'||R.__keep)return;
 function anchor(){
  var sc=document.scrollingElement||document.documentElement,y=sc.scrollTop;
  var els=document.querySelectorAll('[data-m],[data-d],[data-t],[id]'),hd=document.querySelector('header'),top=(hd?hd.getBoundingClientRect().bottom:0);
  for(var i=0;i<els.length;i++){var e=els[i],r=e.getBoundingClientRect();if(r.height>0&&r.bottom>top+4&&r.top<window.innerHeight){return {y:y,k:e.getAttribute('data-m')?'[data-m="'+e.getAttribute('data-m')+'"]':e.getAttribute('data-t')?'[data-t="'+e.getAttribute('data-t')+'"]':e.id?'#'+e.id:null,t:r.top}}}
  return {y:y,k:null,t:0}}
 var UT=0;['touchstart','touchmove','wheel','keydown','mousedown'].forEach(function(n){window.addEventListener(n,function(){UT=Date.now()},{passive:true})});
 var W=function(){
  var a=anchor(),sc=document.scrollingElement||document.documentElement;
  var out=R.apply(this,arguments);
  try{
   var e=null;if(a.k){try{e=document.querySelector(a.k)}catch(x){}}
   if(e&&e.getBoundingClientRect().height>0){var d=e.getBoundingClientRect().top-a.t;if(Math.abs(d)>1)sc.scrollTop=sc.scrollTop+d}
   else if(Math.abs(sc.scrollTop-a.y)>1)sc.scrollTop=a.y;
  }catch(x){}
  var t1=Date.now();
  [90,300,700].forEach(function(ms){setTimeout(function(){try{
   if(UT>t1)return;
   var e2=null;if(a.k){try{e2=document.querySelector(a.k)}catch(x){}}
   if(e2&&e2.getBoundingClientRect().height>0){var d2=e2.getBoundingClientRect().top-a.t;if(Math.abs(d2)>1)sc.scrollTop=sc.scrollTop+d2}
   else if(Math.abs(sc.scrollTop-a.y)>1)sc.scrollTop=a.y}catch(x){}},ms)});
  return out};
 W.__keep=1;window.render=W;
})();
