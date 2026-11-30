/* هتاف: team squads from squads.json (built daily from 365Scores: all leagues incl. Egyptian). Falls back to the old ESPN list if a team is missing. */
(function(){
if(window.__squad||typeof loadSquad!=='function'||typeof squadHTML!=='function')return;window.__squad=1;
var P=null;
function data(){if(!P)P=fetch('squads.json').then(function(r){return r.ok?r.json():{}}).catch(function(){return {}});return P}
function ph(id,v){return 'https://imagecache.365scores.com/image/upload/f_png,w_120,h_120,c_limit,q_auto:eco,dpr_2,d_Athletes:default.png,c_thumb,g_face,z_0.65/v'+(v||1)+'/Athletes/'+id}
var _l=window.loadSquad;
window.loadSquad=function(name){
 var args=arguments;
 data().then(function(S){
  var rows=S&&S[name];
  if(!rows||!rows.length){return _l.apply(null,args)}
  SQCUR=name;
  var body=document.getElementById('st-body');if(!body)return;
  var host=document.getElementById('squadbox');
  if(!host){host=document.createElement('div');host.id='squadbox';var st=body.querySelector('.stats');if(st&&st.insertAdjacentElement)st.insertAdjacentElement('afterend',host);else body.appendChild(host)}
  var ath=rows.map(function(r){var full=String(r[1]||'').trim(),sp=full.indexOf(' ');
   return {id:String(r[0]),displayName:full,fullName:full,firstName:sp>0?full.slice(0,sp):'',lastName:sp>0?full.slice(sp+1):full,jersey:r[2]===''?'':String(r[2]),position:{abbreviation:r[3]},age:r[4]||'',headshot:{href:ph(r[0],r[5])}}});
  host.innerHTML=squadHTML({athletes:ath},name,'')})};
})();
