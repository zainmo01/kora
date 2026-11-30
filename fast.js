/* هتاف: no transitions, no animations, instant navigation */
(function(){
var s=document.createElement('style');
s.textContent='*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}#splash{display:none!important}.view,.screen{will-change:auto!important}';
document.head.appendChild(s);
try{var sp=document.getElementById('splash');if(sp)sp.remove()}catch(e){}
function fix(a){if(a&&typeof a==='object'&&a.behavior==='smooth'){var o={};for(var k in a)o[k]=a[k];o.behavior='auto';return o}return a}
var si=Element.prototype.scrollIntoView;Element.prototype.scrollIntoView=function(a){return si.call(this,fix(a))};
['scrollTo','scroll','scrollBy'].forEach(function(n){var f=window[n];window[n]=function(a,b){return typeof a==='object'?f.call(window,fix(a)):f.call(window,a,b)};
 var g=Element.prototype[n];if(g)Element.prototype[n]=function(a,b){return typeof a==='object'?g.call(this,fix(a)):g.call(this,a,b)}});
})();
