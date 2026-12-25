/* هتاف: توقعات. دخول جوجل أو موبايل، تحميل التوقعات عند الفتح، جلسة متجددة، مدير يفتح/يقفل الماتشات */
(function(){
var CFG=window.PRED_CFG||{},LIVE=!!(CFG.url&&CFG.key),DEMO=!LIVE;
var qs=location.search+location.hash;
if(DEMO&&!/pred=1/.test(qs)&&!localStorage.getItem('kora_pred_on'))return;
if(/pred=1/.test(qs))try{localStorage.setItem('kora_pred_on','1')}catch(e){}
var ADMIN='mostafamosad20172018@gmail.com';
var LN={eng:'الإنجليزي',esp:'الإسباني',ita:'الإيطالي',ger:'الألماني',fra:'الفرنسي',egy:'المصري',ucl:'الأبطال',uel:'يوروبا',uecl:'المؤتمر',caf:'أبطال أفريقيا',ccaf:'الكونفدرالية',ksa:'السعودي'};
var st=document.createElement('style');
st.textContent='#v-pred{padding-top:10px}.pd{font-size:13px}.pd .bx{background:var(--card);border:1px solid var(--line);margin-bottom:8px;padding:10px}'
+'.pd .row{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px}.pd .tm{font-weight:700;font-size:13px}.pd .tm.a{text-align:left}'
+'.pd input.sc2{width:40px;height:36px;text-align:center;font:700 16px inherit;direction:ltr;border:1px solid var(--line);background:#fff;border-radius:0}'
+'.pd .sc{display:flex;gap:4px;align-items:center;direction:ltr}.pd .mt{display:flex;justify-content:space-between;color:var(--mut);font-size:11px;margin-top:6px}'
+'.pd .bt{background:var(--g);color:#fff;border-radius:0;padding:6px 14px;font-size:12px;font-weight:700}.pd .bt.o{background:none;color:var(--g);border:1px solid var(--g)}'
+'.pd .pin{width:100%;height:38px;border:1px solid var(--line);border-radius:0;padding:0 10px;font:700 14px inherit;margin-bottom:8px;background:#fff}'
+'.pd h3{font-size:13px;margin:12px 0 6px;color:var(--gold)}.pd .lb{display:grid;grid-template-columns:28px 1fr auto;gap:8px;padding:7px 4px;border-bottom:1px solid var(--line)}'
+'.pd .lb.me{background:#fff3d6}.pd .bt.ok,.pd .bt.ok:disabled{background:var(--win,#2f8f5b);border-color:var(--win,#2f8f5b);color:#fff;opacity:1}.pd .bt.svl{display:inline-block;cursor:default;pointer-events:none}#pd{font-size:12.5px!important}#pd .top span{font-size:13px!important}#pd .bt{padding:7px 14px!important;font-size:12px!important}#pd .tabs button{padding:7px 4px!important;font-size:12px!important}#pd .sub button{padding:5px!important;font-size:12px!important}#pd .lb{padding:7px 4px!important}#pd .lb.me{padding:8px 10px!important}#pd .lb b.n{font-size:12.5px!important}#pd .lb .pts{font-size:13px!important}#pd .bx{padding:12px!important}#pd h3{font-size:13px!important;margin:12px 0 6px!important}#pd .dh>b{font-size:15px!important}#pd .dg b{font-size:14px!important}#pd .dg>div{padding:8px 4px!important}#pd input.sc2{width:38px!important;height:34px!important;min-width:38px!important;font-size:15px!important}#pd .pin{height:34px!important;font-size:13px!important}#pd .ch i{width:24px!important;height:24px!important;line-height:24px!important;font-size:12px!important}#pd .pk{padding:5px 2px!important;font-size:12px!important}#pd .bx.so{margin:22vh auto 0;max-width:330px}#pd .ad2{padding:6px 2px!important;font-size:12px!important}#pd .rkbar .rkt{height:42px!important}.pd .bt.warn{background:none;color:var(--g);border:1px solid var(--g)}.pd .pts{font-weight:800;color:var(--g)}.pd .ok{color:var(--win);font-weight:700}.pd .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}'
+'.pd .tabs{display:flex;gap:0;margin-bottom:8px}.pd .tabs button{flex:1;padding:7px;border:1px solid var(--line);font-size:12px;font-weight:700;background:var(--card)}.pd .tabs button.on{background:var(--g);color:#fff;border-color:var(--g)}'
+'.pd .tm{display:flex;align-items:center;gap:6px;min-width:0;line-height:1.35}.pd .tm.a{justify-content:flex-end}.pd .row{gap:6px}@media(max-width:380px){.pd .tm{font-size:12px;gap:4px}.pd input.sc2{width:34px}}'
+'.pd .bx{animation:pdin .15s ease-out}@keyframes pdin{from{opacity:.4}to{opacity:1}}'
+'.pd .db{padding:12px}.pd .dh{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}.pd .dh>b{font-size:17px;color:var(--g)}'
+'.pd .dg{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px}.pd .dg>div{border:1px solid var(--line);padding:8px 4px;text-align:center;background:#fff}'
+'.pd .dg b{display:block;font-size:16px;color:var(--g);direction:ltr;unicode-bidi:isolate}.pd .dg span{font-size:11px;color:var(--mut)}'
+'.pd .ch{display:flex;gap:4px;direction:rtl;margin-top:6px}.pd .ch i{display:block;width:28px;height:28px;line-height:28px;text-align:center;font-size:13px;font-weight:700;font-style:normal;border:1px solid var(--line);background:#fff;color:var(--mut)}'
+'.pd .ch i.p3{background:var(--g);color:#fff;border-color:var(--g)}.pd .ch i.p1{color:var(--g);border-color:var(--g)}'
+'.pd .cb{display:flex;height:6px;margin-top:8px;direction:rtl;background:var(--line)}.pd .cb i{display:block;height:100%}'
+'.pd .ct{font-size:11px;color:var(--mut);margin-top:4px;display:flex;justify-content:space-between}'
+'.pd .pkl{min-height:64px}.pd .pk{display:flex;justify-content:space-between;padding:5px 2px;border-bottom:1px solid var(--line);font-size:12px}.pd .pk .sc{font-weight:700}'
+'.pd .lb[data-u]{cursor:pointer}.pd .sub{display:flex;gap:0;margin-bottom:8px}.pd .sub button{flex:1;padding:6px;border:1px solid var(--line);font-size:12px;background:var(--card)}.pd .sub button.on{border-color:var(--g);color:var(--g);font-weight:700}'
+'.pd select.pin{appearance:auto;font-weight:600}.pd .ad2{display:flex;justify-content:space-between;padding:6px 2px;border-bottom:1px solid var(--line);font-size:12px}';
st.textContent+='.pd .pfl{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 12px;border-bottom:1px solid var(--line);font-size:12.5px}'+'.pd .pfl:last-child{border-bottom:0}'+'.pd .pfl .t{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+'.pd .pfl .r{display:flex;gap:10px;flex:0 0 auto;color:var(--mut)}'+'.pd .pfl .r b{color:var(--ink)}';
document.head.appendChild(st);
var nav=document.getElementById('nav'),main=document.querySelector('main');
var SC={},RS={},SCNEED=0,SCSYNC=0;
if(window.__PD_PREVIEW__)try{window.__PD_PREVIEW__({scorerBox:scorerBox,scLoad:scLoad,scOK:scOK,statTxt:statTxt,scPts:scPts,scNmOf:scNmOf,setSC:function(m,v){SC[m]=v},setPreds:function(o){preds=o},scSync:scSync,scWire:scWire,scSheet:scSheet,scMatch:scMatch,tmTxt:tmTxt,tmPaint:tmPaint,tmHook:tmHook,spt:spt,pts:pts})}catch(e){}
if(!nav||!main)return;
var b=document.createElement('button');b.dataset.s='pred';
b.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>توقعات';
nav.appendChild(b);
var tb=document.querySelector('header .top'),hb=null;
function hdrDraw(u){if(!tb)return;
 if(!hb){hb=document.createElement('button');hb.id='pd-hb';
  hb.style.cssText='background:none;border:1px solid var(--g);color:var(--g);border-radius:0;padding:5px 10px;font:700 12px inherit;margin-inline-start:6px;cursor:pointer';
  var sr=tb.querySelector('.srch');if(sr)tb.insertBefore(hb,sr);else tb.appendChild(hb)}
 if(u){hb.textContent=(u.name||'حسابي');hb.onclick=function(){b.click()}}
 else{hb.textContent='دخول';hb.onclick=signIn}}
var sec=document.createElement('section');sec.className='view';sec.id='v-pred';sec.innerHTML='<div class="pd" id="pd"></div>';
main.insertBefore(sec,document.getElementById('upd'));
var $=function(s){return document.getElementById(s)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var tab='m',user=null,preds={},board=[],busy=false,CLOSED={},REOP={};
var STATS=null,ALLB=null,RM={},CROWD={},PICKS={},LBC={},per='all',lgf='',prof=null,ADM=undefined,openPk={},FX=null,FXERR=false,sq='';
var apk={q:'',open:'',data:{},busy:{},cnt:{}};
var tok=null;
function sess(){try{return JSON.parse(localStorage.getItem('kora_sb')||'null')}catch(e){return null}}
function setsess(t,r,ex){try{localStorage.setItem('kora_sb',JSON.stringify({t:t,r:r||'',e:Date.now()+(+ex||3600)*1000}))}catch(e){}}
function loadSess(){try{var h=location.hash;if(/access_token=/.test(h)){var p=new URLSearchParams(h.slice(1));setsess(p.get('access_token'),p.get('refresh_token'),p.get('expires_in'));history.replaceState(null,'',location.pathname+location.search)}
 var s=sess();if(s&&s.e>Date.now())tok=s.t}catch(e){}}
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
function renew(){return window.hfSharedRenew().then(function(t){tok=t})}
function api(path,opt){opt=opt||{};var h={apikey:CFG.key,'Content-Type':'application/json',Authorization:'Bearer '+(tok||CFG.key)};if(opt.prefer)h.Prefer=opt.prefer;
 return fetch(CFG.url+path,{method:opt.m||'GET',headers:h,body:opt.body?JSON.stringify(opt.body):undefined}).then(function(r){
  if(!r.ok)return r.text().then(function(t){throw new Error(t)});
  return r.text().then(function(t){if(!t)return null;try{return JSON.parse(t)}catch(e){return null}})})}
function signIn(){location.href=CFG.url+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(location.origin+location.pathname)}
function signOut(){tok=null;user=null;try{localStorage.removeItem('kora_sb')}catch(e){}draw()}
function me(){if(DEMO)return{id:'demo',name:'أنت'};if(!tok)return null;
 try{var j=JSON.parse(decodeURIComponent(escape(atob(tok.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))));var md=j.user_metadata||{};
  return{id:j.sub,name:md.name||md.full_name||'لاعب',email:j.email||'',phone:md.phone||''}}catch(e){return null}}
function isAdmin(){var u=me();return u&&u.email===ADMIN}
function ms(d){var out=[];var DD=(typeof D!=='undefined')?D:null;if(!DD)return out;var now=Date.now();
 Object.keys(DD.leagues).forEach(function(k){(DD.leagues[k].matches||[]).forEach(function(m){var t=new Date(m.date).getTime();
  if(m.status==='pre'||m.status==='post'||m.status==='in'){if(t>now-864e5/2&&t<now+864e5*(d||4))out.push({mid:k+'_'+m.date+'_'+m.home,lg:k,m:m,t:t})}})});
 out.sort(function(a,b){return a.t-b.t});return out}
function pts(p,m){if(m.status!=='post')return null;var ph=p.h,pa=p.a,h=m.home_score,a=m.away_score;if(ph===h&&pa===a)return 3;return Math.sign(ph-pa)===Math.sign(h-a)?1:0}
function dtxt(t){var o={};new Intl.DateTimeFormat('ar-EG-u-nu-latn',{timeZone:'Africa/Cairo',weekday:'short',day:'numeric',month:'numeric',hour:'numeric',minute:'2-digit'}).formatToParts(new Date(t)).forEach(function(p){o[p.type]=p.value});return o.weekday+'\u060c '+o.day+'/'+o.month+'\u060c '+o.hour+':'+o.minute+' '+o.dayPeriod}
function setPredRows(r){preds={};SC={};(r||[]).forEach(function(x){preds[x.mid]={h:x.h,a:x.a};if(x.scorer_id)SC[x.mid]={id:String(x.scorer_id),name:x.scorer_name||''}})}
function loadPreds(){if(DEMO){try{preds=JSON.parse(localStorage.getItem('kora_pred')||'{}')}catch(e){preds={}}return Promise.resolve()}
 if(!tok){preds={};return Promise.resolve()}
 return api('/rest/v1/predictions?select=mid,h,a,scorer_id,scorer_name').then(setPredRows).catch(function(){return api('/rest/v1/predictions?select=mid,h,a').then(setPredRows).catch(function(){})})}
function loadClosed(){if(DEMO)return Promise.resolve();
 function ok(r,rp){CLOSED={};REOP={};r.forEach(function(x){if(x.pred_open===false)CLOSED[x.mid]=1;if(rp&&x.reopen_until)REOP[x.mid]=new Date(x.reopen_until).getTime()})}
 return api('/rest/v1/matches?select=mid,pred_open,reopen_until&or=(pred_open.eq.false,reopen_until.not.is.null)').then(function(r){ok(r,1)}).catch(function(){return api('/rest/v1/matches?select=mid,pred_open&pred_open=eq.false').then(function(r){ok(r,0)}).catch(function(){CLOSED={};REOP={}})})}
function reop(mid,t){return !!REOP[mid]&&REOP[mid]>Date.now()&&Date.now()<t}
function locked(mid,t){if(reop(mid,t))return false;return Date.now()>=t-900e3||!!CLOSED[mid]}
function hm(ms){return new Intl.DateTimeFormat('ar-EG-u-nu-latn',{timeZone:'Africa/Cairo',hour:'numeric',minute:'2-digit'}).format(new Date(ms))}
function rpc(fn,body){return api('/rest/v1/rpc/'+fn,{m:'POST',body:body||{}})}
function ck(t){return new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo'}).format(new Date(t))}
function cmid(key){var p=new Date(key+'T00:00:00Z').getTime(),o=[3,2],i;for(i=0;i<2;i++){var t=p-o[i]*3600000;if(ck(t)===key&&ck(t-1)!==key)return new Date(t).toISOString()}return new Date(p-2*3600000).toISOString()}
function since(k){var key=ck(Date.now());if(k==='m')return cmid(key.slice(0,8)+'01');
 var d=new Date(key+'T00:00:00Z'),back=(d.getUTCDay()+1)%7;return cmid(new Date(d.getTime()-back*864e5).toISOString().slice(0,10))}
function loadAllB(){return rpc('lb',{}).then(function(r){ALLB=r;LBC['all|']=r}).catch(function(){
 return api('/rest/v1/leaderboard?select=uid,name,points&order=points.desc&limit=1000').then(function(r){ALLB=r;LBC['all|']=r}).catch(function(){ALLB=null})})}
function loadBoard(){var k=per+'|'+lgf;
 if(DEMO){board=[{n:'أحمد',p:14},{n:'محمد',p:11},{n:'أنت',p:Object.keys(preds).reduce(function(s,k){var x=ms().filter(function(z){return z.mid===k})[0];var v=x?pts(preds[k],x.m):0;return s+(v||0)},0),me:1},{n:'يوسف',p:6},{n:'كريم',p:3}].sort(function(a,b){return b.p-a.p});return Promise.resolve()}
 if(k==='all|')return loadAllB().then(function(){});
 var body={};if(per!=='all')body.p_since=since(per);if(lgf)body.p_lg=lgf;
 return rpc('lb',body).then(function(r){LBC[k]=r}).catch(function(){LBC[k]=null})}
function loadStats(){if(DEMO||!tok){STATS=null;return Promise.resolve()}
 return Promise.all([api('/rest/v1/matches?select=mid,kickoff,hs,as_,status&status=eq.post&order=kickoff.desc&limit=1000').catch(function(){return null}),loadAllB()]).then(function(r){RM={};(r[0]||[]).forEach(function(x){RM[x.mid]=x});calc();return espnSync()})}
function spt(p,hs,as){if(hs==null||as==null)return null;if(p.h===hs&&p.a===as)return 3;return Math.sign(p.h-p.a)===Math.sign(hs-as)?1:0}
/* نتيجة الماتش من ESPN لو الداتابيز لسه ما سجلتش النتيجة (سجل الماتشات بيتأخر مع جدولة جيتهاب) */
var ESP={};
function dmid(lg,m){return lg+'_'+m.date+'_'+m.home}
function findM(mid){try{var lg=mid.split('_')[0],ms=((D.leagues||{})[lg]||{}).matches||[];for(var i=0;i<ms.length;i++){if(dmid(lg,ms[i])===mid)return ms[i]}}catch(e){}return null}
function espnRes(mid){var m=findM(mid);if(!m||!m.eid)return null;
 var o=ESP[m.eid];if(!o){try{o=(typeof LIVE!=='undefined'&&LIVE[m.eid])||null}catch(e){o=null}}
 if(!o||o.st!=='post'||o.hs==null||o.as==null)return null;
 return {hs:o.hs,as:o.as,date:m.date}}
function espnSync(){try{
 if(typeof ESPN_SLUG==='undefined')return Promise.resolve();
 var now=Date.now(),need={},n=0;
 Object.keys(preds).forEach(function(k){var r=RM[k];if(r&&r.status==='post')return;
  var m=findM(k);if(!m||!m.eid)return;var t=new Date(m.date).getTime();if(t>now||now-t>5*864e5)return;
  var lg=k.split('_')[0],slug=ESPN_SLUG[lg];if(!slug)return;
  var dy=m.date.slice(0,10).replace(/-/g,'');
  (need[lg]=need[lg]||{slug:slug,days:{}}).days[dy]=1;n++});
 if(!n)return Promise.resolve();
 var jobs=[];for(var lg2 in need)for(var dy2 in need[lg2].days)jobs.push([need[lg2].slug,dy2]);
 return Promise.all(jobs.map(function(j){
  return fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/'+j[0]+'/scoreboard?dates='+j[1]+'&limit=100')
   .then(function(r){return r.ok?r.json():null}).catch(function(){return null})}))
 .then(function(all){all.forEach(function(d){if(!d)return;(d.events||[]).forEach(function(ev){
   var comp=(ev.competitions||[])[0]||{},cs=comp.competitors||[];
   var h=cs.filter(function(c){return c.homeAway==='home'})[0],a=cs.filter(function(c){return c.homeAway==='away'})[0];
   if(!h||!a)return;var ty=(ev.status&&ev.status.type)||{},st=ty.state||'pre';
   ESP[ev.id]={st:(st==='in'||st==='post')?st:'pre',hs:st==='pre'?null:(parseInt(h.score,10)||0),as:st==='pre'?null:(parseInt(a.score,10)||0)}})});
  calc()})
 }catch(e){return Promise.resolve()}}
function calc(){var u=me();if(!u||!tok){STATS=null;return}
 var arr=[];Object.keys(preds).forEach(function(k){var r=RM[k],v=null,t=null;
  if(r){v=spt(preds[k],r.hs,r.as_);t=new Date(r.kickoff).getTime()}
  if(v==null)return;arr.push({mid:k,t:t,pt:v})});
 arr.sort(function(a,b){return b.t-a.t});
 var ex=0,ok=0,pt=0,i;arr.forEach(function(x){pt+=x.pt;if(x.pt===3)ex++;if(x.pt>0)ok++});
 var sk=0;for(i=0;i<arr.length&&arr[i].pt>0;i++)sk++;
 var tk=ck(Date.now()),tp=0,tn=0;arr.forEach(function(x){if(ck(x.t)===tk){tp+=x.pt;tn++}});
 var pos=null,tot=null;if(ALLB){tot=ALLB.length;for(i=0;i<ALLB.length;i++)if(ALLB[i].uid===u.id){pos=i+1;if(typeof ALLB[i].points==='number')pt=ALLB[i].points;break}}
 STATS={n:arr.length,pts:pt,ex:ex,ok:ok,streak:sk,last:arr.slice(0,5),today:tp,todayN:tn,pos:pos,tot:tot};try{rkSync()}catch(e){}}
function ptUnit(n){n=Math.abs(n||0);var h=n%100;return (h>=3&&h<=10)?'نقاط':'نقطة'}
function ptTxt(n){n=Math.abs(n||0);if(n===1)return 'نقطة واحدة';if(n===2)return 'نقطتان';return '<b class="n">'+n+'</b> '+ptUnit(n)}
function ptNeed(n,name,pre){pre=pre||'فاضل';n=Math.abs(n||0);if(n===1)return pre+' نقطة واحدة على '+name;if(n===2)return pre+' نقطتان على '+name;return pre+' '+ptTxt(n)+' على '+name}
function nextRank(p){var a=RANKS.slice().reverse();for(var i=0;i<a.length;i++)if(a[i][0]>p)return a[i];return null}
function pc(a,b){return b?Math.round(a*100/b)+'%':'-'}
function cell(v,l){return '<div><b class="n"><bdi dir="ltr" style="direction:ltr;unicode-bidi:isolate;display:inline-block">'+v+'</bdi></b><span>'+l+'</span></div>'}
function chips(a){return '<div class="ch">'+a.map(function(x){return '<i class="n p'+x+'">'+x+'</i>'}).join('')+'</div>'}
function dash(){if(DEMO)return '';var s=STATS;if(!s)return '<div class="bx db" style="color:var(--mut)">...</div>';
 var nx=nextRank(s.pts);
 return '<div class="bx db"><div class="dh"><b>'+rankOf(s.pts)+'</b><span><b class="n" style="color:var(--g);font-size:17px">'+s.pts+'</b> '+ptUnit(s.pts)+'</span></div><div class="dg">'
 +cell(s.pos?('#'+s.pos+' / '+s.tot):'-','المركز')+cell(pc(s.ex,s.n),'نتيجة دقيقة')+cell(pc(s.ok,s.n),'فايز صح')+cell(Object.keys(preds).length,'توقعات')+cell(s.streak,'سلسلة')+cell((s.today>0?'+':'')+s.today,'النهارده')+'</div>'
 +(s.last.length?'<div class="mt" style="margin-top:10px"><span>آخر '+s.last.length+' نتائج</span></div>'+chips(s.last.map(function(x){return x.pt})):'')
 +'<div class="mt"><span>'+(nx?ptNeed(nx[0]-s.pts,nx[1],'باقي'):'وصلت لأعلى رتبة')+'</span></div></div>'}
function crowd(mid){if(DEMO||CROWD[mid]!==undefined)return;CROWD[mid]=0;rpc('crowd',{p_mid:mid}).then(function(r){CROWD[mid]=r?r:null;draw();try{rebuildCrowd()}catch(e){}}).catch(function(){CROWD[mid]=null;try{rebuildCrowd()}catch(e){}})}
function extra(mid,m,t){if(DEMO)return '';var now=Date.now();
 if(reop(mid,t))return '<div class="ct crdn"><span>توقعات الناس مخفية لحد ما يقفل</span></div>';
 if(now<t-900e3)return '<div class="ct crdn"><span>توقعات الناس مخفية دلوقتي · بتظهر بعد قفل التوقع <bdi dir="ltr">'+hm(t-900e3)+'</bdi></span></div>';
 crowd(mid);var c=CROWD[mid],h='<div class="ct crdh"><span>توقعات الناس'+(c&&c.n>0?' · <b class="n">'+c.n+'</b>':'')+'</span></div>';
 if(c===0||c===undefined)h+='<div class="ct"><span>...</span></div>';
 else if(c===null)h+='<div class="ct"><span>توقعات الناس مش متاحة دلوقتي</span></div>';
 else if(c.n>0){var P=function(v){return '<bdi dir="ltr">'+Math.round(v*100/c.n)+'%</bdi>'};
  h+='<div class="cb"><i style="flex:'+c.h+';background:var(--g)"></i><i style="flex:'+c.d+';background:var(--mut)"></i><i style="flex:'+c.a+';background:var(--gold)"></i></div>'
  +'<div class="ct n"><span>'+esc(m.home_ar)+' '+P(c.h)+'</span><span>تعادل '+P(c.d)+'</span><span>'+esc(m.away_ar)+' '+P(c.a)+'</span></div>'}
 else h+='<div class="ct"><span>لسه مفيش حد توقع الماتش ده</span></div>';
 if(now>=t){var ko=0;try{ko=new Date(m&&m.date).getTime()}catch(e){}
  if(ko&&now<ko){h+='<div class="ct" style="margin-top:8px"><span>شوف مين توقع إيه · الأسماء بتظهر مع بداية الماتش</span></div>'}
  else{h+='<button class="bt o" style="width:100%;margin-top:8px" data-pk="'+mid+'">شوف مين توقع إيه</button>';
  if(openPk[mid]){var L=PICKS[mid];h+='<div class="pkl">';
   h+=L===undefined?'<div class="ct"><span>...</span></div>':L===null?'<div class="ct"><span>محتاج تحديث القاعدة</span></div>':L.length?L.map(function(x){return '<div class="pk"><span>'+esc(x.name)+'</span>'+pkc(m,x.h,x.a)+'</div>'}).join(''):((c&&c.n>0)?'<div class="ct"><span>الأسماء لسه مش ظاهرة</span></div>':'<div class="ct"><span>مفيش توقعات</span></div>');
   h+='</div>'}}}
 return h}
function krestore(mid,t0){try{var e=document.querySelector('[data-pk="'+mid+'"]'),c=e?e.closest('.bx'):null;if(c){var d=c.getBoundingClientRect().top-t0;if(Math.abs(d)>1)window.scrollBy(0,d)}}catch(e){}}
function pickToggle(mid){var el=document.querySelector('[data-pk="'+mid+'"]'),c0=el?el.closest('.bx'):null,t0=c0?c0.getBoundingClientRect().top:0;
 openPk[mid]=!openPk[mid];
 if(openPk[mid]&&PICKS[mid]===undefined)rpc('match_picks',{p_mid:mid}).then(function(r){PICKS[mid]=r;draw();krestore(mid,t0)}).catch(function(){PICKS[mid]=null;draw();krestore(mid,t0)});
 draw();krestore(mid,t0)}
function loadAdmin(){return rpc('admin_stats').then(function(r){ADM=r}).catch(function(){ADM=null})}
/* الأدمن: توقعات كل اللاعبين في ماتش واحد */
function apkList(){var q=nrm(apk.q),arr=[],now=Date.now();
 if(typeof D!=='undefined'&&D)Object.keys(D.leagues).forEach(function(k){(D.leagues[k].matches||[]).forEach(function(m){
  var t=new Date(m.date).getTime();if(Math.abs(now-t)>7*864e5)return;
  if(q&&nrm(m.home_ar+' '+m.away_ar+' '+(LF[k]||'')).indexOf(q)<0)return;
  arr.push({mid:k+'_'+m.date+'_'+m.home,lg:k,m:m,t:t})})});
 arr.sort(function(a,b){return Math.abs(now-a.t)-Math.abs(now-b.t)});
 return arr.slice(0,25)}
function apkRes(mid,x){var r=RM[mid];if(r&&r.status==='post'&&r.hs!=null&&r.as_!=null)return{hs:r.hs,as:r.as_};
 var e=espnRes(mid);if(e)return{hs:e.hs,as:e.as};
 var m=x&&x.m;if(m&&m.status==='post'&&m.home_score!=null&&m.away_score!=null)return{hs:m.home_score,as:m.away_score};
 return null}
function apkLoad(mid){apk.open=mid;if(apk.data[mid]!==undefined){draw();return}
 apk.busy[mid]=1;draw();
 rpc('match_picks',{p_mid:mid}).then(function(r){apk.data[mid]=r||[];delete apk.busy[mid];draw()}).catch(function(){apk.data[mid]=null;delete apk.busy[mid];draw()});
 rpc('crowd',{p_mid:mid}).then(function(r){apk.cnt[mid]=r||null;draw()}).catch(function(){apk.cnt[mid]=null})}
function apkBlock(x){var mid=x.mid,L=apk.data[mid],res=apkRes(mid,x);
 if(apk.busy[mid])return '<div class="ct"><span>...</span></div>';
 if(L===null)return '<div class="ct"><span>محتاج تحديث القاعدة</span></div>';
 if(!L)return '';
 if(!L.length){var started=Date.now()>=x.t,c=apk.cnt[mid];
  return '<div class="ct"><span>'+(started?'مفيش حد توقع الماتش ده':'توقعات اللاعبين بتظهر بعد بداية الماتش')+'</span></div>'
   +(started?'':'<div class="ct" style="margin-top:4px"><span>عدد اللي توقعوا: <b class="n">'+(c&&c.n>0?c.n:'—')+'</b></span></div>')}
 var ex=0,ok=0,ze=0,rows=L.map(function(p){var v=res?((p.h===res.hs&&p.a===res.as)?3:(Math.sign(p.h-p.a)===Math.sign(res.hs-res.as)?1:0)):null;
  if(v===3)ex++;else if(v===1)ok++;else if(v===0)ze++;
  return{p:p,v:v}});
 rows.sort(function(a,b){if(a.v!=null&&b.v!=null&&a.v!==b.v)return b.v-a.v;return String(a.p.name).localeCompare(String(b.p.name),'ar')});
 var h='<div class="ct" style="margin-top:6px"><span><b class="n">'+L.length+'</b> توقعوا'
  +(res?' · النتيجة <b class="n">'+res.hs+' - '+res.as+'</b> · <b class="n" style="color:var(--g)">'+ex+'</b> دقيقة · <b class="n">'+ok+'</b> فايز · <b class="n">'+ze+'</b> غلط':'')+'</span></div>';
 h+=rows.map(function(o){var p=o.p;
  return '<div class="pk"><span>'+esc(p.name)+'</span><span style="display:flex;align-items:center;gap:6px">'+pkc(x.m,p.h,p.a)+''+(o.v==null?'':o.v>0?' <b class="ok n">+'+o.v+'</b>':' <span class="n" style="color:var(--mut)">0</span>')+'</span></div>'}).join('');
 return h}
function apkListHtml(){var A=apkList();
 if(!A.length)return '<p style="color:var(--mut)">مفيش ماتش بالاسم ده</p>';
 return A.map(function(x){var m=x.m,st=m.status==='post'?'انتهت':m.status==='in'?'شغال':'';
  return '<div class="bx" style="padding:6px 10px;margin-bottom:6px"><div class="ad2" data-apk="'+x.mid+'" style="cursor:pointer"><span>'+esc(m.home_ar)+' × '+esc(m.away_ar)+'</span><span class="n" style="color:var(--mut)">'+(st?st+' · ':'')+hm(x.t)+'</span></div>'
   +(apk.open===x.mid?apkBlock(x):'')+'</div>'}).join('')}
function admView(){var a=ADM,fv=fxView();if(a===undefined)return fv+'<p style="color:var(--mut)">...</p>';if(!a)return fv+'<p style="color:var(--mut)">محتاج تحديث القاعدة</p>';
 var h=fv+'<div class="bx"><div class="dg">'+cell(a.users,'مستخدمين')+cell(a.pred_today,'توقعات النهارده')+cell(a.pred_week,'توقعات 7 أيام')+cell(a.open_matches,'ماتشات مفتوحة')+cell(a.closed_matches,'ماتشات مقفولة')+'</div></div>';
 h+='<h3>أكتر 10 متوقعين</h3>'+((a.top||[]).length?a.top.map(function(x,i){return '<div class="lb"><b class="n">'+(i+1)+'</b><span>'+esc(x.name)+'</span><span class="pts n">'+x.points+' · '+x.n+' توقع</span></div>'}).join(''):'<p style="color:var(--mut)">مفيش</p>');
 h+='<h3>أكتر ماتشات اتوقع فيها</h3>'+((a.top_matches||[]).length?a.top_matches.map(function(x){return '<div class="ad2"><span>'+esc(x.home)+' × '+esc(x.away)+'</span><b class="n">'+x.n+'</b></div>'}).join(''):'<p style="color:var(--mut)">مفيش</p>');
 h+='<h3>توقعات اللاعبين في ماتش</h3><input class="pin" id="apq" placeholder="دوّر على ماتش أو فريق" value="'+esc(apk.q)+'"><div id="apm">'+apkListHtml()+'</div>';
 h+='<h3>سجلوا ومتوقعوش (<span class="n">'+(a.no_pred||[]).length+'</span>)</h3>'+((a.no_pred||[]).length?a.no_pred.map(function(x){return '<div class="ad2"><span>'+esc(x.name)+'</span><span class="n" style="color:var(--mut)">'+esc(String(x.since||'').slice(0,10))+'</span></div>'}).join(''):'<p style="color:var(--mut)">مفيش</p>');
 return h}
function profView(){var u=me(),r=null,i;if(ALLB)for(i=0;i<ALLB.length;i++)if(ALLB[i].uid===prof.uid){r=ALLB[i];r.pos=i+1;break}
 var h='<button class="bt o" data-pb="1" style="margin-bottom:8px">رجوع</button>';
 if(!r)return h+'<p style="color:var(--mut)">'+(ALLB?'لسه معندوش نتايج':'...')+'</p>';
 h+='<div class="bx db"><div class="dh"><b>'+esc(r.name)+'</b><span><b class="n" style="color:var(--g);font-size:17px">'+r.points+'</b> '+ptUnit(r.points)+'</span></div><div class="dg">'
 +cell(rankOf(r.points),'الرتبة')+cell('#'+r.pos+' / '+ALLB.length,'المركز')+(r.n?cell(pc(r.exact,r.n),'نتيجة دقيقة')+cell(pc(r.ok,r.n),'فايز صح')+cell(r.n,'ماتشات'):'')+'</div>';
 h+=pfBlock();
 return h+'</div>'}

var PFC={},PFM=null,PFN=null;
function pfMatches(){
 if(PFM)return Promise.resolve(PFM);
 return api('/rest/v1/matches?select=mid,kickoff,home,away,hs,as_,status&status=eq.post&order=kickoff.desc&limit=60').then(function(r){PFM=r||[];return PFM}).catch(function(){PFM=[];return PFM});
}
function pfPending(){
 if(PFN)return Promise.resolve(PFN);
 var to=new Date(Date.now()+172800000).toISOString();
 return api('/rest/v1/matches?select=mid,kickoff,home,away,hs,as_,status&status=eq.pre&kickoff=lt.'+to+'&order=kickoff.asc&limit=8').then(function(r){PFN=r||[];return PFN}).catch(function(){PFN=[];return PFN});
}
function pfRow(x){
 var res=x.hs==null?'النتيجة لسه':'النتيجة <b class="n">'+x.hs+'-'+x.as+'</b>';
 var pts=x.pts==null?'<b class="n" style="color:var(--mut)">—</b>':(x.pts>0?'<b class="n ok">+'+x.pts+'</b>':'<b class="n" style="color:var(--mut)">0</b>');
 return '<div class="pfl"><span class="t">'+esc(x.home)+' × '+esc(x.away)+'</span><span class="r"><span>توقعه <b class="n">'+x.h+'-'+x.a+'</b></span><span>'+res+'</span>'+pts+'</span></div>';
}
function pfBlock(){
 var s=PFC[prof.uid];
 var n=s?s.rows.length:0,pn=s?s.pre.length:0,h='<div class="mt" style="margin-top:14px"><span>';
 if(n)h+='آخر '+(n<10?n:10)+' ماتشات'+(pn?' + '+pn+' لسه':'')+' · مجموع النتيجة <b class="n" style="color:var(--g)">'+s.total+'</b> '+ptUnit(s.total);
 else if(pn)h+=pn+' ماتشات لسه ملعبوش';
 else h+='آخر 10 ماتشات';
 h+='</span></div>';
 if(!s)return h+'<p style="color:var(--mut)">...</p>';
 var rows=s.pre.concat(s.rows);
 if(!rows.length)return h+'<p style="color:var(--mut)">'+(s.done?'مفيش توقعات في آخر 60 ماتش':'...')+'</p>';
 h+='<div class="card">'+rows.map(pfRow).join('')+'</div>';
 if(s.amb)h+='<div class="mt" style="margin-top:6px"><span>في أكتر من لاعب بنفس الاسم، فالتوقعات ممكن تكون مش دقيقة</span></div>';
 if(!s.done)h+='<button class="bt o" data-pfm="1" style="width:100%;margin-top:8px">كمّل البحث</button>';
 return h;
}
function pfScan(uid,name){
 var s=PFC[uid]||(PFC[uid]={rows:[],pre:[],depth:0,done:false,busy:false,total:0,amb:false});
 if(!name||s.busy||s.done)return;
 if(ALLB){var c=0,i;for(i=0;i<ALLB.length;i++)if(ALLB[i].name===name)c++;s.amb=c>1}
 s.busy=true;draw();
 Promise.all([pfMatches(),pfPending()]).then(function(a){
  var ms=a[0],pn=a[1];
  var pj=s.predone?Promise.resolve([]):Promise.all(pn.map(function(m){
   return rpc('match_picks',{p_mid:m.mid}).then(function(r){return{m:m,p:(r||[]).filter(function(z){return z.name===name})[0]}}).catch(function(){return{m:m,p:null}});
  }));
  return pj.then(function(pres){
   pres.forEach(function(x){if(x.p&&s.pre.length<3)s.pre.push({home:x.m.home,away:x.m.away,hs:null,as:null,h:x.p.h,a:x.p.a,pts:null})});
   s.predone=true;
   var slice=ms.slice(s.depth,s.depth+12);s.depth+=slice.length;
   if(!slice.length){s.done=true;s.busy=false;draw();return}
   return Promise.all(slice.map(function(m){
    return rpc('match_picks',{p_mid:m.mid}).then(function(r){return{m:m,p:(r||[]).filter(function(z){return z.name===name})[0]}}).catch(function(){return{m:m,p:null}});
   })).then(function(res){
    res.forEach(function(x){
     if(!x.p||s.rows.length>=10)return;
     s.rows.push({home:x.m.home,away:x.m.away,hs:x.m.hs,as:x.m.as_,h:x.p.h,a:x.p.a,pts:spt({h:x.p.h,a:x.p.a},x.m.hs,x.m.as_)});
    });
    s.total=s.rows.reduce(function(t,r){return t+(r.pts||0)},0);
    if(s.rows.length>=10||s.depth>=ms.length)s.done=true;
    s.busy=false;draw();
   });
  });
 });
}
function openProf(uid){prof={uid:uid,name:null,form:undefined};tab='p';draw();(ALLB?Promise.resolve():loadAllB()).then(function(){var i;if(ALLB)for(i=0;i<ALLB.length;i++)if(ALLB[i].uid===uid)prof.name=ALLB[i].name;draw();if(prof.name)pfScan(uid,prof.name)});rpc('user_form',{p_uid:uid}).then(function(r){prof.form=r;draw()}).catch(function(){prof.form=null;draw()})}
function digits(v){return String(v==null?'':v).replace(/[\u0660-\u0669]/g,function(c){return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c))}).replace(/[\u06F0-\u06F9]/g,function(c){return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))}).replace(/[\s\u00A0]+/g,'')}
function matchOf(mid){var it=ms(30).filter(function(z){return z.mid===mid})[0];if(it)return it;
 var DD=(typeof D!=='undefined')?D:null;if(!DD||!DD.leagues)return null;
 Object.keys(DD.leagues).forEach(function(lg){(DD.leagues[lg].matches||[]).forEach(function(m){if(it)return;if(lg+'_'+m.date+'_'+m.home===mid)it={mid:mid,lg:lg,m:m,t:new Date(m.date).getTime()}})});
 return it||null}
