// The preview belongs to one tab. Never fall back to the owner's dashboard.
(function(){
 const q=new URLSearchParams(location.search), mgr=location.pathname.endsWith('/mgr.html');
 const key='fr-isolated-route',pk='franmer-partner',vk='franmer-pseen';
 let owner,seen,last;
 try{owner=JSON.parse(localStorage.getItem(pk));seen=sessionStorage.getItem(vk);last=sessionStorage.getItem(key)}catch{}
 const entry=window.frIsoEntry||q.get('entry'),office=window.frIsoOffice?String(window.frIsoOffice):mgr?q.get('office'):null; /* 21.12: отдельные страницы /gendir, /officeR… */
 const dir=entry==='gendir'||!!window.frIsoView||location.hash==='#director-view';
 const selected=entry==='officeR'||office==='1'?'officeR':entry==='officeSh'||office==='2'?'officeSh':'';
 const restricted=!!(dir||selected||seen||mgr||!owner?.o||owner.cl||owner.vw);
 const root=document.documentElement;
 const conceal=()=>root.style.setProperty('display','none','important');
 function end(){
   if(window.frIsoExit){conceal();window.frIsoExit();return}
   conceal();
   for(const k of [vk,'franmer-pview','franmer-padm','franmer-pscr','franmer-pmode'])sessionStorage.removeItem(k);
   sessionStorage.setItem(key,'closed');
   location.replace('./closed.html');
 }
 window.frClosePreview=end;
 let valid=false;try{valid=!!JSON.parse(seen)?.c}catch{}
 if(seen&&(!owner?.o||!owner.s||(owner.cl&&!window.frIso)||owner.vw||!valid)){ /* 21.12: «Для Клода» смотрит страницы-имитации */
   end();return
 }

 if(!owner?.c&&!dir&&!selected&&!seen&&!mgr){
   sessionStorage.removeItem(key);
 }
 if(!restricted&&/^#owner-(ask|messages)$/.test(location.hash)){
   conceal();location.replace('./assistant.html#'+location.hash.slice(7));return
 }
 if(!restricted&&last){ /* 26.12 Артём: «пишу franmer-shop.ru/users и не вижу кабинета» — владелец сам открыл /users (адрес, ссылка, обновление): память вкладки стираем, показываем его кабинет; только «Назад» ведёт как раньше */
   let nav='';try{nav=(performance.getEntriesByType('navigation')[0]||{}).type||''}catch{}
   if(nav!=='back_forward'){sessionStorage.removeItem(key);last=null}
 }
 if(!restricted&&last){
   conceal();
   location.replace(last==='officeR'||last==='officeSh'?'/'+last+'/':'./closed.html');
   return
 }
 if(restricted){
   root.classList.add('fr-separate');
   if(seen||selected||dir||mgr)sessionStorage.setItem(key,seen?'view':selected||'closed');
   if(dir&&!seen&&owner?.o)root.classList.add('fr-wait');
   const style=document.createElement('style');
   style.textContent=`
   html.fr-wait body>*:not(dialog[open]){display:none!important}
   html.fr-separate body :is(#pmhh,#pmhome,#kdhome,#mcab,.pmhome,.kwhome,.dbsite,.mast a[href="./"],#pmhead .phh){display:none!important}
   html.fr-separate body #pmhead #pmhh,html.fr-separate body #pmhead #pmhome,html.fr-separate body #kdlg #kdhome{display:none!important}
   `;
   document.head.append(style);
   const strip=()=>{
     for(const a of document.querySelectorAll('a[href]')){
       let url;try{url=new URL(a.getAttribute('href'),document.baseURI)}catch{continue}
       if(url.origin===location.origin&&['/','/users','/users/','/users/index.html'].includes(url.pathname)&&!a.getAttribute('href').startsWith('#')){
         a.removeAttribute('href');a.hidden=true;a.style.setProperty('display','none','important')
       }
     }
   };
   new MutationObserver(strip).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
   strip();
   window.addEventListener('storage',e=>{
     if(e.key===pk||e.key===null){
       let now;try{now=JSON.parse(localStorage.getItem(pk))}catch{}
       if(!now||now.c!==owner?.c||now.h!==owner?.h||now.o!==owner?.o)end()
     }
   });
 }
 window.addEventListener('pagehide',conceal);
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
})();
/* v2188 (Артём 09.12: «делай экраны сотрудников всех. И я буду по всем ходить и смотреть»): владелец смотрит экран любого сотрудника — только просмотр.
   Профиль сотрудника живёт только в этой вкладке (sessionStorage), профиль владельца в телефоне не трогается.
   Всё, что пишет (POST, сообщения, задания, заказы, загрузки), здесь не отправляется. Сессия и коды сотрудника не меняются. */
