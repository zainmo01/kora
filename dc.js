/* هتاف: show the last data.json from this phone at once, then swap in the fresh one */
(function(){var K='hf_data',f=window.fetch,first=1,reuse=null,H={headers:{'Content-Type':'application/json'}};
window.fetch=function(u){
 if(typeof u!=='string'||u.indexOf('data.json')!==0)return f.apply(this,arguments);
 if(reuse){var p=reuse;reuse=null;return p.then(function(t){return new Response(t,H)})}
 var np=f.apply(this,arguments).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){try{localStorage.setItem(K,t)}catch(e){}return t});
 var c=null;try{c=localStorage.getItem(K)}catch(e){}
 if(first&&c){first=0;np.then(function(t){reuse=Promise.resolve(t);if(window.load)window.load(false)}).catch(function(){});return Promise.resolve(new Response(c,H))}
 first=0;return np.then(function(t){return new Response(t,H)})};
})();
