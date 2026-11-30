/* هتاف: lineups, events and subs for matches without ESPN data (Egyptian league), from 365Scores game id. Refreshes while live. */
(function(){
if(typeof drawMatch!=='function'||window.__mx)return;window.__mx=1;
var C={},tab='ev',timer=null;
var s=document.createElement('style');s.textContent='.mx-t{margin-top:12px}';document.head.appendChild(s);
function need(m){return m&&m.ss&&!(m.eid&&typeof ESPN_SLUG!=='undefined'&&ESPN_SLUG[m.lg])}
function url(id){return 'https://webws.365scores.com/web/game/?appTypeId=5&langId=1&timezoneName=Africa/Cairo&userCountryId=21&gameId='+id}
function load(m){
 var e=C[m.ss]||(C[m.ss]={});e.t=Date.now();if(!e.g)e.state='load';
 fetch(url(m.ss)).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){e.g=j.game;e.state='ok'}).catch(function(){if(!e.g)e.state='err'}).then(function(){if(CURM&&CURM.ss===m.ss)drawMatch()})}
function nm(g,id){var l=g.members||[];for(var i=0;i<l.length;i++)if(l[i].id===id)return l[i];return null}
function pname(g,id){var p=nm(g,id);return p?(p.shortName||p.name):''}
function icon(t,sub){if(t===1)return sub===3?'⚽ (ع)':'⚽';if(t===2)return '🟨';if(t===3||t===4)return '🟥';if(t===1000)return '🔄';return ''}
function evs(m,g){
 var hid=g.homeCompetitor&&g.homeCompetitor.id;
 var L=(g.events||[]).filter(function(x){var t=x.eventType.id;return t===1||t===2||t===3||t===4||t===1000});
 if(!L.length)return '<div class="empty">'+(m.status==='pre'?'الأحداث هتظهر مع بداية الماتش':'مفيش أحداث مسجلة للماتش ده')+'</div>';
 L.sort(function(a,b){return (a.gameTime+(a.addedTime||0)/100)-(b.gameTime+(b.addedTime||0)/100)});
 return '<div class="card">'+L.map(function(x){
  var t=x.eventType.id,side=x.competitorId===hid?'home':'away';
  var p=pname(g,x.playerId),o=(x.extraPlayers||[])[0],op=o?pname(g,o):'',sub='';
  if(t===1000){sub=op?'خرج: '+op:''}
  else if(t===1){sub=op?'صناعة: '+op:(x.eventType.subTypeId===3?'هدف عكسي':'')}
  var mn=x.gameTimeDisplay||'';
  return '<div class="ev'+(side==='away'?' away':'')+'"><div class="mn n">'+esc(mn)+'</div><div class="ic">'+icon(t,x.eventType.subTypeId)+'</div><div class="who"><b>'+bdi(p)+'</b>'+(sub?'<small>'+bdi(sub)+'</small>':'')+'</div></div>'}).join('')+'</div>'}
function row(g,mb){var p=nm(g,mb.id)||{};var pos=(mb.position&&(mb.position.shortName||mb.position.name))||'';
 return '<div class="lurow"><span class="jn n">'+esc(p.jerseyNumber||'')+'</span><span class="ln">'+bdi(p.shortName||p.name||'')+'</span><span class="lp">'+esc(({Goalkeeper:'حارس',Defender:'مدافع',Midfielder:'وسط',Attacker:'مهاجم',Forward:'مهاجم'})[pos]||pos)+'</span></div>'}
function lines(m,g){
 var sides=[['homeCompetitor',m.home],['awayCompetitor',m.away]].map(function(a){var c=g[a[0]],L=c&&c.lineups;return {c:c,L:L,n:a[1]}}).filter(function(x){return x.L&&x.L.members&&x.L.members.length});
 if(!sides.length)return '<div class="empty">التشكيل لسه مانزلش. بيتوفر قبل الماتش بساعة تقريباً.</div>';
 return '<div class="lineups">'+sides.map(function(x){
  var st=x.L.members.filter(function(a){return a.status===1}),sb=x.L.members.filter(function(a){return a.status===2});
  return '<div class="lu"><div class="luh">'+crest(x.n)+'<div><b>'+esc(x.n)+'</b><small>خطة <span class="n">'+esc(x.L.formation||'—')+'</span></small></div></div><div class="lus">'+st.map(function(a){return row(g,a)}).join('')+'</div>'+(sb.length?'<div class="lub">بدلاء</div><div class="lus">'+sb.map(function(a){return row(g,a)}).join('')+'</div>':'')+'</div>'}).join('')+'</div>'}
var _d=window.drawMatch;
window.drawMatch=function(){
 _d.apply(this,arguments);
 var m=CURM;if(!need(m))return;
 var body=document.getElementById('sm-body');if(!body)return;
 body.querySelectorAll('.note').forEach(function(n){if(/الدوري المصري لسه/.test(n.textContent))n.remove()});
 var e=C[m.ss];if(!e){load(m);e=C[m.ss]}
 var has=e.g&&((e.g.homeCompetitor.lineups&&e.g.homeCompetitor.lineups.members)||[]).length;
 if(!has&&e.g&&m.status!=='post'&&Date.now()-e.t>60000)load(m);
 if(e.g&&e.g.hasLineups===false&&m.status==='post')return;
 if(e.g&&!has)return;
 var h='<div class="sect mx-t">التشكيل</div>';
 if(!e.g)h+=e.state==='err'?'<div class="empty">مش قادر أجيب التشكيل دلوقتي</div>':'<div class="empty">بنحمّل التشكيل…</div>';
 else h+=lines(m,e.g);
 body.insertAdjacentHTML('beforeend',h)};
})();