(function(){
var PK='franmer-partner',VK='franmer-pseen';
var real=null,v=null;try{real=JSON.parse(localStorage.getItem(PK)||'null');v=JSON.parse(sessionStorage.getItem(VK)||'null')}catch(e){}
if(!v)return;
if(!(real&&real.o&&(!real.cl||window.frIso)&&real.s&&v.c)){try{sessionStorage.removeItem(VK)}catch(e){}return}
var VS=JSON.stringify(Object.assign({},v,{vw:1})),S=Storage.prototype,gi=S.getItem,si=S.setItem,ri=S.removeItem;
S.getItem=function(k){if(this===localStorage&&k===PK)return VS;return gi.call(this,k)};
S.setItem=function(k,x){if(this===localStorage&&k===PK)return;return si.call(this,k,x)};
S.removeItem=function(k){if(this===localStorage&&k===PK)return;return ri.call(this,k)};
var RD={who:1,orders:1,clients:1,emps:1,visits:1,tasks:1,tklist:1,prlist:1,chat:1,f:1,onec:1,shipments:1,an:1},of=window.fetch;
var no=function(){return Promise.resolve(new Response(JSON.stringify({ok:false,ro:1,message:'Это просмотр экрана сотрудника: изменения отключены.'}),{status:200,headers:{'Content-Type':'application/json'}}))};
window.fetch=function(u,o){var url=String(u&&u.url?u.url:u),m=String((o&&o.method)||(u&&u.method)||'GET').toUpperCase();
  if(m!=='GET'&&m!=='HEAD'){ /* 21.12 Артём «Все три»: «Сообщения помощника» сотрудника — только чтение (без отметки «прочитано») */
   if(/script\.google(usercontent)?\.com/.test(url)&&o&&typeof o.body==='string'){var q=null;try{q=JSON.parse(o.body)}catch(e){}
    if(q&&q.kind==='ai'&&q.a==='inb'){delete q.read;return of.call(this,u,Object.assign({},o,{body:JSON.stringify(q)}))}}
   return no()}
  if(/script\.google(usercontent)?\.com/.test(url)){var a=(url.match(/[?&]a=([^&#]*)/)||[])[1]||'';try{a=decodeURIComponent(a)}catch(e){}if(!RD[a])return no()}
  return of.apply(this,arguments)};
try{if(navigator.sendBeacon)navigator.sendBeacon=function(){return false}}catch(e){}
window.__PMview={n:v.n||'',r:v.r||''};
var out=window.frClosePreview;
window.__PMviewOut=out;
document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('#pmhx,#pmout,#mout,#pmvwx');if(!b)return;e.preventDefault();e.stopImmediatePropagation();out()},true);
document.documentElement.classList.add('pm-vw');
/* v2203 (Артём 09.12: «то есть даже чтобы галерея не открывалась? Ну да.»): в просмотре «Фото»/скрепка не открывают галерею — сразу надпись */
var toast=function(m){var t=document.getElementById('pmvwt');if(!t){t=document.createElement('div');t.id='pmvwt';t.setAttribute('role','status');t.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:9999;max-width:calc(100% - 32px);padding:12px 16px;border-radius:14px;background:#222f3c;color:#fff;font:400 15px/1.3 "Exo 2",Arial,sans-serif;box-shadow:0 2px 10px rgba(34,47,60,.18);text-align:center';document.body.appendChild(t)}t.textContent=m;t.hidden=false;clearTimeout(t.__h);t.__h=setTimeout(function(){t.hidden=true},3500)};
document.addEventListener('click',function(e){var d=e.target&&e.target.closest&&e.target.closest('.fdel');if(!d)return;e.preventDefault();e.stopImmediatePropagation();toast('Это просмотр экрана сотрудника: изменения отключены.')},true); /* v2204: крестик удаления фото — тоже сразу надпись */
document.addEventListener('click',function(e){var x=e.target;if(!x||!x.closest)return;var f=x.matches&&x.matches('input[type=file]')?x:null;if(!f){var l=x.closest('label');f=l&&l.querySelector('input[type=file]')}if(!f)return;e.preventDefault();e.stopImmediatePropagation();toast('Это просмотр экрана сотрудника: изменения отключены.')},true);
var css='#pmvw{position:sticky;top:0;z-index:60;display:flex;align-items:center;gap:10px;padding:10px 14px;background:#222f3c;color:#fff;font:400 14px/1.3 "Exo 2",Arial,sans-serif}'+
 '#pmvw span{flex:1;min-width:0}#pmvw b{font-weight:600}#pmvw button{flex:none;height:34px;padding:0 14px;border:0;border-radius:10px;background:#fff;color:#222f3c;font:600 14px "Exo 2",Arial,sans-serif;cursor:pointer}'+
 /* v2285 (Артём 10.12 «Да, сделай»): у генерального директора окно «Спросить 1С» видно в просмотре бледной неактивной плашкой «В просмотре спросить нельзя» — нажать нельзя, ничего не уходит */
 (v.g==='d'?'html.pm-vw #pmaiw{display:none!important}html.pm-vw body.pm-cab:not(.pm-lock).pm-home #pmaiw{display:block!important;opacity:.55;pointer-events:none;user-select:none}html.pm-vw #pmaiw .ait small{font-size:0!important}html.pm-vw #pmaiw .ait small::after{content:"В просмотре спросить нельзя";font-size:12px}html.pm-vw #pmaiw .aiv,html.pm-vw #pmaiw .aib{display:none!important}':'html.pm-vw #pmaiw{display:none!important}')+
 'html.pm-vw #pminst,html.pm-vw .pminst,html.pm-vw #pmnot,html.pm-vw #pvnew,html.pm-vw .cartbar,html.pm-vw #vcart,html.pm-vw #cartb,html.pm-vw #pmbar,html.pm-vw #pmhx{display:none!important}';
var put=function(){if(document.getElementById('pmvw'))return;document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
  document.body.insertAdjacentHTML('afterbegin','<div id="pmvw"><span>Ты смотришь экран: <b></b></span><button id="pmvwx" type="button">Выйти</button></div>');
  document.querySelector('#pmvw b').textContent=v.n||'сотрудник'};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',put);else put();
window.addEventListener('load',function(){var b=document.getElementById('pmvw');if(b&&document.body.firstElementChild!==b)document.body.prepend(b)});
})();
