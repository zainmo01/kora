/* هتاف: personal home. Default view "الرئيسية" = my leagues (default: English, Spanish, Egyptian) + my teams.
   Live matches first, then my teams, then my leagues, other competitions collapsed. Choice saved on the phone. */
(function(){
try{localStorage.removeItem('kora_scrollfx')}catch(e){}
if(window.__khome)return;window.__khome=1;
if(typeof L==='undefined'||typeof LN==='undefined')return;
var DEF=['eng','esp','egy'],KEY='kora_myl';
function getMy(){try{var a=JSON.parse(localStorage.getItem(KEY)||'null');if(Array.isArray(a)){a=a.filter(function(k){return LN[k]});if(a.length)return a}}catch(e){}return DEF.slice()}
function setMy(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
L.unshift({k:'home',n:'الرئيسية'});
lg='home';
var css=document.createElement('style');
css.textContent='.hm-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 10px;font-size:12.5px;color:var(--mut)}'
+'.hm-bar b{color:var(--text)}.hm-bar button{border:1px solid var(--g);color:var(--g);padding:5px 12px;font-weight:700;font-size:12px;background:var(--card)}'
+'.hm-ch{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px;padding:10px;background:var(--card);border:1px solid var(--line)}'
+'.hm-ch button{padding:6px 11px;border:1px solid var(--line);font-size:12.5px;font-weight:700;color:var(--mut);background:var(--bg)}'
+'.hm-ch button.on{background:var(--g);border-color:var(--g);color:#fff}'
+'.hm-ch p{width:100%;font-size:11.5px;color:var(--mut);margin:0 0 2px}'
+'.hm-oth{display:block;width:100%;margin:6px 0 14px;padding:11px;border:1px dashed var(--line);color:var(--mut);font-weight:700;font-size:13px;background:none}'
+'.hm-live .lg i{background:var(--g)}';
document.head.appendChild(css);
/* keys(): treat 'home' like 'all' everywhere the app only knows the old filters */
var _k=window.keys;
window.keys=function(){if(lg==='home'){lg='all';try{return _k()}finally{lg='home'}}return _k()};
var _tg=window.teamsGrid;
if(_tg)window.teamsGrid=function(){if(lg==='home'){lg='all';try{return _tg.apply(this,arguments)}finally{lg='home'}}return _tg.apply(this,arguments)};
var _m=window.matches,open=0,showOth=0;
window.matches=function(){
 if(lg!=='home'){var t0=document.getElementById('hm-top');if(t0)t0.innerHTML='';return _m.apply(this,arguments)}
 lg='all';try{_m.apply(this,arguments)}finally{lg='home'}
 try{shape()}catch(e){console.error("hm",e);window.__hmerr=String(e.stack)}};
function ms(){lg='all';try{return all()}finally{lg='home'}}
function today(){return typeof tk!=='undefined'?tk:key(Date.now())}
function isPast(){var d=(typeof day!=='undefined'&&day)||today();return d<today()}
function teamStanding(n){var t=(D.teams||{})[n];var ls=(t&&t.lgs)||LK;for(var i=0;i<ls.length;i++){var l=D.leagues[ls[i]];if(l&&l.standings){var r=l.standings.filter(function(x){return x.team===n})[0];if(r)return r}}return null}
function pickHero(my,all_){
 var inMy=function(m){return my.indexOf(m.lg)>=0||isFav(m.home)||isFav(m.away)};
 var c=all_.filter(inMy);if(!c.length)return null;
 var fav=function(m){return isFav(m.home)||isFav(m.away)?0:1};
 var live=c.filter(function(m){return m.status==='in'}).sort(function(a,b){return fav(a)-fav(b)});
 if(live.length)return live[0];
 var now=Date.now(),t=today();
 var up=c.filter(function(m){return m.status!=='post'&&new Date(m.date).getTime()>=now-9e5}).sort(function(a,b){return new Date(a.date)-new Date(b.date)});
 var td=up.filter(function(m){return key(m.date)===t});
 function rk(m){var a=teamStanding(m.home),b=teamStanding(m.away);return (a?a.rank:30)+(b?b.rank:30)}
 if(td.length){td.sort(function(a,b){return fav(a)-fav(b)||rk(a)-rk(b)||new Date(a.date)-new Date(b.date)});return td[0]}
 if(up.length)return up[0];
 var p=c.filter(function(m){return m.status==='post'}).sort(function(a,b){return new Date(b.date)-new Date(a.date)});
 return p[0]||null}
function shape(){
 var my=getMy(),list=document.getElementById('list');if(!list||typeof D==="undefined"||!D)return;
 var all_=ms();
 /* hero */
 var h=pickHero(my,all_);if(h){window.heroCard([h]);var he=document.getElementById('hero');if(he&&!he.innerHTML)window.heroCard(all_)}
 /* sections */
 var secs=[].slice.call(list.querySelectorAll('.lgsect')),by={};
 secs.forEach(function(s){var d=s.querySelector('.lg');var k=(d&&d.className.split(' ')[1])||'';by[k]=s});
 var frag=document.createDocumentFragment();
 var top=document.getElementById('hm-top');if(!top){top=document.createElement('div');top.id='hm-top';var hr=document.getElementById('hero');hr.parentNode.insertBefore(top,hr)}top.innerHTML='';
 var bar=document.createElement('div');bar.className='hm-bar';
 bar.innerHTML='<span>بطولاتي: <b>'+my.map(function(k){return LN[k].replace('الدوري ','')}).join(' · ')+'</b></span><button data-hm="edit">'+(open?'تم':'تعديل')+'</button>';
 top.appendChild(bar);
 if(open){var ch=document.createElement('div');ch.className='hm-ch';
  ch.innerHTML='<p>اختار البطولات اللي عايز تشوفها الأول (فرقك المفضلة بتظهر دايماً)</p>'+Object.keys(LN).map(function(k){return '<button data-hm="'+k+'" class="'+(my.indexOf(k)>=0?'on':'')+'">'+LN[k].replace('الدوري ','')+'</button>'}).join('');
  top.appendChild(ch)}
 /* live now (my leagues + my teams) */
 var lv=all_.filter(function(m){return m.status==='in'&&(my.indexOf(m.lg)>=0||isFav(m.home)||isFav(m.away))});
 if(lv.length){var s=document.createElement('section');s.className='lgsect hm-live';s.innerHTML='<div class="lg"><i></i>مباشر دلوقتي</div><div class="card">'+lv.map(matchRow).join('')+'</div>';frag.appendChild(s)}
 /* my teams, from leagues I did not pick */
 var dd=(typeof day!=='undefined'&&day)||today();
 var ft=all_.filter(function(m){return key(m.date)===dd&&m.status!=='in'&&my.indexOf(m.lg)<0&&(isFav(m.home)||isFav(m.away))});
 if(ft.length){var s2=document.createElement('section');s2.className='lgsect';s2.innerHTML='<div class="lg"><i></i>فرقي</div><div class="card">'+ft.map(matchRow).join('')+'</div>';frag.appendChild(s2)}
 my.forEach(function(k){if(by[k]){frag.appendChild(by[k]);delete by[k]}});
 var past=isPast();
 var rest=Object.keys(by);
 if(rest.length){
  if(past){rest.forEach(function(k){frag.appendChild(by[k])})}
  else{var n=0;rest.forEach(function(k){n+=by[k].querySelectorAll('.m').length});
  var btn=document.createElement('button');btn.className='hm-oth';btn.dataset.hm='oth';btn.textContent=showOth?'اخفي البطولات التانية':'بطولات تانية ('+n+' ماتش)';
  frag.appendChild(btn);if(showOth)rest.forEach(function(k){frag.appendChild(by[k])})}}
 var emp=list.querySelector('.empty');
 list.innerHTML='';list.appendChild(frag);
 if(past){list.querySelectorAll('.m.hid').forEach(function(r){r.classList.remove('hid')});list.querySelectorAll('.more').forEach(function(b){b.style.display='none'})}
 if(!list.querySelector('.lgsect'))list.insertAdjacentHTML('beforeend','<div class="empty">مفيش ماتشات في بطولاتك اليوم ده، خدلك لفة على الترتيب'+(rest.length?'':'')+'</div>')}
var lst=document.getElementById('v-matches');
if(lst)lst.addEventListener('click',function(e){var b=e.target.closest('[data-hm]');if(!b)return;e.stopPropagation();
 var v=b.dataset.hm;
 if(v==='edit')open=!open;
 else if(v==='oth')showOth=!showOth;
 else{var a=getMy(),i=a.indexOf(v);if(i>=0){if(a.length>1)a.splice(i,1)}else a.push(v);setMy(a)}
 matches()},true);
if(typeof D!=='undefined'&&D)render();else{try{pills()}catch(e){}}
})();

/* keep the same screen after refresh: tab, league filter, open match/team */
(function(){
var K='kora_view',st={};
try{st=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){}
var rd=0;
function save(){try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}}
var nav=document.getElementById('nav');
if(nav)nav.addEventListener('click',function(e){if(rd)return;var b=e.target.closest('button');if(b&&b.dataset.s){st.s=b.dataset.s;st.scr=null;save()}},true);
var pl=document.getElementById('pills');
if(pl)pl.addEventListener('click',function(e){if(rd)return;var p=e.target.closest('.pill');if(p&&p.dataset.l){st.lg=p.dataset.l;save()}},true);
var oM=window.openMatch,oT=window.openTeam,cS=window.closeScreens,oG=window.goBack;
if(oM)window.openMatch=function(m){if(!rd){st.scr=['m',m];save()}return oM.apply(this,arguments)};
if(oT)window.openTeam=function(n){if(!rd){st.scr=['t',n];save()}return oT.apply(this,arguments)};
if(cS)window.closeScreens=function(){if(!rd&&!(arguments[0]==='keep')){st.scr=null;save()}return cS.apply(this,arguments)};
if(oG)window.goBack=function(){var r=oG.apply(this,arguments);if(!rd&&!SCSTACK.length){st.scr=null;save()}return r};
/* the back-button paths call the pre-wrap goBack/closeScreens, so also forget the saved screen whenever a back leaves no screen open */
function chkGone(){if(!rd&&!document.querySelector('.screen.on')&&st.scr){st.scr=null;save()}}
window.addEventListener('popstate',function(){setTimeout(chkGone,60)});
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-back]'))setTimeout(chkGone,60)},true);
var n=0,iv=setInterval(function(){n++;
 if(typeof D==='undefined'||!D||!D.leagues){if(n>80)clearInterval(iv);return}
 clearInterval(iv);rd=1;
 try{
  if(st.lg&&st.lg!==lg&&(st.lg==='home'||st.lg==='all'||st.lg==='fav'||LK.indexOf(st.lg)>=0)){lg=st.lg;pills();matches()}
  if(st.s&&st.s!=='matches'){var b=document.querySelector('#nav button[data-s="'+st.s+'"]');if(b)b.click()}
  if(st.scr&&st.scr[0]==='m'&&findMatch(st.scr[1]))window.openMatch(st.scr[1]);
  else if(st.scr&&st.scr[0]==='t'&&D.teams&&D.teams[st.scr[1]])window.openTeam(st.scr[1]);
 }catch(e){console.error('restore',e)}
 rd=0},150);
})();
