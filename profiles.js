/* هتاف: الملف الشخصي. فريقك ولعيبتك المفضلين، محفوظين لكل حساب. الموقع العادي من غير دخول يفضل زي ما هو */
(function(){
var CFG=window.PRED_CFG||{};if(!CFG.url||!CFG.key)return;
var tok=null;
function sess(){try{return JSON.parse(localStorage.getItem('kora_sb')||'null')}catch(e){return null}}
function setsess(t,r,ex){try{localStorage.setItem('kora_sb',JSON.stringify({t:t,r:r||'',e:Date.now()+(+ex||3600)*1000}))}catch(e){}}
function renew(){var s=sess();if(!s)return Promise.resolve(false);
 if(s.e>Date.now()+30000){tok=s.t;return Promise.resolve(true)}
 if(!s.r)return Promise.resolve(false);
 return fetch(CFG.url+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:CFG.key,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:s.r})})
 .then(function(r){if(!r.ok)throw 0;return r.json()})
 .then(function(j){tok=j.access_token;setsess(j.access_token,j.refresh_token||s.r,j.expires_in);return true})
 .catch(function(){try{localStorage.removeItem('kora_sb')}catch(e){}return false})}
function me(){if(!tok)return null;
 try{var j=JSON.parse(decodeURIComponent(escape(atob(tok.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))));var md=j.user_metadata||{};
  return{id:j.sub,name:md.name||md.full_name||'',fav:md.fav_team||'',players:md.players||''}}catch(e){return null}}
function saveMeta(fav,players){return fetch(CFG.url+'/auth/v1/user',{method:'PUT',headers:{apikey:CFG.key,Authorization:'Bearer '+tok,'Content-Type':'application/json'},body:JSON.stringify({data:{fav_team:fav,players:players}})}).then(function(r){return r.ok})}
function teams(){var out={},DD=(typeof D!=='undefined')?D:null;if(!DD)return [];
 Object.keys(DD.leagues).forEach(function(k){(DD.leagues[k].matches||[]).forEach(function(m){if(m.home_ar)out[m.home_ar]=1;if(m.away_ar)out[m.away_ar]=1})});
 return Object.keys(out).sort()}
function nextMatch(team){var DD=(typeof D!=='undefined')?D:null;if(!DD)return null;var now=Date.now(),best=null;
 Object.keys(DD.leagues).forEach(function(k){(DD.leagues[k].matches||[]).forEach(function(m){if(m.status!=='pre')return;if(m.home_ar!==team&&m.away_ar!==team)return;
  var t=new Date(m.date).getTime();if(t>now&&(!best||t<best.t))best={m:m,t:t}})});
 return best}
function dtxt(t){return new Intl.DateTimeFormat('ar-EG-u-nu-latn',{timeZone:'Africa/Cairo',weekday:'short',hour:'numeric',minute:'2-digit'}).format(new Date(t))}
var card=null;
function draw(u){var host=document.getElementById('v-matches');if(!host)return;
 if(!card){card=document.createElement('div');card.id='prof';
  card.style.cssText='background:var(--card);border:1px solid var(--line);margin:8px 0;padding:10px;font-size:13px';
  var tk=document.getElementById('tk');
  if(tk&&tk.parentNode===host)host.insertBefore(card,tk.nextSibling);else host.insertBefore(card,host.firstChild)}
 if(!u){card.style.display='none';return}
 card.style.display='';
 if(!u.fav){card.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><span>اختار فريقك المفضل</span><button id="pf-e" style="background:var(--g);color:#fff;border:0;border-radius:0;padding:6px 14px;font-size:12px;font-weight:700">اختار</button></div>'}
 else{var nx=nextMatch(u.fav);
  card.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><span><b>'+u.fav+'</b>'
  +(nx?'<br><span style="color:var(--mut);font-size:12px">الجاي: '+nx.m.home_ar+' × '+nx.m.away_ar+' · <span class="n">'+dtxt(nx.t)+'</span></span>':'')
  +(u.players?'<br><span style="color:var(--mut);font-size:12px">لعيبتك: '+u.players+'</span>':'')
  +'</span><button id="pf-e" style="background:none;color:var(--g);border:1px solid var(--g);border-radius:0;padding:6px 12px;font-size:12px;font-weight:700">تعديل</button></div>'}
 var b=document.getElementById('pf-e');if(b)b.onclick=function(){edit(u)}}
function edit(u){var ts=teams();
 card.innerHTML='<select id="pf-t" style="width:100%;height:38px;border:1px solid var(--line);border-radius:0;background:#fff;font:700 13px inherit;margin-bottom:8px">'
 +ts.map(function(t){return'<option'+(t===u.fav?' selected':'')+'>'+t+'</option>'}).join('')+'</select>'
 +'<input id="pf-p" placeholder="لعيبتك المفضلين (اختياري)" maxlength="120" value="'+(u.players||'').replace(/"/g,'')+'" style="width:100%;height:38px;border:1px solid var(--line);border-radius:0;padding:0 10px;font:700 13px inherit;margin-bottom:8px;background:#fff">'
 +'<button id="pf-s" style="background:var(--g);color:#fff;border:0;border-radius:0;padding:8px 18px;font-size:12px;font-weight:700;width:100%">حفظ</button>';
 document.getElementById('pf-s').onclick=function(){var f=document.getElementById('pf-t').value,p=document.getElementById('pf-p').value.trim();
  this.textContent='...';var btn=this;
  saveMeta(f,p).then(function(ok){if(ok){u.fav=f;u.players=p;draw(u)}else{btn.textContent='حاول تاني'}})}}
function boot(){renew().then(function(ok){draw(ok?me():null)})}
var n=0,iv=setInterval(function(){if((typeof D!=='undefined'&&D)||++n>40){clearInterval(iv);boot()}},500);
window.addEventListener('focus',function(){boot()});
})();
