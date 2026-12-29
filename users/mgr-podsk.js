/* FRANMER 29.12, версия 4: «Важно по клиенту», список на сервере обновляется сам, раз в час. Только имитации кабинетов: /officeR и /officeSh, каждая видит клиентов своего офиса.
   Артём 29.12: «заваливать этими подсказками тоже не нужно… нужно, чтобы он перешел в этого клиента в виджете, и тогда у него уже там что-то покажется важное».
   Место одно: внутри карточки открытого клиента (нашли поиском или КП открыто в 1С). Сказать нечего: блока нет.
   В «Сообщениях помощника» без перехода только очень важное, признаки задаёт Podskazki.gs (PK_VAZHNO). Нет такого: так и написано.
   Прежняя лента помощника (её рисует ai.js) здесь свёрнута в строку «Прежние напоминания (N)»: нажал, раскрылась вниз. Сами сообщения не трогаем.
   Клиентов отдаёт сервер (/rectr?pk=list) по коду владельца, в этом файле их нет: сайт открытый.
   Отметка «Сделано» лежит только в этом браузере. Сеть нужна один раз, на чтение; клиентам, в 1С и в «Сводку» отсюда ничего не уходит. */
(function(){
'use strict';
const OF=window.frIsoOffice;if((OF!==1&&OF!==2)||window.frOffice!==OF||window.frOv||document.getElementById('pkS'))return;
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;if(t==='button')e.type='button';return e};
const KEY='fr-podsk-vazhno',load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}},save=()=>{try{localStorage.setItem(KEY,JSON.stringify(marks))}catch{}};
let marks=load(),data=null,busy=false,err='',got=0,ver=0;const texts=new Set();
const at=d=>Date.parse(d+'T12:00:00+03:00'),fmt=(t,o)=>new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',...o}).format(new Date(t)),today=()=>new Date(Date.now()+3*36e5).toISOString().slice(0,10);
const short=d=>fmt(at(d),{day:'2-digit',month:'2-digit',...(Date.now()-at(d)>330*864e5?{year:'numeric'}:{})});
const st=el('style');st.id='pkS';st.textContent=`
.pk{font:400 14px/1.42 Manrope,"Exo 2",Arial,sans-serif;color:#1d2b3c}.pk,.pk *{box-sizing:border-box}.pk[hidden],.pk [hidden]{display:none!important}.pk p{margin:0}
html body .pk.pk button{width:auto!important;min-height:0!important;margin:0!important;border:0!important;font:inherit!important;color:inherit!important;cursor:pointer!important;-webkit-tap-highlight-color:transparent!important}.pk button:focus-visible{outline:2px solid #6aa5e8;outline-offset:2px}
.pk .kI{display:grid;gap:7px}.pk .kI p{overflow-wrap:anywhere}.pk .kI b{font-weight:700}
.pk .kF{color:#7a4a12}.pk .kZ{font-size:12.5px;line-height:17px;color:#66778a}
.pk .kM{background:#eef5fd;border-radius:12px;padding:10px 12px}.pk .kM p{white-space:pre-wrap;color:#16283d}
html body .pk.pk .kL{justify-self:start!important;padding:3px 0!important;background:none!important;box-shadow:none!important;color:#1d4f8c!important;font-weight:600!important;font-size:13px!important}
html body .pk.pk .kK{display:inline-block!important;margin-top:9px!important;min-height:36px!important;padding:0 14px!important;border-radius:18px!important;background:#fff!important;color:#1d4f8c!important;font-weight:600!important;font-size:13.5px!important;box-shadow:0 0 5px #173a6812!important}html body .pk.pk .kK.ok{background:#dff3e7!important;color:#17683f!important}
/* кабинет красит кнопки и подписи внутри .officeBody через !important, поэтому свои правила сильнее */
/* внутри карточки клиента */
.pk.kIn{position:relative;margin:9px 0 2px;padding:10px 12px 11px;background:#fff;border-radius:12px;box-shadow:0 0 6px #1c3f6b12}.o1Card>.pk.kIn{margin:0 12px 12px}
.pk.kIn>h4{display:flex;flex-wrap:wrap;gap:1px 8px;align-items:baseline;margin:0 0 6px;font-size:13px;line-height:18px;font-weight:700;color:#1d4f8c}.pk.kIn>h4 span{font-weight:600;color:#a4541a}
/* очень важное в «Сообщениях помощника» */
#pkBox{display:none;margin-top:14px;gap:10px}#pmasw.opn #pkBox:not(:empty){display:grid}
.pk .kC{background:#fff;border-radius:16px;box-shadow:0 0 7px #1c3f6b14;padding:12px 14px 14px;display:grid;gap:10px}
.pk .kH{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1px 10px;align-items:baseline}.pk .kT{grid-column:1/3;font-size:13px;font-weight:700;color:#a4541a}.pk .kN{font-size:16px;line-height:21px;font-weight:600}.pk .kS{font-size:15px;font-weight:700;white-space:nowrap}.pk .kW{grid-column:1/3;font-size:13px;line-height:18px;color:#66778a}
.pk .kA{display:flex;flex-wrap:wrap;gap:8px}html body .pk.pk .kA button{min-height:40px!important;padding:0 16px!important;border-radius:20px!important;background:#eef2f7!important;font-weight:600!important;font-size:14px!important}html body .pk.pk .kA button.m{background:#26935b!important;color:#fff!important}
.pk .kD{display:flex;align-items:center;gap:10px;background:#f7f9fb;border-radius:16px;padding:9px 14px}.pk .kD span{flex:1;min-width:0}.pk .kD b{font-weight:600}
/* прежняя лента помощника: свёрнута, счётчик переехал в строку */
#pmasw.pkW .aipl{grid-column:1/-1}/* плашка во всю ширину, как плитки: иначе ширина прыгает, когда лента раскрывается */
#pkOld{display:none;margin-top:10px}#pmasw.opn #pkOld.on{display:block}#pmasw.pkW #pmasn,#pmasw.pkW:not(.pkO) #pmasb{display:none!important}
/* общий стиль кабинета при наведении красит любую кнопку белым: возвращаем свои цвета */
@media(hover:hover){html body .pk.pk .kA button:not(:disabled):hover{background:#e1e8f1!important;box-shadow:none!important}html body .pk.pk .kA button.m:not(:disabled):hover{background:#1f814f!important}html body .pk.pk .kL:not(:disabled):hover{background:none!important;box-shadow:none!important;text-decoration:underline!important}html body .pk.pk .kK.ok:not(:disabled):hover{background:#dff3e7!important}}
`;document.head.append(st);
const all=()=>(data?.mgr||[]).flatMap(m=>m.list.map(c=>({...c,m:m.name})));
const byNum=n=>all().find(c=>c.num===n)||all().find(c=>c.alt?.includes(n));
/* признак действует: день пришёл или дня нет */
const due=c=>!!c.hot&&(!c.hot.day||c.hot.day<=today());
const tag=c=>c.hot.tag+(!c.hot.day?'':c.hot.day===today()?' сегодня':': срок прошёл '+fmt(at(c.hot.day),{day:'numeric',month:'long'}));
const hk=c=>c.id+'|'+c.hot.tag+'|'+c.hot.day;
async function copy(t,b){let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch{const a=el('textarea',t);a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove()}
 b.textContent=ok?'Текст скопирован ✓':'Не скопировалось, выделите текст рукой';b.classList.toggle('ok',ok)}
