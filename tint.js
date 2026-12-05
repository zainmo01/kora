/* هتاف: subtle team-colour tint on match cards, sampled from the crest. */
(function(){
if(window.__ktint)return;window.__ktint=1;
var C={},Q={};
function rgb(h){return [parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16)]}
function paint(el,rgbv){
 try{
  var a=rgbv.join(',');
  el.style.backgroundImage='linear-gradient(135deg,rgba('+a+',0.14) 0%,rgba('+a+',0.03) 62%,rgba('+a+',0) 100%)';
 }catch(e){}}
function dom(img){
 try{
  var cv=document.createElement('canvas');cv.width=32;cv.height=32;
  var x=cv.getContext('2d');x.drawImage(img,0,0,32,32);
  var d=x.getImageData(0,0,32,32).data,b={},best=null,bn=0;
  for(var i=0;i<d.length;i+=4){
   var r=d[i],g=d[i+1],bl=d[i+2],al=d[i+3];
   if(al<160)continue;
   var mx=Math.max(r,g,bl),mn=Math.min(r,g,bl);
   if(mx>238&&mn>210)continue;      /* white-ish */
   if(mx<28)continue;                /* black-ish */
   if(mx-mn<26)continue;             /* grey */
   var k=(r>>4)+'_'+(g>>4)+'_'+(bl>>4);
   b[k]=b[k]||[0,0,0,0];b[k][0]+=r;b[k][1]+=g;b[k][2]+=bl;b[k][3]++;
  }
  for(var k2 in b){if(b[k2][3]>bn){bn=b[k2][3];best=[Math.round(b[k2][0]/b[k2][3]),Math.round(b[k2][1]/b[k2][3]),Math.round(b[k2][2]/b[k2][3])]}}
  return bn>=6?best:null;
 }catch(e){return null}}
function one(el){
 if(el.__kt)return;el.__kt=1;
 var img=el.querySelector('img.cr');if(!img)return;
 if(!(img.complete&&img.naturalWidth>0)){if(!img.__ktl){img.__ktl=1;img.addEventListener('load',function(){el.__kt=0;soon()})}return}
 var src=img.getAttribute('src')||'';
 if(C[src]){paint(el,C[src]);return}
 var c=dom(img);
 if(c){C[src]=c;paint(el,c)}
}
function run(){
 var els=document.querySelectorAll('.m,.hero');
 for(var i=0;i<els.length;i++){try{one(els[i])}catch(e){}}
}
var t=null;
function soon(){if(t)return;t=setTimeout(function(){t=null;run()},150)}
function hook(){
 run();[400,1200,3000,6000,9000].forEach(function(ms){setTimeout(run,ms)});
 try{var R=window.render;if(typeof R==='function'&&!R.__tint){var W=function(){var r=R.apply(this,arguments);soon();return r};W.__tint=1;window.render=W}}catch(e){}
 try{var M=window.matches;if(typeof M==='function'&&!M.__tint){var W2=function(){var r=M.apply(this,arguments);soon();return r};W2.__tint=1;window.matches=W2}}catch(e){}
 try{new MutationObserver(soon).observe(document.body,{childList:true,subtree:true})}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else hook();
})();