function save(mid,m,h,a,scId,scName){var t=new Date(m.date).getTime();if(locked(mid,t))return Promise.resolve(false);
 if(DEMO){preds[mid]={h:h,a:a};if(scId)SC[mid]={id:String(scId),name:scName||''};else delete SC[mid];localStorage.setItem('kora_pred',JSON.stringify(preds));return Promise.resolve(true)}
 var u=me(),body={uid:u.id,mid:mid,h:h,a:a,kickoff:m.date,home:m.home_ar,away:m.away_ar};
 if(scId){body.scorer_id=String(scId);body.scorer_name=scName||''}
 function done(){preds[mid]={h:h,a:a};if(scId)SC[mid]={id:String(scId),name:scName||''};else delete SC[mid];return true}
 return api('/rest/v1/predictions?on_conflict=uid,mid',{m:'POST',prefer:'resolution=merge-duplicates,return=minimal',body:body}).then(done).catch(function(e){
  var em=String((e&&e.message)||e||'');
  if(scId&&/scorer_|42703|PGRST204/.test(em)){delete body.scorer_id;delete body.scorer_name;
   return api('/rest/v1/predictions?on_conflict=uid,mid',{m:'POST',prefer:'resolution=merge-duplicates,return=minimal',body:body}).then(function(){preds[mid]={h:h,a:a};delete SC[mid];SCNEED=1;return true})}
  try{console.error('save',e)}catch(_){}return false})}
