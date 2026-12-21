// The shortcut never sets a role or copies a code. Existing services authorize each read.
(()=>{
 'use strict';
 const by=id=>document.getElementById(id);
 const profile=window.__PM?.PU;
 /* 21.12 Артём: «под пользователем Claude… чтобы ты их видел» — свой вход «Для Клода», без кабинета владельца */
 function claude(){
   try{
     const p=JSON.parse(localStorage.getItem('franmer-partner'));
     return !!(profile?.s&&profile.o&&profile.cl&&!profile.vw&&profile.c&&profile.h&&!window.__PMview&&!sessionStorage.getItem('franmer-pseen')&&
       p?.s&&p.o&&p.cl&&!p.vw&&p.c===profile.c&&p.h===profile.h);
   }catch{return false}
 }
 function active(){
   try{
     const p=JSON.parse(localStorage.getItem('franmer-partner'));
     return !!(profile?.s&&profile.o&&!profile.cl&&!profile.vw&&profile.c&&profile.h&&
       !window.__PMview&&!sessionStorage.getItem('franmer-pseen')&&p?.s&&p.o&&!p.cl&&!p.vw&&
       p.c===profile.c&&p.h===profile.h&&p.e===profile.e&&p.r===profile.r);
   }catch{return false}
 }
 if(window.__PMview&&profile?.vw&&profile.g==='d'){
   const mount=()=>{
     const pos=by('pmaiw')||by('pmasw');
     if(!pos||by('directorTools'))return;
     const css=document.createElement('style');
     css.textContent=`
      html.pm-vw body.pm-cab:not(.pm-lock).pm-home #pmaiw,html.pm-vw body #pmasw,#directorTools{display:none!important}
      html.pm-vw body.pm-cab:not(.pm-lock).pm-home #directorTools{display:block!important;padding-block:10px}
      #directorTools section{background:white;box-shadow:0 2px 10px #0f1e2e0a;border-radius:16px;overflow:hidden}
      #directorTools a{display:flex;min-height:56px;align-items:center;justify-content:space-between;padding:8px 16px;gap:10px;text-decoration:none;color:#17283c;font:600 17px/1.3 "Exo 2",Arial,sans-serif}
      #directorTools a+a{border-top:1px solid #e5ebf1}
      #directorTools a:focus-visible{outline:2px solid #00697b;outline-offset:-3px}
      #directorTools a:active{background:#eef3f8}
      #directorTools svg{height:18px;width:18px;flex:none;stroke:#50667d;stroke-width:1.8;fill:none}
      #directorTools small{display:block;font:400 13px/1.4 "Exo 2",Arial,sans-serif;color:#52677a;margin:7px 4px 0}
     `;
     document.head.append(css);
     function isoPanel(u){
       let o=by('isoAsk');
       if(!o){
         o=document.createElement('div');o.id='isoAsk';
         o.style.cssText='position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;background:linear-gradient(170deg,#f5fbff 8%,#d7efff 56%,#91d0f6)';
         o.innerHTML='<div style="display:flex;justify-content:flex-end;padding:10px 12px;padding-top:max(10px,env(safe-area-inset-top))"><button type="button" style="border:0;border-radius:14px;background:#fff;color:#193e78;font:700 15px/1 Manrope,Arial,sans-serif;padding:11px 18px;box-shadow:0 0 2px rgba(17,41,146,.03),0 3px 10px rgba(17,41,146,.07)">Закрыть</button></div><iframe title="Помощник" style="flex:1;width:100%;border:0;background:transparent"></iframe>';
         o.querySelector('button').onclick=()=>{o.querySelector('iframe').src='about:blank';o.remove()};
         /* «Закрыть» внутри помощника тоже закрывает окно и оставляет на этой странице */
         o.querySelector('iframe').addEventListener('load',e=>{try{if(/closed\.html$/.test(e.target.contentWindow.location.pathname))o.remove()}catch(x){}});
         document.body.append(o)
       }
       o.querySelector('iframe').src=u
     }
     const box=document.createElement('div');box.id='directorTools';box.className='wrap';
     const list=document.createElement('section');box.append(list);
     for(const [target,title] of [['ask','Спросить 1С'],['messages','Сообщения помощника']]){
       const a=document.createElement('a');a.href='/users/assistant.html?v=2#'+target;
       a.target='_blank';a.rel='noopener noreferrer';a.textContent=title;
       /* 21.12 Артём: «Никаких users» — на странице-имитации помощник открывается здесь же, адрес в строке не меняется */
       if(window.frIso)a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();isoPanel(a.href)},true);
       a.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4 10 14M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5"/></svg>');
       list.append(a)
     }
     const help=document.createElement('small');help.textContent=window.frIso?'Откроется здесь же, от имени владельца.':'Откроется в новой вкладке от имени владельца.';box.append(help);
     for(const id of ['pmaiw','pmasw'])by(id)?.style.setProperty('display','none','important');
     pos.before(box)
   };
   if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount()
 }
 /* 21.12: страница-имитация открывает экран одного сотрудника (Артём: /montazh37 — Березинцев и т.д.); без настройки — Ксения, как раньше */
 const T=window.frIsoView||{g:'d',re:'(^|\\s)Ксения(\\s|$)',t:'Генеральный директор',w:'Ксении'},TR=new RegExp(T.re,'i');
 const dirEntry=!!window.frIsoView||(window.frIsoEntry||new URLSearchParams(location.search).get('entry'))==='gendir';
 const dirReturn=location.hash==='#director-view';
 if(dirEntry||dirReturn){
   const start=()=>{
     if(!profile)return;
     if(window.__PMview&&profile.g===T.g&&profile.vw&&TR.test(profile.n||'')&&by('pmvw')){
       history.replaceState(null,'',location.pathname);
       return
     }
     const dlg=document.createElement('dialog'),title=document.createElement('strong'),message=document.createElement('p');
     dlg.style.cssText='width:min(360px,90vw);box-sizing:border-box;padding:20px;background:white;color:#18394c;border:none;border-radius:18px;font:16px/1.45 Arial,sans-serif';
     title.textContent=T.t;message.textContent='Открываю экран '+T.w+'…';message.setAttribute('role','status');
     dlg.append(title,message);document.body.append(dlg);dlg.showModal();
     let done=false,timer,watch;
     const fail=text=>{
       if(done)return;done=true;clearTimeout(timer);watch?.disconnect();
       message.textContent=text;
       for(const [name,url] of [['Повторить',window.frIso?location.pathname:'/gendir/'],['Закрыть','/users/closed.html']]){
         const a=document.createElement('a');a.href=url;a.textContent=name;
         if(window.frIsoExit&&name==='Закрыть')a.onclick=e=>{e.preventDefault();window.frIsoExit()};
         a.style.cssText='display:block;padding:12px 6px;color:#00697b;text-align:center';dlg.append(a)
       }
     };
     dlg.oncancel=e=>{e.preventDefault();window.frClosePreview()};
     if(!(active()||(window.frIso&&claude()))||dirReturn)return fail('Для просмотра нужен личный вход владельца. Если открыт чужой профиль, выйдите из просмотра.');
     if(localStorage.getItem('fr_db')==='t')return fail('Переключитесь на рабочую базу в кабинете и откройте ссылку снова.');
     if(!by('pv-adm')?.classList.contains('on'))document.querySelector('#pmnav [data-v=adm]')?.click();
     const panel=by('admbody'),staff=by('adst');
     if(!staff||!panel)return fail('Не удалось открыть список сотрудников.');
     let pending=false;
     const check=()=>{
       if(done)return;
       if(!(active()||(window.frIso&&claude())))return fail('Сессия владельца изменилась. Войдите снова.');
       const msg=panel.querySelector('.adm');
       if(msg?.textContent.trim())return fail(msg.id==='adsm'?'Не удалось подтвердить доступ к экрану '+T.w+'.':'Не удалось получить список сотрудников из 1С.');
       if(pending||!by('adsm'))return;
       let director=false;const targets=[];
       for(const el of panel.children){
         if(el.matches('.adg'))director=el.dataset.role===T.g||(T.g==='d'&&/генеральн.*директор/i.test(el.textContent));
         if(director&&el.matches('button.adp')&&TR.test(el.querySelector('span')?.firstChild?.textContent||''))targets.push(el)
       }
       if(targets.length!==1||targets[0].disabled)return fail('Не найден единственный доступный профиль '+T.w+' в группе «'+T.t+'».');
       pending=true;targets[0].dataset.directorView='1';targets[0].click()
     };
     timer=setTimeout(()=>fail('Время ожидания ответа истекло.'),35000);
     watch=new MutationObserver(check);watch.observe(panel,{childList:true,subtree:true,characterData:true});
     staff.click();check()
   };
   if(document.readyState!=='complete')document.addEventListener('DOMContentLoaded',start,{once:true});else start()
 }

 if(!active()||dirEntry||dirReturn||window.frOffice)return;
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
     if(!(active()||claude())){by('ownerManager')?.remove();return}
     if(by('ownerManager')||!body.querySelector('.kf [data-r="a"]')||!body.querySelector('.stf'))return;
     const b=document.createElement('section');b.id='ownerManager';
     b.innerHTML='<h3>Имитация кабинетов</h3><h4>Менеджеры</h4><ul></ul><h4>Генеральный директор</h4><ul id="directorList"></ul><h4>Монтажники</h4><ul id="montazhList"></ul><h4>Инженеры</h4><ul id="engList"></ul><p role="status" hidden></p>';
     /* 21.12 Артём «тех карта с адресами… в кабинете владельца прям сразу пиши в виде ссылок» */
     for(const [title,slug] of [['Офис (Р) · Экспострой','officeR'],['Офис (Ш)','officeSh'],['Ксения','gendir'],['Анатолий Березинцев','montazh37'],['Гунькин Денис','montazh23'],['Гонтарь Иван','montazh67'],['Сморчков Сергей','engineer56'],['Андреев Илья','engineer42'],['Строитель Лобашов','stroitel93'],['Строитель Федоренко','stroitel13'],['Строитель Алёшин','stroitel35']]){
       const row=document.createElement('li'),link=document.createElement('a');
       link.href='/'+slug;link.target='_blank';link.rel='noopener noreferrer';
       link.innerHTML='<span>'+title+'<small>franmer-shop.ru/'+slug+'</small></span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
       link.onclick=e=>{
         if(!(active()||claude())){e.preventDefault();location.reload();return}
         if(localStorage.getItem('fr_db')==='t'){
           e.preventDefault();const note=b.querySelector('p');note.hidden=false;
           note.textContent='Выбрана тестовая база. Переключитесь на рабочую 1С.';
         }
       };
       row.append(link);b.querySelector(slug==='gendir'?'#directorList':/^montazh/.test(slug)?'#montazhList':/^engineer/.test(slug)?'#engList':'ul').append(row);
     }
     body.prepend(b);
   };
   new MutationObserver(refresh).observe(body,{childList:true});
   window.addEventListener('storage',refresh);
   window.addEventListener('pageshow',refresh);
   refresh();
   if(location.hash==='#owner-codes'){
     history.replaceState(null,'',location.pathname+location.search);
     const openOwnerPanel=()=>{
       if(!active())return;
       if(!by('pv-adm')?.classList.contains('on'))document.querySelector('#pmnav [data-v=adm]')?.click();
       const t=by('adcd');
       if(t&&!by('kdlg').open)t.click();
     };
     if(document.readyState!=='complete')document.addEventListener('DOMContentLoaded',openOwnerPanel,{once:true});
     else openOwnerPanel();
   }
   return;
 }
})();
