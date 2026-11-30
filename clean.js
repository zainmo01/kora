/* هتاف: plain look. Removes purely decorative elements. Delete this file to bring them back. */
(function(){
var s=document.createElement('style');
s.textContent=[
'.tifo:after{display:none}',
'.hero .arcs,.hero .bunting{display:none}',
'.hero{padding-bottom:16px}',
'.hero .disc{box-shadow:none}',
'.kmr{display:none!important}',
'.kmp b,#kmk::after{display:none!important}',
'.chips{display:block;margin:0 0 12px;font-size:12.5px;color:var(--mut);line-height:1.8}',
'.chips .chip{display:inline;border:0;background:none;padding:0;font-size:12.5px;font-weight:600;color:var(--mut)}',
'.chips .chip+.chip:before{content:" · "}',
'.chips .chip.livechip{color:var(--g);font-weight:800}',
'#sm-body .note{display:none}',
'header{box-shadow:none}'
].join('');
document.head.appendChild(s);
try{if(typeof L!=='undefined'){L.forEach(function(l){if(l.k==='fav')l.n='فرقي'});if(typeof pills==='function')pills()}}catch(e){}
})();
