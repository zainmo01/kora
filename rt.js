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
/* pass26: live strip on every tab, fixed-height slot so nothing jumps */
(function(){
 var box=document.createElement('div');box.id='lvs';box.className='wrap lvs';
 var main=document.querySelector('.wrap main');var wrap=main&&main.parentNode;
 if(!wrap||!wrap.parentNode)return;
 wrap.parentNode.insertBefore(box,wrap);
 var last='';
 function live(){var out=[];try{(LK||[]).forEach(function(k){((D.leagues[k]||{}).matches||[]).forEach(function(m){if(m.status==='in')out.push({k:k,m:m})})})}catch(e){}return out}
 function draw(){
  if(typeof D==='undefined'||!D||!D.leagues)return;
  var a=live(),sig=a.map(function(x){return x.k+x.m.date+x.m.home+x.m.home_score+x.m.away_score+(x.m.detail||'')}).join('|');
  if(sig===last)return;last=sig;
  if(!a.length){box.innerHTML='<div class="lvn"><i></i>مفيش ماتشات لايف دلوقتي</div>';return}
  box.innerHTML='<div class="lvr">'+a.map(function(x){var m=x.m,mid=x.k+'_'+m.date+'_'+m.home;
   return '<button class="lvc" data-lv="'+esc(mid)+'"><span class="lvt">'+crest(m.home)+'<b>'+esc(m.home_ar)+'</b></span><span class="lvs2"><span class="lvsc"><em>'+m.home_score+'</em><i>:</i><em>'+m.away_score+'</em></span><u>'+esc(liveLabel(m))+'</u></span><span class="lvt">'+crest(m.away)+'<b>'+esc(m.away_ar)+'</b></span></button>'}).join('')+'</div>';
 }
 box.addEventListener('click',function(e){var b=e.target.closest('[data-lv]');if(b&&window.openMatch)openMatch(b.getAttribute('data-lv'))});
 draw();setInterval(draw,1500);
})();
