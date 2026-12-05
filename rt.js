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
  if(inMatch())keep(function(){drawMatch()});
  else if(!openScr())keep(function(){render()})}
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
   if(got&&applyLive()){
    try{if(typeof CURM!=='undefined'&&CURM&&document.querySelector('.screen.on'))drawMatch();else if(!document.querySelector('.screen.on'))render();titleBadge()}catch(e){}
   }
  }).then(function(){busy=false},function(){busy=false});
 }
 setInterval(tick,FAST);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(tick,300)});
})();