function tg(mid,btn){var open=!!CLOSED[mid];btn.textContent='...';btn.disabled=true;
 api('/rest/v1/matches?mid=eq.'+encodeURIComponent(mid),{m:'PATCH',prefer:'return=minimal',body:{pred_open:open}}).then(function(){if(open)delete CLOSED[mid];else CLOSED[mid]=1;draw()}).catch(function(){btn.disabled=false;btn.textContent='تحتاج تحديث القاعدة'})}
function rc(mid,btn){btn.textContent='...';btn.disabled=true;
 rpc('admin_close',{p_mid:mid}).then(function(){delete REOP[mid];delete CROWD[mid];draw()}).catch(function(){btn.disabled=false;btn.textContent='تحتاج تحديث القاعدة'})}
function ro(mid,t,btn){if(!(Date.now()>=t-900e3&&Date.now()<t))return;btn.textContent='...';btn.disabled=true;
 rpc('admin_reopen',{p_mid:mid}).then(function(){REOP[mid]=t;delete CLOSED[mid];delete CROWD[mid];draw()}).catch(function(){btn.disabled=false;btn.textContent='تحتاج تحديث القاعدة'})}
function cr(n){try{return (typeof crest==='function')?crest(n):''}catch(e){return ''}}
function msc(m){return '<span class="msc"><b dir="ltr">'+m.home_score+'</b><i>:</i><b dir="ltr">'+m.away_score+'</b></span>'}
function pkc(m,h,a){if(!m)return '<span class="sc n">'+h+' - '+a+'</span>';return '<span class="pkx"><span class="pp">'+cr(m.home_ar)+'<b class="n">'+h+'</b></span><i class="n">:</i><span class="pp"><b class="n">'+a+'</b>'+cr(m.away_ar)+'</span></span>'}
var RANKS=[[100,'حكيم الكورة'],[50,'خبير'],[30,'محلل'],[15,'ألتراس'],[5,'مشجع متحمس'],[0,'مشجع جديد']];
function rankOf(p){for(var i=0;i<RANKS.length;i++){if(p>=RANKS[i][0])return RANKS[i][1]}return 'مشجع جديد'}
function rkTier(p){for(var i=0;i<RANKS.length;i++){if(p>=RANKS[i][0])return RANKS.length-1-i}return 0}
var RCOL=[['#DCE3EC','#A9B6C6','#6B7A8C','#3E4A59'],['#F3E3C6','#D9B978','#9A7635','#6A4E1D'],['#CFE8E2','#8FC3B8','#4C8378','#2C5C53'],['#D3E0F2','#93AFD4','#54749E','#33506F'],['#E3D6EE','#B694CB','#7B5590','#543468'],['#F6E3B4','#DCB65E','#9C7620','#6B4E10']];
var RDEAD=['#E9EDF2','#C6CEDA','#98A3B2','#6B7686'];
function rkShape(t,c,b,d,a){
  if(t===0)return '<path d="M60 36 L104 78 L104 99 L60 57 L16 99 L16 78 Z" fill="'+b+'" stroke="'+d+'" stroke-width="2.6" stroke-linejoin="round"/><path d="M60 73 L104 115 L104 133 L60 91 L16 133 L16 115 Z" fill="'+c+'" stroke="'+d+'" stroke-width="2.6" stroke-linejoin="round"/>';
  if(t===1)return '<path d="M60.0 25.0 L73.5 61.4 L112.3 63.0 L81.9 87.1 L92.3 124.5 L60.0 103.0 L27.7 124.5 L38.1 87.1 L7.7 63.0 L46.5 61.4 Z" fill="'+b+'" stroke="'+d+'" stroke-width="3.2" stroke-linejoin="round"/><path d="M60.0 37.0 L66.2 53.5 L83.8 54.3 L70.0 65.2 L74.7 82.2 L60.0 72.5 L45.3 82.2 L50.0 65.2 L36.2 54.3 L53.8 53.5 Z" fill="'+c+'" stroke="none"/>';
  if(t===2)return '<g fill="'+b+'" stroke="'+d+'" stroke-width="2.6" stroke-linejoin="round"><path d="M74 56 L114 40 L110 60 L74 73 Z"/><path d="M74 71 L118 65 L114 86 L74 89 Z"/><path d="M74 88 L112 97 L106 114 L74 103 Z"/></g><g fill="'+b+'" stroke="'+d+'" stroke-width="2.6" stroke-linejoin="round" transform="translate(120,0) scale(-1,1)"><path d="M74 56 L114 40 L110 60 L74 73 Z"/><path d="M74 71 L118 65 L114 86 L74 89 Z"/><path d="M74 88 L112 97 L106 114 L74 103 Z"/></g><path d="M60 52 L78 80 L60 108 L42 80 Z" fill="'+c+'" stroke="'+d+'" stroke-width="2.6" stroke-linejoin="round"/><path d="M60 68 L68 80 L60 92 L52 80 Z" fill="'+a+'"/>';
  if(t===3)return '<path d="M60 6 L106 24 V72 C106 104 84 126 60 138 C36 126 14 104 14 72 V24 Z" fill="'+d+'"/><path d="M60 14 L98 28 V72 C98 98 80 116 60 128 C40 116 22 98 22 72 V28 Z" fill="'+b+'"/><path d="M60 22 L90 33 V72 C90 92 76 107 60 118 C44 107 30 92 30 72 V33 Z" fill="'+c+'"/><path d="M60 40 L67 58 L86 58 L71 70 L77 89 L60 78 L43 89 L49 70 L34 58 L53 58 Z" fill="'+a+'"/>';
  if(t===4)return '<path d="M45 96 L36 138 L60 124 L84 138 L75 96 Z" fill="'+b+'" stroke="'+d+'" stroke-width="2.6" stroke-linejoin="round"/><circle cx="60" cy="62" r="47" fill="'+d+'"/><circle cx="60" cy="62" r="40" fill="'+b+'"/><circle cx="60" cy="62" r="32" fill="'+c+'"/><path d="M60.0 36.0 L66.5 53.1 L84.7 54.0 L70.5 65.4 L75.3 83.0 L60.0 73.0 L44.7 83.0 L49.5 65.4 L35.3 54.0 L53.5 53.1 Z" fill="'+a+'"/>';
  if(t===5)return '<path d="M24 100 L24 48 L43 74 L60 33 L77 74 L96 48 L96 100 Z" fill="'+b+'" stroke="'+d+'" stroke-width="2.6" stroke-linejoin="round"/><rect x="24" y="104" width="72" height="21" rx="4" fill="'+c+'" stroke="'+d+'" stroke-width="2.6"/><circle cx="24" cy="46" r="6.5" fill="'+a+'"/><circle cx="60" cy="31" r="6.5" fill="'+a+'"/><circle cx="96" cy="46" r="6.5" fill="'+a+'"/><circle cx="42" cy="114" r="4.2" fill="'+a+'"/><circle cx="60" cy="114" r="4.2" fill="'+a+'"/><circle cx="78" cy="114" r="4.2" fill="'+a+'"/>';
  return ''}
