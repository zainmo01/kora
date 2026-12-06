/* هتاف: news tab on the home filter shows my favourite teams' news first (toggle to all news from my leagues). */
(function(){
if(window.__favnews||typeof news!=='function'||typeof FAV==='undefined')return;window.__favnews=1;
var MK='kora_newsmode';
function mode(){try{return localStorage.getItem(MK)==='all'?'all':'fav'}catch(e){return 'fav'}}
function myl(){try{var a=JSON.parse(localStorage.getItem('kora_myl')||'null');if(Array.isArray(a)&&a.length)return a}catch(e){}return ['eng','esp','egy']}
var _n=window.news;
window.news=function(){
 if(typeof lg==='undefined'||lg!=='home'||typeof D==='undefined'||!D)return _n.apply(this,arguments);
 var el=document.getElementById('news');if(!el)return;
 var fav=(FAV||[]).filter(function(n){return D.teams&&D.teams[n]}),m=fav.length?mode():'all',it=[];
 fav.forEach(function(f){((D.team_news||{})[f]||[]).forEach(function(n){it.push(Object.assign({},n,{team:f}))})});
 var lgs=m==='fav'?Object.keys(D.news||{}):myl();
 lgs.forEach(function(k){((D.news||{})[k]||[]).forEach(function(n){
   if(m==='fav'){var t=newsTeam(n.title);if(t&&fav.indexOf(t)>=0)it.push(Object.assign({},n,{lg:k,team:t}))}
   else it.push(Object.assign({},n,{lg:k}))})});
 var seen={};it=it.filter(function(n){var k=n.title.slice(0,30);if(seen[k])return false;seen[k]=1;return true});
 it.sort(function(a,b){return new Date(b.published||0)-new Date(a.published||0)});
 var bar=fav.length?'<div class="mtabs"><button class="mtab'+(m==='fav'?' on':'')+'" data-nm="fav">أخبار فرقي</button><button class="mtab'+(m==='all'?' on':'')+'" data-nm="all">أخبار بطولاتي</button></div>':'<div class="note" style="margin-bottom:10px">اضغط نجمة جوه صفحة أي فريق عشان تظهرلك أخباره هنا. دلوقتي بتشوف أخبار بطولاتك.</div>';
 el.innerHTML=bar+(it.slice(0,30).map(newsCard).join('')||'<div class="empty">مفيش أخبار لفرقك دلوقتي</div>')};
var nv=document.getElementById('news');
if(nv)nv.addEventListener('click',function(e){var b=e.target.closest('[data-nm]');if(!b)return;try{localStorage.setItem(MK,b.dataset.nm)}catch(x){}window.news()},true);
try{if(typeof D!=='undefined'&&D)window.news()}catch(e){}
})();
