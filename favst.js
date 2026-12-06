/* هتاف: favourite teams' table position on the home screen */
(function(){
if(window.__favst||typeof matches!=='function'||typeof FAV==='undefined')return;window.__favst=1;
var s=document.createElement('style');s.textContent='#hm-fav{margin:0 0 14px}#hm-fav .fh{font-size:12.5px;font-weight:800;color:var(--mut);margin:0 0 6px}#hm-fav .fr{display:flex;align-items:center;gap:10px;width:100%;text-align:right;background:var(--card);border:1px solid var(--line);border-right:3px solid var(--g);padding:9px 12px;margin-bottom:6px}#hm-fav .fr .cr{width:28px;height:28px;flex:0 0 auto}#hm-fav .fn{flex:1;min-width:0;font-weight:800;font-size:14px}#hm-fav .fn small{display:block;font-weight:600;color:var(--mut);font-size:11.5px}#hm-fav .fk{font-weight:800;font-size:18px;color:var(--g);min-width:30px;text-align:center}#hm-fav .fp{font-weight:800;font-size:13px;color:var(--text);text-align:center;line-height:1.2}#hm-fav .fp small{display:block;font-size:10.5px;color:var(--mut);font-weight:600}#hm-fav .fe{font-size:12px;color:var(--mut);background:var(--card);border:1px dashed var(--line);padding:9px 12px}';document.head.appendChild(s);
var DOM=['eng','esp','ita','ger','fra','ksa','egy'];
function rowOf(n){var t=(D.teams||{})[n],ls=((t&&t.lgs)||[]).slice();
 ls.sort(function(a,b){var x=DOM.indexOf(a),y=DOM.indexOf(b);return (x<0?99:x)-(y<0?99:y)});
 for(var i=0;i<ls.length;i++){var l=D.leagues&&D.leagues[ls[i]];if(!l||!l.standings)continue;
  for(var j=0;j<l.standings.length;j++){var r=l.standings[j];if(r.team===n||r.team_ar===n)return {r:r,k:ls[i],tot:l.standings.length}}}
 return null}
function draw(){
 var host=document.getElementById('hm-fav');
 if(typeof lg==='undefined'||lg!=='home'||typeof D==='undefined'||!D||!D.teams){if(host)host.innerHTML='';return}
 if(!host){var hr=document.getElementById('hero');if(!hr)return;host=document.createElement('div');host.id='hm-fav';hr.parentNode.insertBefore(host,hr.nextSibling)}
 var fav=(FAV||[]).filter(function(n){return D.teams[n]});
 if(!fav.length){host.innerHTML='<div class="fh">ترتيب فرقي</div><div class="fe">اضغط نجمة جوه صفحة أي فريق عشان يظهر ترتيبه هنا</div>';return}
 var rows=fav.map(function(n){var o=rowOf(n);return {n:n,o:o}});
 host.innerHTML='<div class="fh">ترتيب فرقي</div>'+rows.map(function(x){var t=D.teams[x.n];
  if(!x.o)return '<button class="fr" data-t="'+esc(x.n)+'">'+crest(x.n)+'<span class="fn">'+esc(t.ar||x.n)+'</span></button>';
  var r=x.o.r;return '<button class="fr" data-t="'+esc(x.n)+'">'+crest(x.n)+'<span class="fn">'+esc(t.ar||x.n)+'<small>'+esc(LN[x.o.k]||'')+'</small></span><span class="fp n">'+r.played+'<small>لعب</small></span><span class="fp n">'+r.gd+'<small>فارق</small></span><span class="fp n">'+r.pts+'<small>نقطة</small></span><span class="fk n">'+r.rank+'</span></button>'}).join('')}
var _m=window.matches;
window.matches=function(){var r=_m.apply(this,arguments);try{draw()}catch(e){console.error('favst',e)}return r};
try{draw()}catch(e){}
})();
