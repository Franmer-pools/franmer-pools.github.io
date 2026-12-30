(() => {
'use strict';
const by = id => document.getElementById(id);
const el = (tag, text, cls) => {
 const n = document.createElement(tag);
 if (text != null) n.textContent = text;
 if (cls) n.className = cls;
 return n;
};
const button = (text, fn) => {const n=el('button',text);n.type='button';n.onclick=fn;return n};
function start(){
 const work=by('frWork'),settings=by('wpProfile');
 if(!work||!settings||!by('fmOffers')||by('frManagerLaunch'))return;
 const paths=[
 ['current','Текущее КП','M5 3h10l4 4v14H5zM9 10h6M9 14h6M9 18h4'],
 ['quote','Создать КП','M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4M13 21h8'],
 ['stock','Аналоги','M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M8 4l9 5'],
 ['ask','Спросить 1С','M12 2q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10M19 2v5M16.5 4.5h5'],
 ['inbox','Сообщения','M3 4h18v13H9l-6 4zM7 9h10M7 13h6'],
 ['draw','Чертежи','M3 21V3l18 18H3zM7 17v-5l5 5zM14 4h7v7']
 ];
 /* 20.12 Артём: «почему нет отдельно кнопки звонки?» — плитка «Звонки» в офисах */
 const mgr=window.frOffice===3; /* 22.12: сам менеджер. Звонки сервер отдаёт только владельцу, поэтому этой плитки у него нет */
 if(window.frOffice)paths.splice(paths.findIndex(x=>x[0]==='inbox'),0,...[['calls','Звонки','M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z'],['chats','Сообщения','M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5']].filter(x=>!mgr||x[0]!=='calls'));
 /* 20.12 Артём «Обнови сайт по последним макетам» (Figma 538-75): плитки «Текущее КП» нет, поиск КП наверху */
 if(window.frOffice){const i=paths.findIndex(x=>x[0]==='current');if(i>=0)paths.splice(i,1);document.documentElement.classList.add('ofc2')}
 const nav=el('nav');nav.id='frManagerLaunch';nav.setAttribute('aria-label','Разделы менеджера');
 const position=el('p',null,'frManagerAnnounce');position.setAttribute('role','status');position.hidden=true;
 const context=el('section',null,'frManagerContext');
 const meta=el('p',null,'frManagerMeta'),heading=el('h2','Текущее КП'),
 value=el('div',null,'frManagerValue'),amount=el('strong'),valueLabel=el('span','Сумма спецификации'),
 history=button('История КП',()=>choose('history',true)),print=button('Печать КП',()=>by('fqShow')?.click());
 print.className='frManagerPrint';value.append(valueLabel,amount,print);context.append(meta,heading,value,history);
 const ribbon=el('div',null,'frManagerRibbon');ribbon.hidden=true;
 const rbText=el('span'),rbSum=el('strong');ribbon.append(rbText,rbSum);
 work.before(nav,position,context,ribbon);work.classList.add('frManagerTabs');
 const sec=el('section',null,'ofSec');sec.hidden=true;
 if(window.frOffice){nav.before(context);nav.after(sec)}
 const buttons=new Map(),labels=new Map(paths.map(([id,label])=>[id,label]));
 const byTab={history:'fmOffers',quote:'frQuote',stock:'frStock',ask:'pmaiw',inbox:'pmasw',draw:'frDrawings'};
 let current='current';
 const shown=n=>Boolean(n&&!n.hidden&&!n.closest('[hidden]')&&(n.id!=='pmaiw'&&n.id!=='pmasw'||n.classList.contains('ok')));
 function contextRefresh(){
  const d=window.frQuote?.reviewContext?.()??null;
  if(officeUI)officeUI(d);
  const total=d?.total||'';
  meta.textContent=d?.num?'Спецификация № '+d.num:'';
  heading.textContent=d?.label|| (d?.num?'Текущее КП':'КП не открыто');
  value.hidden=!total;amount.textContent=total;
  print.hidden=!d?.canPrint;
  rbText.textContent=d?.num?(d.label?d.label+' · ':'')+'№ '+d.num:'';
  rbSum.textContent=total;
  {const cs=buttons.get('current')?.querySelector('.ofSub');if(cs)cs.textContent=d?.num?'№ '+d.num:'';}
  ribbon.hidden=!!window.frOffice||current==='current'||!d?.num;
 }
 function choose(k, focus=false, open=true){
  if(k==='calls'||k==='chats'){ /* 20.12 Figma 538-75 кадры 3–6: раздел под плитками */
   const cb=buttons.get(k),cy=cb?cb.getBoundingClientRect().top:null;
   choose('current',false,false);
   for(const [id,n] of buttons)n.setAttribute('aria-pressed',String(id===k));
   window.frOfficeSection?.(k);
   if(cb&&cy!=null){const dd=cb.getBoundingClientRect().top-cy;if(Math.abs(dd)>1)window.scrollBy(0,dd)}
   return;
  }
  if(k!=='current'&&!Object.hasOwn(byTab,k))return;
  /* 20.12 Артём: «при нажатии на кнопку аналоги сразу происходит сдвиг экрана вверх… Нужно, чтобы ничего не дергалось» — нажатая кнопка остаётся под пальцем */
  const pinB=window.frOffice?buttons.get(k==='history'?'current':k):null,pinY=pinB?pinB.getBoundingClientRect().top:null;
  if(k==='ask'||k==='inbox'){
   const target=by(byTab[k]);
   if(!shown(target)){position.hidden=false;position.textContent='Этот раздел недоступен для текущего профиля.';return;}
  }
  position.hidden=true;position.textContent='';
  if(window.frOffice&&k!=='current')document.dispatchEvent(new Event('officeEndFind'));
  if(window.frOffice&&k!=='history'&&!by('officeMatches')?.children.length)by('fmOffers').open=false;
  current=k;work.dataset.managerTab=k;context.hidden=!window.frOffice&&k!=='current';if(window.frOffice)sec.hidden=true;
  for(const [id,n] of buttons)n.setAttribute('aria-pressed',String(id===(k==='history'?'current':k)));
  if(open&&k!=='current'){
   const target=by(byTab[k]);
   if(target?.tagName==='DETAILS')target.open=true;
   if((k==='ask'||k==='inbox')&&!target.classList.contains('opn'))(k==='ask'?by('pmaio'):target.querySelector('.ast'))?.click();
   if(focus){
    (target?.querySelector('summary, button, h2')||target)?.focus({preventScroll:true});
    if(!window.frOffice)nav.scrollIntoView({block:'nearest'});
   }
  }
  contextRefresh();
  if(pinB&&pinY!=null){const d=pinB.getBoundingClientRect().top-pinY;if(Math.abs(d)>1)window.scrollBy(0,d)}
 }
 for(const [id,label,p] of paths){
  const n=button(null,()=>choose(id,true));
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  const path=document.createElementNS(svg.namespaceURI,'path');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  path.setAttribute('d',p);svg.append(path);n.append(svg,document.createTextNode(label));
  if(window.frOffice){const sub=el('span',{current:'',calls:'клиента по КП',chats:'из мессенджеров',quote:'по заданию',stock:'со склада',ask:'вопрос в 1С',inbox:'от помощника',draw:'PDF и фото'}[id]||'','ofSub');n.append(sub)}
  n.dataset.tab=id;n.setAttribute('aria-controls', id==='current'||id==='calls'||id==='chats'?'frManagerCurrent':byTab[id]);buttons.set(id,n);
 }
 context.id='frManagerCurrent';
 const ids=[...buttons.keys()];
 const actor=typeof anUser==='string'&&!window.__PMview?anUser:null;
 const key=actor?'fr-manager-launch:v1:'+actor:null;
 let order=[...ids];
 try{if(key){const stored=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(stored)){const valid=[...new Set(stored.filter(x=>buttons.has(x)))];order=[...valid,...ids.filter(x=>!valid.includes(x))]}}}catch{}
 const apply=()=>{for(const id of order)nav.append(buttons.get(id))};apply();
 function save(){try{if(key)localStorage.setItem(key,JSON.stringify(order))}catch{}}
 const dlg=el('dialog',null,'frOrderDialog'),dt=el('h2','Порядок разделов'),list=el('ol'),status=el('p',null,'frOrderStatus'),foot=el('div',null,'frOrderFoot');
 dt.id='frManagerOrderTitle';dt.tabIndex=-1;dlg.setAttribute('aria-labelledby',dt.id);status.setAttribute('role','status');
 const render=(keep,dir)=>{
  list.replaceChildren();
  order.forEach((id,i)=>{
   const li=el('li');li.append(el('span',labels.get(id)));
   for(const step of [-1,1]){
    const move=button(step===-1?'↑':'↓',()=>{
     const j=order.indexOf(id),k=j+step;
     if(k<0||k>=order.length)return;
     [order[j],order[k]]=[order[k],order[j]];apply();save();render(id,step);status.textContent=labels.get(id)+': позиция '+(k+1)+' из '+order.length;
    });
    move.disabled=i+step<0||i+step>=order.length;move.dataset.id=id;move.dataset.dir=String(step);
    move.setAttribute('aria-label',labels.get(id)+(step<0?': выше':': ниже'));li.append(move);
   }
   list.append(li);
  });
  if(keep)([...list.querySelectorAll('button:enabled')].find(b=>b.dataset.id===keep&&b.dataset.dir===String(dir))||[...list.querySelectorAll('button:enabled')].find(b=>b.dataset.id===keep)||done).focus();
 };
 const reset=button('Сбросить порядок',()=>{order=[...ids];apply();save();render();status.textContent='Исходный порядок восстановлен.'});
 const done=button('Готово',()=>dlg.close());foot.append(reset,done);dlg.append(dt,list,status,foot);
 const menu=document.querySelector('button[aria-controls="wpProfile"]');
 const orderBtn=button('Порядок разделов',()=>{if(!settings.hidden)menu?.click();render();status.textContent='';dlg.showModal();dt.focus()});
 orderBtn.setAttribute('aria-haspopup','dialog');settings.prepend(orderBtn);document.body.append(dlg);
 dlg.addEventListener('close',()=>menu?.focus({preventScroll:true}));
 document.addEventListener('frManagerOpenPanel',e=>{const k={fmOffers:'history',frQuote:'quote',wpEditor:'quote',frSpec:'history',frStock:'stock',frManagerCurrent:'current'}[e.detail];if(k&&k!==current)choose(k,false,false)});
 let officeUI=null;
 if(window.frOffice&&!anTest){
  const style=el('style',`
html.wp15 body .frDesk #frWork[data-manager-tab=quote] #wpEditor[open]:not([hidden]){display:block!important}
 #frManagerCurrent.officePane{padding:16px;background:white}
 .officePane> :not(.officeBody){display:none!important}
 .officeBody{font-size:15px;line-height:1.42;color:#1b384a}
 .officeBody [hidden]{display:none!important}
 .officeBody form{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 9px}
 .officeBody label{grid-column:1/-1;font-weight:600}
 .officeBody form input,.officeBody button{font:inherit;font-size:16px;border:1px solid #b5c9d2;min-height:46px;box-sizing:border-box;border-radius:12px;padding:8px 12px;color:#18394c;background:white}
 .officeBody form input{width:100%;min-width:0}
 .officeBody button.primary{background:#00697b;border-color:#00697b;color:#fff}
 .officeBody button:disabled{opacity:.62;cursor:wait}
 .officeBody :focus-visible{outline:3px solid #227eae;outline-offset:2px}
 .officeBody .status{margin-top:10px;color:#485e6d}
 .officeBody .error{color:#a1341c}
 .officeBody .status:empty{display:none}
 .officeBody .cardHead{border-top:1px solid #dfe9ed;margin-top:16px;padding-top:14px}
 .officeBody .muted,.officeBody small{display:block;color:#506878;font-size:14px}
 .officeBody h2{font-size:22px;line-height:1.25;margin:4px 0}
 .officeBody .model{margin:8px 0 0;font-weight:600}
 .officeBody .price{background:#edf6f7;border-radius:14px;padding:12px;margin:12px 0}
 .officeBody .price strong{display:block;font-size:23px}
 .officeBody .actions{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
 .officeBody .actions button{flex:1 1 auto;padding:7px 10px}
 .officeBody details{border-top:1px solid #e1eaef;padding:0;margin:0;background:transparent;box-shadow:none}
 .officeBody summary{font-weight:600;padding:13px 0;cursor:pointer;min-height:46px;box-sizing:border-box}
 .officeBody summary::marker{color:#00697b}
 .officeBody .line{padding:9px 0;border-top:1px solid #e9eff2}
 .officeBody details details{margin-left:10px}
 .officeBody details details summary{color:#00697b}
 .officeBody details button{margin:8px 0}
 .officeBody .foot{color:#00697b;border:0;padding:8px 0;background:none;font-size:15px}
 .officeBody #officeMatches button{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid #dfe9ed;border-radius:0;padding:12px 4px;color:#00697b;overflow-wrap:anywhere}
 .officeBody #officeMatches button:active,.officeBody #officeMatches button:hover{background:#edf6f7}
 .officeBody .warn{margin:8px 0;color:#934416}
 .officeBody button:active{transform:translateY(1px)}
  `);document.head.append(style);
  const wrap=el('div',null,'officeBody'),form=el('form'),input=el('input'),label=el('label','Номер КП, фамилия, телефон или модель'),load=el('button','Найти','primary'),state=el('div',null,'status'),body=el('div');
  context.classList.add('officePane');context.append(wrap);
  label.htmlFor=input.id='officeNumber';input.type='search';input.maxLength=100;input.autocomplete='off';input.placeholder='Поиск КП';input.enterKeyHint='search';
  state.id='officeState';state.setAttribute('role','status');input.setAttribute('aria-describedby',state.id);
  form.append(label,input,load);wrap.append(form,state,body);
  const say=(t,err=false)=>{state.textContent=t;state.classList.toggle('error',err);state.classList.toggle('ofWait',!err&&/…$/.test(t))}; /* 20.12 Артём: песочные часы, пока идёт поиск */
  const price=v=>Number.isSafeInteger(v)?(v/100).toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽':'Не рассчитано';
  const fold=(title,id)=>{const a=el('details');a.dataset.key=id;a.append(el('summary',title));return a};
  const historyLink=button('История КП',async()=>{
   stopFind();
   if(!by('fmCards').children.length&&!anLoading){await manual(true);contextRefresh()}
   if(SNAP?.length&&by('fmCards').children.length)choose('history',true);else say('История недоступна. Повторите загрузку.',true)
  });historyLink.className='foot';wrap.append(historyLink);
  let prev='',requested='',lastKey='',prepared='';
  function forgetQuestion(){
   const q=by('pmaiq');
   if(prepared&&q?.value===prepared){q.value='';q.dispatchEvent(new Event('input',{bubbles:true}))}
   prepared=''
  }
  let runFind=0;
  const matches=el('div');matches.id='officeMatches';state.after(matches);
  let last=null,deep=null,deepStarted=false,deepCtl=null;
  function stopFind(){
   runFind++;matches.replaceChildren();deepCtl?.abort();body.hidden=false;window.frQuote.endFind();
  }
  document.addEventListener('frClearSheet',stopFind);
  document.addEventListener('officeEndFind',()=>{stopFind();say('')});
  async function deepFind(term,id){
   deepStarted=true;deepCtl?.abort();const ac=deepCtl=new AbortController();
   try{const r=await window.frOldSearch.find(term,ac.signal);if(id!==runFind)return;deep={rows:r,at:Date.now()};if(mgr)setTimeout(()=>drawDeep(id),6100)}
   catch(e){if(id!==runFind)return;deep={rows:[],err:true,why:e?.limit?e.message:e?.denied?'Поиск в 1С закрыт для этого входа.':''}}
   drawDeep(id)
  }
  function drawDeep(id){
   if(id!==runFind||!deep)return;
   for(const x of matches.querySelectorAll('.deepItem'))x.remove();
   const add=x=>{x.classList.add('deepItem');matches.append(x)};
   const seen=last?.nums||new Set(),mine=[],other=[];
   for(const h of deep.rows){if(seen.has(String(+h.num)))continue;(mgr||h.office===officeNo?mine:other).push(h)}
   for(const h of mine){
    const b=button(h.client||'КП № '+h.num,()=>openOld(h));b.dataset.result=h.num;
    b.append(el('small',['№ '+h.num,h.date.split('-').reverse().join('.'),h.mgr].filter(Boolean).join(' · ')));add(b)
   }
   for(const h of other)add(el('div',(h.client||'Клиент')+' — КП № '+h.num+' в офисе '+h.offName+'.','muted'));
   const found=(last?.count||0)+mine.length,more=(last?.waiting&&!(mgr&&Date.now()-deep.at>6000))||!last?' · Поиск продолжается…':'';
   if(found&&!deep.err){say('Найдено КП · '+found+more);return}
   if(more&&!deep.err&&!other.length){say('Ищу КП…');return}
   say(deep.err?(found?'Найдено КП · '+found+'. ':'')+(deep.why||'1С не ответила. Повторите поиск.'):found?'Найдено КП · '+found:other.length?'В этом офисе КП не найдены.':'КП не найдены. Проверьте фамилию или номер.',deep.err&&!found)
  }
  async function openOld(h){
   const id=runFind;say('Получаю КП № '+h.num+' из 1С…');
   try{
    if(!await window.frOldSearch.load(h)){if(id===runFind)say('В КП № '+h.num+' нет оборудования для расчёта.',true);return}
   }catch{if(id===runFind)say('1С не ответила. Повторите.',true);return}
   if(id!==runFind)return;
   input.value=h.num;form.requestSubmit()
  }
  async function find(term){
   stopFind();input.blur();input.removeAttribute('aria-invalid');
   body.hidden=true;const id=runFind;last=null;deep=null;deepStarted=false;
   say('Ищу КП…');
   if(/[а-яёa-z]/i.test(term)||/^\d{6,}$/.test(term.replace(/[\s()+\-]/g,'')))deepFind(term,id); /* 20.12: поиск в 1С сразу, не ждём список офиса */
   if(!by('fmCards').children.length){
    if(window.frQuote.dirty()){body.hidden=false;say('Сначала завершите редактирование КП.',true);return}
    await manual(true,true)
   }
   if(id!==runFind||anClosed||!anSession())return;
   if(!LIVE||!SNAP?.length){say(!LIVE?'Не удалось получить данные 1С. Повторите поиск.':(mgr?'Нет доступных КП.':'Нет доступных КП в этом офисе.'),true);return}
   const ok=window.frQuote.officeFind(term,(rows,count,unknown,waiting,more)=>{
    if(runFind!==id||anClosed)return;
    const prefix=count?'Найдено КП · '+count:'';
    last={count,unknown,waiting,nums:new Set(rows.map(r=>String(+r.num)))};
    if(!deep)say(waiting?(prefix?prefix+' · Поиск продолжается…':'Ищу КП…'):unknown?(prefix?prefix+'. ':'')+'Ищу в 1С…':prefix||'КП не найдены. Проверьте фамилию или модель.');
    const focused=document.activeElement?.dataset?.result;
    matches.replaceChildren();
    for(const row of rows){
     const n=button(row.name||'КП № '+row.num,()=>{
      if(runFind!==id||!anSession())return;
      input.value=row.num;form.requestSubmit()
     });
     n.dataset.result=row.num;
     n.append(el('small',[row.name?'№ '+row.num:'',row.when?.split(' · ')[0],row.model,row.amount].filter(Boolean).join(' · ')));
     matches.append(n);
     if(focused===row.num)n.focus({preventScroll:true})
    }
    if(count>rows.length)matches.append(button('Показать ещё',more));
    if(deep)drawDeep(id) /* после списка офиса, иначе находки из 1С стирались */
   });
   if(!ok)say('Поиск недоступен. Повторите загрузку.',true)
  }

  function busy(){load.disabled=anLoading;input.readOnly=anLoading;historyLink.disabled=anLoading;load.textContent=anLoading?'Ищу…':'Найти'}
  document.addEventListener('officeBusy',busy);busy();
  input.oninput=()=>{stopFind();input.removeAttribute('aria-invalid');say(prev&&anNumber(input.value)!==anNumber(prev)?'Сейчас открыто КП № '+prev+'. Нажмите «Найти», чтобы сменить КП.':'')};
  form.onsubmit=async e=>{
   e.preventDefault();if(anLoading||anClosed||!anSession())return;
   const term=input.value.trim().replace(/^№\s*/,'');
   const n=anNumber(term);
   const phone=/^\d{6,}$/.test(term.replace(/[\s()+\-]/g,'')); /* 20.12: телефон (от 6 цифр) — поиск клиента по телефону */
   if((!n||phone)&&(/[а-яёa-z]/i.test(term)||phone)){await find(term);return}
   stopFind();
   if(!n){say('Введите номер КП, фамилию или модель.',true);input.setAttribute('aria-invalid','true');input.focus();return}
   if(window.frQuote?.dirty()&&!confirm('Загрузить КП заново? Правки черновика в этой вкладке будут сброшены.'))return;
   input.blur();input.value=String(+n);requested=n;prev=lastKey='';body.replaceChildren();
   say('Получаю КП № '+Number(n)+' из 1С…');
   anField.value=n;await manual(false);
   if(anClosed||requested!==n)return;
   contextRefresh();
   const d=window.frQuote?.reviewContext?.();
   if(!d||+d.num!==+n){
    body.replaceChildren();
    if(LIVE&&!SNAP?.some(x=>x.num===n)&&!oldTried.has(n)){ /* старое КП: ищем номер прямо в 1С */
     oldTried.add(n);say('Ищу КП № '+Number(n)+' в 1С…');
     let h=null,why='';try{h=await window.frOldSearch.byNumber(n)}catch{why=' 1С не ответила, повторите.'}
     if(requested!==n||anClosed)return;
     if(h&&(mgr||h.office===officeNo)){
      let ok=false;try{ok=await window.frOldSearch.load(h)}catch{}
      if(requested!==n||anClosed)return;
      if(ok){form.requestSubmit();return}
      say('В КП № '+Number(n)+' нет оборудования для расчёта.',true);return
     }
     say(h?'КП № '+Number(n)+' относится к офису '+h.offName+'.':'КП № '+Number(n)+(mgr&&!why?' не найдено среди КП вашего офиса. Проверьте номер.':' в 1С не найдено. Проверьте номер.'+why),true);return
    }
    say(!LIVE?'Не удалось получить данные 1С. Повторите загрузку.':!SNAP?.some(x=>x.num===n)?'КП № '+Number(n)+(mgr?' не найдено среди КП вашего офиса. Проверьте номер.':' нет среди доступных этому офису. Проверьте номер.'):'Не удалось открыть состав КП. Повторите загрузку.',true)
   }
   oldTried.delete(n)
  };
  const oldTried=new Set();
  /* №150 (30.12, Артём: «нажимаю на КП, а оно не открывается»): плашка найденного КП раскрывается вниз, внутри кнопка к его аналогам и состав. Над «Аналогами», «Звонками» и «Чертежами» стоит, чьё это КП */
  const K150=window.frIsoOffice>0; /* пока только имитации /officeR и /officeSh; менеджерам: заменить на true здесь и в mgr-open.js */
  if(K150)document.documentElement.classList.add('k150');
  document.head.append(el('style',`.k150 .officeBody .ofCard{cursor:pointer}.officeBody .ofCard>.kIn,.officeBody .ofCard>.ofKp{cursor:auto}
html body .officeBody .ofCard .ofKpT,html body .officeBody .ofCard .ofKpA{font-family:inherit;border:0!important;cursor:pointer;min-height:0}
html body .officeBody .ofCard .ofKpT{display:flex;align-items:center;gap:7px;width:auto;min-height:32px;margin:4px 0 -4px;padding:0!important;background:none!important;box-shadow:none!important;color:#0049ad!important;font-size:13.5px!important;font-weight:600!important}
.ofKpT svg{flex:none;transition:transform .2s}.ofKpT[aria-expanded=true] svg{transform:rotate(180deg)}
html body .officeBody .ofCard .ofKpA{display:block;width:100%;min-height:44px;margin:0 0 10px;padding:10px 16px!important;border-radius:100px!important;background:#0049ad!important;box-shadow:none!important;color:#fff!important;font-size:14.5px!important;font-weight:600!important;text-align:center}
html body .officeBody .ofCard button:focus-visible{outline:3px solid #227eae;outline-offset:2px}
.ofKp{margin-top:10px;padding:12px;border-radius:16px;background:#fff}.ofKp[hidden]{display:none}
.ofKp h5{margin:12px 0 2px;font-size:12px;font-weight:600;color:#5b6b80}.ofKp h5:first-of-type{margin-top:0}
.ofKpR{display:flex;align-items:baseline;gap:10px;padding:6px 0;font-size:13.5px;line-height:1.35;color:#1c1c1c}.ofKpR span{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}.ofKpR i{flex:none;font-style:normal;font-size:12.5px;color:#5b6b80;white-space:nowrap}.ofKpR b{flex:none;font-weight:600;white-space:nowrap}
.ofKp p{margin:0;font-size:13px;color:#5b6b80}
.ofWho{margin:0 2px 12px;font-size:14px;line-height:1.4;color:#34465b;overflow-wrap:anywhere}.ofWho b{font-weight:700;color:#1c1c1c}.ofSec .ofWho{margin:-4px 6px 0}.ofWho[hidden]{display:none}
.k150 .officeBody.o1Same .ofCard>.kIn{display:none}`));
  let kpOpen='';
  const CHV='<svg width="12" height="7" viewBox="0 0 12 7" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const whoLine=d=>{const p=el('p',null,'ofWho');if(d.client)p.append(el('b',d.client),' · ');p.append(el('b','КП '+d.num),d.date?' от '+d.date.split(' · ')[0]:'');return p};
  function goAnalogs(){ /* кнопка на плашке КП: аналоги именно этого КП */
   window.frOpen1c?.own?.(true);
   const st=by('frStock');if(current!=='stock')choose('stock',true);else st.open=true;
   const y=st.getBoundingClientRect().top;scrollBy({top:y-14,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
  }
  function kpBody(d){
   const w=el('div',null,'ofKp'),L=(d.items||[]).filter(x=>x.on!==false&&!x.canceled&&!x.x);
   const a=button('Подобрать аналоги к этому КП',goAnalogs);a.className='ofKpA';w.append(a);
   if(!L.length){w.append(el('p',d.reading||d.pending?'Загружаю состав…':'Оборудования в этом КП нет.'));return w}
   const S=new Map();for(const x of L){const k=x.sec||'Оборудование';if(!S.has(k))S.set(k,[]);S.get(k).push(x)}
   const nm={'ПодогревВоды':'Подогрев воды','Подогрев Воды':'Подогрев воды'};
   for(const [k,R] of S){
    w.append(el('h5',nm[k]||k));
    for(const x of R){const r=el('div',null,'ofKpR');r.append(el('span',x.n),el('i',String(x.q).replace('.',',')+' '+(x.u||'шт')));if(Number.isFinite(x.cost))r.append(el('b',Math.round(x.cost/100).toLocaleString('ru-RU')+' ₽'));w.append(r)}
   }
   return w
  }
  function whoOn(d){if(!K150)return; /* одна строка над разделом: клиент и номер */
   for(const id of ['frStock','frDrawings']){
    const n=by(id);if(!n)continue;const old=n.querySelector(':scope>.ofWho');
    if(!d?.num){old?.remove();continue}
    const p=whoLine(d);if(old?.textContent===p.textContent)continue;
    old?old.replaceWith(p):n.querySelector(':scope>summary')?.after(p)
   }
  }
  officeUI=d=>{
   whoOn(d);
   if(!d){kpOpen='';forgetQuestion();body.replaceChildren();prev=lastKey='';if(!sec.hidden&&secKind)window.frOfficeSection(secKind);return}
   if(anClosed||!SNAP?.some(x=>+x.num===+d.num&&(mgr||matchOffice(x.off)===officeNo)))return;
   if(prev!==d.num){forgetQuestion();body.replaceChildren();input.value=d.num;prev=d.num;requested=anNumber(d.num);say('')}
   const key=JSON.stringify(d);if(key===lastKey)return;lastKey=key;
   /* 20.12 Figma 538-75 кадр 2: под поиском — только карточка найденного клиента */
   const card=el('div',null,'ofCard'),top=el('div',null,'ofCardTop');
   top.append(el('b',d.client||(d.pending?'Загружаю клиента…':'Имя клиента недоступно')),el('span',!d.draft&&d.sourceAmount||d.total||''));
   card.append(top,el('small',['КП '+d.num,d.date?'от '+d.date.split(' · ')[0]:'',(o=>o?'· офис '+o:'')({1:'Р',2:'Ш'}[officeNo||matchOffice(SNAP.find(x=>+x.num===+d.num)?.off)])].filter(Boolean).join(' ')));
   if(K150){
   const t=button('',()=>{}),kb=kpBody(d);t.className='ofKpT';t.innerHTML='<span></span>'+CHV;
   const set=()=>{const on=kpOpen===d.num;kb.hidden=!on;t.setAttribute('aria-expanded',String(on));t.firstChild.textContent=on?'Свернуть КП':'Открыть КП'};
   card.append(t,kb);set();
   card.onclick=e=>{if(e.target.closest('.kIn,.ofKp'))return;kpOpen=kpOpen===d.num?'':d.num;set()};
   }
   body.replaceChildren(card);
   if(!sec.hidden&&secKind)window.frOfficeSection(secKind,true);
  };
  /* 20.12 Figma 538-75 кадры 3–6: «Звонки клиента» и «Сообщения из мессенджеров» под плитками */
  const EXN={'101':'Огнева Наталья','102':'Кожевникова Ксения','104':'Ивашкин Антон / Полосков Александр','105':'Панасюк Ирина','106':'Андреев Илья','107':'Козырев Игорь','112':'Кочковая Таисия','113':'Еркебаев Руслан / Ивашкин Роман'};
  const KN={out:'исходящий',in:'входящий',ext:'внешний',int:'внутренний',external:'внешний',internal:'внутренний'};
  const dtf=v=>{const m=String(v||'').match(/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/);return m?m[3]+'.'+m[2]+'.'+m[1]+' · '+m[4]+':'+m[5]:''};
  const durf=v=>{v=Math.round(+v||0);return Math.floor(v/60)+':'+String(v%60).padStart(2,'0')};
  const AR='<svg class="ofAr" width="7" height="12" viewBox="0 0 7 12" aria-hidden="true"><path d="M1 1l5 5-5 5" fill="none" stroke="#193e78" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const AD='<svg class="ofAr" width="12" height="7" viewBox="0 0 12 7" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="#193e78" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  let secKind='',callsFor='',callsRes=null,secTurn=0;
  function secHead(t){
   const h=button(null,()=>{sec.hidden=true;secKind='';for(const [,n] of buttons)n.setAttribute('aria-pressed','false')});
   h.className='ofSecHead';h.innerHTML='<svg width="8" height="13" viewBox="0 0 8 13" aria-hidden="true"><path d="M6.5 1.5l-5 5 5 5" fill="none" stroke="#193e78" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';h.append(el('span',t));h.setAttribute('aria-label','Назад: '+t);return h
  }
  function callCard(x){
   const c=el('div',null,'ofCallCard'),hd=el('div',null,'ofCallTop');
   hd.append(el('b',dtf(x.dt)),el('span',(KN[x.k]||'звонок')+' · '+durf(x.dur)));
   const who=(x.ex||[]).map(e=>e+' '+(EXN[e]||'')).join(', ').trim()||'менеджер не определён';
   /* 21.12 Артём «Чини»: «Записи нет» писалось у любого звонка без расшифровки, даже с записанным разговором */
   const sum=el('p',x.tr?(x.sum||'Краткого пересказа нет.'):(x.rec===1||(x.rec==null&&(+x.dur||0)>=1))?'Запись есть, расшифровки пока нет.':'Запись пустая, разговора нет.','ofCallSum'),ar=el('i',null,'ofCallAr');ar.innerHTML=AR;
   c.append(hd,el('small',who,'ofCallWho'),sum,ar);
   let open=false;
   const toggle=()=>{open=!open;c.classList.toggle('open',open);ar.innerHTML=open?AD:AR;
    if(open&&x.tr&&x.id&&!c.querySelector('.ofMore,.ofFullTx')){
     const more=button('Подробнее',async e=>{e.stopPropagation();more.disabled=true;let t;try{t=await window.frCallText(x.id)}catch{t=null}
      const full=el('div',null,'ofFullTx');full.append(el('hr'),el('small','Полный пересказ','ofFullLb'),el('p',t?.text||'Текст не получен.'));more.replaceWith(full)});
     more.className='ofMore';c.append(more)}
    if(!open)c.querySelector('.ofMore')?.remove()};
   c.tabIndex=0;c.setAttribute('role','button');c.onclick=e=>{if(e.target.closest('.ofMore,.ofFullTx'))return;toggle()};c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}};
   return c
  }
  window.frOfficeSection=async(k,refresh)=>{
   const d=window.frQuote?.reviewContext?.()??null;
   secKind=k;const me=++secTurn;sec.hidden=false;sec.replaceChildren(secHead(k==='calls'?'Звонки клиента':'Сообщения из мессенджеров'));
   const empty=t=>{const e=el('div',null,'ofEmpty');e.append(el('span',t));sec.append(e)};
   if(!d?.num){empty('Сначала откройте КП.');return}
   if(K150)sec.append(whoLine(d));
   if(k==='chats'){empty('Сообщения не загружены');return}
   const qb=el('div',null,'ofAsk'),qf=el('form'),qi=el('input'),qs=el('button','Найти'),qa=el('div',null,'ofAns');
   qi.type='search';qi.placeholder='Спросите о звонках своими словами';qi.enterKeyHint='search';qi.maxLength=300;qi.setAttribute('aria-label','Вопрос о звонках клиента');qa.hidden=true;
   qf.append(qi,qs);qb.append(qf,qa);sec.append(qb);
   const st=el('div',null,'ofEmpty');st.append(el('span','Загружаю звонки…'));sec.append(st);
   let r=callsFor===d.num?callsRes:null;
   if(!r){try{r=await window.frClientCalls(d.num)}catch{r=null}if(r&&r.ok!==false&&!r.denied){callsFor=d.num;callsRes=r}}
   if(me!==secTurn||secKind!=='calls'||(window.frQuote?.reviewContext?.()?.num)!==d.num)return;
   st.remove();
   if(r?.denied){empty('Звонки клиента видит только владелец кабинета.');return}
   const its=r&&r.ok!==false?r.items||[]:[];
   if(!its.length){qb.remove(); /* 29.12: «Звонки не загружены» писалось и тогда, когда сервер ответил, что звонков нет */
    if(!r||r.ok===false){empty('Звонки не загрузились. Попробуйте ещё раз.');const b=button('Повторить',()=>window.frOfficeSection('calls'));b.className='ofMore';sec.lastChild.style.cssText='flex-direction:column;gap:8px;padding:12px';b.style.alignSelf='center';sec.lastChild.append(b);return}
    empty(r.nph===0?'В 1С у клиента нет телефона, поэтому звонки не найти.':r.idx===false?'Список звонков ещё собирается. Зайдите через пару минут.':'Записанных звонков с этим клиентом нет.');return}
   const cards=new Map();for(const x of its){const c=callCard(x);cards.set(x,c);sec.append(c)}
   const tr=its.filter(x=>x.tr);
   if(!tr.length||!window.frAskCalls){qb.remove();return}
   qf.onsubmit=async e=>{
    e.preventDefault();const q=qi.value.trim();if(!q)return;qi.blur();qs.disabled=true;qa.hidden=false;qa.className='ofAns ofWait';qa.textContent='Читаю расшифровки…';
    let ctx='';for(const x of tr.slice(0,8)){let t=null;if(x.id){try{t=await window.frCallText(x.id)}catch{}}
     ctx+='\n\n### Звонок '+dtf(x.dt)+' ('+(KN[x.k]||'звонок')+', '+durf(x.dur)+')\nКратко: '+(x.sum||'')+(t?.text?'\nРасшифровка: '+String(t.text).slice(0,6000):'');if(ctx.length>30000)break}
    const prompt='Ответь коротко (2–3 предложения) на вопрос о разговорах с клиентом. Используй ТОЛЬКО расшифровки ниже, ничего не придумывай и не обращайся к 1С. Если ответа в расшифровках нет, так и напиши. Последней строкой напиши «Звонок: ДД.ММ.ГГГГ · ЧЧ:ММ» того звонка, где это сказано.\n\nВопрос: '+q+'\n\nРасшифровки звонков клиента:'+ctx;
    let r;try{r=await window.frAskCalls(prompt)}catch{r=null}
    qs.disabled=false;qa.className='ofAns';qa.replaceChildren();
    if(!r?.ok||!r.text){qa.append(el('p',r?.message||'Не получилось. Спросите ещё раз.'));return}
    const m=r.text.match(/Звонок:\s*(\d\d\.\d\d\.\d{4}\s*·\s*\d\d:\d\d)\s*$/);
    qa.append(el('p',m?r.text.slice(0,m.index).trim():r.text));
    const hit=m&&its.find(x=>dtf(x.dt)===m[1].replace(/\s*·\s*/,' · '));
    if(hit){const ln=button(null,()=>{const c=cards.get(hit);if(!c)return;if(!c.classList.contains('open'))c.click();c.scrollIntoView({block:'nearest',behavior:'smooth'})});ln.className='ofAnsLink';ln.append(el('span','Звонок '+dtf(hit.dt)),el('b','›'));qa.append(ln)}
   };
  };

  document.addEventListener('frClearSheet',()=>{body.replaceChildren();input.value='';say('');prev=lastKey=requested=''});
 }

 const watch=new MutationObserver(contextRefresh);
 for(const id of ['fqNumber','fqTotal','fmCards']){const target=by(id);if(target)watch.observe(target,{childList:true,subtree:true,characterData:true});}
 document.addEventListener('frQuoteTotals',contextRefresh);
 choose('current');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
else start();
})();
