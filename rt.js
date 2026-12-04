/* هتاف: تحديث حي. صفحة الماتش والقوايم والترتيب بيتحدثوا لوحدهم من غير ريفريش */
(function(){
 function sig(){try{return JSON.stringify(D&&D.leagues||{})}catch(e){return ''}}
 function openScr(){return document.querySelector('.screen.on')}
 function inMatch(){try{return !!CURM}catch(e){return false}}
 function upd(){try{var g=D&&D.generated_at;var e=document.getElementById('upd');if(e&&g)e.textContent='آخر تحديث: '+hm(g)+' '+full(g)}catch(e){}}
 function keep(fn){var sc=document.scrollingElement||document.documentElement,y=sc?sc.scrollTop:0;
  try{fn()}catch(e){}
  try{if(sc&&sc.scrollTop!==y)sc.scrollTop=y}catch(e){}}
 var last='';
 function sync(){if(typeof D==='undefined'||!D)return;var s=sig();if(s===last)return;last=s;upd();
  if(inMatch())keep(function(){drawMatch()});
  else if(!openScr())keep(function(){render()})}
 var L0=window.load;
 if(L0)window.load=function(f){var p=L0.apply(this,arguments);if(p&&p.then)p.then(sync,function(){});return p};
 var S0=window.liveSync;
 if(S0)window.liveSync=function(){var r=S0.apply(this,arguments);if(r&&r.then)r.then(function(){setTimeout(sync,150)},function(){});else setTimeout(sync,150);return r};
 last=sig();
 setInterval(function(){if(document.hidden||typeof D==='undefined'||!D)return;
  if(typeof liveSync==='function'){try{liveSync()}catch(e){}}
  sync()},45000);
})();