function rkSvg(tier,dead,sz,lk){
 var P=(dead||lk)?RDEAD:RCOL[tier],c=P[0],b=P[1],d=P[2],a=P[3];
 var crack=dead?'<path d="M52 34 L60 56 L50 68 L60 88" fill="none" stroke="#3A434F" stroke-width="3.4" stroke-linejoin="round"/>':'';
 var lkic=lk?'<span class="rklk"><svg viewBox="0 0 24 24" width="9" height="9" aria-hidden="true"><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#5B6573" stroke-width="2.6" stroke-linecap="round"/><rect x="5" y="11" width="14" height="10" rx="2.2" fill="#5B6573"/></svg></span>':'';
 return '<svg class="rkb'+(dead?' dead':'')+'" width="'+sz+'" height="'+Math.round(sz*1.18)+'" viewBox="0 0 120 142" aria-hidden="true">'+rkShape(tier,c,b,d,a)+crack+'</svg>'+lkic}
function ordAr(n){var M={1:'الأول',2:'التاني',3:'التالت',4:'الرابع',5:'الخامس',6:'السادس',7:'السابع',8:'الثامن',9:'التاسع',10:'العاشر'};return M[n]||('المركز '+n)}
function rankLine(){
 var p=myPts(),nr=nextRank(p),s='رتبتك: '+rankOf(p);
 if(STATS&&STATS.tot&&STATS.pos)s+=' · '+ordAr(STATS.pos)+' من '+STATS.tot;
 if(nr)s+='<br>'+ptNeed(nr[0]-p,nr[1]);
 else s+=' · أعلى رتبة';
 return s}
