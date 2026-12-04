/* هتاف: فرقي ولاعبيني. اختيارات المستخدم محفوظة في حسابه (Supabase fan_picks) وعلى الجهاز،
   والصفحة الرئيسية والأخبار بتترتب حواليهم. من غير اختيارات: الترتيب العادي + دعوة للاختيار. */
(function(){
var CFG=window.PRED_CFG||{};if(!CFG.url||!CFG.key)return;
if(window.__fan)return;window.__fan=1;
var tok=null,FAN={teams:[],players:[]},saveT=null,pickOpen=false;
/* ---------- auth (نفس جلسة التوقعات) ---------- */
function sess(){try{return JSON.parse(localStorage.getItem('kora_sb')||'null')}catch(e){return null}}
function setsess(t,r,ex){try{localStorage.setItem('kora_sb',JSON.stringify({t:t,r:r||'',e:Date.now()+(+ex||3600)*1000}))}catch(e){}}
/* جلسة مشتركة منسّقة: سكربت/تبويب واحد بس بيجدّد التوكن في المرة الواحدة (قفل في التخزين المحلي)،
   والتاني يستنى وياخد التوكن الجديد. أي فشل مؤقت في الشبكة مابيمسحش الجلسة —
   بس رفض السيرفر الصريح (4xx) لنفس التوكن المحفوظ هو اللي بينهيها. */
window.hfSharedRenew=window.hfSharedRenew||function(){
 var C=window.PRED_CFG||{};if(!C.url||!C.key)return Promise.resolve(null);
 function S(){try{return JSON.parse(localStorage.getItem('kora_sb')||'null')}catch(e){return null}}
 function W(t,r,ex){try{localStorage.setItem('kora_sb',JSON.stringify({t:t,r:r||'',e:Date.now()+(+ex||3600)*1000}))}catch(e){}}
 function LW(n){var lk=0;try{lk=+localStorage.getItem('kora_sb_lock')||0}catch(e){}
  if(lk&&Date.now()-lk<20000&&n<40)return new Promise(function(r){setTimeout(function(){r(LW(n+1))},400)});
  try{localStorage.setItem('kora_sb_lock',String(Date.now()))}catch(e){}
  return Promise.resolve()}
 var s=S();if(!s)return Promise.resolve(null);
 if(s.e>Date.now()+30000)return Promise.resolve(s.t);
 if(!s.r)return Promise.resolve(null);
 return LW(0).then(function(){
  var s2=S();if(!s2)return null;
  if(s2.e>Date.now()+30000)return s2.t;
  if(!s2.r)return null;
  var tried=s2.r;
  try{localStorage.setItem('kora_sb_lock',String(Date.now()))}catch(e){}
  return fetch(C.url+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:tried})})
   .then(function(r){if(!r.ok)return r.text().then(function(t){var err=new Error(t);err.status=r.status;throw err});return r.json()})
   .then(function(j){try{localStorage.removeItem('kora_sb_lock')}catch(e){}
    W(j.access_token,j.refresh_token||tried,j.expires_in);return j.access_token})
   .catch(function(e){try{localStorage.removeItem('kora_sb_lock')}catch(x){}
    var cur=S();
    if(cur&&cur.r===tried&&e&&e.status&&e.status<500)try{localStorage.removeItem('kora_sb')}catch(x){}
    return null})})}
function renew(){if(!window.hfSharedRenew)return Promise.resolve(false);return window.hfSharedRenew().then(function(t){tok=t;return !!tok})}
function me(){if(!tok)return null;
 try{var j=JSON.parse(decodeURIComponent(escape(atob(tok.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))));var md=j.user_metadata||{};
  return{id:j.sub,name:md.name||md.full_name||'',fav:md.fav_team||''}}catch(e){return null}}
function signIn(){location.href=CFG.url+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(location.origin+location.pathname)}
function api(path,opt){opt=opt||{};var h={apikey:CFG.key,'Content-Type':'application/json',Authorization:'Bearer '+(tok||CFG.key)};if(opt.prefer)h.Prefer=opt.prefer;
 return fetch(CFG.url+path,{method:opt.m||'GET',headers:h,body:opt.body?JSON.stringify(opt.body):undefined}).then(function(r){if(!r.ok)return r.text().then(function(t){throw new Error(t)});return r.status===204?null:r.json()})}
