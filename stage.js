/* stage of the competition + cup knockout ties. Uses only what the feed carries (m.stage from ESPN season slug, standings groups, m.week). */
(function(){
var SL={'group-stage':'دور المجموعات','league-phase':'مرحلة الدوري','knockout-round-playoffs':'ملحق الإقصائيات','round-of-32':'دور الـ32','round-of-16':'دور الـ16','quarterfinals':'دور الـ8 (ربع النهائي)','semifinals':'نصف النهائي','third-place':'المركز الثالث','final':'النهائي'};
var KOS=['knockout-round-playoffs','round-of-32','round-of-16','quarterfinals','semifinals','third-place','final'];
function grp(m){try{var st=(D.leagues[m.lg]||{}).standings||[],a=null,b=null;st.forEach(function(r){if(r.team===m.home)a=r.group;if(r.team===m.away)b=r.group});return(a&&a===b)?a:null}catch(e){return null}}
window.KSTAGE=function(m){
 if(!m||m.lg==='egy')return '';
 var s=m.stage,t=SL[s]||'';
 if(!t&&!s){var g=grp(m);if(g&&(m.lg==='caf'||m.lg==='ccaf'||m.lg==='ucl'||m.lg==='uel'||m.lg==='uecl'))t='دور المجموعات'}
 if(!t)return '';
 if(s==='group-stage'||(!s&&t==='دور المجموعات')){var g2=grp(m);if(g2)t+=' · مجموعة '+g2}
 return t};
function esc(s){return String(s==null?'':s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function ties(k){
 var ms=((D.leagues[k]||{}).matches||[]).filter(function(m){return KOS.indexOf(m.stage)>=0});
 if(!ms.length)return null;
 var by={};KOS.forEach(function(s){by[s]=[]});
 ms.forEach(function(m){var key=[m.home,m.away].sort().join('|'),L=by[m.stage];var t=L.filter(function(x){return x.key===key})[0];if(!t){t={key:key,a:m.home,b:m.away,aa:m.home_ar,ba:m.away_ar,legs:[]};L.push(t)}t.legs.push(m)});
 return by}
window.KO=function(k){
 try{
 var by=ties(k);if(!by)return '';
 var h='';
 KOS.slice().reverse().forEach(function(s){var L=by[s];if(!L.length)return;
  h+='<div class="gph"><i></i>'+SL[s]+'</div>';
  h+='<div class="card">'+L.map(function(t){
   t.legs.sort(function(x,y){return new Date(x.date)-new Date(y.date)});
   var ga=0,gb=0,done=t.legs.every(function(m){return m.status==='post'&&m.home_score!=null});
   var rows=t.legs.map(function(m){
    var fin=(m.status==='post'||m.status==='in')&&m.home_score!=null;
    if(m.home===t.a){ga+=m.home_score||0;gb+=m.away_score||0}else{gb+=m.home_score||0;ga+=m.away_score||0}
    return '<div class="rowst"><b class="sgt"><bdi>'+esc(m.home_ar)+'</bdi>'+(fin?'<em dir="ltr">'+m.home_score+'</em>':'')+'<i>×</i>'+(fin?'<em dir="ltr">'+m.away_score+'</em>':'')+'<bdi>'+esc(m.away_ar)+'</bdi></b><span>'+(fin?(m.status==='in'?'جاري':'انتهت'):'<span class="n">'+new Intl.DateTimeFormat('ar-EG-u-nu-latn',{timeZone:'Africa/Cairo',day:'numeric',month:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date(m.date))+'</span>')+'</span></div>'}).join('');
   var tot='';
   if(t.legs.length>1&&t.legs.some(function(m){return m.home_score!=null}))tot='<div class="rowst"><b>المجموع</b><span class="sgt"><bdi>'+esc(t.aa)+'</bdi><em dir="ltr">'+ga+'</em><i>-</i><em dir="ltr">'+gb+'</em><bdi>'+esc(t.ba)+'</bdi></span></div>';
   var win='';
   if(done){if(ga>gb)win=t.aa;else if(gb>ga)win=t.ba;
    win=win?'<div class="rowst"><b>تأهل</b><span>'+esc(win)+'</span></div>':'<div class="rowst"><b>تعادل في المجموع</b><span>ركلات ترجيح</span></div>'}
   return rows+tot+win}).join('<div style="height:8px"></div>')+'</div>'});
 return h}catch(e){return ''}};

/* venue country -> short Arabic. Feed gives English country names; unknown ones pass through as-is. */
window.VCAR=function(c){var M={'Albania':'ألبانيا','Algeria':'الجزائر','Armenia':'أرمينيا','Austria':'النمسا','Belgium':'بلجيكا','Bulgaria':'بلغاريا','Croatia':'كرواتيا','Cyprus':'قبرص','Denmark':'الدنمارك','England':'إنجلترا','Finland':'فنلندا','France':'فرنسا','Georgia':'جورجيا','Germany':'ألمانيا','Gibraltar':'جبل طارق','Greece':'اليونان','Italy':'إيطاليا','Kazakhstan':'كازاخستان','Latvia':'لاتفيا','Netherlands':'هولندا','Norway':'النرويج','Poland':'بولندا','Portugal':'البرتغال','Romania':'رومانيا','Saudi Arabia':'السعودية','Scotland':'اسكتلندا','Slovenia':'سلوفينيا','South Africa':'جنوب أفريقيا','Spain':'إسبانيا','Sweden':'السويد','Switzerland':'سويسرا','Türkiye':'تركيا','Egypt':'مصر','Morocco':'المغرب','Tunisia':'تونس','Wales':'ويلز','Ukraine':'أوكرانيا','Czechia':'التشيك','Serbia':'صربيا','Hungary':'المجر','Slovakia':'سلوفاكيا','Ireland':'أيرلندا','Azerbaijan':'أذربيجان','Belarus':'بيلاروسيا','Iceland':'أيسلندا','Luxembourg':'لوكسمبورغ','Malta':'مالطا','Montenegro':'الجبل الأسود','Kosovo':'كوسوفو','Bosnia and Herzegovina':'البوسنة','North Macedonia':'مقدونيا الشمالية','Moldova':'مولدوفا','Lithuania':'ليتوانيا','Estonia':'إستونيا','Qatar':'قطر','United Arab Emirates':'الإمارات','USA':'أمريكا','Japan':'اليابان','Brazil':'البرازيل','Argentina':'الأرجنتين'};return M[c]||c||''};
})();

