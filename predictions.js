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
+'.pd .lb.me{background:#fff3d6}.pd .pts{font-weight:800;color:var(--g)}.pd .ok{color:var(--win);font-weight:700}.pd .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}'
+'.pd .tabs{display:flex;gap:0;margin-bottom:8px}.pd .tabs button{flex:1;padding:7px;border:1px solid var(--line);font-size:12px;font-weight:700;background:var(--card)}.pd .tabs button.on{background:var(--g);color:#fff;border-color:var(--g)}';
document.head.appendChild(st);
var nav=document.getElementById('nav'),main=document.querySelector('main');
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
var tab='m',user=null,preds={},board=[],busy=false,CLOSED={};
var tok=null;
function sess(){try{return JSON.parse(localStorage.getItem('kora_sb')||'null')}catch(e){return null}}
function setsess(t,r,ex){try{localStorage.setItem('kora_sb',JSON.stringify({t:t,r:r||'',e:Date.now()+(+ex||3600)*1000}))}catch(e){}}
function loadSess(){try{var h=location.hash;if(/access_token=/.test(h)){var p=new URLSearchParams(h.slice(1));setsess(p.get('access_token'),p.get('refresh_token'),p.get('expires_in'));history.replaceState(null,'',location.pathname+location.search)}
 var s=sess();if(s&&s.e>Date.now())tok=s.t}catch(e){}}
function renew(){var s=sess();if(!s)return Promise.resolve();if(s.e>Date.now()+30000){tok=s.t;return Promise.resolve()}
 if(!s.r){return Promise.resolve()}
 return fetch(CFG.url+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:CFG.key,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:s.r})})
 .then(function(r){if(!r.ok)throw 0;return r.json()})
 .then(function(j){tok=j.access_token;setsess(j.access_token,j.refresh_token||s.r,j.expires_in)})
 .catch(function(){tok=null;try{localStorage.removeItem('kora_sb')}catch(e){}})}
function api(path,opt){opt=opt||{};var h={apikey:CFG.key,'Content-Type':'application/json',Authorization:'Bearer '+(tok||CFG.key)};if(opt.prefer)h.Prefer=opt.prefer;
 return fetch(CFG.url+path,{method:opt.m||'GET',headers:h,body:opt.body?JSON.stringify(opt.body):undefined}).then(function(r){if(!r.ok)return r.text().then(function(t){throw new Error(t)});return r.status===204?null:r.json()})}
function signIn(){location.href=CFG.url+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(location.origin+location.pathname)}
function signOut(){tok=null;user=null;try{localStorage.removeItem('kora_sb')}catch(e){}draw()}
function me(){if(DEMO)return{id:'demo',name:'أنت'};if(!tok)return null;
 try{var j=JSON.parse(decodeURIComponent(escape(atob(tok.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))));var md=j.user_metadata||{};
  return{id:j.sub,name:md.name||md.full_name||'لاعب',email:j.email||'',phone:md.phone||''}}catch(e){return null}}
function isAdmin(){var u=me();return u&&u.email===ADMIN}
function ms(){var out=[];var DD=(typeof D!=='undefined')?D:null;if(!DD)return out;var now=Date.now();
 Object.keys(DD.leagues).forEach(function(k){(DD.leagues[k].matches||[]).forEach(function(m){var t=new Date(m.date).getTime();
  if(m.status==='pre'||m.status==='post'||m.status==='in'){if(t>now-864e5/2&&t<now+864e5*4)out.push({mid:k+'_'+m.date+'_'+m.home,lg:k,m:m,t:t})}})});
 out.sort(function(a,b){return a.t-b.t});return out}
