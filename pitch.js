/* هتاف: pitch lineups (layout A). Wraps linePanel; falls back to the old list on any problem. */
(function(){
if(window.__kpitch||typeof window.linePanel!=='function')return;window.__kpitch=1;
var orig=window.linePanel;
var DEP={G:0,GK:0,SW:.9,CD:1,CB:1,LB:1.1,RB:1.1,D:1,LWB:2.2,RWB:2.2,WB:2.2,DM:2,CDM:2,CM:2.5,M:2.5,LM:2.6,RM:2.6,AM:3,CAM:3,LW:3.2,RW:3.2,SS:3.6,F:4,CF:4,ST:4,LF:4,RF:4};
function pos(a){return (a.position&&a.position.abbreviation)||''}
function depth(p){var b=p.replace(/-(L|R)$/,'');if(p.indexOf('AM-')===0)return 3;return DEP.hasOwnProperty(b)?DEP[b]:null}
function side(p){if(/-L$/.test(p)||/^L[A-Z]/.test(p))return 0;if(/-R$/.test(p)||/^R[A-Z]/.test(p))return 2;return 1}
function fpn(a){return parseInt(a.formationPlace,10)||99}
function lines(r){
 var st=(r.roster||[]).filter(function(a){return a.starter});
 var rows=String(r.formation||'').split('-').map(Number);
 if(st.length!==11||rows.some(isNaN)||rows.reduce(function(x,y){return x+y},0)!==10)return null;
 var gk=null,rest=[],bad=false;
 st.forEach(function(a){a._d=depth(pos(a));if(a._d===null)bad=true;a._f=fpn(a)});
 if(bad)return null;
 var g=st.filter(function(a){return a._d===0});if(g.length!==1)return null;gk=g[0];
 rest=st.filter(function(a){return a!==gk}).sort(function(x,y){return x._d-y._d||x._f-y._f});
 var L=[[gk]],k=0;
 rows.forEach(function(n){var row=rest.slice(k,k+n);k+=n;row.sort(function(x,y){return side(pos(x))-side(pos(y))||x._f-y._f});L.push(row)});
 return L}
function rgb(h){return [0,2,4].map(function(i){return parseInt(h.substr(i,2),16)})}
function okc(h){return /^[0-9a-fA-F]{6}$/.test(h||'')}
function dist(a,b){var x=rgb(a),y=rgb(b);return Math.sqrt(x.reduce(function(s,v,i){return s+(v-y[i])*(v-y[i])},0))}
function txt(h){var c=rgb(h);return (.299*c[0]+.587*c[1]+.114*c[2])<150?'#fff':'#1e2530'}
function cols(h,a){
 var hc=okc(h&&h.color)?h.color:'1e2530',ac=okc(a&&a.color)?a.color:'c9d1db';
 if(dist(hc,ac)<120&&a&&okc(a.alternateColor))ac=a.alternateColor;
 return [hc,ac]}
function lbl(a){var n=pn((a.athlete&&(a.athlete.shortName||a.athlete.displayName))||'');if(/^[\x00-\x7f\u00c0-\u024f .'-]+$/.test(n)&&n.indexOf(' ')>0)n=n.split(' ').pop();return n}
function dots(L,col,away){
 var h='',n=L.length;
 L.forEach(function(line,li){
  var y=away?(8+li*(33/(n-1))):(92-li*(33/(n-1)));
  line.forEach(function(a,k){
   var x=(k+1)/(line.length+1)*100;if(away)x=100-x;
   h+='<div class="kpp" style="left:'+x.toFixed(1)+'%;top:'+y.toFixed(1)+'%"><b class="n" style="background:#'+col+';color:'+txt(col)+'">'+esc(a.jersey||'')+'</b><span>'+esc(lbl(a))+'</span></div>'})});
 return h}
function hd(r){return '<div class="kph">'+crestEn(r.team&&r.team.displayName)+'<b>'+esc(arTeam(r.team&&r.team.displayName))+'</b><i class="n" dir="ltr">'+esc(r.formation||'')+'</i></div>'}
function subs(r){var s=(r.roster||[]).filter(function(a){return !a.starter});if(!s.length)return '';
 return '<div class="lub">بدلاء · '+esc(arTeam(r.team&&r.team.displayName))+'</div><div class="lus">'+s.map(luRow).join('')+'</div>'}
var WAIT='<div class="kpw"><b>التشكيل لسه ما نزلش</b>بيطلع عادةً قبل الماتش بساعة تقريباً، وهنحدّث الصفحة لوحدها أول ما يتنشر.</div>';
window.linePanel=function(m,s){
 try{
  var rs=(s.rosters||[]).filter(function(r){return r&&r.roster&&r.roster.length});
  if(!rs.length)return WAIT;
  var home=rs.filter(function(r){return r.homeAway==='home'})[0],away=rs.filter(function(r){return r.homeAway==='away'})[0];
  var Lh=home?lines(home):null,La=away?lines(away):null;
  if(!Lh)home=null;if(!La)away=null;
  if(!home&&!away)return orig(m,s);
  var c=cols(home&&home.team,away&&away.team);
  var out='<div class="kp">';
  out+=away?hd(away):'<div class="kph"><b>'+esc(m.away_ar||'')+'</b></div>';
  out+='<div class="kpit"><div class="kpl"></div><div class="kpc"></div>'+(away?dots(La,c[1],true):'')+(home?dots(Lh,c[0],false):'')+'</div>';
  out+=home?hd(home):'<div class="kph"><b>'+esc(m.home_ar||'')+'</b></div>';
  out+='</div>';
  if(!home||!away)out+='<div class="kpw"><b>تشكيل '+esc(home?(m.away_ar||''):(m.home_ar||''))+' لسه ما نزلش</b>هنحدّث الصفحة لوحدها أول ما يتنشر.</div>';
  out+=(away?subs(away):'')+(home?subs(home):'');
  return out
 }catch(e){return orig(m,s)}
};
})();
