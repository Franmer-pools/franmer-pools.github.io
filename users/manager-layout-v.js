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
 if(window.frOffice)paths.splice(paths.findIndex(x=>x[0]==='inbox'),0,['calls','Звонки','M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z'],['chats','Сообщение из мессенджеров','M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5']);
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
  ribbon.hidden=current==='current'||!d?.num;
 }
 function choose(k, focus=false, open=true){
  /* 20.12 Артём: «кнопку сделай сообщения из мессенджеров» — источника переписки пока нет, говорим честно */
  if(k==='chats'){position.hidden=false;position.textContent='Max — не подключён\nTelegram — не подключён\nWhatsApp — не подключён';position.style.whiteSpace='pre-line';for(const [id,n] of buttons)n.setAttribute('aria-pressed',String(id==='chats'));return}
  if(k==='calls'){
   const d=window.frQuote?.reviewContext?.()??null,cb=buttons.get('calls'),cy=cb?cb.getBoundingClientRect().top:null;
   if(!d?.num){position.hidden=false;position.textContent='Сначала откройте КП.';return}
   choose('current',false,false);
   const chip=[...document.querySelectorAll('#frManagerCurrent .ofChips button')].find(b=>b.textContent.trim()==='Звонки');
   if(chip&&chip.getAttribute('aria-pressed')!=='true')chip.click();
   for(const [id,n] of buttons)n.setAttribute('aria-pressed',String(id==='calls'));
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
  current=k;work.dataset.managerTab=k;context.hidden=k!=='current';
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
  if(window.frOffice){const sub=el('span',{current:'',calls:'клиента по КП',chats:'Max, Telegram, WhatsApp',quote:'по заданию',stock:'со склада',ask:'вопрос в 1С',inbox:'от помощника',draw:'PDF и фото'}[id]||'','ofSub');n.append(sub)}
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
 document.addEventListener('frManagerOpenPanel',e=>{const k={fmOffers:'history',frQuote:'quote',wpEditor:'quote',frSpec:'history',frStock:'stock'}[e.detail];if(k&&k!==current)choose(k,false,false)});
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
  const wrap=el('div',null,'officeBody'),form=el('form'),input=el('input'),label=el('label','Номер КП, фамилия или модель'),load=el('button','Найти','primary'),state=el('div',null,'status'),body=el('div');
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
   try{const r=await window.frOldSearch.find(term,ac.signal);if(id!==runFind)return;deep={rows:r}}
   catch(e){if(id!==runFind)return;deep={rows:[],err:true,why:e?.limit?e.message:e?.denied?'Поиск в 1С закрыт для этого входа.':''}}
   drawDeep(id)
  }
  function drawDeep(id){
   if(id!==runFind||!deep)return;
   for(const x of matches.querySelectorAll('.deepItem'))x.remove();
   const add=x=>{x.classList.add('deepItem');matches.append(x)};
   const seen=last?.nums||new Set(),mine=[],other=[];
   for(const h of deep.rows){if(seen.has(String(+h.num)))continue;(h.office===officeNo?mine:other).push(h)}
   for(const h of mine){
    const b=button(h.client||'КП № '+h.num,()=>openOld(h));b.dataset.result=h.num;
    b.append(el('small',['№ '+h.num,h.date.split('-').reverse().join('.'),h.mgr].filter(Boolean).join(' · ')));add(b)
   }
   for(const h of other)add(el('div',(h.client||'Клиент')+' — КП № '+h.num+' в офисе '+h.offName+'.','muted'));
   const found=(last?.count||0)+mine.length,more=last?.waiting||!last?' · Поиск продолжается…':'';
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
   if(!LIVE||!SNAP?.length){say(!LIVE?'Не удалось получить данные 1С. Повторите поиск.':'Нет доступных КП в этом офисе.',true);return}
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
     if(h&&h.office===officeNo){
      let ok=false;try{ok=await window.frOldSearch.load(h)}catch{}
      if(requested!==n||anClosed)return;
      if(ok){form.requestSubmit();return}
      say('В КП № '+Number(n)+' нет оборудования для расчёта.',true);return
     }
     say(h?'КП № '+Number(n)+' относится к офису '+h.offName+'.':'КП № '+Number(n)+' в 1С не найдено. Проверьте номер.'+why,true);return
    }
    say(!LIVE?'Не удалось получить данные 1С. Повторите загрузку.':!SNAP?.some(x=>x.num===n)?'КП № '+Number(n)+' нет среди доступных этому офису. Проверьте номер.':'Не удалось открыть состав КП. Повторите загрузку.',true)
   }
   oldTried.delete(n)
  };
  const oldTried=new Set();
  officeUI=d=>{
   if(!d){forgetQuestion();body.replaceChildren();prev=lastKey='';return}
   if(anClosed||!SNAP?.some(x=>+x.num===+d.num&&matchOffice(x.off)===officeNo))return;
   if(prev!==d.num){forgetQuestion();body.replaceChildren();input.value=d.num;prev=d.num;requested=anNumber(d.num);say('')}
   const key=JSON.stringify(d);if(key===lastKey)return;lastKey=key;
   const opened=new Set([...body.querySelectorAll('details[open]')].map(t=>t.dataset.key));
   const head=el('div',null,'cardHead');
   head.append(el('div',['КП № '+d.num,d.date?.split(' · ')[0]].filter(Boolean).join(' · '),'muted'),
    el('h2',d.client||(d.pending?'Загружаю клиента…':'Имя клиента недоступно')));
   if(d.address)head.append(el('div',d.address,'muted'));
   if(d.model)head.append(el('div',d.model,'model'));
   body.replaceChildren(head);
   const s=d.stats,box=el('div',null,'price'),draft=d.draft;
   const mismatch=false; /* 20.12 Артём: без сверок */
   if(s.ok&&!mismatch&&s.gross>s.net){
    const full=el('div',null,'ofFull'),old=el('s',price(s.gross));full.append(el('span','Полная стоимость'),old);box.append(full);
    const save=el('div',null,'ofSave');save.append(el('b','−'+Math.round((s.gross-s.net)/s.gross*100)+'%','ofPct'),el('span','экономия '+price(s.gross-s.net),'ofEco'));box.append(save);
   }
   box.append(el('small',draft?'Итого в черновике':d.sourceAmount?'Сумма по 1С':'Итого по позициям'),el('strong',!draft&&d.sourceAmount||d.total||'Сумма недоступна'));
   if(s.ok&&!mismatch&&(s.markup||s.est))box.append(el('small',[s.markup?'Наценка '+price(s.markup):'',s.est?'Расчёт по строкам':''].filter(Boolean).join(' · ')));
   if(draft&&d.sourceAmount)box.append(el('small','В 1С '+d.sourceAmount));
   if(mismatch)box.append(el('div','По строкам '+d.total+'. Сверьте с исходным КП перед печатью.','warn'));
   body.append(box);
   if(!s.ok)body.append(el('div',d.reading?'Загружаю состав…':d.issue||(!d.items.length?'Состав не получен. Откройте исходное КП.':'Проверьте цены и количество в редакторе.'),'warn'));
   const actions=el('div',null,'actions'),pdf=button('Печать / PDF',()=>by('fqShow').click()),edit=button('Изменить КП',()=>window.frQuote.openEditor());
   /* 20.12 Артём: «Изменить КП» и «Печать» не нужны — это делается в самой 1С */
   const orig=el('a','Исходное КП');orig.href='kp/?n='+encodeURIComponent(d.num);orig.target='_blank';orig.rel='noopener noreferrer';
   body.append(actions);
   const group=fold('Состав КП · '+s.active.length,'items'),groups=new Map();
   for(const x of d.items.filter(x=>x.on&&!x.canceled)){
    const name=x.sec||'Прочие позиции';
    if(!groups.has(name)){
     const section=fold(name+(s.ok?' · '+price(s.groups.get(name)):''),'g'+groups.size);groups.set(name,section);group.append(section)
    }
    const row=el('div',x.n,'line');
    row.append(el('small',Number.isFinite(x.q)&&Number.isFinite(x.p)?x.q+' '+x.u+' × '+x.p.toLocaleString('ru-RU')+' ₽'+(x.d?' · '+(x.d>0?'скидка ':'наценка ')+Math.abs(x.d)+'%':'')+' · '+price(x.cost):'Проверьте позицию'));
    groups.get(name).append(row)
   }
   /* 20.12 Артём: вкладка «Состав» не нужна — это видно в самом КП */
   const changes=fold('Изменения КП','changes');
   if(d.date)changes.append(el('div','Дата спецификации · '+d.date));
   for(const x of d.items.filter(x=>x.changed)){
    const detail=[];
    if(!x.on)detail.push('Исключено');
    if(x.swapped)detail.push('Замена');
    for(const [k,t] of [['q','Количество'],['p','Цена'],['d','Скидка, %']])if(x[k]!==x.base[k])detail.push(t+' '+x.base[k]+' → '+(Number.isFinite(x[k])?x[k]:'—'));
    const row=el('div',x.n,'line');row.append(el('small',detail.join(' · ')));changes.append(row)
   }
   changes.append(el('small',draft?'Правки только в этой вкладке.':'В этой вкладке правок нет.'),el('small','Журнал версий 1С недоступен.'),orig);
   const calls=fold('Договорённости по звонкам','calls');
   /* 20.12 Артём: во «Звонках» — все звонки клиента за всё время (сервер №73, /clcalls), без расшифровки тоже */
   const EXN={'101':'Огнева Наталья','102':'Кожевникова Ксения','104':'Ивашкин Антон / Полосков Александр','105':'Панасюк Ирина','106':'Андреев Илья','107':'Козырев Игорь','112':'Кочковая Таисия','113':'Еркебаев Руслан / Ивашкин Роман'};
   const KN={out:'исходящий',in:'входящий',ext:'внешний',int:'внутренний',external:'внешний',internal:'внутренний'};
   const cst=el('small','Загружаю звонки клиента…'),clist=el('div',null,'ofCalls');calls.append(cst,clist);
   const dtf=v=>{const m=String(v||'').match(/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/);return m?m[3]+'.'+m[2]+'.'+m[1]+' '+m[4]+':'+m[5]:''};
   const durf=v=>{v=Math.round(+v||0);return v<60?v+' с':Math.floor(v/60)+' мин'+(v%60?' '+v%60+' с':'')};
   const loadCalls=async()=>{
    if(!window.frClientCalls){cst.textContent='Звонки недоступны.';return}
    let r;try{r=await window.frClientCalls(d.num)}catch{r=null}
    if(r?.denied){cst.textContent='Звонки клиента видит только владелец кабинета.';return}
    if(!r||r.ok===false){cst.textContent=r?.message||'Сервер пока не отдаёт звонки клиента.';return}
    const its=r.items||[];
    cst.textContent=its.length?'Звонков: '+its.length+', с расшифровкой: '+its.filter(x=>x.tr).length+'.':(r.message||(r.idx?'Звонков с этим клиентом не найдено.':'Собираю список записей, откройте через минуту.'));
    clist.replaceChildren();
    for(const x of its){
     const row=el('div',null,'ofCall'),who=(x.ex||[]).map(e=>EXN[e]||('внутр. '+e)).join(', ')||'менеджер не определён';
     row.append(el('b',dtf(x.dt)+' · '+(KN[x.k]||'звонок')+' · '+durf(x.dur)),el('small',who));
     if(x.tr){
      if(x.sum)row.append(el('p',x.sum));
      if(x.id){const more=button('Полный текст',async()=>{more.disabled=true;let t;try{t=await window.frCallText(x.id)}catch{t=null}const p=el('p',t?.text||'Текст не получен.');p.className='ofCallText';more.replaceWith(p)});row.append(more)}
     }else row.append(el('small','Записи нет.'));
     clist.append(row)
    }
   };
   calls.addEventListener('toggle',()=>{if(calls.open&&!calls.dataset.loaded){calls.dataset.loaded='1';loadCalls()}});
   body.append(calls); /* 20.12 Артём: вкладка «Изменения» не нужна */
   for(const t of body.querySelectorAll('details'))t.open=opened.has(t.dataset.key);
   const chips=el('div',null,'ofChips');
   for(const [t,key] of [['Звонки','calls']] /* 20.12 Артём: «История» не нужна */){
    const b=button(t,()=>{
     if(key==='history'){historyLink.click();return}
     const f=body.querySelector('details[data-key="'+key+'"]');if(!f)return;
     const on=!f.open;for(const x of body.querySelectorAll(':scope>details'))x.open=false;f.open=on;
     for(const c of chips.children)c.setAttribute('aria-pressed',String(c===b&&on));
     if(on)f.scrollIntoView({block:'nearest',behavior:'smooth'})
    });
    b.setAttribute('aria-pressed',String(key!=='history'&&!!body.querySelector(':scope>details[data-key="'+key+'"][open]')));
    chips.append(b)
   }
   chips.style.gridTemplateColumns='repeat('+chips.children.length+',minmax(0,1fr))';
   actions.after(chips);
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
