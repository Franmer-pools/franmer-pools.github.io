/* FRANMER 22.12: спецификация, открытая в 1С, видна менеджеру в кабинете: карточка с клиентом и зелёная галочка на плитке «Аналоги».
   Артём 22.12 (звонок): «просто зеленая галочка — это есть аналоги. Чтобы они помнили, что они там есть», «без цифр, все».
   Аналоги раскрываются внизу, под плитками, в той же плашке «Аналоги со склада», что и у остальных разделов, и только по нажатию
   (Артём 22.12: «не делать ее отдельно поверх всего… Пусть оно также будет вниз, как все остальное»).
   Подбор идёт в отдельном кадре (эта же страница с ?ov=1) внутри этой плашки, высота кадра по содержимому, своей прокрутки у него нет.
   Поэтому сам кабинет не меняется: набранный текст, черновик, открытый клиент, чертёж и запись голоса остаются как были.
   Чья спецификация, решает сервер (/spec-events, №95): сюда приходят только свои. В 1С отсюда ничего не пишется. */
(()=>{
'use strict';
if(window.frOpen1c||typeof anActor==='undefined'||!anActor?.c)return;
const $1=(t,x,c)=>{const n=document.createElement(t);if(x!=null)n.textContent=x;if(c)n.className=c;return n};
const pad=n=>n?String(n).padStart(11,'0'):'00000000000';

/* ================= внутри кадра: только подбор аналогов ================= */
if(window.frOv){
 const st=$1('style','html.frOv,html.frOv body{background:none!important;min-height:0!important;height:auto!important;overflow:hidden!important}html.frOv::before,html.frOv body::before,html.frOv body::after,html.frOv .frDesk::before{display:none!important}html.frOv .ovHide{display:none!important}html.frOv body>.wrap.frDesk{background:none!important;box-shadow:none!important;border:0!important;border-radius:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;min-height:0!important;display:block!important;max-width:none!important;width:auto!important;padding:0!important;margin:0!important}'+
  'html.frOv body .frDesk #frWork>#frStock:not([hidden]){display:block!important;margin:0!important;padding:0!important;background:none!important;box-shadow:none!important;border:0!important}html.frOv #frStock>summary,html.frOv #frStock .frExplain,html.frOv #stack .frReplace,html.frOv #stack .coll{display:none!important}');
 document.head.append(st);
 for(let n=document.getElementById('frStock');n&&n!==document.body;n=n.parentElement){n.hidden=false;if(n.id==='frStock')n.open=true;for(const s of n.parentElement.children)if(s!==n&&!/^(SCRIPT|STYLE)$/.test(s.tagName))s.classList.add('ovHide')}
 const w=document.getElementById('frWork');w.classList.add('frManagerTabs');w.dataset.managerTab='stock';
 let at=0,turn=0;
 window.frOvLeft=()=>cards.length;
 /* высота кадра = высота списка: страница одна, вложенной прокрутки нет */
 const wrap=document.querySelector('body>.wrap.frDesk')||document.body,up=()=>{try{window.parent.frOpen1c.fit()}catch{}};
 for(const [k,v] of [['margin','0'],['padding','0'],['width','auto'],['max-width','none'],['min-height','0'],['border','0']])for(const n of new Set([document.body,wrap]))n.style.setProperty(k,v,'important'); /* свои отступы страницы на компьютере внутри плашки не нужны */
 window.frOvH=()=>Math.ceil(wrap.getBoundingClientRect().height);
 new ResizeObserver(up).observe(wrap);
 /* вопрос «Не подходит… Уверены?» встаёт в видимую часть экрана, а не в середину длинного списка */
 new MutationObserver(()=>{const o=document.querySelector('body>.ov');if(!o||o.dataset.at)return;o.dataset.at=1;
  try{const t=window.frameElement.getBoundingClientRect().top,a=Math.max(0,-t),b=Math.min(innerHeight,window.parent.innerHeight-t);if(b-a<150)return;o.style.background='none';o.style.inset=a+'px 0 auto 0';o.style.height=b-a+'px'}catch{}
 }).observe(document.body,{childList:true});
 window.scrollBy=(x,y)=>{try{const w=window.parent,t=w.scrollY+(typeof x==='object'?x.top||0:y);up();w.scrollTo(0,t)}catch{}}; /* нажатая плашка остаётся под пальцем: двигаем саму страницу */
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
let list=[],hidden=mem(HK),want='',cur='',link=true,face='',busy=false,done='',doneId='',failAt=0,win=null,frame=null,live=false,under=false;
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
html:not(.k150) .officeBody.o1Same .ofCard,.k150 .officeBody.o1Same .ofCard>.ofCardTop,.k150 .officeBody.o1Same .ofCard>small{display:none!important}
/* аналоги в плашке под плитками */
#frStock.o1Live>:not(summary):not(#frIn1c){display:none!important}#frStock:not(.o1Live)>#frIn1c{display:none!important}
#frIn1c{animation:o1In .28s ease-out;font-family:inherit}@keyframes o1In{from{transform:translateY(-6px);opacity:0}to{transform:none;opacity:1}}@media(prefers-reduced-motion:reduce){#frIn1c{animation:none}}
#frIn1c [hidden]{display:none!important}
#frIn1c .o1For{margin:0 2px 10px;font-size:13px;line-height:1.4;color:#6b6b6b;overflow-wrap:anywhere}#frIn1c .o1For b{font-weight:600;color:#1c1c1c}
#frIn1c .o1Say{margin:0 2px 6px;font-size:14px;line-height:1.4;color:#1c1c1c}
html body #frIn1c .o1Tabs{display:flex;gap:8px;overflow-x:auto;margin:0 -2px 6px;padding:2px 2px 6px}
html body .frDesk #frIn1c button{flex:none;width:auto;min-height:44px;margin:0;padding:0 14px;border:0!important;border-radius:22px;background:#eef2fd;box-shadow:none;color:#1c1c1c;font:600 13.5px/1.2 inherit;font-family:inherit;white-space:nowrap;cursor:pointer}
html body .frDesk #frIn1c .o1Tabs button{max-width:70%;overflow:hidden;text-overflow:ellipsis}
html body .frDesk #frIn1c .o1Tabs button[aria-pressed=true]{background:#d5e2ff;color:#193e78}
html body .frDesk #frIn1c button:focus-visible{outline:3px solid #227eae;outline-offset:-2px}
#frIn1c iframe{display:block;width:100%;height:0;border:0;background:none;color-scheme:light}
/* плитка «Аналоги»: зелёная галочка горит ровно, сама плашка медленно переливается зелёно-голубым (Артём: «вся чуть подсвечивалась… пульсирует зелено-голубым»). Дуги слева у нажатой плитки «Аналоги» нет: обводок Артём не любит */
html.ofc1b.wp15 body .frDesk #frManagerLaunch>button[data-tab=stock][aria-pressed=true]{box-shadow:var(--og-sh)!important}
html.wp15 body .frDesk #frManagerLaunch>button[data-tab=stock].o1On{position:relative;isolation:isolate}
html.wp15 body .frDesk #frManagerLaunch>button[data-tab=stock].o1On::after{content:"";position:absolute;left:calc(var(--o1L,8px) + 29px);top:calc(50% - 25px);width:17px;height:17px;border-radius:50%;background:#2fa36b url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 17 17'%3E%3Cpath d='M4.8 8.9l2.5 2.5 5-5.4' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/17px no-repeat;pointer-events:none}
html.wp15 body .frDesk #frManagerLaunch>button[data-tab=stock].o1On::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:linear-gradient(100deg,#7fdcaa,#86d3f2,#7fdcaa) 0 0/300% 100%;opacity:0;pointer-events:none;animation:o1Glow 5s ease-in-out infinite,o1Flow 15s linear infinite}
html.wp15:not(.ofc1b) body .frDesk #frManagerLaunch>button[data-tab=stock].o1On::after{left:calc(50% + 7px);top:6px}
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
let ownN='';
function same(){const w=box.closest('.officeBody'),n=String(window.frQuote?.reviewContext?.()?.num||'');
 if(K150&&n!==ownN){ownN=n;if(n&&live&&now()?.num!==n)setTimeout(own,0)} /* №150: нашли другое КП, аналоги дальше по нему */
 if(w)w.classList.toggle('o1Same',!!n&&visible().some(e=>e.num===n))}
/* ---- галочка на плитке «Аналоги»: у спецификации, открытой в 1С, есть аналоги. Нажатие открывает их, как «Открыть аналоги» на карточке ---- */
const tileOf=()=>document.querySelector('#frManagerLaunch>button[data-tab=stock]');
const inCab=()=>!!window.frQuote?.reviewContext?.()?.num;
/* №150 (30.12): КП, которое человек нашёл сам, важнее спецификации, открытой в 1С. Её аналоги открываются кнопкой на карточке «Открыто в 1С» */
const K150=window.frIsoOffice>0; /* менеджерам: true здесь и в manager-layout-v81.js */
let via=false;
function own(force){
 const n=String(window.frQuote?.reviewContext?.()?.num||'');if(!n)return false;
 const e=visible().find(x=>x.num===n);
 if(e&&res.get(e.id)?.n>0){if(force||live)pick(e)}else if(live)leave();
 return true
}
const lit=()=>[now(),...visible()].find(e=>e&&res.get(e.id)?.n>0);
const glow=$1('div');glow.id='frGlow';glow.setAttribute('aria-hidden','true');
function frame1(){ /* на телефоне виджет во весь экран: свечение по краю экрана; на компьютере по краю самого виджета */
 const d=document.querySelector('.wrap.frDesk')||document.querySelector('.frDesk'),to=d&&d.getBoundingClientRect().width<innerWidth-8?d:document.body;
 d?.classList.toggle('o1Host',to===d);if(glow.parentNode!==to)to.append(glow)
}
addEventListener('resize',frame1);
function lamp(){
 {const on=link&&visible().length>0;if(on)frame1();if(glow.classList.contains('on')!==on){if(on)void glow.offsetWidth;glow.classList.toggle('on',on)}}
 const b=tileOf(),on=!!lit();
 if(!b)return;
 if(b.classList.contains('o1On')===on)return;
 b.classList.toggle('o1On',on);
 if(on){b.setAttribute('aria-description','Есть аналоги по спецификации, открытой в 1С');b.style.setProperty('--o1L',getComputedStyle(b).paddingLeft)}
 else b.removeAttribute('aria-description')
}
document.addEventListener('click',ev=>{ /* дальше плитка работает сама, как все: раскрывает плашку раздела и остаётся под пальцем */
 const b=ev.target.closest?.('#frManagerLaunch>button');if(!b||b!==tileOf()||anClosed)return;
 if(via)return;
 if(K150&&inCab()){
  const was=live&&now()?.num!==String(window.frQuote.reviewContext().num);own(true);
  if(was&&onStock()&&st0()?.open){ev.stopPropagation();ev.preventDefault()} /* смотрел спецификацию из 1С: первое нажатие переводит на своё КП, а не сворачивает */
  return
 }
 const e=want&&now()||lit()||now();
 if(!e||res.get(e.id)?.n===0&&inCab()){leave();return} /* по открытой в 1С аналогов нет, а в кабинете открыто другое КП: его аналоги */
 pick(e)
},true);
const word=e=>{const r=res.get(e.id);return r?.fail?['Аналоги не загрузились. Повторить','']:r?.n===0?[e.lines.length?'Аналогов на складе нет':'Оборудования пока нет','o1Mute']:r?['Открыть аналоги','']:e.id===cur?['Подбираю аналоги…','o1Mute']:['Открыть аналоги','']};

/* ---- аналоги в плашке «Аналоги со склада», под плитками ---- */
const st0=()=>$('frStock'),onStock=()=>$('frWork')?.dataset.managerTab==='stock';
const pane=$1('div'),tabs=$1('div',null,'o1Tabs'),forWho=$1('p',null,'o1For'),say=$1('p',null,'o1Say'),again=$1('button','Повторить');
pane.id='frIn1c';say.setAttribute('role','status');again.type='button';again.onclick=()=>{const e=now();if(e)show(e)};pane.append(tabs,forWho,say,again);
function enter(){ /* плашка показывает аналоги спецификации из 1С вместо аналогов КП, открытого в кабинете */
 const s=st0();if(live||!s)return;
 if(!pane.isConnected)s.append(pane);
 under=onStock()&&inCab();live=true;s.classList.add('o1Live')
}
function leave(gone){ /* gone: закрыли в 1С или убрали с экрана, плашка сворачивается совсем */
 want='';if(!live)return;live=false;
 /* поправленные цены и «Не подходит» видны и в самом кабинете */
 try{for(const [k,v] of ls.get('prices',[]))anPrices.set(k,v);for(const r of ls.get('rej',[]))rejected.add(r)}catch{}
 /* убрал все аналоги: галочка гаснет */
 try{const r=res.get(doneId);if(r?.n>0&&win?.frOvLeft)r.n=win.frOvLeft()}catch{}
 const s=st0();s?.classList.remove('o1Live');
 if(gone&&onStock()&&!under)document.dispatchEvent(new CustomEvent('frManagerOpenPanel',{detail:'frManagerCurrent'}));
 if(!gone){cur=visible()[0]?.id||'';face='';setTimeout(()=>{draw();run()},0)}
}
function pageOf(){
 if(frame)return;
 if(!pane.isConnected)st0()?.append(pane);
 frame=$1('iframe');frame.title='Аналоги со склада';frame.setAttribute('scrolling','no');frame.hidden=true;frame.src=location.pathname+'?ov=1'+(office&&!window.frIsoOffice?'&office='+office:'');pane.append(frame)
}
function fit(){try{
 if(live&&doneId===want&&res.get(want)?.n>0&&win?.frOvLeft?.()===0){res.get(want).n=0;setTimeout(draw,0);return} /* убрал все аналоги: галочка гаснет, внизу честная строка */
 const h=frame&&!frame.hidden&&win?.frOvH?.();if(h>0&&frame.style.height!==h+'px')frame.style.height=h+'px'}catch{}}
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
 if(!live&&!want&&!inCab()&&onStock()&&st0()?.open&&now()){want=cur;enter()} /* раздел «Аналоги» уже раскрыт и пуст: сразу наполняем */
 same();lamp();
 const f=JSON.stringify([link,cur,want,live,doneId,L.map(e=>[e.id,e.num,e.cl,e.sum,e.date,e.from,e.who,e.chk,e.dirty,word(e)])]);
 if(f===face)return;face=f;
 box.hidden=!L.length;box.classList.toggle('o1Off',!link);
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
 const e=now(),r=e&&res.get(e.id),list1=!!e&&doneId===e.id&&r?.n>0;
 if(e)forWho.replaceChildren('По спецификации, открытой в 1С: ',$1('b',title(e)),e.cl&&e.num?', КП № '+e.num:'');
 forWho.hidden=!e||!K150&&L.length>1;say.hidden=list1;again.hidden=!r?.fail;
 if(!list1&&e)say.textContent=r?.fail?'Аналоги не загрузились.':r?.n>0?'Подбираю аналоги…':word(e)[0]==='Открыть аналоги'?'Подбираю аналоги…':word(e)[0]+(r?.n===0?'.':'');
 if(frame){frame.hidden=!list1;fit()}
 const held=tabs.contains(document.activeElement);
 tabs.hidden=L.length<2;tabs.replaceChildren(...(L.length<2?[]:L.map(e=>{const b=$1('button',title(e));b.type='button';b.setAttribute('aria-pressed',String(e.id===cur));b.onclick=()=>show(e);return b})));
 if(held)tabs.querySelector('[aria-pressed=true]')?.focus()
}
/* нажали на карточку, на плитку или на вкладку: чьи аналоги показать */
function pick(e){
 want=cur=e.id;
 if(res.get(e.id)?.fail){res.delete(e.id);failAt=0}
 enter();draw();run()
}
function show(e){
 pick(e);const s=st0(),b=tileOf();if(!s)return;
 if(onStock())s.open=true;else if(b){via=true;try{b.click()}finally{via=false}}
 const y=s.getBoundingClientRect().top;if(y>innerHeight-160)scrollBy({top:y-innerHeight+320,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
}
/* ---- подбор: один за раз, всегда самая последняя открытая ---- */
async function run(){
 if(busy||anClosed)return;busy=true;
 try{
  for(;;){
   const e=now();
   if(!e){leave(true);break}
   if(!e.lines.length&&!e.rd)break;          /* состав ещё дочитывается */
   const key=sig(e);
   if(key===done)break;
   if(res.get(e.id)?.fail&&Date.now()-failAt<60000)break;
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
document.addEventListener('frQuoteTotals',()=>setTimeout(draw,0));
function apply(L){
 const old=new Set(list.map(awayKey));list=L;
 const ids=new Set(L.map(e=>e.id));
 for(const k of [...res.keys()])if(!ids.has(k))res.delete(k);
 const V=visible();if(want&&!V.some(e=>e.id===want))leave(true); /* закрыли в 1С: аналоги пропали сразу */
 const fresh=V.find(e=>!old.has(awayKey(e)));
 if(want)cur=want;                                       /* смотрит аналоги: не перебиваем */
 else if(fresh&&V[0]===fresh)cur=fresh.id;          /* открыли ещё одну: плитка про последнюю открытую */
 else if(!V.some(e=>e.id===cur))cur=V[0]?.id||'';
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
window.frOpen1c={doc,fit,own};
if($('frWork'))new MutationObserver(()=>{if(live&&!onStock())leave()}).observe($('frWork'),{attributes:true,attributeFilter:['data-manager-tab']}); /* открыли другой раздел */
document.addEventListener('frClearSheet',()=>{if(anClosed){list=[];leave(true);frame?.remove();frame=win=null;draw()}});
loop()
})();
