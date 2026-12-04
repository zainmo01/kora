/* هتاف: اللوجو في الهيدر يرجّع للرئيسية من أي صفحة */
(function(){
var mk=document.querySelector('header .mk');if(!mk)return;
mk.style.cursor='pointer';
mk.setAttribute('role','button');mk.setAttribute('aria-label','الرئيسية');
mk.addEventListener('click',function(){
 try{closeScreens()}catch(e){}
 var b=document.querySelector('#nav [data-s="matches"]');if(b)b.click();
 window.scrollTo(0,0)});
})();

