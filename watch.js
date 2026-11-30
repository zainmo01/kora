/* هتاف: "أين أشاهد" button on the match page. Official broadcaster / app only, from the channel list in the match data. */
(function(){
if(window.__watch||typeof drawMatch!=='function')return;window.__watch=1;
var P=[
 [/^bein/i,'beIN Sports','https://connect.bein.com/'],
 [/shahid|شاهد/i,'Shahid','https://shahid.mbc.net/ar'],
 [/^mbc action/i,'MBC Action على Shahid','https://shahid.mbc.net/ar/mbcchannels'],
 [/starzplay/i,'STARZ PLAY','https://starzplay.com/ar'],
 [/shasha|شاشا/i,'SHASHA','https://shasha.com/'],
 [/thmanyah|ثمانية/i,'ثمانية','https://open.thmanyah.com/'],
 [/^on sport|^ON Sport/i,'ON Sport','https://www.onsportplus.com/'],
 [/^tod$/i,'TOD','https://www.tod.tv/'],
 [/^stc ?tv/i,'stc tv','https://www.stc.tv/']];
var s=document.createElement('style');s.textContent='.ww{margin:12px 0 0}.ww>button{width:100%;padding:11px;border:1px solid var(--g);background:var(--g);color:#fff;font-weight:800;font-size:14px}.ww .wl{background:var(--card);border:1px solid var(--line);border-top:0}.ww .wr{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 12px;border-bottom:1px solid var(--line);font-size:13.5px}.ww .wr:last-child{border-bottom:0}.ww .wr small{display:block;color:var(--mut);font-size:11.5px;font-weight:600}.ww .wr a{flex:0 0 auto;border:1px solid var(--g);color:var(--g);font-weight:800;padding:6px 14px;font-size:13px;text-decoration:none}.ww .wf{padding:8px 12px;font-size:11px;color:var(--mut)}';document.head.appendChild(s);
var openFor={};
function plats(tv){var o=[],seen={};(tv||[]).forEach(function(n){for(var i=0;i<P.length;i++){if(P[i][0].test(n)){var k=P[i][2];if(!seen[k]){seen[k]={name:P[i][1],url:k,ch:[]};o.push(seen[k])}seen[k].ch.push(n);return}}});return o}
var _d=window.drawMatch;
window.drawMatch=function(){
 _d.apply(this,arguments);
 var m=CURM;if(!m||m.status==='post')return;
 var pl=plats(m.tv);if(!pl.length)return;
 var body=document.getElementById('sm-body');if(!body||body.querySelector('.ww'))return;
 var w=document.createElement('div');w.className='ww';
 var op=openFor[m.mid];
 w.innerHTML='<button type="button" data-ww="1">أين أشاهد'+(op?' ▴':' ▾')+'</button>'+(op?'<div class="wl">'+pl.map(function(p){return '<div class="wr"><span>'+esc(p.name)+'<small>'+esc(p.ch.join(' · '))+'</small></span><a href="'+p.url+'" target="_blank" rel="noopener noreferrer">افتح</a></div>'}).join('')+'<div class="wf">روابط المنصات الرسمية فقط. الاشتراك حسب منطقتك.</div></div>':'');
 var ch=body.querySelector('.chips');if(ch)ch.insertAdjacentElement('afterend',w);else body.insertBefore(w,body.firstChild)};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-ww]');if(!b||!CURM)return;openFor[CURM.mid]=!openFor[CURM.mid];drawMatch()},true);
})();
