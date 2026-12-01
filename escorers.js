/* هتاف: Egyptian league top scorers and assists from 365Scores (browser side, always fresh) */
(function(){
var ES=null,U='https://webws.365scores.com/web/stats/?appTypeId=5&langId=27&timezoneName=Africa/Cairo&userCountryId=21&competitions=552&athletesCount=30';
function build(j,ids){
 var by={},cp={};(j.competitors||[]).forEach(function(c){cp[c.id]=c});
 var inv={};for(var k in ids)inv[ids[k]]=k;
 (function(x){return Array.isArray(x)?x:(x&&x.tables)||[]})((j.stats||{}).athletesStats).forEach(function(s){
  var f=(s.name==='Goals'||s.name==='الأهداف')?'g':(s.name==='Assists'||s.name==='صناعة')?'a':'';if(!f)return;
  (s.rows||[]).forEach(function(r){var e=r.entity||{};
   var tid=e.competitorId,ar=inv[tid]||'',o=by[e.id]||(by[e.id]={aid:String(e.id),n:e.name,sn:e.name,t:ar||(cp[tid]||{}).name||'',ta:ar,g:0,a:0,m:null});
   var v=(r.stats||[])[0];o[f]=v?parseFloat(v.value)||0:0})});
 var a=[];for(var i in by)a.push(by[i]);return a}
function put(){if(ES&&typeof EN2AR!=='undefined')ES.forEach(function(r){if(r.t)EN2AR[r.t]=r.t});if(ES&&typeof D!=='undefined'&&D&&D.leagues&&D.leagues.egy)D.leagues.egy.scorers=ES}
var _s=window.scorers;
if(typeof _s==='function')window.scorers=function(){put();return _s.apply(this,arguments)};
Promise.all([fetch(U).then(function(r){return r.json()}),fetch('teamids.json').then(function(r){return r.json()})])
 .then(function(x){ES=build(x[0],x[1]);put();if(typeof scorers==='function')scorers()}).catch(function(){});
})();
