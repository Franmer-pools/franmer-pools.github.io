// The shortcut never sets a role or copies a code. Existing services authorize each read.
(()=>{
 'use strict';
 const by=id=>document.getElementById(id);
 const profile=window.__PM?.PU;
 function active(){
   try{
     const p=JSON.parse(localStorage.getItem('franmer-partner'));
     return !!(profile?.s&&profile.o&&!profile.cl&&!profile.vw&&profile.c&&profile.h&&
       !window.__PMview&&!sessionStorage.getItem('franmer-pseen')&&p?.s&&p.o&&!p.cl&&!p.vw&&
       p.c===profile.c&&p.h===profile.h&&p.e===profile.e&&p.r===profile.r);
   }catch{return false}
 }
 if(!active())return;
 const control=document.createElement('style');
 control.textContent=`
 #kdlg #ownerManager{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:56px;padding:12px 16px;margin:0 0 16px;background:#edf5fc;border:0;border-radius:14px;color:#113e65;text-align:left;font:600 17px/1.35 "Exo 2",Arial,sans-serif;cursor:pointer}
 #ownerManager small{display:block;color:#38546e;font:400 15px/1.4 "Exo 2",Arial,sans-serif;margin-top:3px}
 #kdlg #ownerManager:active,#ownerBar button:active{background:#d6e8f8}
 #ownerBar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;color:#254765;font:500 16px/1.4 "Exo 2",Arial,sans-serif;margin-bottom:8px}
 #ownerBar button{min-height:44px;padding:8px 14px;border:0;border-radius:12px;background:#edf5fc;color:#113e65;font:inherit;cursor:pointer}
 #ownerManager:focus-visible,#ownerBar button:focus-visible{outline:3px solid #1264a5;outline-offset:2px}`;
 document.head.append(control);
 const body=by('kbody');
 if(body){
   const refresh=()=>{
     if(!active()){by('ownerManager')?.remove();return}
     if(by('ownerManager')||!body.querySelector('.kf [data-r="a"]')||!body.querySelector('.stf'))return;
     const b=document.createElement('button');b.type='button';b.id='ownerManager';
     b.innerHTML='<span>Кабинет менеджера<small>Открыть под своим кодом владельца</small></span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
     b.onclick=()=>{
       if(!active()){location.reload();return}
       if(localStorage.getItem('fr_db')==='t'){
         b.querySelector('small').textContent='Выбрана тестовая база. Переключитесь на рабочую 1С и повторите вход.';return
       }
       location.assign('mgr.html?owner=1&v=2');
     };
     body.prepend(b);
   };
   new MutationObserver(refresh).observe(body,{childList:true});
   window.addEventListener('storage',refresh);
   window.addEventListener('pageshow',refresh);
   refresh();
   if(location.hash==='#owner-codes'||location.hash==='#owner-ask'){
     const codes=location.hash==='#owner-codes';
     history.replaceState(null,'',location.pathname+location.search);
     const openOwnerPanel=()=>{
       if(!active())return;
       if(!by('pv-adm')?.classList.contains('on'))document.querySelector('#pmnav [data-v=adm]')?.click();
       const t=by(codes?'adcd':'pmaio');
       if(t&&!by('kdlg').open&&(codes||!by('pmaiw')?.classList.contains('opn')))t.click();
     };
     if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',openOwnerPanel,{once:true});
     else openOwnerPanel();
   }
   return;
 }
 if(!by('frWork'))return;
 const back=where=>{
   if(!active()){location.replace('./');return}
   sessionStorage.setItem('franmer-pview','adm');
   location.replace('./#owner-'+where);
 };
 // The launch buttons may be built after this script or re-created.
 document.addEventListener('click',e=>{
   if(!e.target.closest?.('#frManagerLaunch [data-tab="ask"]'))return;
   e.preventDefault();e.stopImmediatePropagation();
   back('ask');
 },true);
 function mount(){
 const nav=by('frManagerLaunch');
 if(!nav||by('ownerBar')||!active())return;
 const bar=document.createElement('div');bar.id='ownerBar';
 bar.innerHTML='<span>Вход владельца</span><button type="button">Вернуться в «Коды»</button>';
 bar.querySelector('button').onclick=()=>back('codes');nav.before(bar);
 const ask=nav.querySelector('[data-tab="ask"]');
 if(ask){
   ask.removeAttribute('aria-controls');ask.removeAttribute('aria-pressed');
   ask.title='Открыть в кабинете владельца';

 }
 }
 mount();
 if(!by('ownerBar')){
   const watcher=new MutationObserver(()=>{mount();if(by('ownerBar'))watcher.disconnect()});
   watcher.observe(by('frWork').parentElement,{childList:true});
 }
})();
