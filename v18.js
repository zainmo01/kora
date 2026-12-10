/* هتاف v18: القنوات الناقلة + متابعة الماتش لحظة بلحظة.
   المصدر: 365Scores (بيانات عامة، قوائم القنوات لمصر/الشرق الأوسط).
   الملف ده بيتحمّل بعد السكريبت الأساسي وبيزود نفسه من غير ما يلمس كود الموقع. */
(function(){
var CSS = '/* ===== v17: القنوات الناقلة والمتابعة لحظة بلحظة ===== */\n.bc{background:var(--card);border:1px solid var(--line);margin-bottom:16px}\n.bc-h{font-size:11.5px;font-weight:700;color:var(--mut);padding:12px 14px 10px;border-bottom:1px solid var(--line)}\n.bc-r{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--line)}\n.bc-r:last-of-type{border-bottom:0}\n.bc-n{flex:1;font-weight:700;font-size:14px;min-width:0;overflow-wrap:anywhere}\n.bc-w{flex:0 0 auto;background:var(--g);color:#fff;font-weight:800;font-size:12.5px;padding:8px 18px;display:inline-block}\n.bc-src{padding:8px 14px 11px;font-size:10.5px;color:var(--mut)}\n.lv{background:var(--card);border:1px solid var(--line);margin-bottom:16px}\n.lv-h{display:flex;align-items:center;gap:8px;padding:11px 14px;border-bottom:1px solid var(--line);font-weight:800;font-size:13px}\n.lv-h i{width:7px;height:7px;background:var(--g);display:block;flex:0 0 auto}\n.lv-h .mn2{margin-right:auto;color:var(--g)}\n.lv-e{display:flex;align-items:center;gap:10px;padding:9px 14px;border-bottom:1px solid var(--line);font-size:13.5px}\n.lv-e:last-child{border-bottom:0}\n.lv-e .m2{flex:0 0 40px;color:var(--mut);font-weight:700;font-size:12px;text-align:center}\n.lv-e .i2{flex:0 0 18px;display:grid;place-items:center}\n.lv-e .w2{min-width:0;flex:1;font-weight:600}\n.lv-e .w2 small{display:block;color:var(--mut);font-size:11.5px;font-weight:400}\n.lv-e.away{flex-direction:row-reverse;text-align:left}\n.lv-e.away .w2{text-align:left}\n.cd{display:inline-block;width:9px;height:13px;background:var(--y)}\n.cd.r{background:#c0392b}\n.sb{color:var(--mut);font-weight:700;font-size:13px}\n.bl{display:inline-block;width:9px;height:9px;background:var(--g);border-radius:50%}\n.bl.o{background:none;border:1.5px solid var(--g)}\n.vr{font-size:9.5px;font-weight:800;color:var(--mut);letter-spacing:.3px}\n.lv-empty{padding:14px;color:var(--mut);font-size:12.5px}\n';
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
/* ===== v17: القنوات الناقلة + متابعة الماتش لحظة بلحظة =====
   المصدر: 365Scores (بيانات عامة، قوائم القنوات لمصر/الشرق الأوسط). بنعرض قناة
   بس لما المصدر بيقولها للماتش؛ لو مفيش بيانات بنسيب المكان فاضي. */
var SS_WATCH=[
  [/^bein/i,'https://connect.bein.com/'],
  [/shahid|شاهد/i,'https://shahid.mbc.net/ar'],
  [/^mbc action/i,'https://shahid.mbc.net/ar/mbcchannels'],
  [/starzplay/i,'https://starzplay.com/ar'],
  [/shasha|شاشا/i,'https://shasha.com/'],
  [/thmanyah|ثمانية/i,'https://open.thmanyah.com/'],
  [/^tod$/i,'https://www.tod.tv/'],
  [/^stc ?tv/i,'https://www.stc.tv/']
];
function ssWatch(n){for(var i=0;i<SS_WATCH.length;i++){if(SS_WATCH[i][0].test(n||''))return SS_WATCH[i][1]}return ''}
var L365={},L365AT={};
function ssKind(t){
  t=String(t||'').toLowerCase();
  if(t.indexOf('disallow')>=0||t.indexOf('var')>=0)return 'var';
  if(t.indexOf('own goal')>=0)return 'og';
  if(t.indexOf('penalty')>=0)return (t.indexOf('miss')>=0||t.indexOf('saved')>=0)?'penmiss':'pen';
  if(t.indexOf('goal')>=0)return 'goal';
  if(t.indexOf('second yellow')>=0||t.indexOf('red')>=0)return 'red';
  if(t.indexOf('yellow')>=0)return 'yellow';
  if(t.indexOf('substitution')>=0)return 'sub';
  return 'other';
}
function ssParse(js){
  var g=js&&js.game;if(!g)return null;
  var h=g.homeCompetitor||{},a=g.awayCompetitor||{},sg=g.statusGroup||2;
  var st=sg>=4?'post':(sg===3?'in':'pre');
  var mem={};
  (g.members||[]).forEach(function(m){if(!m)return;var nm=m.name||m.shortName||'';if(m.id!=null)mem[m.id]=nm;if(m.athleteId!=null)mem[m.athleteId]=nm});
  var evs=[];
  (g.events||[]).forEach(function(e){
    var t=(e.eventType&&e.eventType.name)||'',k=ssKind(t);
    if(k==='other')return;
    evs.push({min:e.gameTimeDisplay||'',type:k,name:mem[e.playerId]||'',
      side:(e.competitorId===h.id?'home':'away'),raw:t});
  });
  return {st:st,hs:h.score,as:a.score,min:g.gameTimeDisplay||'',stx:g.statusText||'',evs:evs};
}
function ssLoad(id,cb){
  fetch('https://webws.365scores.com/web/game/?gameId='+id+'&langId=1&timezoneName=Africa/Cairo&userCountryId=131')
    .then(function(r){return r.ok?r.json():null}).catch(function(){return null})
    .then(function(js){var o=ssParse(js);if(o){L365[id]=o;L365AT[id]=Date.now()}if(cb)cb(o)});
}
function ssFresh(id){return Date.now()-(L365AT[id]||0)<180000}
/* the live feed only wins while it is both recent and newer than the data.json in hand,
   so a cached snapshot can never drag a match back to a state the newer data already left */
function ssWins(id){
  if(!ssFresh(id))return false;
  var at=L365AT[id]||0,g=0;
  try{g=D&&D.generated_at?Date.parse(D.generated_at):0}catch(e){g=0}
  return !g||at>g}
function applyLive365(){
  if(!D||!D.leagues)return false;var ch=false;
  for(var k in D.leagues){var ms=(D.leagues[k]||{}).matches||[];
    for(var i=0;i<ms.length;i++){var m=ms[i],o=m.ss&&L365[m.ss];if(!o)continue;
      if(o.st!=='post'&&!ssWins(m.ss))continue;   /* a cached live snapshot must not outvote fresher data.json */
      var hs=o.st==='pre'?null:o.hs,as=o.st==='pre'?null:o.as;
      var dt=o.st==='in'?(o.min||o.stx||''):(o.st==='post'?'FT':(m.detail||''));
      if(m.status!==o.st||m.home_score!==hs||m.away_score!==as||(o.st==='in'&&m.detail!==dt)){m.status=o.st;m.home_score=hs;m.away_score=as;m.detail=dt;ch=true}}}
  return ch;
}
var SS_ICON={
  goal:'<i class="bl"></i>',pen:'<i class="bl"></i>',og:'<i class="bl o"></i>',
  yellow:'<i class="cd"></i>',red:'<i class="cd r"></i>',
  var:'<span class="vr">VAR</span>',
  sub:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14l-3.5-3.5"/><path d="M20 16H6l3.5 3.5"/></svg>',
  other:'<span class="sb">·</span>'
};
var SS_NOTE={pen:'ركلة جزاء',og:'هدف عكسي',var:'هدف ملغي',penmiss:'ركلة جزاء مهدرة',sub:'تبديل'};
function ssEvs(o){
  return (o.evs||[]).map(function(ev){
    var ic=SS_ICON[ev.type]||SS_ICON.other;
    var note=SS_NOTE[ev.type]||'';
    var main=ev.name||note;
    return '<div class="lv-e '+(ev.side==='away'?'away':'home')+'"><div class="m2 n">'+esc(ev.min)+'</div><div class="i2">'+ic+'</div><div class="w2">'+esc(main)+(ev.name&&note?'<small>'+note+'</small>':'')+'</div></div>';
  }).join('');
}
function ssBlocks(m,o){
  var h='',tv=m.tv||[];
  if(tv.length){
    h+='<div class="bc"><div class="bc-h">القنوات الناقلة</div>';
    tv.forEach(function(n){
      var u=ssWatch(n);
      h+='<div class="bc-r"><span class="bc-n">'+esc(n)+'</span>'+(u?'<a class="bc-w" href="'+u+'" target="_blank" rel="noopener noreferrer">شاهد</a>':'')+'</div>';
    });
    h+='<div class="bc-src">القنوات من 365Scores</div></div>';
  }
  if(o&&o.st==='in'){
    h+='<div class="lv"><div class="lv-h"><i></i>مباشر<span class="mn2 n">'+esc(o.min||o.stx||'')+'</span></div>'+(ssEvs(o)||'<div class="lv-empty">لسه مفيش أحداث في الماتش.</div>')+'</div>';
  }else if(o&&o.st==='post'&&!(m.events||[]).length&&(o.evs||[]).length){
    h+='<div class="lv"><div class="lv-h">أحداث الماتش<span class="mn2">انتهت</span></div>'+ssEvs(o)+'</div>';
  }
  return h;
}
function ssPoll(){
  if(document.hidden||!D)return;
  var now=Date.now(),ids=[],seen={},pri={};
  for(var k in (D.leagues||{})){
    var ms=(D.leagues[k]||{}).matches||[];
    for(var i=0;i<ms.length;i++){
      var m=ms[i];if(!m.ss||seen[m.ss])continue;
      var o=L365[m.ss],t=new Date(m.date).getTime();
      var near=now>t-20*60000&&now<t+36*3600000;
      if((o&&o.st==='in')||m.status==='in'||(!o&&near)||(o&&o.st!=='post'&&near)){
        seen[m.ss]=1;ids.push(m.ss);
        /* live first, then the matches closest to kick-off, so a live one is never
           pushed out of the per-poll cap by a batch of older fixtures */
        pri[m.ss]=((o&&o.st==='in')||m.status==='in')?0:(Math.abs(now-t)<3*3600000?1:2)}
    }
  }
  if(!ids.length)return;
  ids.sort(function(a,b){return (pri[a]||0)-(pri[b]||0)});
  ids=ids.slice(0,12);
  var left=ids.length;
  ids.forEach(function(id){
    ssLoad(id,function(){
      if(--left>0)return;
      if(applyLive365()){render();titleBadge()}
      if(CURM&&CURM.ss&&L365[CURM.ss])drawMatch();
    });
  });
}

/* ---- wrappers: تنفيذ الكود الأصلي ثم إضافة البلوكات ---- */
var _openMatch=window.openMatch;
window.openMatch=function(mid){
  var r=_openMatch.apply(this,arguments);
  try{
    var m=findMatch(mid);
    if(m&&m.ss&&(!L365[m.ss]||(m.status!=='post'&&Date.now()-(L365AT[m.ss]||0)>40000)))
      ssLoad(m.ss,function(){if(CURM&&CURM.mid===m.mid)drawMatch()});
  }catch(e){}
  return r;
};
var _drawMatch=window.drawMatch;
window.drawMatch=function(){
  var m=null,o=null;
  try{applyLive365();if(window.syncCURM)syncCURM();m=CURM;o=m&&m.ss&&L365[m.ss];
    if(o&&o.st!=='post'&&!ssWins(m.ss))o=null;   /* same rule as the list: an old snapshot never paints the card */
    if(o&&o.st!=='pre'){m.status=o.st;m.home_score=o.hs;m.away_score=o.as;if(o.st==='in')m.detail=o.min||o.stx||m.detail}
  }catch(e){}
  var r=_drawMatch.apply(this,arguments);
  try{
    var body=document.getElementById('sm-body');
    var chips=body&&body.querySelector('.chips');
    var html=ssBlocks(m,o);
    if(chips&&html)chips.insertAdjacentHTML('afterend',html);
  }catch(e){}
  return r;
};
var POLL_AT=0;
window.HF_LIVE365={apply:function(){return applyLive365()},
  poll:function(){if(Date.now()-POLL_AT<30000)return;POLL_AT=Date.now();ssPoll()}};
setTimeout(ssPoll,3500);setInterval(function(){POLL_AT=Date.now();ssPoll()},60000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(ssPoll,400)});
})();