/* ---------- state ---------- */
function esc2(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mirror(){try{localStorage.setItem('kora_fan',JSON.stringify({players:FAN.players}))}catch(e){}}
function loadLocal(){try{var j=JSON.parse(localStorage.getItem('kora_fan')||'null');if(j&&Array.isArray(j.players))FAN.players=j.players}catch(e){}}
function teamsOf(){return (typeof FAV!=='undefined')?FAV.slice():[]}
function teamKey(ar){var DD=(typeof D!=='undefined')?D:null;if(!DD||!DD.teams)return null;
 if(DD.teams[ar])return ar;
 for(var k in DD.teams){if(DD.teams[k].ar===ar||DD.teams[k].en===ar)return k}return null}
function playerTeams(){var out=[],seen={};FAN.players.forEach(function(p){var k=teamKey(p.ta||p.t);if(k&&!seen[k]){seen[k]=1;out.push(k)}});return out}
window.FANX={teams:playerTeams,players:function(){return FAN.players.slice()},signedIn:function(){return !!me()}};
function push(){if(!me())return Promise.resolve(false);
 var u=me();
 return api('/rest/v1/fan_picks',{m:'POST',prefer:'resolution=merge-duplicates',body:{uid:u.id,teams:teamsOf(),players:FAN.players,updated_at:new Date().toISOString()}}).then(function(){return true}).catch(function(){return false})}
function queueSave(){mirror();if(saveT)clearTimeout(saveT);saveT=setTimeout(push,600)}
window.hfPushSync=function(){FAN.teams=teamsOf();queueSave();bar()};
function pull(){if(!me())return Promise.resolve();
 return api('/rest/v1/fan_picks?select=teams,players&uid=eq.'+me().id).then(function(r){
  if(r&&r.length){
   var row=r[0],ts=(row.teams||[]).filter(function(t){return teamKey(t)});
   if(ts.length||!teamsOf().length){
    try{if(typeof FAV!=='undefined'){FAV.length=0;ts.forEach(function(t){FAV.push(t)});localStorage.setItem('kora_fav',JSON.stringify(FAV))}}catch(e){}}
   if(Array.isArray(row.players))FAN.players=row.players;
   mirror();
  }else{
   var u=me(),seed=teamsOf();
   if(u.fav&&teamKey(u.fav)&&seed.indexOf(teamKey(u.fav))<0){seed.push(teamKey(u.fav));
    try{if(typeof FAV!=='undefined'){FAV.push(teamKey(u.fav));localStorage.setItem('kora_fav',JSON.stringify(FAV))}}catch(e){}}
   if(seed.length||FAN.players.length)push();
  }})}
/* ---------- picker data ---------- */
function allTeams(){var DD=D,out=[];
 Object.keys(DD.teams||{}).forEach(function(k){out.push({k:k,ar:DD.teams[k].ar||k})});
 out.sort(function(a,b){return a.ar.localeCompare(b.ar,'ar')});return out}
function allPlayers(){var DD=D,out=[],seen={};
 Object.keys(DD.leagues||{}).forEach(function(k){((DD.leagues[k]||{}).scorers||[]).forEach(function(r){
  if(!r.n||seen[r.n])return;seen[r.n]=1;out.push({n:r.n,ta:r.ta||r.t||'',g:r.g||0})})});
 out.sort(function(a,b){return b.g-a.g});return out}
function hasPlayer(n){return FAN.players.some(function(p){return p.n===n})}
function togglePlayer(n,ta){if(hasPlayer(n))FAN.players=FAN.players.filter(function(p){return p.n!==n});
 else FAN.players.push({n:n,ta:ta});queueSave();bar();if(typeof render==='function')render()}
function toggleTeam(k){if(typeof toggleFav==='function')toggleFav(k)}
/* ---------- UI ---------- */
var css=document.createElement('style');
css.textContent='#fanbar{background:var(--card);border:1px solid var(--line);margin:0 0 10px;padding:9px 12px;font-size:12.5px;display:flex;justify-content:space-between;align-items:center;gap:8px}'
+'#fanbar b{color:var(--g)}#fanbar .fb-e{border:1px solid var(--g);color:var(--g);background:none;padding:5px 12px;font-weight:700;font-size:12px;border-radius:0}'
+'#fanbar.inv{background:var(--g);color:#fff;border-color:var(--g)}#fanbar.inv b{color:#fff}#fanbar.inv .fb-e{background:#fff;color:var(--g);border-color:#fff}'
+'#fanbar .fb-s{display:block;font-size:11px;opacity:.75;margin-top:2px}'
+'#v-fan .fh{display:flex;align-items:center;justify-content:space-between;padding:12px;background:var(--g);color:#fff;font-weight:800}'
+'#v-fan .fh button{background:none;border:0;color:#fff;font-size:18px;font-weight:800}'
+'#v-fan .fs{padding:10px 12px}#v-fan .fs input{width:100%;height:38px;border:1px solid var(--line);border-radius:0;padding:0 10px;font:700 13px inherit;background:#fff;margin-bottom:8px}'
+'#v-fan h4{margin:10px 0 6px;font-size:13px;color:var(--mut)}'
+'#v-fan .ft{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 10px}'
+'#v-fan .ft button{padding:6px 11px;border:1px solid var(--line);font-size:12.5px;font-weight:700;color:var(--mut);background:var(--card);border-radius:0}'
+'#v-fan .ft button.on{background:var(--g);border-color:var(--g);color:#fff}'
+'#v-fan .pl{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-bottom:1px solid var(--line);font-size:13px}'
+'#v-fan .pl small{display:block;color:var(--mut);font-size:11px}'
+'#v-fan .pl .st{color:var(--gold);font-size:16px}#v-fan .pl.on .st{color:var(--g)}';
document.head.appendChild(css);
function hasPicks(){return teamsOf().length>0||FAN.players.length>0}
function bar(){var host=document.getElementById('hero');if(!host||!host.parentNode)return;
 var b=document.getElementById('fanbar');
 if(!b){b=document.createElement('div');b.id='fanbar';host.parentNode.insertBefore(b,host)}
 var u=me();
 if(!hasPicks()){
  b.className='inv';
  b.innerHTML='<div><b>اختار فرقك ولاعبيك</b><span class="fb-s">الرئيسية والأخبار هتترتب على مزاجك'+(u?'':' · سجّل دخول عشان تتحفظ في حسابك')+'</span></div>'
  +'<button class="fb-e" id="fb-go">اختار دلوقتي</button>';
  document.getElementById('fb-go').onclick=function(){openPick()};
 }else{
  b.className='';
  var ts=teamsOf().slice(0,3).join(' · ')+(teamsOf().length>3?' +'+(teamsOf().length-3):'');
  var ps=FAN.players.length?' · '+FAN.players.length+' لاعب':'';
  b.innerHTML='<div><b>مزاجك:</b> '+esc2(ts)+esc2(ps)+'<span class="fb-s">'+(u?'محفوظ في حسابك ('+esc2(u.name)+')':'محفوظ على الجهاز بس · <a href="#" id="fb-in" style="color:var(--g)">دخول جوجل</a>')+'</span></div>'
  +'<button class="fb-e" id="fb-ed">تعديل</button>';
  document.getElementById('fb-ed').onclick=function(){openPick()};
  var lin=document.getElementById('fb-in');if(lin)lin.onclick=function(e){e.preventDefault();signIn()};
 }}
var scr=null,q='',tab2='t';
function openPick(){if(!scr){scr=document.createElement('div');scr.className='screen';scr.id='v-fan';document.body.appendChild(scr)}
 drawPick();scr.classList.add('on');document.body.style.overflow='hidden'}
function drawPick(){
 var ts=allTeams(),ps=allPlayers();
 var tf=ts.filter(function(t){return !q||t.ar.indexOf(q)>=0});
 var pf=ps.filter(function(p){return !q||p.n.toLowerCase().indexOf(q.toLowerCase())>=0||p.ta.indexOf(q)>=0});
 scr.innerHTML='<div class="fh"><span>فرقي ولاعبيني</span><button id="fp-x">✕</button></div>'
 +'<div class="fs"><input id="fp-q" placeholder="دوّر على فريق أو لاعب" value="'+esc2(q)+'"></div>'
 +'<div class="ft" style="padding-top:0"><button class="'+(tab2==='t'?'on':'')+'" id="fp-tt">فرق ('+teamsOf().length+')</button><button class="'+(tab2==='p'?'on':'')+'" id="fp-tp">لاعبين ('+FAN.players.length+')</button></div>'
 +(tab2==='t'
   ?'<div class="ft">'+tf.slice(0,60).map(function(t){var on=teamsOf().indexOf(t.k)>=0;return '<button class="'+(on?'on':'')+'" data-ft="'+esc2(t.k)+'">'+esc2(t.ar)+'</button>'}).join('')+'</div>'
   :'<div>'+pf.slice(0,60).map(function(p){var on=hasPlayer(p.n);return '<div class="pl'+(on?' on':'')+'" data-fp="'+esc2(p.n)+'" data-fpt="'+esc2(p.ta)+'"><span>'+esc2(p.n)+'<small>'+esc2(p.ta)+'</small></span><span class="st">'+(on?'★':'☆')+'</span></div>'}).join('')+'</div>');
 document.getElementById('fp-x').onclick=function(){scr.classList.remove('on');document.body.style.overflow='';if(typeof render==='function')render()};
 document.getElementById('fp-q').oninput=function(e){q=e.target.value;drawPick();var i=document.getElementById('fp-q');i.focus();i.setSelectionRange(i.value.length,i.value.length)};
 document.getElementById('fp-tt').onclick=function(){tab2='t';q='';drawPick()};
 document.getElementById('fp-tp').onclick=function(){tab2='p';q='';drawPick()};
 scr.querySelectorAll('[data-ft]').forEach(function(b){b.onclick=function(){toggleTeam(b.dataset.ft);drawPick()}});
 scr.querySelectorAll('[data-fp]').forEach(function(b){b.onclick=function(){togglePlayer(b.dataset.fp,b.dataset.fpt);drawPick()}});
}
/* ---------- boot ---------- */
loadLocal();
var n=0,iv=setInterval(function(){
 if((typeof D!=='undefined'&&D&&document.getElementById('hero'))||++n>60){
  clearInterval(iv);
  renew().then(function(ok){return pull()}).then(function(){bar();if(typeof render==='function')render()});
 }},500);
window.addEventListener('focus',function(){renew().then(function(ok){if(ok)pull().then(function(){bar();if(typeof render==='function')render()})})});
})();