function rankTrack(p){
 var cur=rkTier(p),i,em='',pc;
 for(i=0;i<6;i++){pc=((i+0.5)/6*100).toFixed(3);var lk=i>cur;em+='<i class="rkti'+(i===cur?' on':'')+(lk?' lk':'')+'" style="right:'+pc+'%">'+rkSvg(i,false,i===cur?30:24,lk)+'</i>'}
 pc=((cur+0.5)/6*100).toFixed(3);
 return '<span class="rkt"><i class="rktb"></i><i class="rktf" style="width:'+pc+'%"></i>'+em+'<i class="rkta" style="right:'+pc+'%"><em></em><b class="n">'+p+'</b></i></span>'}
function rkBlock(p){
 var t=rkTier(p),nr=nextRank(p);
 return '<div class="bx rkbar">'
  +'<div class="rkbt">'+rkSvg(t,false,26)
  +'<span class="rkbn">رتبتك: <b>'+rankOf(p)+'</b></span>'
  +'<span class="rkbp">'+ptTxt(p)+'</span></div>'
  +rankTrack(p)
  +'<div class="rkbf">'+(nr?ptNeed(nr[0]-p,nr[1]):'أعلى رتبة')+'</div>'
  +'</div>'}
function rkSync(){
 var vm=document.getElementById('v-matches'),ex=document.getElementById('rkbar');
 if(!vm)return;
 if(!me()){if(ex)ex.remove();return}
 var hr=document.getElementById('hero');if(!hr)return;
 if(!ex){ex=document.createElement('div');ex.id='rkbar';vm.insertBefore(ex,hr)}
 var h=rkBlock(myPts());if(ex.innerHTML!==h)ex.innerHTML=h}
try{new MutationObserver(function(){try{rkSync()}catch(e){}}).observe(document.getElementById('v-matches'),{childList:true})}catch(e){}
setTimeout(function(){try{rkSync()}catch(e){}},900);
setTimeout(function(){try{rkSync()}catch(e){}},2600);
document.addEventListener('visibilitychange',function(){try{rkSync()}catch(e){}});
function myPts(){if(STATS)return STATS.pts;var DD=(typeof D!=='undefined')?D:null;if(!DD)return 0;var s=0;Object.keys(DD.leagues).forEach(function(k){(DD.leagues[k].matches||[]).forEach(function(m){if(m.status!=='post')return;var p=preds[k+'_'+m.date+'_'+m.home];if(!p)return;var v=pts(p,m);if(v)s+=v})});return s}
/* ===== بونص الهداف: 5 نقاط لو توقعك هو اللي سجل · ملغي لو 0-0 أو مفيش داتا ===== */
function scesc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function scOK(lg,eid){return !!(eid&&lg&&lg!=='egy'&&typeof ESPN_SLUG!=='undefined'&&ESPN_SLUG[lg])}
function scLoad(mid,eid,lg,cb){
 var c=RS[mid];if(c){if(cb)cb(c);return c}
 if(!scOK(lg,eid)){RS[mid]={st:'no'};if(cb)cb(RS[mid]);return RS[mid]}
 RS[mid]={st:'load'};
 function settle(c2){RS[mid]=c2;if(cb)cb(c2)}
 try{fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/'+ESPN_SLUG[lg]+'/summary?event='+encodeURIComponent(eid))
  .then(function(r){return r.ok?r.json():null}).then(function(s){
    if(!s){settle({st:'err'});return}
    var c={st:'ok',teams:[],goals:[],n:0};
    (s.rosters||[]).forEach(function(t){
      var nm=(t.team&&(t.team.displayName||t.team.name))||'';
      var ps=((t.roster||[]).map(function(a){var at=a.athlete||{};return {id:String(at.id||''),name:at.displayName||at.fullName||''}}).filter(function(a){return a.id&&a.name}));
      if(ps.length)c.teams.push({n:nm,p:ps});
    });
    (s.keyEvents||[]).forEach(function(k){if(!k.scoringPlay)return;var ps=k.participants||[];var at=(ps[0]||{}).athlete||{};if(at.id)c.goals.push(String(at.id))});
    c.n=c.goals.length;
    if(c.teams.length){settle(c);return}
    var comp=((s.header||{}).competitions||[{}])[0],comps=comp.competitors||[],jobs=[];
    comps.forEach(function(x){var t=x.team||{};if(t.id)jobs.push({id:String(t.id),n:t.displayName||t.name||''})});
    if(!jobs.length){c.st='no';settle(c);return}
    var left=jobs.length;
    jobs.forEach(function(j){
      fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/'+ESPN_SLUG[lg]+'/teams/'+j.id+'/roster')
       .then(function(r){return r.ok?r.json():null}).then(function(tr){
         var ps=((tr&&tr.athletes)||[]).map(function(a){return {id:String(a.id||''),name:a.displayName||a.fullName||''}}).filter(function(a){return a.id&&a.name});
         if(ps.length)c.teams.push({n:j.n,p:ps});
       }).catch(function(){}).then(function(){if(--left<=0){if(!c.teams.length)c.st='no';settle(c)}});
    });
  }).catch(function(){settle({st:'err'})})}catch(e){settle({st:'err'})}
 return RS[mid]}
function scNmOf(mid){var c=RS[mid],s=SC[mid];if(s&&s.name)return s.name;
 if(c&&c.st==='ok'&&s&&s.id){for(var i=0;i<c.teams.length;i++){var p=c.teams[i].p;for(var j=0;j<p.length;j++)if(p[j].id===s.id)return p[j].name}}
 return s&&s.name?s.name:''}
function scPts(mid,p,m){
 if(!SC[mid]||!p)return null;
 if(!m||m.status!=='post')return null;
 var hs=m.home_score,as=m.away_score;if(hs==null||as==null)return null;
 if(hs===0&&as===0)return 0;
 var c=RS[mid];if(!c||c.st!=='ok')return null;
 return c.goals.indexOf(String(SC[mid].id))>=0?5:0}
function statTxt(m,fin){if(!m)return null;
 if(m.status==='post'||fin)return {t:'انتهى',c:'var(--mut)'};
 if(m.status==='in'){var d=String(m.detail||''),x=d.match(/^(\d+)(\+\d+)?/);
  if(x)return {t:'دقيقة '+x[0],c:'var(--g)'};
  if(/HT|half|استراحة/i.test(d))return {t:'استراحة',c:'var(--g)'};
  if(/2|ثاني|تاني/i.test(d))return {t:'الشوط التاني',c:'var(--g)'};
  return {t:'جارية',c:'var(--g)'}}
 return null}
/* ===== توقعك على صفحة الفريق ===== */
function tmTxt(mid,m){
 if(!preds[mid])return '';
 var p=preds[mid],r=null,sc=null;
 try{r=pts(p,m)}catch(e){}
 try{sc=scPts(mid,p,m)}catch(e){}
 var h='توقعك <b class="n">'+p.h+':'+p.a+'</b>';
 var nm=SC[mid]?scNmOf(mid):'';
 if(nm)h+=' · الهداف '+scesc(nm);
 if(m&&m.status==='post'){
  if(r!==null)h+=' · <b style="color:'+(r>0?'var(--g)':'var(--mut)')+'">'+(r>0?'+':'')+r+'</b>';
  if(sc===5)h+=' <b style="color:var(--g)">+5</b>';
  else if(SC[mid]&&sc===0)h+=' <span style="color:var(--mut)">ملغي</span>';
 }
 return h}
function tmPaint(){
 try{
  if(!me()||!preds)return;
  var box=document.getElementById('st-body');if(!box)return;
  var rows=box.querySelectorAll('button.m[data-m]'),kick=0;
  for(var i=0;i<rows.length;i++){
   var el=rows[i],mid=el.getAttribute('data-m');
   if(!mid||!preds[mid])continue;
   var it=null;try{it=findMatch(mid)}catch(e){}
   var m=it?it.m:null;
   if(m&&m.status==='post'&&SC[mid]&&!RS[mid]&&kick<6){kick++;scLoad(mid,m.eid,it.lg,function(){tmPaint()})}
   if(el.querySelector('.tmx'))continue;
   var h=tmTxt(mid,m);if(!h)continue;
   el.style.position='relative';
   var sp=document.createElement('span');
   sp.className='tmx';
   sp.setAttribute('style','position:absolute;inset-inline-start:16px;bottom:2px;font-size:10px;line-height:12px;color:var(--mut);max-width:calc(100% - 32px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;pointer-events:none');
   sp.innerHTML=h;
   el.appendChild(sp);
  }
 }catch(e){}}
var TMH=0;
function tmHook(){
 if(TMH)return;
 if(typeof window.openTeam==='function'){
  var o=window.openTeam;
  window.openTeam=function(){var r=o.apply(this,arguments);try{setTimeout(tmPaint,50)}catch(e){};return r};
  TMH=1}}
var SCSYNC=0;
function scSync(){
 if(SCSYNC||DEMO||!tok)return;SCSYNC=1;
 api('/rest/v1/matches?select=mid,kickoff&status=eq.post&scorers=is.null&order=kickoff.desc&limit=24').then(function(rows){
  var jobs=(rows||[]).map(function(r){var it=null;try{it=findMatch(r.mid)}catch(e){};return it&&it.m&&it.m.eid&&it.lg!=='egy'&&typeof ESPN_SLUG!=='undefined'&&ESPN_SLUG[it.lg]?{mid:r.mid,eid:it.m.eid,lg:it.lg}:null}).filter(Boolean).slice(0,10);
  var i=0;
  function next(){
   if(i>=jobs.length)return;var j=jobs[i++];
   fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/'+ESPN_SLUG[j.lg]+'/summary?event='+encodeURIComponent(j.eid))
    .then(function(r){return r.ok?r.json():null}).then(function(s){
      if(!s)return null;
      var st=(((s.header||{}).competitions||[{}])[0].status||{}).type||{};
      if(st.state!=='post')return null;
      var g=[];(s.keyEvents||[]).forEach(function(k){if(!k.scoringPlay)return;var ps=k.participants||[];var at=(ps[0]||{}).athlete||{};if(at.id)g.push({id:String(at.id),name:at.displayName||at.fullName||''})});
      return api('/rest/v1/matches?mid=eq.'+encodeURIComponent(j.mid),{m:'PATCH',prefer:'return=minimal',body:{scorers:g}});
    }).catch(function(){}).then(function(){next()});
  }
  next();
 }).catch(function(){});
}
function scSkel(x){
 var map={'ا':'a','أ':'a','إ':'a','آ':'a','ب':'b','ت':'t','ث':'t','ج':'j','ح':'h','خ':'k','د':'d','ذ':'d','ر':'r','ز':'z','س':'s','ش':'s','ص':'s','ض':'d','ط':'t','ظ':'z','ع':'a','غ':'g','ف':'f','ق':'k','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','ة':'h','و':'w','ي':'y','ى':'a','ئ':'y','ؤ':'w','ء':''};
 var out='';
 for(var i=0;i<x.length;i++){var ch=x[i],k=map[ch];out+=(k!==undefined?k:ch.toLowerCase())}
 return out.replace(/[^a-z0-9]/g,'').replace(/[aeiouy]/g,'')}
