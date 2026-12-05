/* hatāf brand patch: live badge shows the minute */
(function(){
 if(window.__hatBrand)return;window.__hatBrand=1;
 function detailMap(){
  var map={};
  try{
   var L=(window.D&&window.D.leagues)||{};
   for(var k in L){
    var ms=(L[k]&&L[k].matches)||[];
    for(var i=0;i<ms.length;i++){
     var m=ms[i];
     if(String(m.status)!=='in')continue;
     var d=String(m.detail||'').replace(/[^0-9+]/g,'');
     if(!d)continue;
     map[(m.home_ar||m.home)+'|'+(m.away_ar||m.away)]=d;
    }
   }
  }catch(e){}
  return map;
 }
 function patch(){
  var map=detailMap(),sl=document.querySelectorAll('#hero .hs'),i;
  for(i=0;i<sl.length;i++){
   var tag=sl[i].querySelector('.htag.live');if(!tag)continue;
   var n=sl[i].querySelectorAll('.hnm');
   var d='';
   if(n.length>1){
    var a=n[0].textContent.replace(/\s+/g,' ').trim();
    var b=n[1].textContent.replace(/\s+/g,' ').trim();
    d=map[a+'|'+b]||map[b+'|'+a]||'';
   }
   var txt=d?('مباشر \u00b7 \u0027'+d):'مباشر الآن';
   if(tag.getAttribute('data-bd')===txt)continue;
   tag.setAttribute('data-bd',txt);
   tag.innerHTML='<i></i>'+txt;
  }
 }
 var n=0;
 function tick(){try{patch()}catch(e){}if(++n<60)setTimeout(tick,1200)}
 setTimeout(tick,700);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(patch,300)});
 if(typeof window.heroCard==='function'){var o=window.heroCard;window.heroCard=function(l){o(l);setTimeout(patch,60)}}
})();