function lines(c){
 const i=el('div',null,'kI');for(const x of c.imp){const p=el('p');p.append(el('b',x.who+', '+short(x.day)+': '),x.txt);i.append(p)}
 if(c.first){const p=el('p',null,'kF');p.append(el('b','Сначала '),c.first);i.append(p)}
 if(c.note)i.append(el('p',c.note,'kZ'));
 const o=c.old||data?.old;if(o)i.append(el('p','Данные на '+o+'. Новое из 1С ещё не пришло.','kZ'));return i}
/* ---- внутри карточки клиента ---- */
function inside(c){
 const d=el('section',null,'pk kIn'),h=el('h4','Важно по клиенту');d.dataset.pk=c.num;d.setAttribute('aria-label','Важно по клиенту');if(due(c))h.append(el('span',tag(c)));d.append(h);const i=lines(c);d.append(i);
 if(c.txt){const b=el('button','','kL'),m=el('div',null,'kM'),k=el('button','Скопировать','kK'),p=el('p',c.txt);k.onclick=()=>copy(c.txt,k);m.append(p,k);
  const set=()=>{const on=texts.has(c.num);b.textContent=on?'Скрыть текст':'Готовый текст для сообщения';b.setAttribute('aria-expanded',on);m.hidden=!on};b.onclick=()=>{texts.has(c.num)?texts.delete(c.num):texts.add(c.num);set()};set();i.append(b,m)}
 return d}