function scMatch(name,q){
 var n=String(name||'').toLowerCase(),qn=String(q||'').toLowerCase().trim();
 if(!qn)return true;
 if(n.indexOf(qn)>=0)return true;
 if(/[\u0600-\u06FF]/.test(qn)){
  var sk=scSkel(qn),ns=scSkel(n);
  if(!sk)return false;
  var j=0;for(var i=0;i<ns.length&&j<sk.length;i++)if(ns[i]===sk[j])j++;
  return j===sk.length}
 return false}
function scorerInner(mid,eid,lg,lock,cur){
 var c=RS[mid];
 if(!c)return '<div style="height:30px;display:flex;align-items:center;font-size:12px;color:var(--mut)">بنحمّل اللاعبين…</div>';
 if(c.st!=='ok'||!c.teams.length)return '';
 var nm=cur?(cur.name||scNmOf(mid)):'';
 if(lock)return '<div style="height:30px;display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:12px"><span style="color:var(--mut)">الهداف</span><b style="font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+scesc(nm||'—')+'</b></div>';
 return '<div data-sco="'+mid+'" style="height:30px;display:flex;align-items:center;gap:6px;font-size:12px;border:1px solid var(--line);background:#fff;padding:0 8px;cursor:pointer">'
  +'<span style="color:var(--mut);white-space:nowrap">الهداف</span>'
  +'<span style="flex:1;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:'+(nm?'var(--ink)':'var(--mut)')+'">'+scesc(nm||'اختار اللاعب')+'</span>'
  +(nm?'<span data-scc="'+mid+'" style="color:var(--mut);padding:0 2px;font-size:14px;line-height:1">×</span>':'')
  +'<span style="width:0;height:0;border-left:3px solid transparent;border-right:3px solid transparent;border-top:4px solid var(--mut);display:inline-block"></span></div>'}
function scorerBox(mid,eid,lg,lock,cur){
 if(!scOK(lg,eid))return '';
 var c=RS[mid];
 if(!c){scLoad(mid,eid,lg,function(){var el=document.querySelector('[data-scr="'+mid+'"]');if(el){el.innerHTML=scorerInner(mid,eid,lg,lock,SC[mid]);scWire(mid)}});return '<div class="scr" data-scr="'+mid+'" style="margin-top:6px">'+scorerInner(mid,eid,lg,lock,SC[mid])+'</div>'}
 var inner=scorerInner(mid,eid,lg,lock,cur);
 if(!inner)return '';
 return '<div class="scr" data-scr="'+mid+'" style="margin-top:6px">'+inner+'</div>'}
function scWire(mid){
 var box=document.querySelector('[data-scr="'+mid+'"]');if(!box)return;
 var trig=box.querySelector('[data-sco]'),clr=box.querySelector('[data-scc]');
 if(trig)trig.onclick=function(e){if(e&&e.stopPropagation)e.stopPropagation();scSheet(mid)};
 if(clr)clr.onclick=function(e){if(e&&e.stopPropagation)e.stopPropagation();delete SC[mid];var it=null;try{it=findMatch(mid)}catch(x){};box.innerHTML=scorerInner(mid,it&&it.m?it.m.eid:null,it?it.lg:'',false,null);scWire(mid)};
}
var SCSH=null;
function scSheetClose(){if(SCSH){try{SCSH.remove()}catch(e){}SCSH=null}}
function scSheet(mid){
 scSheetClose();
 var c=RS[mid];if(!c||c.st!=='ok'||!c.teams.length)return;
 var d=document.createElement('div');
 d.id='scsh';
 d.setAttribute('style','position:fixed;inset:0;z-index:99990;background:rgba(0,0,0,.35);display:flex;align-items:flex-end');
 d.innerHTML='<div style="background:var(--card);width:100%;max-width:460px;margin:0 auto;max-height:72vh;display:flex;flex-direction:column;border-top:1px solid var(--line)">'
  +'<div style="display:flex;align-items:center;gap:8px;padding:8px;border-bottom:1px solid var(--line)"><b style="font-size:12px;white-space:nowrap">الهداف</b><input id="scq" placeholder="دوّر على لاعب" style="flex:1;height:30px;font-size:12px;margin:0;border:1px solid var(--line);background:#fff;padding:0 8px;min-width:0"><span id="scx" style="font-size:18px;line-height:1;color:var(--mut);padding:0 6px;cursor:pointer">×</span></div>'
  +'<div id="scl" style="overflow:auto"></div></div>';
 document.body.appendChild(d);SCSH=d;
 function drawList(){
  var q=(document.getElementById('scq')||{}).value||'',cur=SC[mid],h='';
  c.teams.forEach(function(t){
   var ps=t.p.filter(function(pl){return scMatch(pl.name,q)});
   if(!ps.length)return;
   h+='<div style="padding:5px 10px;font-size:11px;color:var(--mut);background:#f6f6f4;border-bottom:1px solid var(--line)">'+scesc(t.n)+'</div>';
   h+=ps.map(function(pl){return '<div data-scp="'+pl.id+'" style="padding:8px 10px;font-size:12px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;cursor:pointer"><span>'+scesc(pl.name)+'</span>'+(cur&&cur.id===pl.id?'<b style="color:var(--g)">✓</b>':'')+'</div>'}).join('');
  });
  var box=document.getElementById('scl');if(!box)return;
  box.innerHTML=h||'<div style="padding:16px;font-size:12px;color:var(--mut);text-align:center">مفيش لاعب بالاسم ده</div>';
  Array.prototype.forEach.call(box.querySelectorAll('[data-scp]'),function(x){x.onclick=function(){
   var pid=x.getAttribute('data-scp'),pn=x.querySelector('span')?x.querySelector('span').textContent:'';
   SC[mid]={id:pid,name:pn};
   var el=document.querySelector('[data-scr="'+mid+'"]'),it=null;try{it=findMatch(mid)}catch(e){}
   if(el){el.innerHTML=scorerInner(mid,it&&it.m?it.m.eid:null,it?it.lg:'',false,SC[mid]);scWire(mid)}
   scSheetClose()}});
 }
 d.onclick=function(e){if(e.target===d)scSheetClose()};
 var q=document.getElementById('scq');
 if(q){q.oninput=drawList;setTimeout(function(){try{q.focus()}catch(e){}},60)}
 var x=document.getElementById('scx');if(x)x.onclick=scSheetClose;
 drawList();
}

function card(x){var h='',adm=isAdmin();var m=x.m,p=preds[x.mid],lock=locked(x.mid,x.t),done=m.status==='post',r=p?pts(p,m):null;if(done)return '';var stt=statTxt(m,isFin(x));
   h+='<div class="bx"><div class="row"><span class="tm">'+cr(m.home_ar)+esc(m.home_ar)+'</span><span class="sc"><span class="mt" style="font-size:10px;color:var(--mut);margin:0 2px">توقعك</span><input class="n sc2" inputmode="numeric" maxlength="2" data-m="'+x.mid+'" data-s="a" value="'+(p?p.a:'')+'"'+(lock?' disabled':'')+'><b>:</b><input class="n sc2" inputmode="numeric" maxlength="2" data-m="'+x.mid+'" data-s="h" value="'+(p?p.h:'')+'"'+(lock?' disabled':'')+'></span><span class="tm a">'+esc(m.away_ar)+cr(m.away_ar)+'</span></div>'
   +scorerBox(x.mid,m.eid,x.lg,lock,SC[x.mid])+'<div class="mt"><span>'+esc(LN[x.lg]||'')+' · <span class="n">'+dtxt(x.t)+'</span>'+(stt?' · <b class="n" style="color:'+stt.c+'">'+stt.t+'</b>':'')+'</span><span>'
   +(done?'<span>'+msc(m)+(r!=null?' · <b class="ok">+'+r+'</b>':'')+'</span>'
     :lock?((p?'<span class="bt ok svl">محفوظ ✓</span>':'')+(adm&&Date.now()<x.t?(Date.now()>=x.t-900e3?'<button class="bt o" data-ro="'+x.mid+'" data-t="'+x.t+'">افتح</button>':'<button class="bt o" data-tg="'+x.mid+'">افتح</button>'):''))
     :'<button class="bt'+(p?' ok':'')+'" data-sv="'+x.mid+'"'+(p?' disabled':'')+'>'+(p?'محفوظ ✓':'حفظ')+'</button>'+(adm?(reop(x.mid,x.t)?' <button class="bt o" data-rc="'+x.mid+'">اقفل</button>':' <button class="bt o" data-tg="'+x.mid+'">اقفل</button>'):''))
   +'</span></div>'
   +(done?'':'<div class="ct" style="margin-top:6px"><span><b>'+(reop(x.mid,x.t)?'اتفتح للتعديل لحد <bdi dir="ltr">'+hm(x.t)+'</bdi>':lock?(CLOSED[x.mid]?'مقفول':'مقفول من <bdi dir="ltr">'+hm(x.t-900e3)+'</bdi>'):'مفتوح · يقفل <bdi dir="ltr">'+hm(x.t-900e3)+'</bdi>')+'</b></span></div>')
   +extra(x.mid,m,x.t)+(SCNEED?'<div class="ct" style="margin-top:4px"><span>بونص الهداف محتاج تحديث القاعدة</span></div>':'')+(isAdmin()?dfBtn(x):'')+'</div>';return h}
var ORDER=['eng','egy','esp','ucl','uel','uecl','caf','ccaf','ita','ger','fra','ksa'],DEFL=['eng','egy','esp','ucl','uel','uecl','caf','ccaf'];
var LF={eng:'الدوري الإنجليزي',egy:'الدوري المصري',esp:'الدوري الإسباني',ita:'الدوري الإيطالي',ger:'الدوري الألماني',fra:'الدوري الفرنسي',ksa:'الدوري السعودي',ucl:'دوري أبطال أوروبا',uel:'الدوري الأوروبي',uecl:'دوري المؤتمر',caf:'أبطال أفريقيا',ccaf:'الكونفدرالية'};
function fxn(){var f=FX||{},l=(f.l&&f.l.length?f.l:DEFL).slice();['egy','eng'].forEach(function(k){if(l.indexOf(k)<0)l.push(k)});return{l:l,pin:f.pin||[],hide:f.hide||[]}}
function isDef(x){var f=fxn();return f.hide.indexOf(x.mid)<0&&(f.pin.indexOf(x.mid)>=0||f.l.indexOf(x.lg)>=0)}
/* ماتش خلص: مش يفضل في توقعاتي. 150 دقيقة بعد البداية = خلص حتى لو الداتا متأخرة */
function isFin(x){if(x.m.status==='post')return true;var r=RM[x.mid];if(r&&r.status==='post')return true;return Date.now()>x.t+9e6}
/* توقعاتي اللي خلصت: من الداتا + نتيجة السيرفر لو الداتا لسه متأخرة */
function finList(){var out=[],DD=(typeof D!=='undefined')?D:null;if(!DD)return out;
 Object.keys(DD.leagues).forEach(function(k){(DD.leagues[k].matches||[]).forEach(function(m){var mid=k+'_'+m.date+'_'+m.home,p=preds[mid];if(!p)return;
  var t=new Date(m.date).getTime(),r=RM[mid],hs=m.home_score,as=m.away_score;
  if(r&&r.status==='post'&&r.hs!=null){hs=r.hs;as=r.as_}
  if(!(m.status==='post'||(r&&r.status==='post')||Date.now()>t+9e6))return;
  var mm={};for(var kk in m)mm[kk]=m[kk];mm.home_score=hs;mm.away_score=as;mm.status='post';
  out.push({mid:mid,lg:k,m:mm,p:p,t:t,r:(hs!=null&&as!=null)?pts(p,mm):null})})});
 out.sort(function(a,b){return b.t-a.t});return out}


