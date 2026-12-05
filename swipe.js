/* هتاف: سحب يمين/شمال بين التابات، من غير ما يعطّل السكرول العمودي أو الشرائط الأفقية */
(function(){
 if(window.__hswipe)return; window.__hswipe=1;
 var nav=document.getElementById('nav'); if(!nav)return;
 var X0=0,Y0=0,hz=0,armed=false,tS=0;
 function btns(){return [].slice.call(nav.querySelectorAll('button'))}
 function cur(){var b=btns();for(var i=0;i<b.length;i++){if(b[i].classList.contains('on'))return i}return -1}
 function blocked(el){
  if(!el||el.nodeType!==1)return true;
  if(el.closest('.screen.on'))return true;
  for(var n=el;n&&n.nodeType===1;n=n.parentElement){
   var t=n.tagName;
   if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return true;
   var cs=getComputedStyle(n);
   if(/(auto|scroll)/.test(cs.overflowX)&&n.scrollWidth>n.clientWidth+6)return true;
  }
  return false;
 }
 document.addEventListener('touchstart',function(e){
  if(e.touches.length!==1){armed=false;return}
  var t=e.touches[0];X0=t.clientX;Y0=t.clientY;hz=0;tS=Date.now();
  armed=!blocked(e.target);
 },{passive:true});
 document.addEventListener('touchmove',function(e){
  if(!armed||hz===1)return;
  var t=e.touches[0],dx=t.clientX-X0,dy=t.clientY-Y0;
  if(Math.abs(dy)>Math.abs(dx)){hz=1;return}
  if(Math.abs(dx)>72&&Math.abs(dx)>Math.abs(dy)*1.5)hz=2;
 },{passive:true});
 document.addEventListener('touchend',function(e){
  var ok=(armed&&hz===2);armed=false;hz=0;
  if(!ok)return;
  if(Date.now()-tS>1200)return;
  var t=e.changedTouches[0],dx=t.clientX-X0,dy=t.clientY-Y0;
  if(Math.abs(dx)<72||Math.abs(dx)<Math.abs(dy)*1.5)return;
  var b=btns(),i=cur();if(i<0)return;
  var j=dx<0?i+1:i-1;
  if(j<0||j>=b.length)return;
  b[j].click();
  var h=function(ev){if(ev.target&&ev.target.closest&&ev.target.closest('#nav'))return;ev.stopPropagation();ev.preventDefault();document.removeEventListener('click',h,true)};
  document.addEventListener('click',h,true);
  setTimeout(function(){document.removeEventListener('click',h,true)},420);
 },{passive:true});
})();
