/* ПРОБНАЯ КОПИЯ для проверки (не живой кабинет): профиль сотрудника подставлен, проверка владельца снята */
/* v2188 (Артём 09.12: «делай экраны сотрудников всех. И я буду по всем ходить и смотреть»): владелец смотрит экран любого сотрудника — только просмотр.
   Профиль сотрудника живёт только в этой вкладке (sessionStorage), профиль владельца в телефоне не трогается.
   Всё, что пишет (POST, сообщения, задания, заказы, загрузки), здесь не отправляется. Сессия и коды сотрудника не меняются. */
(function(){
var PK='franmer-partner',VK='franmer-pseen';
var real=null,v=null;try{real=JSON.parse(localStorage.getItem(PK)||'null');v=JSON.parse(sessionStorage.getItem(VK)||'null')}catch(e){}
v={n:'Кожевникова Ксения (проба)',c:'',e:-1,s:1,o:0,r:'a',g:'d',b:1,cl:0};
var VS=JSON.stringify(Object.assign({},v,{vw:1})),S=Storage.prototype,gi=S.getItem,si=S.setItem,ri=S.removeItem;
S.getItem=function(k){if(this===localStorage&&k===PK)return VS;return gi.call(this,k)};
S.setItem=function(k,x){if(this===localStorage&&k===PK)return;return si.call(this,k,x)};
S.removeItem=function(k){if(this===localStorage&&k===PK)return;return ri.call(this,k)};
var RD={who:1,orders:1,clients:1,emps:1,visits:1,tasks:1,tklist:1,prlist:1,chat:1,f:1,onec:1,shipments:1,an:1},of=window.fetch;
var no=function(){return Promise.resolve(new Response(JSON.stringify({ok:false,ro:1,message:'Это просмотр экрана сотрудника: изменения отключены.'}),{status:200,headers:{'Content-Type':'application/json'}}))};
window.fetch=function(u,o){var url=String(u&&u.url?u.url:u),m=String((o&&o.method)||(u&&u.method)||'GET').toUpperCase();
  if(m!=='GET'&&m!=='HEAD')return no();
  if(/script\.google(usercontent)?\.com/.test(url)){var a=(url.match(/[?&]a=([^&#]*)/)||[])[1]||'';try{a=decodeURIComponent(a)}catch(e){}if(!RD[a])return no()}
  return of.apply(this,arguments)};
try{if(navigator.sendBeacon)navigator.sendBeacon=function(){return false}}catch(e){}
window.__PMview={n:v.n||'',r:v.r||''};
var out=function(){try{sessionStorage.removeItem(VK);sessionStorage.setItem('franmer-pview','adm');sessionStorage.setItem('franmer-padm','1');sessionStorage.removeItem('franmer-pscr')}catch(e){}location.replace('./?r='+Date.now())};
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
