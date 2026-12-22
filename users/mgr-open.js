/* FRANMER 22.12: спецификация, открытая в 1С, видна менеджеру в кабинете: карточка с клиентом и зелёная галочка на плитке «Аналоги».
   Артём 22.12 (звонок): «просто зеленая галочка — это есть аналоги. Чтобы они помнили, что они там есть», «без цифр, все».
   Само окно аналогов поверх кабинета больше не выходит, только по нажатию.
   Аналоги живут в отдельном кадре (эта же страница с ?ov=1) поверх кабинета, поэтому сам кабинет не меняется совсем:
   набранный текст, черновик, открытый клиент, чертёж и запись голоса остаются как были.
   Чья спецификация, решает сервер (/spec-events, №95): сюда приходят только свои. В 1С отсюда ничего не пишется. */
(()=>{
'use strict';
if(window.frOpen1c||typeof anActor==='undefined'||!anActor?.c)return;
const $1=(t,x,c)=>{const n=document.createElement(t);if(x!=null)n.textContent=x;if(c)n.className=c;return n};
const pad=n=>n?String(n).padStart(11,'0'):'00000000000';

/* ================= внутри кадра: только подбор аналогов ================= */
if(window.frOv){
 const st=$1('style','html.frOv,html.frOv body{background:none!important;min-height:0!important}html.frOv::before,html.frOv body::before,html.frOv body::after,html.frOv .frDesk::before{display:none!important}html.frOv .ovHide{display:none!important}html.frOv body>.wrap.frDesk{background:none!important;box-shadow:none!important;border:0!important;border-radius:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;min-height:0!important;display:block!important;max-width:none!important;width:auto!important;padding:0 12px 24px!important;margin:0!important}'+
  'html.frOv body .frDesk #frWork>#frStock:not([hidden]){display:block!important;margin:0!important;padding:0!important;background:none!important;box-shadow:none!important;border:0!important}html.frOv #frStock>summary,html.frOv #frStock .frExplain,html.frOv #stack .frReplace,html.frOv #stack .coll{display:none!important}');
 document.head.append(st);
 for(let n=document.getElementById('frStock');n&&n!==document.body;n=n.parentElement){n.hidden=false;if(n.id==='frStock')n.open=true;for(const s of n.parentElement.children)if(s!==n&&!/^(SCRIPT|STYLE)$/.test(s.tagName))s.classList.add('ovHide')}
 const w=document.getElementById('frWork');w.classList.add('frManagerTabs');w.dataset.managerTab='stock';
 let at=0,turn=0;
 window.frOvLeft=()=>cards.length;
 /* цена «в спецификации» на плашке: из строк сигнала (количество, цена и скидка из 1С), а не из сохранённого КП */
 let now=[];
 window.frQuote.sourceTotal=c=>{
  const m=now.filter(l=>l.k===c.sk&&l.q>0&&Number.isFinite(l.p));if(!m.length)return null;
  const value=m.reduce((v,l)=>v+Math.round(l.q*l.p*(100-(l.d||0))),0),q=m.reduce((v,l)=>v+l.q,0);
  return Number.isSafeInteger(value)?{value,q,count:m.length}:null
 };
 window.frOvShow=async(e,keep,conf)=>{
  const me=++turn;if(anClosed||!anSession())return {fail:1};
  anScope(!!conf);
  if(Date.now()-at>300000){STK={};SHOP=[];at=Date.now()} /* свежий склад на каждую открытую */
  const d={num:pad(e.num),date:e.date||'',mgr:'',off:'',lines:now=e.lines};
  LIVE={ok:true,live:true,db:anTest?'t':'p',specs:[d]};SNAP=LIVE.specs;
  if(!keep)scrollTo(0,0);
  anShowDoc(d,d.num,keep);
  const t0=Date.now();
  while(Date.now()-t0<30000){
   await new Promise(r=>setTimeout(r,60));
   if(me!==turn)return {old:1};
   if(anClosed)return {fail:1};
   if(!anLoading)break
  }
  if(anLoading||!Object.keys(STK).length){at=0;return {fail:1}}
  return {n:cards.length}
 };
 return
}

/* ================= кабинет ================= */
const office=typeof officeNo!=='undefined'?officeNo:0;
if(!office&&(anActor.r!=='m'||anActor.vw||window.__PMview))return;
if(office&&anTest)return;
const HK='fr-open-hide';
const mem=k=>{try{return new Set(JSON.parse(sessionStorage.getItem(k)||'[]'))}catch{return new Set()}};
const keep=(k,s)=>{try{sessionStorage.setItem(k,JSON.stringify([...s].slice(-40)))}catch{}};
let list=[],hidden=mem(HK),want='',cur='',link=true,face='',busy=false,done='',doneId='',failAt=0,win=null,frame=null;
const res=new Map(); /* что вышло по каждой открытой: сколько аналогов, или не загрузилось */
const hideKey=e=>e.id+':'+e.ch,awayKey=e=>e.id+':'+e.from;
const visible=()=>list.filter(e=>!hidden.has(hideKey(e)));
const now=()=>visible().find(e=>e.id===cur);
const sig=e=>e.id+'|'+e.num+'|'+e.lines.map(l=>[l.k,l.q,l.p,l.d,l.n].join()).join(';');
/* живые строки вместо сохранённых, если менеджер сам открыл это же КП */
function doc(num){
 const n=String(num||'').replace(/^0+/,''),e=n&&visible().find(x=>x.num===n);
 return e&&e.lines.length?{num:pad(e.num),date:e.date||'',mgr:'',off:office?{1:'Р',2:'Ш'}[office]:'',lines:e.lines.map(l=>({...l}))}:null
}

const css=$1('style',`#frOpen1c{margin:0 0 12px;display:grid;gap:8px;font-family:inherit}#frOpen1c[hidden]{display:none!important}
.o1Cap{display:flex;align-items:center;gap:8px;margin:0 4px;font-size:13px;font-weight:600;color:#1c1c1c}
.o1Dot{width:9px;height:9px;border-radius:50%;background:#2fa36b;flex:none;box-shadow:0 0 0 3px #2fa36b26}.o1Off .o1Dot{background:#b9bfc9;box-shadow:none}
#frOpen1c .o1Note{margin:0 4px;font-size:12.5px;color:#6b6b6b}#frOpen1c .o1Note:empty{display:none}
#frOpen1c .o1Card{position:relative;background:#fcfdfd;border-radius:16px;box-shadow:0 1px 8px #1229910f}
html body #frOpen1c .o1Main{display:block;width:100%;min-height:0;margin:0;padding:12px 48px 12px 14px;border:0;border-radius:16px;background:none;box-shadow:none;text-align:left;font:inherit;color:#1c1c1c;cursor:pointer}
.o1Top{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 10px}
.o1Top b{flex:1 1 auto;min-width:0;font-size:17px;font-weight:700;overflow-wrap:anywhere}.o1Top span{font-size:15px;font-weight:700;white-space:nowrap}
.o1Sub{display:block;margin-top:3px;font-size:13px;font-weight:400;color:#6b6b6b}
html body #frOpen1c .o1Hide{position:absolute;right:2px;top:2px;width:44px;height:44px;min-height:0;margin:0;padding:0;border:0;border-radius:14px;background:none;box-shadow:none;color:#6b6b6b;font:400 20px/1 inherit;cursor:pointer}
#frOpen1c button:focus-visible{outline:3px solid #227eae;outline-offset:-2px}
#frOpen1c .o1Go{display:block;margin-top:6px;font-size:13px;font-weight:600;color:#384bd2}#frOpen1c .o1Go.o1Mute{color:#6b6b6b;font-weight:400}
/* последний вид: карточка под поиском, как найденный клиент (.ofCard) */
.officeBody #frOpen1c{margin:10px 0 6px;gap:6px}.officeBody #frOpen1c .o1Cap{margin:0 2px;font-size:12px;color:#6b6b6b}
.officeBody #frOpen1c .o1Card{background:#eef2fd;border-radius:14px;box-shadow:none}
html.ofc1b .officeBody #frOpen1c .o1Main{padding:9px 44px 10px 12px!important;border-radius:14px!important;background:none!important;box-shadow:none!important;color:#1c1c1c!important;font-weight:400!important}
.officeBody #frOpen1c .o1Top b{font-size:15px;font-weight:600}.officeBody #frOpen1c .o1Top span{font-size:14px}
html.ofc1b .officeBody #frOpen1c .o1Sub{font-size:12px!important;font-weight:400!important;color:#6b6b6b!important}
html.ofc1b .officeBody #frOpen1c .o1Go{font-size:13px!important;font-weight:600!important;color:#384bd2!important}html.ofc1b .officeBody #frOpen1c .o1Go.o1Mute{color:#6b6b6b!important;font-weight:400!important}
html.ofc1b .officeBody #frOpen1c .o1Hide{right:0;top:0;padding:0!important;background:none!important;box-shadow:none!important;color:#6b6b6b!important;font-weight:400!important}
.officeBody.o1Same .ofCard{display:none!important}
/* аналоги поверх всего */
#frOver1c{box-sizing:border-box;position:fixed;inset:0;width:min(100vw,760px);max-width:none;height:100vh;height:100dvh;max-height:none;margin:0 auto;padding:0;border:0;background:#f3f7fc;color:#1c1c1c;overflow:hidden;font-family:Manrope,"Exo 2",Arial,sans-serif;box-shadow:0 0 26px #12299121}
#frOver1c[open]{display:flex;flex-direction:column;animation:o1In .26s cubic-bezier(.2,.85,.3,1)}#frOver1c:focus{outline:none}#frOver1c::backdrop{background:#0f1e2e47}
@keyframes o1In{from{transform:translateY(38px);opacity:0}to{transform:none;opacity:1}}@media(prefers-reduced-motion:reduce){#frOver1c[open]{animation:none}}
#frOver1c .o1Head{flex:none;position:relative;padding:12px 58px 12px 14px;margin:10px 12px 8px;background:#fff;border-radius:16px;box-shadow:0 1px 8px #1229910f}
#frOver1c .o1Cap{margin:0 0 5px;font-size:12.5px}
#frOver1c .o1X{position:absolute;right:6px;top:6px;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:14px;background:#eef2fd;color:#193e78;font:400 24px/1 Arial,sans-serif;cursor:pointer}
#frOver1c .o1X:focus-visible,#frOver1c .o1Tabs button:focus-visible{outline:3px solid #227eae;outline-offset:1px}#frOver1c .o1X:focus:not(:focus-visible){outline:none}
#frOver1c .o1Tabs{flex:none;display:flex;gap:8px;overflow-x:auto;padding:0 12px 8px}#frOver1c .o1Tabs[hidden]{display:none}
#frOver1c .o1Tabs button{flex:none;max-width:70%;min-height:40px;padding:0 14px;border:0;border-radius:20px;background:#fff;box-shadow:0 1px 6px #1229910f;color:#1c1c1c;font:600 13.5px/1.2 inherit;font-family:inherit;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}
#frOver1c .o1Tabs button[aria-pressed=true]{background:#dfe8ff;color:#193e78}
#frOver1c h2{flex:none;margin:4px 16px 8px;font:700 19px/1.25 inherit;font-family:inherit;color:#193e78}
#frOver1c iframe{flex:1 1 auto;width:100%;min-height:0;border:0;background:none;color-scheme:light}
/* плитка «Аналоги»: зелёная галочка горит ровно, сама плашка медленно переливается зелёно-голубым (Артём: «вся чуть подсвечивалась… пульсирует зелено-голубым»). Дуги слева у нажатой плитки «Аналоги» нет: обводок Артём не любит */
html.ofc1b.wp15 body .frDesk #frManagerLaunch>button[data-tab=stock][aria-pressed=true]{box-shadow:var(--og-sh)!important}
html.wp15 body .frDesk #frManagerLaunch>button[data-tab=stock].o1On{position:relative;isolation:isolate}
html.wp15 body .frDesk #frManagerLaunch>button[data-tab=stock].o1On::after{content:"";position:absolute;left:calc(var(--o1L,8px) + 29px);top:calc(50% - 25px);width:17px;height:17px;border-radius:50%;background:#2fa36b url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 17 17'%3E%3Cpath d='M4.8 8.9l2.5 2.5 5-5.4' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/17px no-repeat;pointer-events:none}
html.wp15 body .frDesk #frManagerLaunch>button[data-tab=stock].o1On::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:linear-gradient(100deg,#7fdcaa,#86d3f2,#7fdcaa) 0 0/300% 100%;opacity:0;pointer-events:none;animation:o1Glow 5s ease-in-out infinite,o1Flow 15s linear infinite}
html.wp15:not(.ofc1b) body .frDesk #frManagerLaunch>button[data-tab=stock].o1On::after{left:calc(50% + 7px);top:6px}
#ofStockNote[data-o1]{font-size:0!important;max-width:none!important}#ofStockNote[data-o1]::after{content:attr(data-o1);font-size:13.5px;line-height:1.4}
@keyframes o1Glow{0%,100%{opacity:.06}50%{opacity:.62}}@keyframes o1Flow{from{background-position:0 0}to{background-position:150% 0}}
/* две зелёные рамки, пока спецификация открыта в 1С: вокруг всего виджета и вокруг карточки клиента. Мягкое свечение, медленно дышит */
#frGlow{position:absolute;inset:0;z-index:60;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .8s ease}.frDesk.o1Host{position:relative!important}body>#frGlow{position:fixed;border-radius:0}#frGlow.on{opacity:1}
#frGlow::before{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 3px 1px #2fa36b8c,inset 0 0 26px 3px #2fa36b73;animation:o1Breath 3.6s ease-in-out infinite alternate}
#frOpen1c:not(.o1Off) .o1Card::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:0 0 3px 1px #2fa36b80,0 0 13px 1px #2fa36b61;animation:o1Breath 3.6s ease-in-out infinite alternate}
@keyframes o1Breath{from{opacity:.55}to{opacity:1}}
@media(prefers-reduced-motion:reduce){html.wp15 body .frDesk #frManagerLaunch>button[data-tab=stock].o1On::before{animation:none;opacity:.3}#frGlow::before,#frOpen1c .o1Card::after{animation:none!important}}`);
document.head.append(css);

const rub=v=>Number.isFinite(v)?new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(v)+' ₽':'';
const clock=s=>new Date(s*1000).toLocaleTimeString('ru-RU',{timeZone:'Europe/Moscow',hour:'2-digit',minute:'2-digit'});
const title=e=>e.cl||(e.num?'КП № '+e.num:'Новая спецификация');
function about(e){
 const top=$1('span',null,'o1Top');top.append($1('b',title(e)));if(rub(e.sum))top.append($1('span',rub(e.sum)));
 const out=[top,$1('small',[e.cl?(e.num?'КП № '+e.num:'номера ещё нет'):e.num?'':'номера ещё нет',e.date?'от '+e.date.split('-').reverse().join('.'):'','открыта в '+clock(e.from),e.who||''].filter(Boolean).join(' · '),'o1Sub')];
 if(e.chk)out.push($1('small','Строки меняли. Сверьте состав с 1С.','o1Sub'));
 else if(e.dirty)out.push($1('small','Правки ещё не записаны в 1С.','o1Sub'));
 return out
}
const capOf=t=>{const c=$1('div',null,'o1Cap'),d=$1('i',null,'o1Dot'),s=$1('span',t);d.setAttribute('aria-hidden','true');c.append(d,s);return c};

/* ---- карточка с зелёным кружком в самом кабинете ---- */
const box=$1('section');box.id='frOpen1c';box.hidden=true;box.setAttribute('aria-label','Открыто в 1С');
const cap=capOf('Открыто в 1С'),items=$1('div'),note=$1('p',null,'o1Note');
items.style.cssText='display:grid;gap:8px';note.setAttribute('role','status');box.append(cap,items,note);
function mount(){
 if(box.isConnected)return true;
 const work=$('frWork');if(!work)return false;
 const found=$('officeMatches');
 if(found){found.after(box);new MutationObserver(same).observe(box.nextElementSibling,{childList:true});return true}
 const first=[...work.parentNode.children].find(n=>n.id==='frManagerCurrent'||n.id==='frManagerLaunch')||work;
 first.before(box);return true
}
/* менеджер сам открыл это же КП: вторая такая же карточка под поиском не нужна */
function same(){const w=box.closest('.officeBody'),n=String(window.frQuote?.reviewContext?.()?.num||'');if(w)w.classList.toggle('o1Same',!!n&&visible().some(e=>e.num===n))}
/* ---- галочка на плитке «Аналоги»: у спецификации, открытой в 1С, есть аналоги. Нажатие открывает их, как «Открыть аналоги» на карточке ---- */
const tileOf=()=>document.querySelector('#frManagerLaunch>button[data-tab=stock]');
const lit=()=>[now(),...visible()].find(e=>e&&res.get(e.id)?.n>0);
const glow=$1('div');glow.id='frGlow';glow.setAttribute('aria-hidden','true');
function frame1(){ /* на телефоне виджет во весь экран: свечение по краю экрана; на компьютере по краю самого виджета */
 const d=document.querySelector('.wrap.frDesk')||document.querySelector('.frDesk'),to=d&&d.getBoundingClientRect().width<innerWidth-8?d:document.body;
 d?.classList.toggle('o1Host',to===d);if(glow.parentNode!==to)to.append(glow)
}
addEventListener('resize',frame1);
function lamp(){
 {const on=link&&visible().length>0;if(on)frame1();if(glow.classList.contains('on')!==on){if(on)void glow.offsetWidth;glow.classList.toggle('on',on)}}
 const b=tileOf(),l=lit(),on=!!l,e=now(),n=$('ofStockNote'); /* вместо «Сначала откройте КП», пока спецификация открыта в 1С, а в кабинете никого не искали */
 const t=!e||window.frQuote?.reviewContext?.()?.num?'':on?'Нажмите «Аналоги»: откроются аналоги по спецификации из 1С.':res.get(e.id)?.n===0?'По спецификации, открытой в 1С, аналогов на складе нет.':'';
 if(n&&(n.dataset.o1||'')!==t)if(t)n.dataset.o1=t;else delete n.dataset.o1;
 if(!b)return;
 if(b.classList.contains('o1On')===on)return;
 b.classList.toggle('o1On',on);
 if(on){b.setAttribute('aria-description','Есть аналоги по спецификации, открытой в 1С');b.style.setProperty('--o1L',getComputedStyle(b).paddingLeft)}
 else b.removeAttribute('aria-description')
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest?.('#frManagerLaunch>button');if(!b||b!==tileOf()||anClosed)return;
 const e=lit()||now();if(!e)return;
 const none=res.get(e.id)?.n===0;
 if(none&&window.frQuote?.reviewContext?.()?.num)return;      /* по открытой в 1С аналогов нет, а в кабинете открыто другое КП: как обычно */
 ev.preventDefault();ev.stopImmediatePropagation();
 if(none){const c=items.querySelector('[data-o1="'+e.id+'"]');c?.scrollIntoView({block:'nearest'});c?.focus({preventScroll:true})}   /* на карточке написано «Аналогов на складе нет» */
 else show(e)
},true);
const word=e=>{const r=res.get(e.id);return r?.fail?['Аналоги не загрузились. Повторить','']:r?.n===0?[e.lines.length?'Аналогов на складе нет':'Оборудования пока нет','o1Mute']:r?['Открыть аналоги','']:e.id===cur?['Подбираю аналоги…','o1Mute']:['Открыть аналоги','']};

/* ---- окно поверх всего ---- */
const over=$1('dialog');over.id='frOver1c';over.tabIndex=-1;over.setAttribute('aria-labelledby','frOver1cT');
const head=$1('div',null,'o1Head'),info=$1('div'),x=$1('button','×','o1X'),tabs=$1('div',null,'o1Tabs'),h2=$1('h2','Аналоги со склада');
info.id='frOver1cT';x.type='button';x.setAttribute('aria-label','Закрыть аналоги и вернуться');x.title='Вернуться';head.append(capOf('Открыто в 1С'),info,x);over.append(head,tabs,h2);
const back=()=>{want='';cur=visible()[0]?.id||'';shut();draw();run()};
x.onclick=back;over.addEventListener('cancel',e=>{e.preventDefault();back()});
over.addEventListener('close',()=>{if(!over.open&&want)back()}); /* кнопка «Назад» телефона */
function shut(){
 if(!over.open)return;
 /* поправленные в окне цены и «Не подходит» видны и в самом кабинете */
 try{for(const [k,v] of ls.get('prices',[]))anPrices.set(k,v);for(const r of ls.get('rej',[]))rejected.add(r)}catch{}
 /* убрал в окне все аналоги: галочка гаснет */
 try{const r=res.get(doneId);if(r?.n>0&&win?.frOvLeft)r.n=win.frOvLeft()}catch{}
 over.close()
}
function pop(){if(!over.open&&!anClosed){over.showModal();over.focus({preventScroll:true})}}
function pageOf(){
 if(frame)return;
 over.isConnected||document.body.append(over);
 frame=$1('iframe');frame.title='Аналоги со склада';frame.src=location.pathname+'?ov=1'+(office&&!window.frIsoOffice?'&office='+office:'');over.append(frame)
}
async function ready(){
 pageOf();const t0=Date.now();
 while(Date.now()-t0<30000){
  try{win=frame.contentWindow;if(typeof win.frOvShow==='function')return true}catch{}
  await new Promise(r=>setTimeout(r,60));if(anClosed)return false
 }
 frame.remove();frame=win=null;return false
}
function draw(){
 const L=visible();if(!mount())return;
 same();lamp();
 const f=JSON.stringify([link,cur,want,L.map(e=>[e.id,e.num,e.cl,e.sum,e.date,e.from,e.who,e.chk,e.dirty,word(e)])]);
 if(f===face)return;face=f;
 box.hidden=!L.length;for(const n of [box,over])n.classList.toggle('o1Off',!link);
 cap.lastChild.textContent=L.length>1?'Открыто в 1С · '+L.length:'Открыто в 1С';
 note.textContent=!L.length||link?'':'Нет связи с сервером. Список может быть старым.';
 const had=document.activeElement?.dataset?.o1;
 items.replaceChildren(...L.map(e=>{
  const c=$1('div',null,'o1Card'),m=$1('button',null,'o1Main'),z=$1('button','×','o1Hide'),[t,k]=word(e);
  m.type=z.type='button';m.dataset.o1=e.id;m.append(...about(e),$1('span',t,'o1Go '+k));m.onclick=()=>show(e);
  z.title='Убрать с экрана';z.setAttribute('aria-label','Убрать с экрана'+(e.num?' КП № '+e.num:''));
  z.onclick=()=>{hidden.add(hideKey(e));keep(HK,hidden);apply(list)};
  c.append(m,z);return c
 }));
 if(had)items.querySelector('[data-o1="'+had+'"]')?.focus({preventScroll:true});
 const e=now();if(e)info.replaceChildren(...about(e));
 const held=tabs.contains(document.activeElement);
 tabs.hidden=L.length<2;tabs.replaceChildren(...(L.length<2?[]:L.map(e=>{const b=$1('button',title(e));b.type='button';b.setAttribute('aria-pressed',String(e.id===cur));b.onclick=()=>show(e);return b})));
 if(held)tabs.querySelector('[aria-pressed=true]')?.focus()
}
/* нажали на карточку или на вкладку в окне */
function show(e){
 want=cur=e.id;
 const r=res.get(e.id);if(r?.fail){res.delete(e.id);failAt=0}
 if(done===sig(e)&&res.get(e.id)?.n)pop();else if(!r?.fail&&r?.n===0&&done===sig(e)){want='';draw();return}
 draw();run()
}

/* ---- подбор: один за раз, всегда самая последняя открытая ---- */
async function run(){
 if(busy||anClosed)return;busy=true;
 try{
  for(;;){
   const e=now();
   if(!e){want='';shut();break}
   const off=want!==e.id;if(off)shut();       /* не просил: подбираем молча, только для плитки */
   if(!e.lines.length&&!e.rd)break;          /* состав ещё дочитывается */
   const key=sig(e);
   if(key===done){if(!off&&res.get(e.id)?.n)pop();else{if(!off)want='';shut()}break}
   if(res.get(e.id)?.fail&&Date.now()-failAt<60000){shut();break}
   if(!e.lines.length){res.set(e.id,{n:0});done=key;doneId=e.id;draw();continue}
   if(!await ready()){res.set(e.id,{fail:1});failAt=Date.now();draw();continue}
   let r;try{r=await win.frOvShow(JSON.parse(JSON.stringify(e)),doneId===e.id&&!!res.get(e.id)?.n,typeof anConfirmed!=='undefined'&&anConfirmed)}catch{r={fail:1}}
   if(anClosed)return;
   if(r.old)continue;
   if(r.fail){done=doneId='';failAt=Date.now()}else{done=key;doneId=e.id}
   res.set(e.id,r);draw()
  }
 }finally{busy=false;draw()}
}
document.addEventListener('frQuoteTotals',()=>setTimeout(()=>{same();lamp()},0));
function apply(L){
 const old=new Set(list.map(awayKey));list=L;
 const ids=new Set(L.map(e=>e.id));if(!ids.has(want))want='';
 for(const k of [...res.keys()])if(!ids.has(k))res.delete(k);
 const V=visible(),fresh=V.find(e=>!old.has(awayKey(e)));
 if(want&&V.some(e=>e.id===want))cur=want;           /* смотрит аналоги: не перебиваем */
 else if(fresh&&V[0]===fresh)cur=fresh.id;          /* открыли ещё одну: плитка про последнюю открытую */
 else if(!V.some(e=>e.id===cur))cur=V[0]?.id||'';
 if(!want)shut();                                   /* закрыли в 1С: аналоги пропали сразу, под ними всё как было */
 draw();run()
}

/* ---- связь: сервер отвечает сразу, как только что-то изменилось ---- */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const shown1=()=>document.visibilityState!=='hidden'?null:new Promise(r=>document.addEventListener('visibilitychange',r,{once:true}));
async function loop(){
 let h='',fail=0;
 while(!anClosed){
  await shown1();if(anClosed||!anSession())return;
  const t0=Date.now(),ac=new AbortController(),tm=setTimeout(()=>ac.abort(),40000);let j=null,st=0;
  try{const r=await window.__FRF('/spec-events?h='+h+(office?'&office='+office:'')+(anTest?'&db=t':''),{headers:{'X-Code':anActor.c},cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:ac.signal});st=r.status;j=await r.json()}catch{}
  clearTimeout(tm);if(anClosed)return;
  if(st===401||st===403){apply([]);return}                    /* этому входу не положено */
  if(st===200&&j?.ok&&!Array.isArray(j.open)){await wait(600000);continue} /* сервер ещё без №95 */
  if(st!==200||!j?.ok){fail++;if(fail===3&&link){link=false;draw()}await wait(Math.min(60000,3000*fail));continue}
  fail=0;if(!link){link=true;draw()}
  if(j.h!==h){h=j.h;apply(j.open)}else run();
  if(Date.now()-t0<300)await wait(300)
 }
}
window.frOpen1c={doc};
document.addEventListener('frClearSheet',()=>{if(anClosed){list=[];if(over.open)over.close();frame?.remove();frame=win=null;draw()}});
loop()
})();
