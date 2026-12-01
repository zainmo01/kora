/* هتاف: fresh league tables from 365Scores when the cached data file is old */
(function(){
var C={eng:7,esp:11,ita:17,ger:25,fra:35,ksa:649,egy:552},ST={},INV=null;
function url(c){return 'https://webws.365scores.com/web/standings/?appTypeId=5&langId=1&timezoneName=Africa/Cairo&userCountryId=21&live=false&competitions='+c}
function apply(){
 if(!INV||typeof D==='undefined'||!D||!D.leagues)return false;var ch=false;
 for(var k in ST){var L=D.leagues[k];if(!L||!L.standings||!L.standings.length)continue;
  var by={};L.standings.forEach(function(r){by[r.team]=r});
  var rows=ST[k];if(rows.length!==L.standings.length)continue;
  var ok=true;rows.forEach(function(x){if(!by[INV[x.competitor.id]])ok=false});if(!ok)continue;
  rows.forEach(function(x){var r=by[INV[x.competitor.id]],n={rank:x.position,played:x.gamePlayed,w:x.gamesWon,d:x.gamesEven,l:x.gamesLost,gf:x.for,ga:x.against,gd:x.for-x.against,pts:x.points};
   for(var f in n)if(r[f]!==n[f]){r[f]=n[f];ch=true}});
  L.standings.sort(function(a,b){return a.rank-b.rank})}
 return ch}
var _t=window.table;
if(typeof _t==='function')window.table=function(){apply();return _t.apply(this,arguments)};
Promise.all(Object.keys(C).map(function(k){return fetch(url(C[k])).then(function(r){return r.json()}).then(function(j){ST[k]=j.standings[0].rows}).catch(function(){})}).concat([fetch('teamids.json').then(function(r){return r.json()}).then(function(t){INV={};for(var n in t)INV[t[n]]=n})]))
 .then(function(){if(apply()&&typeof table==='function')table()});
})();
