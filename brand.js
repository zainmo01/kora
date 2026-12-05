/* hatāf brand: new mark in the header and favicon, live badge shows the minute */
(function(){
 if(window.__hatBrand)return;window.__hatBrand=1;
 var MK='<circle cx="24" cy="24" r="24" fill="#1e2530"/>'
  +'<path d="M24 9.375 C24.94 14.81 27.375 17.44 32.81 18.375 C27.375 19.31 24.94 21.94 24 27.375 C23.06 21.94 20.625 19.31 15.19 18.375 C20.625 17.44 23.06 14.81 24 9.375 Z" fill="#e3f551"/>'
  +'<path d="M11.81 33.375 Q24 29.44 36.19 33.375" fill="none" stroke="#e3f551" stroke-width="2.625" stroke-linecap="round"/>'
  +'<path d="M14.81 40.125 Q24 36.375 33.19 40.125" fill="none" stroke="#e3f551" stroke-width="2.625" stroke-linecap="round"/>';
 function mark(){
  try{
   var m=document.querySelector('.top .mk');
   if(m&&m.getAttribute('data-mk')!=='3'){m.setAttribute('data-mk','3');m.innerHTML=MK}
  }catch(e){}
 }
 function fav(){
  try{
   var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">'+MK+'</svg>';
   var l=document.querySelector('link[rel="icon"]');
   if(!l){l=document.createElement('link');l.rel='icon';(document.head||document.documentElement).appendChild(l)}
   if(l.getAttribute('data-fv')==='3')return;
   l.setAttribute('data-fv','3');l.type='image/svg+xml';
   l.href='data:image/svg+xml,'+encodeURIComponent(svg);
  }catch(e){}
 }
 function data(){try{if(typeof D!=='undefined'&&D)return D}catch(e){}return window.D||{}}
 function detailMap(){
  var map={},d=data(),L=(d&&d.leagues)||{};
  for(var k in L){
   var ms=(L[k]&&L[k].matches)||[];
   for(var i=0;i<ms.length;i++){
    var m=ms[i];
    if(String(m.status)!=='in')continue;
    var v=String(m.detail||'').replace(/[^0-9+]/g,'');
    if(!v)continue;
    map[(m.home_ar||m.home)+'|'+(m.away_ar||m.away)]=v;
   }
  }
  return map;
 }
 function badge(){
  var map=detailMap(),sl=document.querySelectorAll('#hero .hs'),i;
  for(i=0;i<sl.length;i++){
   var tag=sl[i].querySelector('.htag.live');if(!tag)continue;
   var n=sl[i].querySelectorAll('.hnm'),v='';
   if(n.length>1){
    var a=n[0].textContent.replace(/\s+/g,' ').trim();
    var b=n[1].textContent.replace(/\s+/g,' ').trim();
    v=map[a+'|'+b]||map[b+'|'+a]||'';
   }
   var txt=v?('مباشر \u00b7 \u0027'+v):'مباشر الآن';
   if(tag.getAttribute('data-bd')===txt)continue;
   tag.setAttribute('data-bd',txt);
   tag.innerHTML='<i></i>'+txt;
  }
 }
 function all(){mark();fav();try{badge()}catch(e){}}
 var n=0;
 function tick(){all();if(++n<80)setTimeout(tick,1200)}
 setTimeout(all,60);setTimeout(tick,500);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(all,300)});
 if(typeof window.heroCard==='function'){var o=window.heroCard;window.heroCard=function(l){o(l);setTimeout(all,60)}}
})();
