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
 #kdlg #ownerManager{margin:0 0 16px}
 #kdlg #ownerManager h3{margin:0 0 6px;font:600 15px/1.35 "Exo 2",Arial,sans-serif;color:#273e53}
 #kdlg #ownerManager h4{margin:12px 0 5px;color:#506376;font:600 14px/1.4 "Exo 2",Arial,sans-serif}
 #ownerManager ul{list-style:none;padding:0;margin:0;background:#fff;border-radius:14px;box-shadow:0 1px 6px #0f1f2e10}
 #ownerManager li{margin:0;padding:0 14px}
 #ownerManager li+li a{border-top:1px solid #e8edf1}
 #kdlg #ownerManager a{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:48px;padding:9px 0;color:#142c40;text-decoration:none;font:500 15px/1.35 "Exo 2",Arial,sans-serif}
 #ownerManager a small{display:block;color:#126580;font-size:14px;line-height:1.45;overflow-wrap:anywhere}
 #ownerManager a svg{flex:none;color:#718494}
 #ownerManager a:hover small,#ownerManager a:active small{text-decoration:underline}
 #ownerManager a:focus-visible{outline:2px solid #126580;outline-offset:2px;border-radius:6px}
 #officeNote,#ownerManager p{font:400 16px/1.4 Arial,sans-serif;color:#31495c;margin:8px 0 12px}
 html.wp15 body .frDesk #frWork.frManagerTabs:is([data-manager-tab=ask],[data-manager-tab=inbox])>#pmadmai{display:block!important}
 #frWork[data-manager-tab=ask] #pmasw,#frWork[data-manager-tab=inbox] #pmaiw{display:none!important}
 #pmadmai .wrap{padding:0!important}
 #pmadmai #pmaiw.ok{display:block}
 #pmadmai .ofHelp{font:400 15px/1.4 Arial,sans-serif;color:#354b59}
 #pmadmai textarea{font-size:16px}
 `;
 document.head.append(control);
 const body=by('kbody');
 if(body){
   const refresh=()=>{
     if(!active()){by('ownerManager')?.remove();return}
     if(by('ownerManager')||!body.querySelector('.kf [data-r="a"]')||!body.querySelector('.stf'))return;
     const b=document.createElement('section');b.id='ownerManager';
     b.innerHTML='<h3>Имитация кабинетов</h3><h4>Менеджеры</h4><ul></ul><h4>Генеральный директор</h4><ul id="directorList"></ul><p role="status" hidden></p>';
     for(const [title,slug] of [['Офис (Р) · Экспострой','officeR'],['Офис (Ш)','officeSh'],['Ксения','gendir']]){
       const row=document.createElement('li'),link=document.createElement('a');
       link.href='/'+slug;
       link.innerHTML='<span>'+title+'<small>franmer-shop.ru/'+slug+'</small></span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
       link.onclick=e=>{
         if(!active()){e.preventDefault();location.reload();return}
         if(localStorage.getItem('fr_db')==='t'){
           e.preventDefault();const note=b.querySelector('p');note.hidden=false;
           note.textContent='Выбрана тестовая база. Переключитесь на рабочую 1С.';
         }
       };
       row.append(link);b.querySelector(slug==='gendir'?'#directorList':'ul').append(row);
     }
     body.prepend(b);
   };
   new MutationObserver(refresh).observe(body,{childList:true});
   window.addEventListener('storage',refresh);
   window.addEventListener('pageshow',refresh);
   refresh();
   if(new URLSearchParams(location.search).get('entry')==='gendir'){
     history.replaceState(null,'',location.pathname);
     const viewDirector=()=>{
       if(!active())return;
       if(!by('pv-adm')?.classList.contains('on'))document.querySelector('#pmnav [data-v=adm]')?.click();
       const staff=by('adst'),panel=by('admbody');
       if(!active()||!staff||!panel||localStorage.getItem('fr_db')==='t')return;
       staff.click();
       const find=()=>{
         if(!active()||!by('pv-adm')?.classList.contains('on')||!by('adsm'))return false;
         let group='',targets=[];
         for(const el of panel.children){
           if(el.classList.contains('adg'))group=el.textContent.trim();
           if(el.matches('button.adp')&&/генеральн.*директор/i.test(group)&&/(^|\s)Ксения(\s|$)/i.test(el.querySelector('span')?.firstChild?.textContent||''))targets.push(el)
         }
         if(targets.length===1&&!targets[0].disabled)targets[0].click();
         else by('adsm').textContent='Выберите сотрудника вручную. Не удалось однозначно определить доступный экран генерального директора.';
         return true
  
       };
       if(!find()){
         const watch=new MutationObserver(()=>{watch.disconnect();find()});
         watch.observe(panel,{childList:true});setTimeout(()=>watch.disconnect(),15000)
       }
     };
     if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',viewDirector,{once:true});
     else viewDirector();
   }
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
})();
