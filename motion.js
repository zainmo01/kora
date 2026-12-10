/* هتاف: one signature motion. A marker glides along a stage line (kickoff, half-time, full-time).
   Plus a gliding tab marker. Transform/opacity only, no layout reads in hot paths. */
(function(){
if(window.__km2)return;window.__km2=1;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var EASE='cubic-bezier(.65,0,.35,1)';
var st=document.createElement('style');
st.textContent=
'#kmk{position:absolute;top:-1px;right:0;height:3px;background:var(--g);width:0;transform:translate3d(0,0,0);transition:transform .45s '+EASE+',width .45s '+EASE+';pointer-events:none}'
+'#kmk::after{content:"";position:absolute;left:50%;top:-3px;width:9px;height:9px;margin-left:-4.5px;background:var(--gold);transform:rotate(45deg)}'
+'@media(min-width:900px){nav{position:relative}#kmk{top:auto;bottom:0}#kmk::after{top:auto;bottom:-3px}nav button.on{border-bottom-color:transparent!important}}'
+'.kmr{position:relative;height:46px;margin:2px 4px 14px;direction:rtl}'
+'.kmr .tk{position:absolute;top:14px;left:0;right:0;height:4px;background:var(--line)}'
+'.kmr .fl{position:absolute;top:14px;left:0;right:0;height:4px;background:var(--g);transform-origin:right center;transition:transform 1.6s '+EASE+'}'
+'.kmr .mw{position:absolute;top:0;left:0;right:0;height:32px;transition:transform 1.6s '+EASE+';will-change:transform}'
+'.kmr .mk{position:absolute;right:0;top:8px;width:16px;height:16px;margin-right:-8px;background:var(--gold);border:2px solid var(--card);transform:rotate(45deg);box-shadow:0 0 0 1px var(--gold)}'
+'.kmr .s{position:absolute;top:11px;width:10px;height:10px;margin-right:-5px;background:var(--card);border:2px solid var(--line)}'
+'.kmr .s.d{border-color:var(--g);background:var(--g)}'
+'.kmr em{position:absolute;top:30px;font-style:normal;font-size:10.5px;color:var(--mut);white-space:nowrap}'
+'.kmp{position:relative;height:3px;background:var(--line);margin-top:7px;grid-column:1/-1}'
+'.kmp i{position:absolute;left:0;right:0;top:0;height:100%;background:var(--g);transform-origin:right center;transition:transform 1.4s '+EASE+'}'
+'.kmp .mw{position:absolute;left:0;right:0;top:0;height:3px;transition:transform 1.4s '+EASE+'}'
+'.kmp b{position:absolute;right:0;top:-3px;width:9px;height:9px;margin-right:-4.5px;background:var(--gold);transform:rotate(45deg)}';
st.textContent+='.mid .cd{display:block;width:auto;height:auto;background:none}.bc{display:none!important}';
st.textContent+='.tblsect,.nw{content-visibility:auto;contain-intrinsic-size:auto 420px}.grid>.g{content-visibility:auto;contain-intrinsic-size:auto 96px}#list>*{content-visibility:auto;contain-intrinsic-size:auto 200px}';
document.head.appendChild(st);
/* ---- tab marker: geometry cached, no layout read on switch ---- */
var nav=document.getElementById('nav');
if(nav){var k=document.createElement('i');k.id='kmk';nav.appendChild(k);
 var G=[],btns=[].slice.call(nav.querySelectorAll('button'));
 function measure(){var nr=nav.getBoundingClientRect();G=btns.map(function(b){var r=b.getBoundingClientRect();return{w:r.width,x:nr.right-r.right}})}
 function place(anim){var i=btns.findIndex(function(b){return b.classList.contains('on')});if(i<0||!G[i])return;
  if(!anim)k.style.transition='none';
  k.style.width=G[i].w+'px';k.style.transform='translate3d('+(-G[i].x)+'px,0,0)';
  if(!anim){void k.offsetWidth;k.style.transition=''}}
 nav.addEventListener('click',function(e){var b=e.target.closest('button');if(b)setTimeout(function(){place(1)},0)});
 function init(){measure();place(0)}
 addEventListener('resize',init);setTimeout(init,200);setTimeout(init,1500);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(init)}
/* ---- stage line ---- */
var LAST={};
function pctOf(m){if(!m)return 0;if(m.status==='post')return 100;if(m.status!=='in')return 0;
 var d=String(m.detail||'');if(/^(HT|half)/i.test(d))return 50;var x=d.match(/^(\d+)(\+\d+)?/);if(!x)return 5;
 return Math.max(3,Math.min(100,(+x[1]+(+x[2]||0))/90*100))}
function setP(box,v,from){var fl=box.querySelector('.fl,i'),mw=box.querySelector('.mw');
 fl.style.transition=mw.style.transition='none';
 fl.style.transform='scaleX('+(from/100)+')';mw.style.transform='translate3d('+(-from)+'%,0,0)';
 void box.offsetWidth;fl.style.transition=mw.style.transition='';
 fl.style.transform='scaleX('+(v/100)+')';mw.style.transform='translate3d('+(-v)+'%,0,0)';
 [].forEach.call(box.querySelectorAll('.s'),function(s,i){s.classList.toggle('d',v>=i*50-0.1)})}
function route(m,mid){var v=pctOf(m);var box=document.createElement('div');box.className='kmr';
 box.innerHTML='<div class="tk"></div><div class="fl"></div><span class="s" style="right:0"></span><span class="s" style="right:50%"></span><span class="s" style="right:100%"></span>'
 +'<em style="right:0">بداية</em><em style="right:50%;transform:translateX(50%)">الاستراحة</em><em style="left:0">النهاية</em><div class="mw"><span class="mk"></span></div>';
 return {box:box,v:v,from:LAST[mid]!=null?LAST[mid]:0}}
function mountMatch(){var body=document.getElementById('sm-body');if(!body||typeof CURM==='undefined'||!CURM)return;
 if(body.querySelector('.kmr'))return;var r=route(CURM,CURM.mid);body.insertBefore(r.box,body.firstChild);
 setTimeout(function(){setP(r.box,r.v,r.from);LAST[CURM.mid]=r.v},30)}
var sb=document.getElementById('sm-body');
if(sb)new MutationObserver(function(){mountMatch()}).observe(sb,{childList:true});
/* live rows in the list: thin line, same motion */
function rows(root){[].forEach.call(root.querySelectorAll('.m'),function(m){
 var live=m.querySelector('.mid.live'),p=m.querySelector('.kmp');
 if(!live){if(p)p.remove();return}
 var t=(m.querySelector('.mid .st')||{}).textContent||'',x=t.match(/(\d+)(?:\+(\d+))?/);
 var v=x?Math.max(3,Math.min(100,(+x[1]+(+x[2]||0))/90*100)):(/استراحة/.test(t)?50:null);if(v==null)return;
 var id=m.dataset.m;
 if(!p){p=document.createElement('div');p.className='kmp';p.innerHTML='<i></i><div class="mw"><b></b></div>';m.appendChild(p);setP(p,v,LAST[id]!=null?LAST[id]:0)}
 else setP(p,v,LAST[id]!=null?LAST[id]:v);
 LAST[id]=v})}
var lst=document.getElementById('list');
if(lst){var q=0;new MutationObserver(function(){if(q)return;q=1;setTimeout(function(){q=0;rows(lst)},50)}).observe(lst,{childList:true});setTimeout(function(){rows(lst)},300)}
/* ---- skip the full re-render when a 2 minute refresh brings the same data ---- */
if(typeof load==='function'&&typeof D!=='undefined'){var orig=load;
 window.load=function(first){if(first)return orig(first);
  return fetch('data.json?t='+Date.now()).then(function(r){return r.json()}).then(function(d){
   if(D&&D.generated_at&&d.generated_at===D.generated_at)return;
   D=d;if(window.applyLive)applyLive();render();
   try{if(window.CURM&&document.querySelector('.screen.on')&&typeof drawMatch==='function')drawMatch()}catch(e){}}).catch(function(){})}}
})();