function pts(p,m){if(m.status!=='post')return null;var ph=p.h,pa=p.a,h=m.home_score,a=m.away_score;if(ph===h&&pa===a)return 3;return Math.sign(ph-pa)===Math.sign(h-a)?1:0}
function dtxt(t){return new Intl.DateTimeFormat('ar-EG-u-nu-latn',{timeZone:'Africa/Cairo',weekday:'short',day:'numeric',month:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date(t))}
function loadPreds(){if(DEMO){try{preds=JSON.parse(localStorage.getItem('kora_pred')||'{}')}catch(e){preds={}}return Promise.resolve()}
 if(!tok){preds={};return Promise.resolve()}
 return api('/rest/v1/predictions?select=mid,h,a').then(function(r){preds={};r.forEach(function(x){preds[x.mid]={h:x.h,a:x.a}})}).catch(function(){})}
function loadClosed(){if(DEMO)return Promise.resolve();
 return api('/rest/v1/matches?select=mid&pred_open=eq.false').then(function(r){CLOSED={};r.forEach(function(x){CLOSED[x.mid]=1})}).catch(function(){CLOSED={}})}
function loadBoard(){if(DEMO){board=[{n:'أحمد',p:14},{n:'محمد',p:11},{n:'أنت',p:Object.keys(preds).reduce(function(s,k){var x=ms().filter(function(z){return z.mid===k})[0];var v=x?pts(preds[k],x.m):0;return s+(v||0)},0),me:1},{n:'يوسف',p:6},{n:'كريم',p:3}].sort(function(a,b){return b.p-a.p});return Promise.resolve()}
 return api('/rest/v1/leaderboard?select=uid,name,points&order=points.desc&limit=50').then(function(r){var u=(me()||{}).id;board=r.map(function(x){return{n:x.name,p:x.points,me:x.uid===u}})}).catch(function(){board=[]})}
function save(mid,m,h,a){var t=new Date(m.date).getTime();if(Date.now()>=t-900e3)return Promise.resolve(false);
 if(DEMO){preds[mid]={h:h,a:a};localStorage.setItem('kora_pred',JSON.stringify(preds));return Promise.resolve(true)}
 var u=me();return api('/rest/v1/predictions?on_conflict=uid,mid',{m:'POST',prefer:'resolution=merge-duplicates',body:{uid:u.id,mid:mid,h:h,a:a,kickoff:m.date,home:m.home_ar,away:m.away_ar}}).then(function(){preds[mid]={h:h,a:a};return true}).catch(function(e){try{console.error('save',e)}catch(_){}return false})}
function tg(mid,btn){var open=!!CLOSED[mid];btn.textContent='...';btn.disabled=true;
 api('/rest/v1/matches?mid=eq.'+encodeURIComponent(mid),{m:'PATCH',prefer:'return=minimal',body:{pred_open:open}}).then(function(){if(open)delete CLOSED[mid];else CLOSED[mid]=1;draw()}).catch(function(){btn.disabled=false;btn.textContent='تحتاج تحديث القاعدة'})}
function cr(n){try{return (typeof crest==='function')?crest(n):''}catch(e){return ''}}
var RANKS=[[100,'حكيم الكورة'],[50,'خبير'],[30,'محلل'],[15,'ألتراس'],[5,'مشجع متحمس'],[0,'مشجع جديد']];
function rankOf(p){for(var i=0;i<RANKS.length;i++){if(p>=RANKS[i][0])return RANKS[i][1]}return 'مشجع جديد'}
function myPts(){var DD=(typeof D!=='undefined')?D:null;if(!DD)return 0;var s=0;Object.keys(DD.leagues).forEach(function(k){(DD.leagues[k].matches||[]).forEach(function(m){if(m.status!=='post')return;var p=preds[k+'_'+m.date+'_'+m.home];if(!p)return;var v=pts(p,m);if(v)s+=v})});return s}
function draw(){var el=$('pd');if(!el)return;var u=me(),adm=isAdmin();try{hdrDraw(u)}catch(e){}
 if(!u){el.innerHTML='<div class="bx" style="text-align:center;padding:24px"><p style="margin-bottom:6px;font-weight:700">توقّع نتائج الماتشات واكسب نقاط</p><p style="color:var(--mut);margin-bottom:14px">النتيجة بالظبط = 3 نقاط، الفايز بس = نقطة</p><button class="bt" id="pg" style="width:100%">دخول بحساب جوجل</button></div>';
  $('pg').onclick=signIn;
  return}
 var h='<div class="top"><span>'+esc(u.name)+' · <b style="color:var(--gold)">'+rankOf(myPts())+'</b>'+(DEMO?' (تجربة)':'')+(adm?' · مدير':'')+'</span>'+(DEMO?'':'<button class="bt o" id="po">خروج</button>')+'</div><div class="tabs"><button data-t="m" class="'+(tab==='m'?'on':'')+'">توقعاتي</button><button data-t="f" class="'+(tab==='f'?'on':'')+'">انتهت</button><button data-t="l" class="'+(tab==='l'?'on':'')+'">الترتيب</button></div>';
 if(tab==='l'){h+=board.length?board.map(function(x,i){return'<div class="lb'+(x.me?' me':'')+'"><b class="n">'+(i+1)+'</b><span>'+esc(x.n)+'<br><span style="font-size:11px;color:var(--mut)">'+rankOf(x.p)+'</span></span><span class="pts n">'+x.p+'</span></div>'}).join(''):'<p style="color:var(--mut)">لسه مفيش ترتيب</p>'}
 else if(tab==='f'){var FF=[];var DDx=(typeof D!=='undefined')?D:null;
  if(DDx)Object.keys(DDx.leagues).forEach(function(k){(DDx.leagues[k].matches||[]).forEach(function(m){var mid=k+'_'+m.date+'_'+m.home;var p=preds[mid];
   if(m.status==='post'&&m.home_score!=null&&p)FF.push({mid:mid,m:m,p:p,t:new Date(m.date).getTime(),r:pts(p,m)})})});
  FF.sort(function(a,b){return b.t-a.t});
  if(!FF.length)h+='<p style="color:var(--mut)">لسه مفيش توقعات خلصت</p>';
  FF.forEach(function(x){var m=x.m;
   h+='<div class="bx"><div class="row"><span class="tm">'+cr(m.home_ar)+esc(m.home_ar)+'</span><span class="sc n" style="font-weight:800">'+m.home_score+' - '+m.away_score+'</span><span class="tm a">'+esc(m.away_ar)+cr(m.away_ar)+'</span></div>'
   +'<div class="mt"><span>توقعك: <b class="n">'+x.p.h+' - '+x.p.a+'</b></span><span>'+(x.r===3?'<b class="ok n">+3 دقيق</b>':x.r===1?'<b class="ok n">+1 فايز</b>':'<span class="n" style="color:var(--mut)">0</span>')+'</span></div></div>'})}
  else{var L=ms();if(!L.length)h+='<p style="color:var(--mut)">مفيش ماتشات دلوقتي</p>';
  L.forEach(function(x){var m=x.m,p=preds[x.mid],lock=Date.now()>=x.t-900e3,done=m.status==='post',closed=!!CLOSED[x.mid],r=p?pts(p,m):null;if(done)return;
   h+='<div class="bx"><div class="row"><span class="tm">'+cr(m.home_ar)+esc(m.home_ar)+'</span><span class="sc"><input class="n sc2" inputmode="numeric" maxlength="2" data-m="'+x.mid+'" data-s="a" value="'+(p?p.a:'')+'"'+((lock||closed)?' disabled':'')+'><b>:</b><input class="n sc2" inputmode="numeric" maxlength="2" data-m="'+x.mid+'" data-s="h" value="'+(p?p.h:'')+'"'+((lock||closed)?' disabled':'')+'></span><span class="tm a">'+esc(m.away_ar)+cr(m.away_ar)+'</span></div>'
   +'<div class="mt"><span>'+esc(LN[x.lg]||'')+' · <span class="n">'+dtxt(x.t)+'</span></span><span>'
   +(done?'<span class="n">'+m.away_score+' - '+m.home_score+(r!=null?' · <b class="ok">+'+r+'</b>':'')+'</span>'
     :closed?(adm?'<button class="bt o" data-tg="'+x.mid+'">افتح</button>':'مقفول')
     :lock?'<span>اتقفل</span>'
     :'<button class="bt" data-sv="'+x.mid+'">حفظ</button>'+(adm?' <button class="bt o" data-tg="'+x.mid+'">اقفل</button>':''))
   +'</span></div></div>'})}
 el.innerHTML=h;var po=$('po');if(po)po.onclick=signOut;
 el.querySelectorAll('[data-t]').forEach(function(x){x.onclick=function(){tab=x.dataset.t;(tab==='l'?loadBoard():Promise.resolve()).then(draw)}});
 el.querySelectorAll('[data-tg]').forEach(function(x){x.onclick=function(){tg(x.dataset.tg,x)}});
 el.querySelectorAll('[data-sv]').forEach(function(x){x.onclick=function(){var mid=x.dataset.sv,ins=el.querySelectorAll('input[data-m="'+mid+'"]'),A=ins[0].value,H=ins[1].value;
  if(A===''||H===''||isNaN(A)||isNaN(H))return;var it=ms().filter(function(z){return z.mid===mid})[0];if(!it)return;x.textContent='...';
  save(mid,it.m,+H,+A).then(function(ok){x.textContent=ok?'تم ✓':'حاول تاني';if(!ok)x.disabled=false})}})}
function start(){renew().then(function(){loadPreds().then(loadClosed).then(draw)})}
var pl=document.getElementById('pills');function hp(on){if(pl)pl.style.display=on?'none':''}
nav.addEventListener('click',function(e){var x=e.target.closest('button');if(x)hp(x===b)});
b.addEventListener('click',function(){start()});
loadSess();
var n=0,iv=setInterval(function(){if((typeof D!=='undefined'&&D)||++n>40){clearInterval(iv);start()}},500);
})();