function loadFx(){if(DEMO)return Promise.resolve();return api('/rest/v1/pred_cfg?select=v&k=eq.fixtures').then(function(r){FX=(r&&r[0]&&r[0].v)||null}).catch(function(){FX=null})}
function saveFx(){FX=fxn();FXERR=false;return api('/rest/v1/pred_cfg?on_conflict=k',{m:'POST',prefer:'resolution=merge-duplicates,return=minimal',body:{k:'fixtures',v:FX}}).catch(function(){FXERR=true}).then(draw)}
function togL(k){if(k==='eng'||k==='egy')return;var f=fxn(),i=f.l.indexOf(k);if(i>=0)f.l.splice(i,1);else f.l.push(k);FX=f;saveFx()}
function togDef(mid,lg){var f=fxn(),hi=f.hide.indexOf(mid),pi=f.pin.indexOf(mid);
 if(isDef({mid:mid,lg:lg})){if(pi>=0)f.pin.splice(pi,1);else f.hide.push(mid)}
 else{if(hi>=0)f.hide.splice(hi,1);if(f.l.indexOf(lg)<0&&f.pin.indexOf(mid)<0)f.pin.push(mid)}
 FX=f;saveFx()}
function dfBtn(x){return '<button class="bt o" style="margin-top:8px;font-size:11px;padding:4px 10px" data-df="'+x.mid+'" data-lg="'+x.lg+'">'+(isDef(x)?'شيل من الأساسي':'ضيف للأساسي')+'</button>'}
function nrm(t){return String(t||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim()}
function safeList(){try{return listHtml()}catch(e){try{console.error('list',e)}catch(_){}
 return '<div class="bx" style="padding:18px 14px;text-align:center"><p style="color:var(--mut)">مش لاقي الماتشات دلوقتي · جرّب تحديث الصفحة</p></div>'}}
function listHtml(){var q=nrm(sq),h='';
 if(q){var R=ms(30).filter(function(x){return !isFin(x)&&nrm(x.m.home_ar+' '+x.m.away_ar).indexOf(q)>=0}).slice(0,40);
  if(!R.length)return '<p style="color:var(--mut)">مفيش ماتش بالاسم ده</p>';
  return R.map(function(x){return '<div class="ct" style="margin:8px 0 2px"><span>'+(LF[x.lg]||x.lg)+'</span></div>'+card(x)}).join('')}
 var g={};ms().forEach(function(x){if(isDef(x)&&!isFin(x))(g[x.lg]=g[x.lg]||[]).push(x)});
 var ks=ORDER.filter(function(k){return g[k]});Object.keys(g).forEach(function(k){if(ks.indexOf(k)<0)ks.push(k)});
 ks.forEach(function(k){var c='';g[k].forEach(function(x){try{c+=card(x)}catch(e){}});if(c)h+='<h3>'+(LF[k]||k)+'</h3>'+c});
 if(h)return h;
 var fn=0;try{fn=finList().length}catch(e){}
 return '<div class="bx" style="padding:18px 14px;text-align:center"><p style="color:var(--mut);margin-bottom:10px">مفيش ماتشات جاية دلوقتي</p>'
 +(fn?'<button class="bt" data-t="f">توقعاتك اللي خلصت <b class="n">('+fn+')</b></button>':'')+'</div>'}
function wc(root){
 root.querySelectorAll('[data-tg]').forEach(function(x){x.onclick=function(){tg(x.dataset.tg,x)}});
 root.querySelectorAll('[data-rc]').forEach(function(x){x.onclick=function(){rc(x.dataset.rc,x)}});
 root.querySelectorAll('[data-ro]').forEach(function(x){x.onclick=function(){ro(x.dataset.ro,+x.dataset.t,x)}});
 root.querySelectorAll('[data-df]').forEach(function(x){x.onclick=function(){togDef(x.dataset.df,x.dataset.lg)}});
 root.querySelectorAll('[data-pk]').forEach(function(x){x.onclick=function(){pickToggle(x.dataset.pk)}});
 root.querySelectorAll('[data-apk]').forEach(function(x){x.onclick=function(){apkLoad(x.dataset.apk)}});
 root.querySelectorAll('[data-sv]').forEach(function(x){
  var mid=x.dataset.sv,ins=root.querySelectorAll('input[data-m="'+mid+'"]');
  function idle(t,cls,delay){x.textContent=t;x.classList.remove('ok','warn');if(cls)x.classList.add(cls);
   if(delay)setTimeout(function(){if(x.dataset.busy)return;x.textContent='حفظ';x.classList.remove('ok','warn')},delay)}
  ins.forEach(function(i){i.addEventListener('input',function(){if(x.dataset.busy)return;x.disabled=false;x.textContent='حفظ';x.classList.remove('ok','warn')})});
  x.onclick=function(){var A=digits(ins[0].value),H=digits(ins[1].value);
   if(A===''||H===''||isNaN(A)||isNaN(H)){idle('اكتب النتيجة','warn',1600);return}
   var it=matchOf(mid);if(!it){idle('مش لاقي الماتش','warn',1800);return}
   var sel=root.querySelector('select[data-sc="'+mid+'"]'),scId=sel?sel.value:'',scNm='';
   if(sel&&sel.value){var op=sel.options[sel.selectedIndex];scNm=(op&&op.getAttribute('data-n'))||op.textContent||''}
   x.dataset.busy='1';x.disabled=true;idle('...');
   save(mid,it.m,+H,+A,scId,scNm).then(function(ok){delete x.dataset.busy;
    if(ok){preds[mid]={h:+H,a:+A};x.disabled=true;x.classList.remove('warn');x.classList.add('ok');x.textContent='محفوظ ✓';
     try{rebuildCta()}catch(e){}try{rkSync()}catch(e){}}
    else{x.disabled=false;idle('حاول تاني','warn',2200)}})}})}
function fxView(){var f=fxn();
 var rows=ORDER.map(function(k){var on=f.l.indexOf(k)>=0,fx=(k==='eng'||k==='egy');
  return '<button class="fxr'+(on?' on':'')+'" data-fl="'+k+'"'+(fx?' disabled':'')+'><span>'+LF[k]+'</span>'+(fx?'<i class="tag">ثابت</i>':'<i class="ck">'+(on?'✓':'+')+'</i>')+'</button>'}).join('');
 return '<h3>الدوريات الأساسية في توقعاتي</h3><div class="fxl">'+rows+'</div><div class="ct"><span>الإنجليزي والمصري ثابتين وأول حاجة · الماتشات المثبتة: <b class="n">'+f.pin.length+'</b> · المخفية: <b class="n">'+f.hide.length+'</b></span></div>'+(FXERR?'<div class="ct" style="color:var(--g)"><span>تحتاج تحديث القاعدة</span></div>':'')}
function fixScroll(){try{var p=document.getElementById('pd');if(!p)return;var hd=document.querySelector('header');var off=(hd?hd.offsetHeight:0)+14;var y=p.getBoundingClientRect().top+window.pageYOffset-off;if(window.pageYOffset>y)window.scrollTo(0,y)}catch(e){}}
function draw(){try{rkSync()}catch(e){}if(window.PRED_Q){sq=window.PRED_Q;window.PRED_Q='';tab='m'}
 var el=$('pd');if(!el)return;var u=me(),adm=isAdmin();try{hdrDraw(u)}catch(e){}
 try{rebuildCta()}catch(e){}
 if(tab==='ad'&&!adm)tab='m';
 if(!u){el.innerHTML='<div class="bx so" style="text-align:center;padding:24px"><p style="margin-bottom:6px;font-weight:700">توقّع نتائج الماتشات واكسب نقاط</p><p style="color:var(--mut);margin-bottom:14px">النتيجة بالظبط = 3 نقاط، الفايز بس = نقطة</p><button class="bt" id="pg" style="width:100%">دخول بحساب جوجل</button></div>';
  $('pg').onclick=signIn;
  return}
 var h='<div class="top"><span>'+esc(u.name)+(DEMO?' (تجربة)':'')+(adm?' · مدير':'')+'</span>'+(DEMO?'':'<button class="bt o" id="po">خروج</button>')+'</div>'+rkBlock(myPts())+'<div class="tabs"><button data-t="m" class="'+(tab==='m'?'on':'')+'">توقعاتي</button><button data-t="f" class="'+(tab==='f'?'on':'')+'">انتهت</button><button data-t="l" class="'+(tab==='l'||tab==='p'?'on':'')+'">الترتيب</button>'+(adm?'<button data-t="ad" class="'+(tab==='ad'?'on':'')+'">الأدمن</button>':'')+'</div>';
 if(tab==='p'&&prof)h+=profView();
 else if(tab==='ad'&&adm)h+=admView();
 else if(tab==='l'){var k=per+'|'+lgf,R=DEMO?null:LBC[k];
  if(!DEMO)h+='<div class="sub">'+[['all','الكل'],['w','الأسبوع'],['m','الشهر']].map(function(p){return '<button data-per="'+p[0]+'" class="'+(per===p[0]?'on':'')+'">'+p[1]+'</button>'}).join('')+'</div><select class="pin" id="lgs"><option value="">كل الدوريات</option>'+Object.keys(LN).map(function(l){return '<option value="'+l+'"'+(lgf===l?' selected':'')+'>'+LN[l]+'</option>'}).join('')+'</select>';
  if(DEMO)h+=board.map(function(x,i){return'<div class="lb'+(x.me?' me':'')+'"><b class="n">'+(i+1)+'</b><span>'+esc(x.n)+'</span><span class="pts n">'+x.p+'</span></div>'}).join('');
  else if(R===undefined)h+='<p style="color:var(--mut)">...</p>';
  else if(R===null)h+='<p style="color:var(--mut)">محتاج تحديث القاعدة</p>';
  else h+=R.length?R.slice(0,100).map(function(x,i){return'<div class="lb'+(x.uid===u.id?' me':'')+'" data-u="'+x.uid+'"><b class="n">'+(i+1)+'</b><span>'+esc(x.name)+'<br><span style="font-size:11px;color:var(--mut)">'+rankOf(x.points)+'</span></span><span class="pts n">'+x.points+'</span></div>'}).join(''):'<p style="color:var(--mut)">لسه مفيش ترتيب</p>'}
 else if(tab==='f'){var FF=[];try{FF=finList()}catch(e){FF=[]}
  if(STATS&&STATS.todayN)h+='<div class="bx" style="display:flex;justify-content:space-between"><span>النهارده · <b class="n">'+STATS.todayN+'</b> ماتش</span><b class="n" style="color:var(--g)">'+(STATS.today>0?'+':'')+STATS.today+' نقطة</b></div>';
  if(!FF.length)h+='<p style="color:var(--mut)">لسه مفيش توقعات خلصت</p>';
  if(FF.length){var kick=FF.filter(function(x){return SC[x.mid]&&!RS[x.mid]}).slice(0,12),left=kick.length;
   kick.forEach(function(x){scLoad(x.mid,x.m.eid,x.lg,function(){if(--left<=0){try{draw()}catch(e){}}})})}
  FF.slice(0,60).forEach(function(x){var m=x.m;
   h+='<div class="bx"><div class="row"><span class="tm">'+cr(m.home_ar)+esc(m.home_ar)+'</span>'+msc(m)+'<span class="tm a">'+esc(m.away_ar)+cr(m.away_ar)+'</span></div>'
   +'<div class="mt"><span>'+esc(LF[x.lg]||LN[x.lg]||'')+' · <span class="n">'+dtxt(x.t)+'</span></span><span>'+(x.r==null?'<span class="n" style="color:var(--mut)">—</span>':x.r===3?'<b class="ok n">+3 دقيق</b>':x.r===1?'<b class="ok n">+1 فايز</b>':'<span class="n" style="color:var(--mut)">0</span>')+'</span></div>'
   +'<div class="mt"><span>توقعك '+pkc(x.m,x.p.h,x.p.a)+(SC[x.mid]?' · الهداف: <b>'+esc(scNmOf(x.mid)||'—')+'</b>':'')+'</span>'+(SC[x.mid]&&RS[x.mid]?(scPts(x.mid,x.p,m)>0?'<b class="ok n">+5 هداف</b>':'<span style="color:var(--mut)">ملغي</span>'):'')+'</div>'+extra(x.mid,m,x.t)+'</div>'})}
  else{h+=dash()+'<input class="pin" id="pq" placeholder="دوّر على ماتش أو فريق" value="'+esc(sq)+'"><div id="pdl">'+safeList()+'</div>'}
 var foc=document.activeElement&&document.activeElement.id==='pq',focA=document.activeElement&&document.activeElement.id==='apq';
 el.innerHTML=h;var po=$('po');if(po)po.onclick=signOut;
try{el.querySelectorAll('.scr[data-scr]').forEach(function(b){scWire(b.getAttribute('data-scr'))})}catch(e){}
 el.querySelectorAll('[data-t]').forEach(function(x){x.onclick=function(){tab=x.dataset.t;if(tab==='ad')ADM=undefined;draw();(tab==='l'?loadBoard():tab==='ad'?loadAdmin():Promise.resolve()).then(draw);fixScroll()}});
 el.querySelectorAll('[data-per]').forEach(function(x){x.onclick=function(){per=x.dataset.per;draw();loadBoard().then(draw)}});
 var ls=$('lgs');if(ls)ls.onchange=function(){lgf=ls.value;draw();loadBoard().then(draw)};
 el.querySelectorAll('[data-u]').forEach(function(x){x.onclick=function(){openProf(x.dataset.u)}});
  var pb=el.querySelector('[data-pb]');if(pb)pb.onclick=function(){tab='l';draw()};var pfm=el.querySelector('[data-pfm]');if(pfm)pfm.onclick=function(){if(prof&&prof.name)pfScan(prof.uid,prof.name)};
 wc(el);
 el.querySelectorAll('[data-fl]').forEach(function(x){x.onclick=function(){togL(x.dataset.fl)}});
 var pq=$('pq');if(pq)pq.oninput=function(){sq=pq.value;var l=$('pdl');l.innerHTML=listHtml();wc(l)};
 var apq=$('apq');if(apq)apq.oninput=function(){apk.q=apq.value;var l=$('apm');if(l){l.innerHTML=apkListHtml();wc(l)}};
 if(foc&&pq){pq.focus();try{pq.setSelectionRange(pq.value.length,pq.value.length)}catch(e){}}
 if(focA&&apq){apq.focus();try{apq.setSelectionRange(apq.value.length,apq.value.length)}catch(e){}}}
function start(){renew().then(function(){loadPreds().then(loadClosed).then(loadFx).then(function(){draw();return loadStats()}).then(draw).then(function(){try{setTimeout(scSync,2500)}catch(e){}try{var n=0,iv=setInterval(function(){tmHook();if(TMH||++n>40)clearInterval(iv)},250)}catch(e){}})})}
/* زرار «توقع وخد رتبة» في صفحة الماتش، بنفس شكل زرار «أين أشاهد» */
var ctaSt=document.createElement('style');
ctaSt.textContent='.pdcta{margin:12px 0 0}.pdcta>button{width:100%;padding:11px;border:1px solid var(--g);background:var(--g);color:#fff;font-weight:800;font-size:14px;border-radius:0;cursor:pointer}';
ctaSt.textContent+='.pmr{display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;font-size:11.5px;font-weight:700;color:var(--mut);margin-top:7px}.pmr .rkb{flex:none}.pmr2{display:flex;align-items:center;gap:8px;margin-top:10px;padding:9px 11px;border:1px solid var(--line);background:var(--card);font-size:11.5px;font-weight:700;color:var(--mut);line-height:1.6}.pmr2 .rkb{flex:none}.pmr2 b{color:var(--text)}@keyframes rkdie{0%{transform:none;filter:none}12%{transform:scale(1.08) rotate(-3deg);filter:brightness(1.35)}22%{transform:translateX(3px) rotate(2deg)}30%{transform:translateX(-3px)}70%{filter:grayscale(1) brightness(.9);opacity:.85}100%{filter:grayscale(1) brightness(.75);opacity:.5;transform:none}}.rkb.dead{animation:rkdie .9s ease-out 1 both}.pdmine{width:100%!important;box-sizing:border-box}.rkt{display:block;position:relative;height:48px;margin-top:10px}.rktb,.rktf{position:absolute;top:10px;height:3px;border-radius:2px}.rktb{right:0;left:0;background:var(--line)}.rktf{right:0;background:#39424F}.rkti{position:absolute;top:11px;transform:translate(50%,-50%);opacity:.85}.rkti.on{opacity:1;filter:none}.rkti.lk{opacity:.6}.rkti .rklk{position:absolute;bottom:-1px;left:-1px;line-height:0;display:block}.rkta{position:absolute;top:26px;transform:translateX(50%);text-align:center;color:#39424F;font-style:normal}.rkta em{display:block;width:0;height:0;margin:0 auto;border-left:4px solid transparent;border-right:4px solid transparent;border-bottom:5px solid #39424F}.rkta b{display:block;font-size:11px;font-weight:800;line-height:1.3}.pmr2{flex-wrap:wrap}.pmr2 .rkt{flex-basis:100%}.rkbar{background:var(--card);border:1px solid var(--line);border-radius:20px;margin-bottom:8px;padding:11px 12px 4px}.rkbar .rkbt{display:flex;align-items:center;gap:8px}.rkbar .rkbn{font-size:12px;font-weight:700;color:var(--mut)}.rkbar .rkbn b{color:var(--text);font-size:13px}.rkbar .rkbp{margin-inline-start:auto;font-size:11.5px;font-weight:700;color:var(--mut)}.rkbar .rkbp b{color:var(--text);font-size:14px}.rkbar .rkt{height:46px;margin-top:6px}.rkbar .rkbf{font-size:11px;font-weight:700;color:var(--mut);text-align:center;padding-bottom:4px}#rkbar{margin-bottom:8px}';
document.head.appendChild(ctaSt);
function rebuildCta(){
 var m;try{m=CURM}catch(e){return}
 if(!m)return;
 var body=document.getElementById('sm-body');if(!body)return;
 var old=body.querySelector('.pdcta');if(old)old.remove();
 var u=me(),p=preds[m.mid];
 if(m.status==='post'){
  if(!u||!p)return;
  var rr=null;try{rr=pts(p,m)}catch(e){}
  var dd=(rr===0);
  var w2=document.createElement('div');w2.className='pdcta';
  w2.innerHTML='<div class="pmr2">'+rkSvg(rkTier(myPts()),dd,30)+'<span>توقعك <b class="n" dir="ltr">'+p.h+' : '+p.a+'</b>'+(rr===null?'':' · '+(rr===3?'نتيجة دقيقة':rr===1?'فايز صح':'خسرت'))+'<br>'+rankLine()+'</span>'+rankTrack(myPts())+'</div>';
  if(dd){try{window.__rkdead=window.__rkdead||{};if(!window.__rkdead[m.mid]){window.__rkdead[m.mid]=1;var rk=w2.querySelector('.rkb');if(rk){rk.classList.remove('dead');void rk.offsetWidth;rk.classList.add('dead')}}}catch(e){}}
  var ww0=body.querySelector('.ww'),ch0=body.querySelector('.chips');
  if(ww0)ww0.insertAdjacentElement('afterend',w2);else if(ch0)ch0.insertAdjacentElement('afterend',w2);else body.insertBefore(w2,body.firstChild);
  return}
 
 if(!p&&locked(m.mid,new Date(m.date).getTime()))return;
 var w=document.createElement('div');w.className='pdcta';
 if(u&&p){
  w.innerHTML='<button type="button" class="pdmine"><span class="pml">توقعك</span><span class="pmp"><span class="pmt">'+cr(CURM.home_ar)+'<em>'+esc(CURM.home_ar)+'</em></span><b class="n">'+p.h+'</b><i>:</i><b class="n">'+p.a+'</b><span class="pmt">'+cr(CURM.away_ar)+'<em>'+esc(CURM.away_ar)+'</em></span></span><span class="pmr">'+rkSvg(rkTier(myPts()),false,30)+'<span>'+rankLine()+'</span></span>'+rankTrack(myPts())+'</button>'}
 else w.innerHTML='<button type="button">توقع وخد رتبة</button>';
 w.querySelector('button').onclick=function(){window.PRED_Q=m.home_ar;b.click()};
 var ww=body.querySelector('.ww'),ch=body.querySelector('.chips');
 if(ww)ww.insertAdjacentElement('afterend',w);else if(ch)ch.insertAdjacentElement('afterend',w);else body.insertBefore(w,body.firstChild)}
function rebuildCrowd(){
 var m;try{m=CURM}catch(e){return}
 if(!m||!m.mid)return;
 var body=document.getElementById('sm-body');if(!body)return;
 var old=body.querySelector('.pdcrowd');if(old)old.remove();
 if(DEMO)return;
 var t=new Date(m.date).getTime(),now=Date.now();
 var w=document.createElement('div');w.className='pdcrowd';
 if(now<t-900e3){w.innerHTML='<div class="crdn">توقعات الناس مخفية · بتظهر بعد قفل التوقع <bdi dir="ltr">'+hm(t-900e3)+'</bdi></div>'}
 else{crowd(m.mid);var c=CROWD[m.mid];
  if(c&&c.n>0){var P=function(v){return Math.round(v*100/c.n)+'%'};
   w.innerHTML='<div class="crdh">توقعات الناس · <b class="n">'+c.n+'</b></div><div class="cb"><i style="flex:'+c.h+';background:var(--g)"></i><i style="flex:'+c.d+';background:var(--mut)"></i><i style="flex:'+c.a+';background:var(--gold)"></i></div><div class="ct n"><span>'+esc(m.home_ar)+' '+P(c.h)+'</span><span>تعادل '+P(c.d)+'</span><span>'+esc(m.away_ar)+' '+P(c.a)+'</span></div>'}
  else if(c&&c.n===0){w.innerHTML='<div class="crdh">توقعات الناس · لسه مفيش حد توقع</div>'}
  else if(c===0){w.innerHTML='<div class="crdh">توقعات الناس …</div>'}}
 if(!w.innerHTML)return;
 var an=body.querySelector('.pdcta')||body.querySelector('.ww')||body.querySelector('.chips');
 if(an)an.insertAdjacentElement('afterend',w);else body.insertBefore(w,body.firstChild)}
if(typeof drawMatch==='function'){var _dmCta=window.drawMatch;window.drawMatch=function(){_dmCta.apply(this,arguments);try{rebuildCta()}catch(e){}try{rebuildCrowd()}catch(e){}}}
var pl=document.getElementById('pills');function hp(on){if(pl)pl.style.display=on?'none':''}
nav.addEventListener('click',function(e){var x=e.target.closest('button');if(x)hp(x===b)});
b.addEventListener('click',function(){start()});
loadSess();
var n=0,iv=setInterval(function(){if((typeof D!=='undefined'&&D)||++n>40){clearInterval(iv);start()}},500);
setInterval(function(){try{var a=document.activeElement;if(a&&a.tagName==='INPUT')return;var p=document.getElementById('pd');if(p&&p.offsetParent)draw()}catch(e){}},30000);
/* تحديث حي: النقاط والترتيب بيتحدثوا لوحدهم كل دقيقة من غير ريفريش */
setInterval(function(){try{if(document.hidden)return;var a=document.activeElement;if(a&&a.tagName==='INPUT')return;var p=document.getElementById('pd');if(!p||!p.offsetParent)return;
 loadPreds().then(loadClosed).then(loadStats).then(loadBoard).then(draw)}catch(e){}},60000);
})();

/* شاشات واسعة: الفريقين والنتيجة مجموعة واحدة متراصة في نص الكارت بدل ما يتشدوا على الأطراف */
(function(){var s=document.createElement('style');s.textContent='@media (min-width:700px){.pd .row{max-width:560px;margin:0 auto}}';document.head.appendChild(s)})();


