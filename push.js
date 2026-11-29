/* هتاف: إشعارات الأهداف (Web Push). مجانية بالكامل:
   الموقع بيسجّل الموبايل عند ntfy.sh، وسكريبت على GitHub Actions بيبعت كل جول
   لفريقه. مفيش حساب ولا سيرفر مدفوع. */
(function(){
var NTFY='https://ntfy.sh';
var KEY='BEMjM0sNxh41x0a6Lz3YaqkJ7AUhZefxsOQgw-at69i0fM1CybVBcj7-QQXf4N_tPCgFnOXdRbQ5jrSrr9Yg9Lc';
function b64(s){s=(s+'==='.slice((s.length+3)%4)).replace(/-/g,'+').replace(/_/g,'/');var r=atob(s),o=new Uint8Array(r.length);for(var i=0;i<r.length;i++)o[i]=r.charCodeAt(i);return o}
function hex(buf){return Array.prototype.map.call(new Uint8Array(buf),function(x){return('0'+x.toString(16)).slice(-2)}).join('')}
function teamTopic(k){return crypto.subtle.digest('SHA-1',new TextEncoder().encode(k)).then(function(b){return 'hfg-'+hex(b).slice(0,16)})}
function dev(){var d=null;try{d=localStorage.getItem('hf_dev')}catch(e){}
  if(!d){d=hex(crypto.getRandomValues(new Uint8Array(8)));try{localStorage.setItem('hf_dev',d)}catch(e){}}
  return 'hfd-'+d}
function favs(){try{return JSON.parse(localStorage.getItem('kora_fav')||'[]')}catch(e){return[]}}
function installed(){return window.navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)}
function isIOS(){return /iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
function supported(){return('serviceWorker' in navigator)&&('PushManager' in window)&&('Notification' in window)}
function topics(){return Promise.all(favs().slice(0,48).map(teamTopic)).then(function(t){t.push(dev());return t})}
function register(sub){
  var j=sub.toJSON();
  return topics().then(function(t){
    try{caches.open('hf-meta').then(function(c){c.put('topics',new Response(JSON.stringify(t)))})}catch(e){}
    return fetch(NTFY+'/v1/webpush',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({endpoint:j.endpoint,auth:j.keys.auth,p256dh:j.keys.p256dh,topics:t})})
  }).then(function(r){if(!r.ok)throw new Error('ntfy '+r.status);return true})
}
function getSub(create){
  return navigator.serviceWorker.ready.then(function(reg){
    return reg.pushManager.getSubscription().then(function(s){
      if(s||!create)return s;
      return reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(KEY)})
    })
  })
}
/* turn on: returns a short Arabic status line */
window.hfPushOn=function(){
  if(!supported()){
    return Promise.resolve(isIOS()&&!installed()?'على الايفون: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية» وافتح هتاف منها، وبعدين شغّل الجرس':'المتصفح ده مش بيدعم إشعارات والتطبيق مقفول')
  }
  return Notification.requestPermission().then(function(p){
    if(p!=='granted')return 'الإشعارات مقفولة. افتحها من إعدادات الموبايل للموقع';
    return getSub(true).then(register).then(function(){
      window.HF_PUSH_ON=true;
      /* test message to this phone only */
      fetch(NTFY+'/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({topic:dev(),title:'🔔 تمام',message:favs().length?'هيجيلك إشعار بالجول وضربة الجزاء والفار والطرد لفريقك':'علّم فريقك بـ⭐ عشان يجيلك إشعار بأهدافه',tags:['test'+Date.now()]})}).catch(function(){});
      return favs().length?'🔔 تمام. هيجيلك إشعار بالجول والجزاء والفار والطرد':'🔔 شغّال. علّم فريقك بـ⭐ الأول'
    })
  }).catch(function(){return 'مقدرتش أشغّل الإشعارات. جرّب تاني'})
};
window.hfPushOff=function(){
  window.HF_PUSH_ON=false;
  if(!supported())return Promise.resolve();
  return getSub(false).then(function(s){
    if(!s)return;var j=s.toJSON();
    return fetch(NTFY+'/v1/webpush',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({endpoint:j.endpoint})}).catch(function(){}).then(function(){return s.unsubscribe()})
  }).catch(function(){})
};
/* after picking/removing a team, or on app open: keep ntfy in sync */
window.hfPushSync=function(){
  if(!supported()||Notification.permission!=='granted')return;
  getSub(false).then(function(s){if(s){window.HF_PUSH_ON=true;return register(s)}}).catch(function(){})
};
window.addEventListener('load',function(){setTimeout(function(){
  var on=false;try{on=localStorage.getItem('kora_alerts')==='1'}catch(e){}
  if(on)hfPushSync()},3000)});
})();