const numOf=n=>(n?.textContent||'').match(/КП\s*(?:№\s*)?(\d{3,9})/)?.[1]||'';
function cards(){
 let any=false;
 for(const n of document.querySelectorAll('.officeBody .ofCard,#frOpen1c .o1Card')){
  const num=numOf(n.querySelector(':scope>small')||n.querySelector('.o1Sub')||n.querySelector('.o1Top b')),was=n.querySelector(':scope>.kIn');if(!num){was?.remove();continue}any=true;
  const c=byNum(num),bad=!data&&err&&!busy;if(!c&&!bad){was?.remove();continue}if(!c){if(was?.dataset.pk==='err'&&was.textContent.startsWith(err))continue;was?.remove();const d=el('section',null,'pk kIn'),p=el('p',err+' ','kZ'),r=el('button','Повторить','kL');d.dataset.pk='err';r.onclick=()=>{err='';get()};p.append(r);d.append(p);n.append(d);continue}if(was?.dataset.pk===c.num&&was.pkV===ver)continue;was?.remove();const d=inside(c);d.pkV=ver;n.append(d)}
 return any}
/* ---- только очень важное ---- */
const box=el('section',null,'pk');box.id='pkBox';box.setAttribute('aria-label','Очень важно');
function go(c){const f=document.getElementById('officeNumber');if(!f?.form)return;f.value=c.num;f.form.requestSubmit();f.scrollIntoView?.({block:'start',behavior:'smooth'})}
function paint(){
 box.replaceChildren();
 if(!data){if(err&&!busy){const p=el('p',err+' ','kZ'),r=el('button','Повторить','kL');r.onclick=()=>{err='';get()};p.append(r);box.append(p)}return}
 const H=all().filter(c=>due(c)&&(!marks[hk(c)]||new Date(marks[hk(c)]+3*36e5).toISOString().slice(0,10)===today()));
 for(const c of H){
  if(marks[hk(c)]){const d=el('div',null,'kD'),s=el('span'),u=el('button','Вернуть','kL');s.append(el('b',c.name),' сделано');u.onclick=()=>{marks=load();delete marks[hk(c)];save();paint()};d.append(s,u);box.append(d);continue}
  const d=el('article',null,'kC'),h=el('div',null,'kH'),a=el('div',null,'kA'),o=el('button','Открыть клиента','m'),x=el('button','Сделано');
  h.append(el('span',tag(c),'kT'),el('span',c.name,'kN'),el('span',c.sum||'','kS'),el('span','КП № '+c.num+' · менеджер '+c.m,'kW'));
  o.onclick=()=>go(c);x.onclick=()=>{marks=load();marks[hk(c)]=Date.now();save();paint()};a.append(o,x);d.append(h,lines({...c,note:''}),a);box.append(d)}
 box.append(el('p',H.length?'Это проба: «Сделано» запоминает только этот браузер.':'Сейчас очень важного нет.','kZ'))}
/* ---- прежняя лента одной строкой ---- */
const old=el('div',null,'pk'),ob=el('button','','kL');let oldOn=false;old.id='pkOld';ob.setAttribute('aria-controls','pmasb');old.append(ob);
function lenta(W,b){
 const n=document.getElementById('pmasn')?.textContent.trim(),t=oldOn?'Скрыть прежние напоминания':'Прежние напоминания'+(n?' ('+n+')':'');
 if(ob.textContent!==t)ob.textContent=t;ob.setAttribute('aria-expanded',oldOn);old.classList.toggle('on',!!b.firstChild);W.classList.toggle('pkW',true);W.classList.toggle('pkO',oldOn)}
ob.onclick=()=>{oldOn=!oldOn;place()};
async function get(){
 if(busy||data&&(document.hidden||Date.now()-got<18e5))return;if(typeof anFetch!=='function'||typeof anSession!=='function'||!anSession()){err='Войдите заново, чтобы увидеть подсказки.';paint();return}
 busy=true;err='';if(data)got=Date.now();let r=null;try{r=await anFetch('/rectr?pk=list&of='+OF,20000,new AbortController().signal,{headers:{'X-Code':anActor.c}})}catch{}
 busy=false;if(OF===2&&r?.ok&&r.of!==2)r={ok:true,v:3,mgr:[]};/* сервер ещё прежний: чужой офис не показываем */if(r?.ok&&r.v===3&&Array.isArray(r.mgr)){data=r;got=Date.now()}else if(data){if(data.sam)data.old=data.checked}else err=r?.message||(r?.ok?'Подсказки на сервере прежнего вида.':'Подсказки не загрузились: нет связи.');ver++;paint();cards()}
/* Плашку помощника и карточку клиента рисуют другие файлы, и не один раз: своего места держимся. Спрашиваем сервер, только когда есть где показать */
function place(){
 const b=document.getElementById('pmasb'),W=document.getElementById('pmasw');if(b&&W){if(b.previousElementSibling!==old||old.previousElementSibling!==box){b.before(box,old);paint()}lenta(W,b)}
 const any=cards();if((any||W?.classList.contains('opn'))&&!err)get()}
new MutationObserver(place).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});place();
setInterval(()=>{if(data)get()},3e5);/* страница открыта весь день: раз в полчаса берём свежий список; не вышло, остаётся прежний */
})();
