/* هتاف: pitch lineups (layout A). Wraps linePanel; falls back to the old list on any problem. */
(function(){
if(window.__kpitch||typeof window.linePanel!=='function')return;window.__kpitch=1;
var orig=window.linePanel;
var DEP={G:0,GK:0,SW:.9,CD:1,CB:1,LB:1.1,RB:1.1,D:1,LWB:2.2,RWB:2.2,WB:2.2,DM:2,CDM:2,CM:2.5,M:2.5,LM:2.6,RM:2.6,AM:3,CAM:3,LW:3.2,RW:3.2,SS:3.6,F:4,CF:4,ST:4,LF:4,RF:4};
var ARD={'lamine yamal':'لامين يامال','pedri':'بيدري','raphinha':'رافينيا','robert lewandowski':'روبرت ليفاندوفسكي','kylian mbappe':'كيليان مبابي','erling haaland':'إيرلينغ هالاند','mohamed salah':'محمد صلاح','mohamed elneny':'محمد النني','mostafa mohamed':'مصطفى محمد','omar marmoush':'عمر مرموش','trezeguet':'تريزيغيه','lionel messi':'ليونيل ميسي','cristiano ronaldo':'كريستيانو رونالدو','neymar':'نيمار','vinicius junior':'فينيسيوس جونيور','jude bellingham':'جود بيلينغهام','kevin de bruyne':'كيفن دي بروين','harry kane':'هاري كين','mohamed kudus':'محمد كودوس','achraf hakimi':'أشرف حكيمي','hakan calhanoglu':'هاكان تشالهان أوغلو','lautaro martinez':'لاوتارو مارتينيز','antoine griezmann':'أنطوان غريزمان','julian alvarez':'خوليان ألفاريز','jules kounde':'جول كوندي','pau cubarsi':'باو كوبارسي','pedri gonzalez':'بيدري','wojciech szczesny':'فويتشخ شتشيسني','szczesny':'شتشيسني','hjulmand':'هيولماند','oblak':'أوبلاك','esquivel':'إسكيفيل','olmo':'أولمو','alvarez':'ألفاريز','hueso moya':'هويسو مويا'};
function tr(t){
 var sp=/[\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1]/.test(t)||/ez$/i.test(t);
 t=t.replace(/[\u00e1\u00e0\u00e2\u00e4]/gi,'a').replace(/[\u00e9\u00e8\u00ea\u00eb]/gi,'e').replace(/[\u00ed\u00ec\u00ee\u00ef]/gi,'i').replace(/[\u00f3\u00f2\u00f4\u00f6]/gi,'o').replace(/[\u00fa\u00f9\u00fb\u00fc]/gi,'u').replace(/\u00f1/gi,'ny').replace(/\u00e7/gi,'c');
 var out='',i=0,n=t.length;
 while(i<n){
  var c3=t.substr(i,3).toLowerCase(),c2=t.substr(i,2).toLowerCase(),c1=t.substr(i,1).toLowerCase();
  if(c3==='sch'){out+='ش';i+=3;continue}
  if(c3==='tch'){out+='تش';i+=3;continue}
  var D2={ch:'تش',sh:'ش',th:'ث',ph:'ف',kh:'خ',gh:'غ',ck:'ك',qu:'كو',oo:'و',ee:'ي',ou:'و',ai:'اي',ea:'ي',oa:'و',ay:'اي',ey:'ي'};
  if(c2==='ll'){out+=(i===0?'ي':'ل');i+=2;continue}
  if(D2[c2]){out+=D2[c2];i+=2;continue}
  if(c1==='c'&&/[ei]/.test(t.substr(i+1,1))){out+='س';i++;continue}
  if(c1==='g'&&/[ei]/.test(t.substr(i+1,1))){out+=(sp?'خ':'ج');i++;continue}
  var V={a:'ا',e:'ي',i:'ي',o:'و',u:'و',y:'ي'};
  if(V[c1]){out+=V[c1];i++;continue}
  var C={b:'ب',c:'ك',d:'د',f:'ف',g:'غ',h:'ه',j:(sp?'خ':'ج'),k:'ك',l:'ل',m:'م',n:'ن',p:'ب',q:'ك',r:'ر',s:'س',t:'ت',v:'ف',w:'و',x:'كس',z:'ز'};
  if(C[c1]){out+=C[c1];i++;continue}
  i++;
 }
 return out}
function arName(n){
 if(!n)return '';
 var p='';try{p=pn(n)||''}catch(e){}
 if(p&&!/[A-Za-z]/.test(p))return p;
 var w=String(n).replace(/[.'\u2019]/g,' ').replace(/-/g,' ').split(/\s+/).filter(function(x){return x.length>1});
 var low=w.join(' ').toLowerCase();
 if(ARD[low])return ARD[low];
 return w.map(function(x){
  var y=tr(x);
  if(/^[aeiou\u00e1\u00e9\u00ed\u00f3\u00fa]/i.test(x)){if(y.charAt(0)==='ا')y='أ'+y.slice(1);else if(y.charAt(0)==='و')y='أ'+y;else if(y.charAt(0)==='ي')y='إ'+y.slice(1)}
  return y}).join(' ').replace(/([\u0621-\u064a])\1+/g,'$1').replace(/\s+/g,' ').trim()}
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
function lbl(a){return arName((a.athlete&&(a.athlete.shortName||a.athlete.displayName))||'')}
function pat(a,slug,teamAr){var id=a&&a.athlete&&a.athlete.id;if(!id)return '';
 return ' data-p="'+esc(id)+'" data-s="'+esc(slug||'')+'" data-n="'+esc((a.athlete&&(a.athlete.shortName||a.athlete.displayName))||'')+'" data-j="'+esc(a.jersey||'')+'" data-pos="'+esc((a.position&&(a.position.abbreviation||a.position.name))||'')+'" data-tm="'+esc(teamAr||'')+'"'}
function dots(L,col,away,slug,teamAr){
 var h='',n=L.length;
 L.forEach(function(line,li){
  var y=away?(8+li*(33/(n-1))):(92-li*(33/(n-1)));
  line.forEach(function(a,k){
   var x=(k+1)/(line.length+1)*100;if(away)x=100-x;
   h+='<div class="kpp plr"'+pat(a,slug,teamAr)+' style="left:'+x.toFixed(1)+'%;top:'+y.toFixed(1)+'%"><b class="n" style="background:#'+col+';color:'+txt(col)+'">'+esc(a.jersey||'')+'</b><span>'+esc(lbl(a))+'</span></div>'})});
 return h}
function hd(r){return '<div class="kph">'+crestEn(r.team&&r.team.displayName)+'<b>'+esc(arTeam(r.team&&r.team.displayName))+'</b><i class="n" dir="ltr">'+esc(r.formation||'')+'</i></div>'}
function subRow(a,slug,teamAr){
 var pos=(a.position&&(a.position.abbreviation||a.position.name))||'';
 if(/^SUB$/i.test(pos))pos='';
 return '<div class="lurow'+(a&&a.athlete&&a.athlete.id?' plr':'')+'"'+pat(a,slug,teamAr)+'><span class="jn n">'+esc(a.jersey||'')+'</span><span class="ln">'+esc(arName((a.athlete&&(a.athlete.shortName||a.athlete.displayName))||''))+'</span><span class="lp">'+esc(pos)+'</span></div>'}
function subs(r,slug,teamAr){var s=(r.roster||[]).filter(function(a){return !a.starter});if(!s.length)return '';
 return '<div class="lub">بدلاء · '+esc(arTeam(r.team&&r.team.displayName))+'</div><div class="lus">'+s.map(function(a){return subRow(a,slug,teamAr)}).join('')+'</div>'}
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
  var slug=(typeof ESPN_SLUG!=='undefined'&&ESPN_SLUG[m.lg])||'';
  var hAr=arTeam(home&&home.team&&home.team.displayName)||m.home_ar||'';
  var aAr=arTeam(away&&away.team&&away.team.displayName)||m.away_ar||'';
  var out='<div class="kp">';
  out+=away?hd(away):'<div class="kph"><b>'+esc(m.away_ar||'')+'</b></div>';
  out+='<div class="kpit"><div class="kpl"></div><div class="kpc"></div>'+(away?dots(La,c[1],true,slug,aAr):'')+(home?dots(Lh,c[0],false,slug,hAr):'')+'</div>';
  out+=home?hd(home):'<div class="kph"><b>'+esc(m.home_ar||'')+'</b></div>';
  out+='</div>';
  if(!home||!away)out+='<div class="kpw"><b>تشكيل '+esc(home?(m.away_ar||''):(m.home_ar||''))+' لسه ما نزلش</b>هنحدّث الصفحة لوحدها أول ما يتنشر.</div>';
  out+=(away?subs(away,slug,aAr):'')+(home?subs(home,slug,hAr):'');
  return out
 }catch(e){return orig(m,s)}
};
})();
