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
 #ownerManager{margin:0 0 20px}
 #ownerManager h3{margin:0 0 10px}
 #ownerManager .ofGrid,#ownerBar{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
 #kdlg #ownerManager button,#ownerBar button{flex:1;min-width:108px;min-height:48px;background:#edf5f7;color:#07586a;font:600 16px/1.35 "Exo 2",Arial,sans-serif;border:0;border-radius:14px;padding:10px 8px;cursor:pointer}
 #kdlg #ownerManager button{min-height:58px;font-size:18px}
 #ownerBar button[aria-pressed=true],#kdlg #ownerManager button:active{color:white;background:#06697b}
 #ownerBar{margin:4px 0 12px}
 #ownerBar button:last-child{flex:0 1 auto;min-width:68px;background:white;color:#274457}
 #ownerManager button:focus-visible,#ownerBar button:focus-visible{outline:3px solid #1264a5;outline-offset:2px}
 #officeNote,#ownerManager p{font:400 16px/1.4 Arial,sans-serif;color:#31495c;margin:8px 0 12px}
 html.wp15 body .frDesk #frWork.frManagerTabs:is([data-manager-tab=ask],[data-manager-tab=inbox])>#pmadmai{display:block!important}
 #frWork[data-manager-tab=ask] #pmasw,#frWork[data-manager-tab=inbox] #pmaiw{display:none!important}
 #pmadmai .wrap{padding:0!important}
 #pmadmai #pmaiw.ok{display:block}
 #pmadmai .ofHelp{font:400 15px/1.4 Arial,sans-serif;color:#354b59}
 #pmadmai textarea{font-size:16px}
 `;
 document.head.append(control);
 const offices=['Офис (Р)','Офис (Ш)'];
 function go(i,box){
   if(!active()){location.reload();return}
   if(localStorage.getItem('fr_db')==='t'){
     box.hidden=false;box.textContent='Выбрана тестовая база. Переключитесь на рабочую 1С.';return
   }
   location.assign('mgr.html?office='+i+'&v=3');
 }
 function buttons(group,note,selected){
   group.setAttribute('role','group');group.setAttribute('aria-label','Выбор офиса');
   offices.forEach((name,j)=>{
     const b=document.createElement('button');b.type='button';b.textContent=name;
     if(selected)b.setAttribute('aria-pressed',String(j+1===selected));
     b.onclick=()=>{if(j+1!==selected)go(j+1,note)};
     group.append(b);
   });
 }
 const body=by('kbody');
 if(body){
   const refresh=()=>{
     if(!active()){by('ownerManager')?.remove();return}
     if(by('ownerManager')||!body.querySelector('.kf [data-r="a"]')||!body.querySelector('.stf'))return;
     const b=document.createElement('section');b.id='ownerManager';
     b.innerHTML='<h3>Кабинет менеджера</h3><div class="ofGrid"></div><p role="status" hidden></p>';
     buttons(b.querySelector('div'),b.querySelector('p'),0);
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
 if(!window.frOffice)return;
 const bar=document.createElement('div');bar.id='ownerBar';
 const note=by('officeNote');
 buttons(bar,note,window.frOffice);
 const ret=document.createElement('button');ret.type='button';ret.textContent='Коды';
 ret.onclick=()=>{sessionStorage.setItem('franmer-pview','adm');location.assign('./?v=3#owner-codes')};
 bar.append(ret);note.before(bar);
})();
