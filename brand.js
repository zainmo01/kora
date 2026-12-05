/* hatāf brand patch: live badge shows the minute */
(function(){
 if(window.__hatBrand)return;window.__hatBrand=1;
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
 function patch(){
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
 var n=0;
 function tick(){try{patch()}catch(e){}if(++n<80)setTimeout(tick,1200)}
 setTimeout(tick,500);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(patch,300)});
 if(typeof window.heroCard==='function'){var o=window.heroCard;window.heroCard=function(l){o(l);setTimeout(patch,60)}}
})();
