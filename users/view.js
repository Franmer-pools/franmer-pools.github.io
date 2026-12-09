/* v2188 (Артём 09.12: «делай экраны сотрудников всех. И я буду по всем ходить и смотреть»): владелец смотрит экран любого сотрудника — только просмотр.
   Профиль сотрудника живёт только в этой вкладке (sessionStorage), профиль владельца в телефоне не трогается.
   Всё, что пишет (POST, сообщения, задания, заказы, загрузки), здесь не отправляется. Сессия и коды сотрудника не меняются. */
(function(){
var PK='franmer-partner',VK='franmer-pseen';
var real=null,v=null;try{real=JSON.parse(localStorage.getItem(PK)||'null');v=JSON.parse(sessionStorage.getItem(VK)||'null')}catch(e){}
if(!v)return;
if(!(real&&real.o&&!real.cl&&real.s&&v.c)){try{sessionStorage.removeItem(VK)}catch(e){}return}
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
var css='#pmvw{position:sticky;top:0;z-index:60;display:flex;align-items:center;gap:10px;padding:10px 14px;background:#222f3c;color:#fff;font:400 14px/1.3 "Exo 2",Arial,sans-serif}'+
 '#pmvw span{flex:1;min-width:0}#pmvw b{font-weight:600}#pmvw button{flex:none;height:34px;padding:0 14px;border:0;border-radius:10px;background:#fff;color:#222f3c;font:600 14px "Exo 2",Arial,sans-serif;cursor:pointer}'+
 'html.pm-vw #pmaiw,html.pm-vw #pminst,html.pm-vw .pminst,html.pm-vw #pmnot,html.pm-vw #pvnew,html.pm-vw .cartbar,html.pm-vw #vcart,html.pm-vw #cartb,html.pm-vw #pmbar,html.pm-vw #pmhx{display:none!important}';
var put=function(){if(document.getElementById('pmvw'))return;document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
  document.body.insertAdjacentHTML('afterbegin','<div id="pmvw"><span>Ты смотришь экран: <b></b></span><button id="pmvwx" type="button">Выйти</button></div>');
  document.querySelector('#pmvw b').textContent=v.n||'сотрудник'};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',put);else put();
window.addEventListener('load',function(){var b=document.getElementById('pmvw');if(b&&document.body.firstElementChild!==b)document.body.prepend(b)});
})();
