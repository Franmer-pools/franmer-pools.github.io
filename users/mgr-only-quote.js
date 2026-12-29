/* FRANMER. 1C input. 22.12: new offers are created in 1C only by the «Записать в 1С» button. */
(function(){
'use strict';
const cleanNum=x=>String(x??'').trim().replace(/^0+(?=\d)/,'');
const norm=x=>String(x??'').toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim();
const number=x=>typeof x==='number'?x:typeof x==='string'&&/^\d+(?:[.,]\d+)?$/.test(x.trim())?Number(x.trim().replace(',','.')):NaN;
const cents=x=>Math.round((x+Math.abs(x)*Number.EPSILON)*100);
const yes=x=>x===true||x===1||['1','да','true'].includes(norm(x));
function mapLine(item,i){
 const l=item||{},n=String(l.n||'').trim(),q=number(l.q),p=number(l.p),d=l.d===undefined?0:typeof l.d==='string'&&l.d.startsWith('-')?-number(l.d.slice(1)):number(l.d);
 const canceled=['cancelled','canceled','cancel','отменено','Отменено','Отменена','Отменен','isCancelled','isCanceled','deleted','ПометкаУдаления'].some(k=>yes(l[k]))||l.active===false;
 const final=number(l.Сумма??l.sumAfterDiscount);
 const x={i,n,k:l.k,a:String(l.a||''),sec:String(l.sec||'').replace(/([а-яё])([А-ЯЁ])/g,'$1 $2').trim(),u:String(l.unit||l.ЕдиницаИзмеренияНаименование||''),q,p,d,final,canceled};
 x.base={q,p,d};x.on=!canceled&&q!==0; return x;
}
function amount(x){
 const {q,p,d,n,base}=x;
 if(x.swapped&&(q!==base.q||p!==base.p||d!==base.d))return null;
 if(!n||!(q>0&&p>=0&&d<=100&&(d>=0||(d===base.d&&Number.isFinite(x.final))))||![q,p,d].every(Number.isFinite))return null;
 const gross=cents(q*p),fixed=[q,p,d].every((v,i)=>v===[base.q,base.p,base.d][i])&&Number.isFinite(x.final);
 const net=fixed?cents(x.final):cents(q*p*(100-d)/100);
 /* 20.12 Артём: «Ты просто должен доставать цифры… Не нужно никаких проверок» — сумма строки из 1С как есть */
 if(![net,gross].every(Number.isSafeInteger)||net<0||(!fixed&&((net>gross&&d>=0)||(net<gross&&d<0))))return null;
 return {net,gross,fixed};
}
function summary(lines){
 const active=lines.filter(x=>x.on&&!x.canceled),errors=[],groups=new Map();
 let gross=0,net=0,discount=0,markup=0,est=false;
 active.forEach(x=>{
   const a=amount(x);if(!a){errors.push(x.i);return}
   gross+=a.gross;net+=a.net;discount+=Math.max(0,a.gross-a.net);markup+=Math.max(0,a.net-a.gross);if(!a.fixed)est=true;
   const section=x.sec||'Прочие позиции';groups.set(section,(groups.get(section)||0)+a.net);
 });
 return {active,errors,groups,gross,net,discount,markup,est,ok:!!active.length&&!errors.length&&[gross,net].every(Number.isSafeInteger)};
}
function hints(lines){
 const names=lines.filter(x=>x.on&&!x.canceled).map(x=>norm(x.n)),has=re=>names.some(n=>re.test(n)),items=[];
 if(!names.length)return items;
 if(has(/фильтровальн.*емкост|фильтр.*(?:saphir|safir|solmar|песочн)|песочн.*фильтр/)){
   if(!has(/песок|стеклянн.*загруз|фильтрующ.*(?:материал|загруз)|афм|\bafm\b/))items.push('Проверьте фильтрующую загрузку. Сверьте фракцию и массу по паспорту фильтра.');
   const valve=has(/^(?:клапан|вентиль)|^(?:6|шести).*клапан/);
   if(!valve&&has(/(?:saphir|safir|фильтровальн.*емкост|без клапана)/)&&!has(/фильтр.*с (?:клапан|вентил)/))items.push('Уточните, входит ли клапан в комплект фильтра. Отдельной позиции не видно.');
   if(valve&&has(/фильтр.*с (?:клапан|вентил)/))items.push('У фильтра указан клапан в комплекте. Проверьте, для чего нужен отдельный клапан.');
   if(!has(/насос/))items.push('Проверьте, где учтён насос фильтрации.');
 }
 if(has(/скиммер/)&&!names.some(n=>/форсунк|дюз/.test(n)&&!/пылесос|уборк|гидромассаж|гайк|вставк/.test(n)))items.push('При скиммере не видно возвратных форсунок. Проверьте назначение закладных.');
 if(has(/(?:прожектор|светильник).*12\s*[вv]/)&&!has(/трансформатор|блок питания/))items.push('Для света 12 В уточните, где учтён источник питания.');
 const seen=new Set(),dupes=new Set();
 for(const x of lines.filter(l=>l.on&&!l.canceled)){const k=norm(x.a||x.n)+'|'+norm(x.sec);if(seen.has(k))dupes.add(x.n);seen.add(k)}
 if(dupes.size)items.push('Повторяются в одном разделе — '+[...dupes].join(', ')+'. Проверьте количество.');
 return items;
}
if(typeof module==='object'&&module.exports){module.exports={cleanNum,mapLine,amount,summary,hints};return}
const by=id=>document.getElementById(id),root=by('frQuote');
if(!root)return;
const nf=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}),money=c=>nf.format(c/100)+' ₽';
const el=(tag,txt,cls)=>{const a=document.createElement(tag);if(txt!=null)a.textContent=txt;if(cls)a.className=cls;return a};
const display=x=>Number.isFinite(x)?String(x).replace('.',','):'';
root.innerHTML=`<summary>Создать КП <small id="fqNumber"></small></summary>
<div class="fq">
<p id="fqWaiting" role="status">Для расчёта загрузите спецификации из 1С.</p>
<div id="fqForm" hidden>
<label for="fqSelect">Спецификация из 1С</label><select id="fqSelect"></select>
<p id="fqOrigin"></p><button id="fqVerify" type="button" hidden>Сверить с исходным КП</button><p id="fqStatus" role="status"></p><a id="fqOriginal" hidden target="_blank" rel="noopener noreferrer">Открыть исходное КП из 1С</a>
<div id="fqEditor"><div class="fqValue"><span id="fqCount"></span><strong id="fqTotal"></strong><span id="fqDiscount"></span></div>
<div class="fqActions"><button type="button" class="fqPrimary" id="fqShow">Предпросмотр КП</button><button type="button" id="fqReset">Сбросить правки</button></div>
<p id="fqNote" role="status"></p>
<details id="fqHints"><summary></summary><ul></ul></details>
<details id="fqParts"><summary>Суммы по разделам</summary><div></div></details>
<div class="fqSearch"><label for="fqSearch">Поиск по составу</label><div><input type="search" id="fqSearch" placeholder="Товар, артикул" autocomplete="off"><button type="button" hidden id="fqTalk">Диктовать</button></div><p role="status" id="fqSpeech"></p></div>
<p id="fqResults" role="status"></p><div id="fqRows"></div></div>
</div></div>`;
const screen=el('section',null,'fq fqPaper');screen.hidden=true;screen.id='fqPaper';screen.setAttribute('aria-label','Предпросмотр коммерческого предложения');
document.body.append(screen);
let docs=[],doc=null,source='',drafts=new Map(),lines=[],position=0,rec=null;
const verify=by('fqVerify'),msg=by('fqStatus'),original=by('fqOriginal');
let req=null,isTest=false,checks=new Map();
const modified=x=>!!x.swapped||x.on!==(!x.canceled&&x.base.q!==0)||['q','p','d'].some(k=>!Object.is(x[k],x.base[k]));
const dirty=()=>[...drafts.values()].some(arr=>arr.some(modified))||briefs.size>0||!!task.value.trim();
const numberLabel=by('fqNumber'),choose=by('fqSelect'),list=by('fqRows'),search=by('fqSearch'),warning=by('fqWaiting');
/* Only the current employee's available list. No demo records or browser storage. */
/* The production panel uses v15's screen composition, not the demo database. */
/* The production panel uses v15's screen composition, not the demo database. */
const work=by('frWork'),board=el('details',null,'frBlock'),cards=el('div'),offerRows=new Map();
const counter=el('span','0','fmCount'),query=el('input'),more=el('button'),notice=el('p'),clearQuery=el('button','Сбросить'),openedOnly=el('button','Открытые');
const editor=el('details',null,'wpEditor'),manual=el('button'),task=el('textarea'),make=el('button','Подобрать товары'),note=el('span'),memo=el('p'),briefs=new Map();
let take=5,justOpened=false,dictation=null,comparing=false,selectedDocs=new Set();
const compare=el('button','Сравнить КП','wpCompare'),compared=el('div',null,'wpComparison');
const glyphs={size:'M3 6h18v12H3z M7 6v5m5-5v3m5-3v5',file:'M5 3h10l4 4v14H5z M14 3v5h5M9 12h6m-6 4h6',mic:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0z M5 11v1a7 7 0 0 0 14 0v-1M12 19v3',doc:'M6 3h9l4 4v14H6V3z M14 3v5h5M8 14l3 3 5-6',close:'M5 5l14 14M19 5L5 19',hide:'M5 12h14',profile:'M3 12h.1m8.9 0h.1m8.9 0h.1',chevron:'m6 9 6 6 6-6'};
function icon(k){
 const i=el('i');i.setAttribute('aria-hidden','true');
 i.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(k==='profile'?'3.5':'1.75')+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[k]+'"/></svg>';
 return i
}
function action(k,title,run){
 const b=el('button');b.type='button';b.setAttribute('aria-label',title);b.title=title;b.append(icon(k));b.onclick=run;return b
}
function jump(panel,focus){
 document.dispatchEvent(new CustomEvent('frManagerOpenPanel',{detail:panel?.id}));
 panel.open=true;panel.scrollIntoView({block:'start'});(focus||panel.querySelector('summary'))?.focus({preventScroll:true})
}
function openEditor(){
 if(!doc){note.textContent='Выберите номер в разделе 1С.';jump(by('frSpec'),by('num'));return}
 if(window.frOffice){editor.hidden=false;editor.inert=false}
 root.open=true;editor.open=true;
 if(doc.originalOnly&&!doc.lines.length&&!checks.has(doc)&&!req)verify.onclick();
 jump(editor);
}
function idleMessage(){
 note.textContent='Продиктуйте или впишите клиента, товары и количество.'
}
function stopVoice(){const r=dictation;dictation=null;if(r)try{r.abort()}catch{};by('wpVoice')?.classList.remove('wpListening');by('wpVoice')?.setAttribute('aria-pressed','false')}
const micTimers=new WeakMap();
function micUnavailable(field=note,why){
 const message=why==='not-allowed'||why==='service-not-allowed'?'Микрофон закрыт. Разрешите его в настройках браузера или диктуйте с клавиатуры телефона.':'Голос здесь не работает. Поставьте курсор в поле и нажмите микрофон на клавиатуре телефона.';
 clearTimeout(micTimers.get(field));
 field.textContent=message;
 micTimers.set(field,setTimeout(()=>{
   if(field.textContent!==message)return;
   if(field===note)idleMessage();else field.textContent=''
 },9000))
}
function speakTask(){
 if(dictation){try{dictation.stop()}catch{stopVoice()}return}
 const Engine=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Engine){micUnavailable();task.focus();return}
 try{
 let heard=false,failed='',began=false;
 const r=dictation=new Engine();r.lang='ru-RU';r.interimResults=false;
 r.continuous=!/Android/i.test(navigator.userAgent); /* длинное задание с паузами; на Android непрерывный режим повторяет фразы */
 r.onresult=e=>{
  if(dictation!==r)return;
  let phrase='';
  for(let i=e.resultIndex||0;i<e.results.length;i++)if(e.results[i].isFinal!==false)phrase+=' '+String(e.results[i][0].transcript||'').trim();
  phrase=phrase.trim();
  if(!phrase){note.textContent='Не удалось разобрать фразу. Повторите её.';return}
  heard=true;
  const current=task.value,combined=current+(current&&!/\s$/.test(current)?' ':'')+phrase;
  if(combined.length>task.maxLength){
   note.textContent='Фраза не добавлена. Лимит — '+task.maxLength+' символов. Сократите текст и повторите.';
   return
  }
  task.value=combined;note.textContent='Слушаю…'
 };
 r.onstart=r.onaudiostart=()=>{began=true};
 r.onerror=e=>{if(dictation===r)failed=e?.error||'error'};
 r.onend=()=>{if(dictation!==r)return;stopVoice();
  if(heard)idleMessage();
  else if(failed&&failed!=='no-speech'&&failed!=='aborted')micUnavailable(note,failed);
  else if(!began)note.textContent='Микрофон на этом устройстве не отвечает. Проверьте, что он включён в настройках и не занят другой программой, или впишите задание текстом.';
  else note.textContent='Ничего не услышала. Нажмите микрофон и повторите.'};
 note.textContent='Слушаю…';by('wpVoice').classList.add('wpListening');by('wpVoice').setAttribute('aria-pressed','true');r.start()
 }catch{stopVoice();micUnavailable()}
}
function selectDoc(d){
 if(!d||choose.disabled||req||!docs.includes(d))return false;
 if(d!==doc){choose.selectedIndex=docs.indexOf(d);choose.dispatchEvent(new Event('change'))}
 if(offerRows.has(d))offerRows.get(d).seen=true;
 return true
}
function showMemo(){
 memo.hidden=!briefs.get(doc);memo.textContent=memo.hidden?'':'Задание менеджера · '+briefs.get(doc)+'\nСостав из 1С. Дополнения из задания проверьте вручную.';
}
/* 22.12 Артём: «Создать КП» пишет в рабочую 1С. Сначала разбор задания (/rectr?mk=plan, только чтение), потом по кнопке создание (/rectr?mk=new).
   Повтор одного запроса второй КП не создаёт: у каждого разбора своя метка rid, её проверяет сервер. */
const mk=el('div',null,'mk');mk.hidden=true;mk.setAttribute('aria-live','polite');
let mkRun=0,mkBusy=false,mkPlan=null;
const mkId=()=>{try{return crypto.randomUUID()}catch{const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20)}};
const mkP=r=>r.alt[r.i].p||r.own||0;
const mkSum=()=>mkPlan?mkPlan.rows.reduce((s,r)=>s+cents(mkP(r)*(r.q>0?r.q:0)),0):0;
async function mkCall(what,body,ms){
 if(typeof anFetch!=='function'||typeof anSession!=='function'||!anSession())return {ok:false,message:'Войдите заново.'};
 const r=await anFetch('/rectr?mk='+what,ms,new AbortController().signal,{method:'POST',headers:{'X-Code':anActor.c,'Content-Type':'application/json'},body:JSON.stringify(body)});
 if(r?.denied)return {ok:false,message:'Для этого входа создание КП закрыто.'};
 return r
}
/* сам выбирается только «Тест Claude» у имитаций и полное совпадение имени; новый клиент — только по нажатию */
const mkPick=r=>r.clients.length===1&&(r.test||norm(r.clients[0].n)===norm(r.client))?r.clients[0].k:'';
function mkClose(){mkRun++;mkPlan=null;mk.hidden=true;mk.replaceChildren()}
function mkLock(on){mkBusy=on;make.disabled=on;mk.querySelectorAll('button,input,select').forEach(b=>b.disabled=on)}
async function makeDraft(){
 if(mkBusy)return;
 stopVoice();
 const text=task.value.trim();
 if(isTest){note.textContent='КП создаётся в рабочей 1С. Переключитесь на рабочую базу.';return}
 if(!text){note.textContent='Продиктуйте или впишите клиента, товары и количество.';task.focus();return}
 mkClose();const run=mkRun;mkLock(true);note.textContent='Подбираю товары и цены в 1С…';
 const r=await mkCall('plan',{text},75000);
 mkLock(false);if(run!==mkRun)return;
 if(!r){note.textContent='1С не ответила. Нажмите «Подобрать товары» ещё раз.';return}
 if(!r.ok){note.textContent=r.message||'Не удалось разобрать задание.';return}
 mkPlan={...r,rid:mkId(),text,ck:mkPick(r),cnew:r.cname||'',zero:0,rows:r.rows.map(x=>({...x,i:0}))};
 mkDraw();mk.scrollIntoView({block:'nearest'})
}
function mkDraw(){
 const p=mkPlan;mk.replaceChildren();mk.hidden=false;
 note.textContent=p.rows.length?'Проверьте состав. В 1С пока ничего не записано.':'Не нашла товары. Уточните названия.';
 if(p.fix&&p.rows.length)note.textContent=p.fix.bad||'Это проба: новое КП не создаю, исправлю одно, № '+p.fix.num+'. В 1С пока ничего не записано.';
 mk.append(el('b','Клиент','mkCap'));
 if(p.test){mk.append(el('span',p.clients.length?p.clients[0].n:'Клиента «Тест Claude» в 1С нет','mkName'));if(p.fix&&!p.fix.bad)mk.append(el('small','КП № '+p.fix.num+', сейчас в нём '+p.fix.n+' поз. на '+money(cents(Number(p.fix.sum)||0))+'. Эти строки заменятся новыми.'))}
 else{
  const box=el('div',null,'mkWho');mk.append(box);
  const paint=()=>{
   box.replaceChildren();
   if(p.ck==='new'){
    const name=el('input'),back=el('button','Не заводить');name.type='text';name.maxLength=98;name.placeholder='Имя нового клиента';name.setAttribute('aria-label','Имя нового клиента');name.autocomplete='off';name.value=p.cnew;
    name.oninput=()=>{p.cnew=name.value};back.type='button';back.onclick=()=>{p.ck='';paint()};
    box.append(el('small','Этого клиента заведу в 1С. Проверьте имя.'),name,back);return
   }
   if(p.clients.length){
    const who=el('select'),first=el('option','Выберите клиента');who.setAttribute('aria-label','Клиент');first.value='';who.append(first);
    for(const c of p.clients){const o=el('option',c.n+(c.s?' · последнее КП № '+c.s:''));o.value=c.k;who.append(o)}
    who.value=p.ck;who.onchange=()=>{p.ck=who.value};box.append(who)
   }else box.append(el('small',p.client?'Клиента «'+p.client+'» '+(p.other?'в вашем офисе нет, похожего ведёт другой офис.':'в 1С не нашла.')+' Найдите его или заведите нового.':'Клиент не назван. Кому КП? Впишите фамилию и нажмите «Найти».'));
   const line=el('div',null,'mkLine mkFind'),q=el('input'),find=el('button','Найти'),add=el('button','Завести нового клиента');
   q.type='text';q.maxLength=98;q.placeholder='Фамилия клиента';q.setAttribute('aria-label','Фамилия клиента');q.autocomplete='off';
   find.type=add.type='button';
   find.onclick=async()=>{
    const w=q.value.trim();if(!w||mkBusy){q.focus();return}
    const run=mkRun;mkLock(true);const r=await mkCall('plan',{who:w},45000);mkLock(false);if(run!==mkRun||p!==mkPlan)return;
    if(!r?.ok){note.textContent=r?.message||'1С не ответила. Нажмите «Найти» ещё раз.';return}
    p.clients=r.clients;p.client=w;p.other=r.other;p.cnew=r.cname||w;p.ck=mkPick(r);paint()
   };
   q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();find.click()}};
   add.onclick=()=>{p.ck='new';paint();box.querySelector('input')?.focus()};
   line.append(q,find);box.append(line,add)
  };
  paint()
 }
 if(p.rows.length)mk.append(el('b','Позиции','mkCap'));
 const total=el('b',null,'mkSum'),ask=el('div',null,'mkRow mkZero');ask.hidden=true;const sum=()=>{total.textContent='Итого '+money(mkSum())+(p.rows.some(r=>!mkP(r))?' без позиций, у которых нет цены':'');p.zero=0;ask.replaceChildren();ask.hidden=true};
 p.rows.forEach(r=>{
  const box=el('div',null,'mkRow'),line=el('div',null,'mkLine'),q=el('input'),price=el('span',null,'mkPrice'),off=el('button','Убрать'),own=el('input');
  const draw=()=>{const a=r.alt[r.i],v=mkP(r);own.hidden=!!a.p;price.textContent=v?nf.format(v)+' ₽ × '+nf.format(r.q||0)+' = '+money(cents(v*(r.q||0)))+(a.pk==='k'?' · цена из последнего КП':''):'Цены в 1С нет. Сейчас в КП будет 0 ₽';box.classList.toggle('mkNoP',!v);sum()};
  if(r.alt.length>1){
   const s=el('select');s.setAttribute('aria-label','Товар: '+r.src);
   r.alt.forEach((a,i)=>{const o=el('option',a.n);o.value=i;s.append(o)});s.value=r.i;s.onchange=()=>{r.i=+s.value;r.own=0;own.value='';r.sure=1;hint.hidden=true;draw()};box.append(s)
  }else box.append(el('span',r.alt[0].n,'mkName'));
  const hint=el('small','Проверьте товар. Вы сказали: '+r.src);hint.hidden=!!r.sure;box.append(hint);
  q.type='number';q.min='0';q.step='any';q.inputMode='decimal';q.value=r.q;q.setAttribute('aria-label','Количество');
  q.oninput=()=>{const v=number(q.value);r.q=v>0?v:0;draw()};
  own.type='number';own.min='0';own.step='any';own.inputMode='decimal';own.placeholder='Впишите цену, ₽';own.setAttribute('aria-label','Цена, ₽: '+r.src);if(r.own)own.value=r.own;
  own.oninput=()=>{const v=number(own.value);r.own=v>0?v:0;draw()};
  off.type='button';off.onclick=()=>{p.rows=p.rows.filter(x=>x!==r);mkDraw()};
  line.append(q,price,off);box.append(line,own);mk.append(box);draw()
 });
 for(const m of p.miss)mk.append(el('p','Не нашла в 1С: '+m,'mkMiss'));
 const bar=el('div',null,'mkBar'),go=el('button',p.fix?'Исправить КП № '+p.fix.num:'Создать КП в 1С','mkGo'),no=el('button','Отмена');
 go.type=no.type='button';go.onclick=mkWrite;no.onclick=()=>{mkClose();idleMessage()};
 if(p.rows.length){sum();mk.append(total,ask);if(!p.fix?.bad)bar.append(go)}
 bar.append(no);mk.append(bar)
}
async function mkWrite(){
 const p=mkPlan;if(!p||mkBusy)return;
 if(p.test&&!p.clients.length){note.textContent='Клиента «Тест Claude» в 1С нет, писать не на кого.';return}
 if(!p.ck||(p.ck==='new'&&!p.cnew.trim())){note.textContent=p.ck?'Впишите имя нового клиента.':'Сначала выберите клиента. Без клиента КП не записываю.';mk.querySelector('.mkWho select,.mkWho input')?.focus();return}
 if(p.rows.some(r=>!(r.q>0))){note.textContent='Проверьте количество.';return}
 const free=p.rows.filter(r=>!mkP(r));
 if(free.length&&!p.zero){
  const ask=mk.querySelector('.mkZero'),yes=el('button','Записать с нулевой ценой'),fix=el('button','Впишу цену');yes.type=fix.type='button';
  yes.onclick=()=>{p.zero=1;mkWrite()};fix.onclick=()=>{ask.hidden=true;mk.querySelector('.mkNoP>input')?.focus()};
  const b=el('div',null,'mkBar');b.append(fix,yes);ask.replaceChildren(el('b','Без цены: '+free.map(r=>r.alt[r.i].n).join('; ')),el('span','В КП эти строки встанут по 0 ₽.'),b);ask.hidden=false;ask.scrollIntoView({block:'nearest'});
  note.textContent='Есть строки без цены. В 1С пока ничего не записано.';return
 }
 mkLock(true);note.textContent='Записываю в 1С…';
 const r=await mkCall('new',{rid:p.rid,office:window.frOffice||0,text:p.text,client:p.ck==='new'?{new:p.cnew.trim(),make:1}:{k:p.ck},zero:p.zero?1:0,...(p.fix?{ver:p.fix.ver}:{}),rows:p.rows.map(x=>({k:x.alt[x.i].k,q:x.q,...(x.alt[x.i].p||!x.own?{}:{p:x.own})}))},150000);
 mkLock(false);if(p!==mkPlan)return;
 if(!r){note.textContent='Ответ от 1С не пришёл. Нажмите «'+(p.fix?'Исправить КП № '+p.fix.num:'Создать КП в 1С')+'» ещё раз, второе КП не появится.';return}
 if(!r.ok){note.textContent=r.message||'КП не создано.';return}
 task.value='';mkClose();mk.hidden=false;
 mk.append(el('b','КП № '+r.num+(r.fixed?' исправлено':' создано')+' в 1С','mkDone'),el('p',r.client+' · '+r.n+' поз. · '+money(cents(Number(r.sum)||0))));
 if(r.newclient)mk.append(el('p','Клиент добавлен в 1С. Телефон и адрес впишите в его карточку.'));
 if(r.noprice)mk.append(el('p','Без цены: '+r.noprice+'. Поставьте цену в 1С.'));
 if(r.noresp)mk.append(el('p','Ответственный не заполнен. Укажите менеджера в 1С.'));
 if(r.fixed)mk.append(el('p','Если КП открыто в 1С, закройте его и откройте заново: старое окно покажет прежние строки.'));
 if(!r.checked)mk.append(el('p',r.fixed?'Проверьте состав и сумму в 1С: прочитанное обратно не совпало с тем, что записывала.':'Проверьте состав и сумму в 1С: прочитать КП обратно не удалось.'));
 note.textContent='Готово. Чтобы увидеть КП в истории, обновите список.'
}
/* 22.12 Артём: короткая инструкция прямо в «Создать КП»: микрофон, порядок, примеры. Свёрнута. Каждый пример прогнан через разбор (test/run94.py). */
const help=el('details',null,'mkHelp');
{
 const steps=el('ol'),li=(...x)=>{const i=el('li');i.append(...x);return i},ex=(t,s)=>{const p=el('p');p.append(el('b',t),'«'+s+'»');return p};
 steps.append(
  li(el('b','Микрофон. '),'Нажмите его в поле и разрешите доступ. Не слышит? Диктуйте микрофоном на клавиатуре телефона.'),
  li(el('b','Клиент, потом товары. '),'Название, марка или размер, количество. Между товарами говорите «запятая».'),
  li(el('b','Проверка. '),'Нажмите «Подобрать товары», проверьте их, впишите цену чаши и доставки. Потом «Создать КП в 1С».'));
 help.append(el('summary','Как надиктовать КП'),steps,
  ex('Только чаша','КП для Иванова Петра, чаша Корсика гранитные цвета, утепление 3 сантиметра, доставка чаши'),
  ex('Оборудование','КП для Смирновой Анны, насос Мэджик 6, фильтр Солмар 50, песок кварцевый 4 мешка, две форсунки возвратные'),
  ex('Бассейн целиком','КП для Орлова Олега, чаша Порто бланже, доставка чаши, насос Мэджик 6, теплообменник 30 киловатт, два фонаря 300 ватт, труба гибкая 29 метров, техническая документация'),
  el('p','Монтаж, пусконаладку и водоподготовку добавьте в 1С: их цена зависит от оборудования.','mkNote'));
}
function setupBoard(){
 if(!work)return;
 document.documentElement.classList.add('wp15');
 {const st=el('style');st.textContent=".mk{display:grid;gap:8px;margin:12px 0}.mk[hidden]{display:none}.mk .mkCap{font-size:13px;font-weight:500;color:#56667f;margin-top:4px}.mk select,.mk input{width:100%;min-height:44px;border:0;border-radius:12px;background:#fff;padding:0 12px;font:inherit;font-size:16px;color:inherit;box-shadow:0 1px 6px #123b7010}.mk .mkRow{display:grid;gap:8px;background:#fff;border-radius:14px;padding:12px;box-shadow:0 1px 8px #123b7012}.mk .mkRow select,.mk .mkRow input{background:#f3f6fa;box-shadow:none}.mk .mkName{font-weight:600}.mk small,.mk .mkMiss{color:#af184d;font-size:13px;margin:0}.mk .mkLine{display:flex;align-items:center;gap:10px}.mk .mkLine input{width:84px;flex:none}.mk .mkPrice{flex:1;min-width:0;font-size:14px;color:#334454}.mk button{min-height:44px;border:0;border-radius:14px;padding:0 15px;background:#ffffffc9;font:inherit;font-size:15px;font-weight:600;color:inherit;cursor:pointer}.mk .mkLine button{padding:0 8px;background:none;font-weight:500;color:#56667f}.mk .mkSum{font-size:18px;font-weight:700}.mk .mkBar{display:flex;flex-wrap:wrap;gap:10px}.mk .mkGo{background:#cbe4ff;color:#123f78}.mk .mkDone{font-size:18px;font-weight:700}.mk p{margin:0;font-size:14px}.mk,.mk .mkRow,.mk .mkWho{grid-template-columns:minmax(0,1fr)}.mk .mkWho{display:grid;gap:8px}.mk .mkFind input{width:auto;flex:1;min-width:0}.mk .mkFind button{padding:0 15px;background:#cbe4ff;color:#123f78;font-weight:600}.mk .mkNoP{background:#fdeef3}.mk .mkNoP .mkPrice{color:#af184d;font-weight:700}.mk .mkZero[hidden]{display:none}.mk .mkZero{background:#fdeef3}.mkHelp.mkHelp{margin:10px 0;border:0;border-radius:14px;background:#ffffffc9;box-shadow:0 0 8px #123b700d;font-size:15px;line-height:1.45;color:#334454}.mkHelp.mkHelp summary{display:flex;align-items:center;min-height:44px;padding:0 14px;font-weight:600;color:#123f78;cursor:pointer;list-style:none}.mkHelp.mkHelp summary::-webkit-details-marker{display:none}.mkHelp.mkHelp summary::after{content:'+';margin-left:auto;font-size:22px;font-weight:400}.mkHelp.mkHelp[open] summary::after{content:'−'}.mkHelp.mkHelp ol{margin:0;padding:0 14px 0 34px}.mkHelp.mkHelp li{margin:0 0 8px}.mkHelp.mkHelp b{font-weight:700;color:#142c4d}.mkHelp.mkHelp p{margin:0 14px 8px;padding:10px 12px;border-radius:12px;background:#f3f6fa}.mkHelp.mkHelp p b{display:block}.mkHelp.mkHelp .mkNote{padding:2px 0 8px;background:none;font-size:14px;color:#56667f}";document.head.append(st)}
 const style=document.querySelector('link[rel=stylesheet][href^="quote.css"]');
 if(style&&!getComputedStyle(document.documentElement).getPropertyValue('--wp15')){
   const css=el('link');css.rel='stylesheet';css.href='quote.css?v=manager81';document.head.append(css)
 }
 const desk=work.closest('.frDesk'),top=desk.querySelector('.top'),brand=top.querySelector('strong'),tools=by('frTools');
 const logo=el('img');logo.src='panel/logo.svg';logo.alt='FRANMER';logo.width=83;logo.height=38;
 logo.onerror=()=>{logo.remove();brand.hidden=false;brand.textContent='FRANMER'};
 brand.replaceChildren();brand.hidden=true;brand.title='Виджет менеджера';top.prepend(logo);
 const sizeRow=el('div',null,'wpSizes'),userActions=el('div',null,'wpUser'),width=by('frWidth');
 const show=(a,b)=>{a.hidden=!a.hidden;b.setAttribute('aria-expanded',String(!a.hidden))};
 const size=action('size','Ширина виджета',()=>show(sizeRow,size));
 const menu=action('profile','Действия профиля',()=>show(userActions,menu));
 const restore=el('button','FRANMER · Менеджер','wpRestore');
 const hide=action('hide','Свернуть виджет',()=>{stopVoice();desk.hidden=true;restore.hidden=false;restore.focus()});
 restore.hidden=true;restore.onclick=()=>{desk.hidden=false;restore.hidden=true;hide.focus()};document.body.append(restore);
 sizeRow.hidden=userActions.hidden=true;
 for(const b of [size,menu])b.setAttribute('aria-expanded','false');
 userActions.id='wpProfile';menu.setAttribute('aria-controls',userActions.id);
 userActions.append(by('snd'),by('mcab'),by('mout'));sizeRow.append(width.parentElement);
 const closeMenu=()=>{if(!userActions.hidden){show(userActions,menu);menu.focus({preventScroll:true})}};
 desk.addEventListener('keydown',e=>{if(e.key==='Escape'&&(e.target===menu||userActions.contains(e.target)))closeMenu()});
 const reset=el('button','Исходная ширина');reset.onclick=()=>{width.value=780;width.dispatchEvent(new Event('input'))};sizeRow.append(reset);
 top.append(menu,size,hide);top.after(userActions,sizeRow);
 window.addEventListener('DOMContentLoaded',()=>{
  try{if(!localStorage.getItem('fr-desk-size')){width.value=780;document.documentElement.style.setProperty('--desk','780px')}}catch{}
  const db=document.querySelector('.dbs'),trigger=db?.querySelector('button');
  if(trigger){
    const t=db.classList.contains('t'),slot=by('wpDbSlot');
    const sw=el('button',t?'Тестовая 1С':'Рабочая 1С','wpSwitch');sw.type='button';sw.title='Переключить базу 1С';sw.setAttribute('aria-label','Переключить базу 1С. Сейчас '+sw.textContent);
    sw.append(icon('chevron'));sw.onclick=()=>trigger.click();
    slot.append(sw);slot.classList.toggle('wpTest',t);
    if(!t)userActions.append(slot);
    else {sw.firstChild.textContent='Тестовый режим';sw.setAttribute('aria-label','Переключить режим. Сейчас тестовый режим')}
    db.hidden=true
  }
 },{once:true});
 const dbslot=el('div');dbslot.id='wpDbSlot';tools.before(dbslot);
 // Keep the original form, its field bindings and the read-only verification.
 const content=root.querySelector('.fq');
 const editHead=el('summary','Состав и цены ');editHead.append(numberLabel);
 editor.id='wpEditor';editor.append(editHead,content);memo.className='wpMemo';memo.hidden=true;content.querySelector('#fqForm').prepend(memo);
 const composer=el('div',null,'wpComposer'),bar=el('div',null,'wpAction'),foot=el('footer',null,'wpFoot');
 const mic=action('mic','Диктовать задание',speakTask);mic.id='wpVoice';mic.setAttribute('aria-pressed','false');
 task.id='wpTask';task.rows=2;task.maxLength=800;task.placeholder='КП для Иванова Петра: насос Speck Magic 6 2 шт, труба 50 30 метров';task.setAttribute('aria-label','Задание для КП');task.autocomplete='off';
 const taskLabel=el('label','Задание для КП','fr80-label');taskLabel.htmlFor=task.id;root.append(taskLabel);composer.append(task,mic);note.setAttribute('role','status');idleMessage();make.type='button';make.id='wpMake';make.onclick=makeDraft;bar.append(note,make);
 editor.hidden=true;editor.inert=true;
 root.append(composer,bar,help,mk,editor);root.open=false;
 root.addEventListener('toggle',()=>{if(!root.open)stopVoice()});
 const spec=by('frSpec'),mail=by('frMail');
 board.id='fmOffers';board.open=true;
 const label=el('summary','История КП ');label.append(counter);
 const toolbar=el('div',null,'fmFind'),cap=el('label','Найти КП');cap.htmlFor='fmQuery';
 query.type='search';query.id='fmQuery';query.placeholder='КП, клиент, модель';query.autocomplete='off';query.setAttribute('aria-label','Найти КП по номеру, клиенту или модели');
 for(const b of [more,clearQuery,openedOnly,compare])b.type='button';
 openedOnly.setAttribute('aria-pressed','false');openedOnly.title='КП, открытые в этой вкладке';
 clearQuery.hidden=true;toolbar.append(cap,query,by('go'));cards.id='fmCards';
 notice.setAttribute('role','status');notice.textContent='Загружаю историю…';more.hidden=true;
 const filters=el('div',null,'wpFilters');filters.append(notice,clearQuery,openedOnly);
 compared.setAttribute('aria-live','polite');compared.hidden=true;
 const feedback=el('p');feedback.id='fmFeedback';feedback.setAttribute('role','status');
 // Show actionable failures, never transport diagnostics or totals in the history.
 const cleanFeedback=()=>{
   const value=feedback.textContent.trim();
   const safe=/войдите заново/i.test(value)?'Не удалось подтвердить вход. Войдите заново.':
    /не удалось получить|обновите историю|история КП не загрузилась/i.test(value)?'История КП не загрузилась. Нажмите «Обновить».':
    /нет доступных КП/i.test(value)&&!offerRows.size?'Нет доступных КП. Нажмите «Обновить», чтобы проверить список.':'';
   if(feedback.textContent!==safe)feedback.textContent=safe;
 };
 new MutationObserver(cleanFeedback).observe(feedback,{childList:true,subtree:true,characterData:true});
 board.append(label,toolbar,feedback,filters,compared,cards,more);
 const drawings=el('details',null,'frBlock'),heading=el('summary','Редактор чертежей ');
 drawings.id='frDrawings';heading.append(el('small','PDF и фото'));
 drawings.append(heading);
 window.addEventListener('message',e=>{
  const child=drawings.querySelector('iframe'),h=e.data?.sheetHeight;
  if(child&&child.contentWindow===e.source&&Number.isInteger(h)&&h>100&&h<2500)child.style.height=h+'px';
  if(child&&child.contentWindow===e.source&&Number.isInteger(h))sheetReady();
 });
 /* 29.12: пока редактор едет, видно, что он едет и сколько прошло; через 40 секунд можно начать заново */
 let sheetWait=null,sheetTick=0;
 const sheetReady=()=>{clearInterval(sheetTick);sheetWait?.remove();sheetWait=null;const f=drawings.querySelector('iframe');if(f)f.style.opacity=''};
 const sheetLoading=frame=>{
  sheetReady();const box=sheetWait=el('div'),say=el('p','Загружаю редактор…'),line=el('div'),run=el('i'),t0=Date.now();
  box.setAttribute('role','status');box.style.cssText='display:grid;gap:12px;justify-items:center;text-align:center;padding:26px 16px 14px;font-size:15px;line-height:20px;font-weight:600';
  say.style.margin='0';line.style.cssText='width:180px;height:4px;border-radius:4px;overflow:hidden;background:rgba(24,82,170,.14)';run.style.cssText='display:block;width:38%;height:100%;border-radius:4px;background:#2670d6';
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)run.animate?.([{transform:'translateX(-105%)'},{transform:'translateX(268%)'}],{duration:1500,iterations:Infinity});
  line.append(run);box.append(say,line);frame.before(box);frame.style.height='24px';frame.style.opacity='0';
  sheetTick=setInterval(()=>{const n=Math.round((Date.now()-t0)/1000);if(!box.isConnected)return clearInterval(sheetTick);
   if(n>=5)say.textContent='Загружаю редактор, прошло '+n+' с';
   if(n>=40&&!box.querySelector('button')){const again=el('button','Загрузить заново');again.type='button';again.style.cssText='min-height:44px;padding:0 18px;border:0;border-radius:100px;background:#eaf1fd;color:#1852aa;font:inherit;font-weight:700';again.onclick=()=>{sheetReady();frame.remove();drawings.ontoggle()};box.append(again)}
  },1000)};
 drawings.ontoggle=()=>{
  if(!drawings.open||drawings.querySelector('iframe'))return;
  const frame=document.createElement('iframe');frame.title='Редактор чертежей';frame.src='mgr-sheet.html'+(window.frMagazin?'#fs':'');
  frame.setAttribute('sandbox','allow-scripts allow-downloads allow-popups allow-popups-to-escape-sandbox');
  drawings.append(frame);sheetLoading(frame);
 };
 document.addEventListener('frClearSheet',()=>{drawings.open=false;sheetReady();drawings.querySelector('iframe')?.remove()});
 work.append(spec,mail,board,by('frStock'),by('frInbox'),drawings,root);
 const add=el('button','К списку КП','fmBack');add.type='button';add.onclick=()=>jump(board,query);
 by('fqForm').prepend(add);
 query.oninput=()=>{take=5;showAvailable()};
 clearQuery.onclick=()=>{query.value='';query.oninput();query.focus()};
 openedOnly.onclick=()=>{justOpened=!justOpened;openedOnly.setAttribute('aria-pressed',String(justOpened));take=5;showAvailable()};
 more.onclick=()=>{take+=5;showAvailable()};
 compare.onclick=()=>{comparing=!comparing;selectedDocs.clear();drawCompare()};
}
// Read only offers made available to this session. Keep an automatic read
// separate from a manager explicitly opening a document.
let warmTimer,modelKey='',searchPageClosed=false;
const searchTerm=()=>norm(query.value).replace(/^№\s*/,'');
const isModelSearch=q=>!!q&&!/^\d+$/.test(q);
const searchScope=row=>!justOpened||row.seen;
// The new background reads are only within the existing, authorized manager list.
const canScanModels=()=>!searchPageClosed&&!isTest&&!window.__PMview&&typeof anSession==='function'&&typeof window.frReadDocument==='function';
const canWarm=(d,row)=>!row.read&&!row.busy&&!row.error&&!row.changed&&row.net==null&&!checks.has(d)&&!(doc===d&&req);
function cancelModelReads(){
 for(const row of offerRows.values())if(row.scan!=null)row.ctrl?.abort();
}
function updateModelKey(q){
 const key=isModelSearch(q)?q+'|'+(justOpened?'opened':'all'):'';
 if(key===modelKey)return;
 modelKey=key;cancelModelReads()
}
function liveModelSession(){
 if(!canScanModels())return false;
 if(anSession())return true;
 closeSearchPage();return false
}
function queueVisible(){
 clearTimeout(warmTimer);
 if(searchPageClosed||!window.frReadDocument||!board.open||isTest)return;
 const key=modelKey;
 warmTimer=setTimeout(()=>{
   if(searchPageClosed||!window.frReadDocument||!board.open||isTest||key!==modelKey)return;
   if(key&&!liveModelSession())return;
   let free=2-[...offerRows.values()].filter(r=>r.busy).length-(key&&req?1:0);
   for(const [d,row] of offerRows){
    if(free<=0)break;
    if(!canWarm(d,row))continue;
    if(key?(!searchScope(row)||row.modelKnown):row.card.hidden)continue;
    free--;inspectCard(d,row,false,key||null)
   }
 },key?300:110)
}
let officeResults=null;
function officeFind(term,notify){
 if(!window.frOffice||!anSession()||!mcEligible())return false;
 officeResults=notify;justOpened=false;openedOnly.setAttribute('aria-pressed','false');
 board.open=true;query.value=term;query.oninput();return true
}
function endFind(){
 if(!officeResults)return;
 officeResults=null;board.open=false;query.value='';showAvailable()
}
function showAvailable(){
 if(!work)return;
 if(searchPageClosed){
  clearTimeout(warmTimer);counter.textContent='0';more.hidden=true;clearQuery.hidden=true;
  notice.textContent='Обновите список КП.';return
 }
 const q=searchTerm(),models=isModelSearch(q);updateModelKey(q);clearQuery.hidden=!query.value;
 let count=0,scope=0,unknown=0,waiting=0;
 for(const [d,row] of offerRows){
  const eligible=searchScope(row);
  if(eligible){
   scope++;
   if(models&&(!(row.modelKnown||row.read||d.lines?.length)||(mcEligible()&&(!row.mc||!!row.mcCtrl)))){
    unknown++;
    if(row.busy||row.mcCtrl||(!row.mcDone&&mcEligible())||(board.open&&canScanModels()&&canWarm(d,row)))waiting++
   }
  }
  const found=eligible&&(!q||(models?(norm(row.mc?.label).includes(q)||(row.modelTerms||[]).some(name=>norm(name).includes(q))):String(d.num).includes(q)));
  row.card.hidden=!found||++count>take
 }
 counter.textContent=String(offerRows.size);queueVisible();mcSchedule();
 const rest=count-Math.min(count,take);more.hidden=rest<1;more.textContent='Показать ещё '+Math.min(rest,5);
 if(officeResults&&mcEligible()){
  const rows=[];
  for(const [d,row] of offerRows){
   if(row.card.hidden)continue;
   rows.push({num:cleanNum(d.num),name:row.mc?.label,when:row.mc?.when,model:row.model,amount:row.mc?.amount})
  }
  officeResults(rows,count,unknown,waiting,()=>{take+=5;showAvailable()})
 }
 if(!offerRows.size){notice.textContent='';return}
 if(models&&unknown){
  notice.textContent=waiting?'Ищу КП…':count?'Найдено · '+count:'Не все КП доступны.';
  if(!waiting&&count)notice.textContent+=' Не все КП доступны.';
  return
 }
 notice.textContent=!count?(justOpened?'Нет совпадений. Снимите фильтр «Открытые».':models?'КП не найдены. Проверьте фамилию или попробуйте номер КП.':'КП с таким номером не найдены. Проверьте цифры или введите фамилию клиента.'):(justOpened?'Открытые в этой вкладке':'Показано')+' · '+Math.min(count,take)+' из '+count;
}
function drawCompare(){
 compare.textContent=comparing?'Закончить сравнение':'Сравнить КП';compare.setAttribute('aria-pressed',String(comparing));
 compared.hidden=!comparing;compared.replaceChildren();
 for(const [d,row] of offerRows){
   const on=selectedDocs.has(d);row.pick.hidden=!comparing;row.pick.textContent=on?'✓':'+';row.pick.setAttribute('aria-pressed',String(on));
   row.pick.disabled=!on&&selectedDocs.size===2;
 }
 if(!comparing)return;
 const picks=[...selectedDocs].map(d=>({d,r:offerRows.get(d)}));
 if(picks.length<2){compared.textContent='Выберите два КП кнопкой «+» в строке. Выбрано '+picks.length+' из 2.';return}
 if(picks.some(({r})=>r.busy)){compared.textContent='Сверяю суммы предложений…';return}
 if(picks.some(({r})=>r.net==null)){compared.textContent='Не хватает проверенных сумм. Откройте расчёты и сверьте их с оригиналами.';return}
 const [a,b]=picks;
 for(const {d,r} of picks){
   const line=el('p');line.append(el('span','№ '+cleanNum(d.num)+' · '+r.count+' поз.'),el('strong',money(r.net)));compared.append(line)
 }
 const diff=el('p');diff.append(el('span','Разница'),el('strong',money(Math.abs(a.r.net-b.r.net))));compared.append(diff);
 if(picks.some(({r})=>r.changed))compared.append(el('small','Учтены ручные изменения черновика.'));
}
function titleFor(lines){
 const bowl=lines?.find(x=>x.on&&!x.canceled&&/^чаша(?:\s|$)/i.test(x.n));
 return bowl?bowl.n.replace(/^чаша\s+/i,'').split(/[,«(]/)[0].trim().slice(0,55):''
}
function modelTitles(lines){
 return (lines||[]).filter(x=>x.on&&!x.canceled&&/^чаша(?:\s|$)/i.test(x.n))
  .map(x=>x.n.replace(/^чаша\s+/i,'').split(/[,«(]/)[0].trim()).filter(Boolean)
}
/* Supplemental read inside the manager closure only. Never used by the calculator.
   The list may supply an identifier, never amounts or names. */
let mcGeneration=0,mcPending=0,mcScheduled=false,mcScope=null;
function mcBind(){
 if(typeof anRun!=="undefined"&&typeof SNAP!=="undefined"&&Array.isArray(SNAP)&&typeof LIVE!=="undefined")mcScope={run:anRun,list:SNAP,live:LIVE};
}
function mcEligible(){
 return !!mcScope&&mcScope.run===anRun&&mcScope.live===LIVE&&mcScope.list===SNAP&&typeof anSession==='function' && typeof anActor!=='undefined' &&
   (anActor?.r==='m'||(typeof officeNo!=='undefined'&&officeNo&&personalOffice&&mcScope.list.some(s=>matchOffice(s.off)===officeNo))) && !anActor.vw && !window.__PMview && !anClosed &&
   !isTest && !anTest && !searchPageClosed && typeof anFetch==='function';
}
function mcReset(){
 if(searchPageClosed||typeof anClosed!=='undefined'&&anClosed)document.dispatchEvent(new Event('frClearSheet'));
 mcGeneration++;mcScope=null;
 for(const row of offerRows.values())row.mcCtrl?.abort()
}
function mcSchedule(){
 if(mcScheduled||!board.open||!mcEligible())return;
 mcScheduled=true;
 queueMicrotask(()=>{
  mcScheduled=false;
  if(!board.open||!mcEligible())return;
  for(const [d,row] of offerRows){
   if(mcPending>=2)break;
   if(row.mcDone||row.mcCtrl||(row.card.hidden&&!(modelKey&&searchScope(row))))continue;
   row.mcDone=true;mcRead(d,row)
  }
 })
}
async function mcRead(d,row){
 const ac=new AbortController(),gen=mcGeneration,run=anRun,list=SNAP,live=LIVE;
 const n=cleanNum(d.num);
 const valid=()=>!ac.signal.aborted&&gen===mcGeneration&&mcEligible()&&run===anRun&&
   live===LIVE&&list===SNAP&&live?.specs===list&&Array.isArray(list)&&
   offerRows.get(d)===row&&row.mcCtrl===ac&&/^\d{1,11}$/.test(n)&&+n>0&&
   list.filter(x=>cleanNum(x.num)===n).length===1&&
   (anConfirmed?['p','prod','work','r','main','production'].includes(live.db)&&(!d.originalOnly||d.emptyOfficeLines===true):
    d.originalOnly&&(live.db==null||live.db===''))&&anSession();
 const read=async q=>{
  if(!valid())throw Error();
  const data=await anFetch('/oq?p='+encodeURIComponent(q),15000,ac.signal,{headers:{'X-Code':anActor.c}});
  if(!valid()||![1,true].includes(data?.ok)||data.denied||
    (data.db!=null&&!['p','prod','work','r','main','production'].includes(data.db))||
    !Array.isArray(data.rows)||data.rows.length!==1)throw Error();
  return data.rows[0]
 };
 row.mcCtrl=ac;mcPending++;
 try{
  const header=await read("Document_ЛФБ_СпецификацияНаБассейн?$filter=Number eq '"+n.padStart(11,'0')+"' and DeletionMark eq false&$select=Number,Контрагент_Key,ОбъектСтроительства_Key,Date,СуммаДокумента&$top=1");
  if(!valid()||String(header?.Number)!==n.padStart(11,'0'))return;
  const id=header.Контрагент_Key;
  if(!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id)||/^0{8}-/.test(id))return;
  const person=await read("Catalog_Контрагенты(guid'"+id+"')?$select=Ref_Key,Description,DeletionMark");
  if(!valid()||String(person?.Ref_Key).toLowerCase()!==id.toLowerCase()||person.DeletionMark!==false||typeof person.Description!=='string')return;
  const label=person.Description.replace(/\s+/gu,' ').trim();
  if(!label||label.length>140||/[<>@\u0000-\u001f\u202a-\u202e\u2066-\u2069]|\d[\d ()+-]{6,}\d/.test(label))return;
  const m=/^(20\d\d)-(\d\d)-(\d\d)T([01]\d|2[0-3]):([0-5]\d):[0-5]\d$/.exec(header.Date);
  const stamp=m&&new Date(header.Date+'Z');
  const when=stamp&&Number.isFinite(+stamp)&&stamp.toISOString().startsWith(header.Date)?m[3]+'.'+m[2]+'.'+m[1]+' · '+m[4]+':'+m[5]:'';
  const raw=header.СуммаДокумента;
  const val=/^\d+(?:[.,]\d{1,2})?$/.test(String(raw))?Number(String(raw).replace(',','.')):NaN;
  const amount=Number.isSafeInteger(cents(val))?money(cents(val)):'';
  row.mc={label,display:mcName(label),when,amount,net:amount?cents(val):null};
  boardUpdate(d);
  try{
   // FRANMER: only the construction site explicitly linked by THIS specification.
   const site=header.ОбъектСтроительства_Key;
   if(typeof site!=='string'||!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(site)||/^00000000-0000-0000-0000-000000000000$/.test(site))return;
   const a=await read("Catalog_ЛФБ_ОбъектыСтроительства(guid'"+site+"')?$select=Ref_Key,DeletionMark,ПредставлениеАдреса");
   if(valid()&&row.mc&&a.Ref_Key===site&&a.DeletionMark===false&&typeof a.ПредставлениеАдреса==='string'){
    const line=a.ПредставлениеАдреса.trim();
    if(line.length<=300&&!/[<>@\u0000-\u001f\u202a-\u202e\u2066-\u2069]/.test(line))row.mc.address=line;
   }
  }catch{}
 }catch{/* Original document is still available via its authorized link. */}
 finally{
  if(row.mcCtrl===ac){
   row.mcCtrl=null;
   if(gen===mcGeneration&&offerRows.get(d)===row&&!searchPageClosed){
    if(!mcEligible())row.mc=null;
    boardUpdate(d);showAvailable();if(doc===d)document.dispatchEvent(new Event("frQuoteTotals"))
   }
  }
  mcPending--;mcSchedule()
 }
}
// Description is an unstructured contact label. Preserve it for ambiguous
// spellings, first names, patronymics, bare family names and company names.
function mcName(label){
 const token=/^[А-ЯЁ][а-яё]+(?:-[А-ЯЁ][а-яё]+)?$/u;
 const family=s=>token.test(s)&&/(?:[а-яё](?:ов|ев|ёв|ин|ын)а?|[цс]к(?:ий|ая)|енко|швили|ян)$/iu.test(s)&&!/(?:ович|евич|ична|вна|ьевна|льинична|евна|инична)$/iu.test(s);
 const patronymic=s=>token.test(s)&&/(?:ович|евич|ична|инична|овна|евна|ична)$/iu.test(s);
 const initials=label.match(/^([А-ЯЁ][а-яё]+(?:-[А-ЯЁ][а-яё]+)?)\s+[А-ЯЁ]\.\s*(?:[А-ЯЁ]\.)?$/u);
 if(initials)return initials[1];
 const t=label.split(' ');
 if(!t.every(w=>token.test(w)))return label;
 if(t.length===3&&patronymic(t[2])&&!patronymic(t[1]))return t[0];
 if(t.length===3&&patronymic(t[1])&&!patronymic(t[2]))return t[2];
 if(t.length!==2||t.some(patronymic))return label;
 // Only shorten a two-word label when a recognizable given name and
 // a distinct family-name form agree on the order. Never invent a surname.
 const given=/^(?:Ксения|Денис|Алексей|Мария|Сергей|Елена|Александр|Анна|Роман|Дмитрий|Владимир|Евгений|Юлия|Наталья|Ольга|Андрей|Ирина|Арт[её]м|Татьяна|Виктор|Николай|Иван|Олег|Светлана|Никита|Екатерина|Павел|Михаил|Игорь|Анастасия|Виталий|Дарья|Лариса|Ефим|Максим|Борис|Руслан)$/u;
 if(given.test(t[0])&&!given.test(t[1])&&family(t[1]))return t[1];
 if(given.test(t[1])&&!given.test(t[0])&&family(t[0]))return t[0];
 return label
}
function mcDisplay(d,row,check){
 const person=mcEligible()?row.mc:null;
 const display=person?.display||'';
 row.name.textContent=display||'Открыть КП';
 row.panel.classList.toggle('mcPlain',!display);
 if(person?.when){
  const time=el('time',person.when,'mcWhen');time.title='Дата и время документа';row.title.append(time)
 }
 if(!row.amount){row.amount=el('span',null,'mcAmount');row.name.after(row.amount)}
 row.amount.textContent=person?.amount||'';row.amount.hidden=!person?.amount;
 if(!row.address){row.address=el('span',null,'mcAddress');row.panel.append(row.address)}
 row.address.textContent=person?.address||'';
 row.panel.setAttribute('aria-label',[display,person?.amount,person?.address,row.panel.title].filter(Boolean).join('. '));
 row.info.textContent=[person&&person.label!==display?person.label:'',row.model].filter(Boolean).join(' · ');
 row.info.hidden=!row.info.textContent;
 row.retry.hidden=!!check?.mismatch||!!(person&&!row.error&&row.info.textContent);
 row.retry.disabled=!!row.busy||!!row.mcCtrl;
 if(!row.info.textContent&&row.retry.hidden){row.info.textContent='КП № '+cleanNum(d.num);row.info.hidden=false}
}

function boardUpdate(d){
 const row=offerRows.get(d);if(!row)return;
 const draft=drafts.get(d),isDirty=draft?.some(modified),check=checks.get(d);
 const sums=draft?.length?summary(draft):null,valid=sums?.ok&&!check?.mismatch;
 const exact=valid&&check?.ok&&!isDirty&&!sums.est;
 const active=d===doc;row.card.classList.toggle('fmActive',active);
 const read=check?.mismatch||isDirty?null:row.read;
 const listLines=!d.originalOnly&&Array.isArray(d.lines)&&d.lines.length?d.lines:null;
 const localTitle=draft?.length?titleFor(draft):listLines?titleFor(listLines.map(mapLine)):'';
 row.model=localTitle||read?.model||'';
 const namesFrom=draft?.length?draft:Array.isArray(read?.response?.lines)?read.response.lines.map(mapLine):listLines?listLines.map(mapLine):[];
 row.modelTerms=[...new Set([...modelTitles(namesFrom),row.model].filter(Boolean))];
 row.modelKnown=!!row.modelTerms.length||!!read||(!check?.mismatch&&!!(draft?.length||listLines));
 row.title.replaceChildren(el('span','КП № '+cleanNum(d.num),'mcNumber'));
 if(active)row.title.setAttribute('aria-current','true');else row.title.removeAttribute('aria-current');
 row.changed=!!isDirty;
 row.net=valid&&(!sums.est||isDirty)?sums.net:read?.net??null;
 row.count=valid?sums.active.length:read?.n;
 mcDisplay(d,row,check);
 row.open.disabled=!!row.busy;
 if(active&&note.textContent.startsWith('Основа —'))idleMessage();
 if(comparing)drawCompare()
}
function boardReset(){mcReset();
 clearTimeout(warmTimer);modelKey='';
 for(const row of offerRows.values())row.ctrl?.abort();
 offerRows.clear();cards.replaceChildren();take=5;query.value='';justOpened=false;openedOnly.setAttribute('aria-pressed','false');
 comparing=false;selectedDocs.clear();drawCompare();showAvailable()
}
function closeSearchPage(){
 if(searchPageClosed)return;
 searchPageClosed=true;boardReset()
}
async function inspectCard(d,row,opened=true,scan=null){
 if(searchPageClosed||offerRows.get(d)!==row)return;
 if(opened){row.seen=true;if(row.busy&&row.scan!=null&&!row.ctrl?.signal.aborted)row.scan=null;showAvailable()}boardUpdate(d);
 if(row.read||row.busy||checks.get(d)?.mismatch||drafts.get(d)?.some(modified)||!window.frReadDocument||row.net!=null)return;
 if(scan!=null&&(scan!==modelKey||!searchScope(row)||!liveModelSession()))return;
 const ac=row.ctrl=new AbortController();row.scan=scan;row.busy=true;row.error=false;boardUpdate(d);
 try{
  const response=await window.frReadDocument(d,isTest,ac.signal);
  if(searchPageClosed||offerRows.get(d)!==row||row.ctrl!==ac||ac.signal.aborted)return;
  if(scan!=null&&(!liveModelSession()||(row.scan!=null&&row.scan!==modelKey)))return;
  const detail=response.lines.map(mapLine),s=summary(detail);
  if(!s.ok||s.est||s.net!==cents(response.total)){row.mcMismatch=true;throw Error()}row.mcMismatch=false;
  if(checks.get(d)?.mismatch||drafts.get(d)?.some(modified))return;
  row.read={net:s.net,n:s.active.length,model:titleFor(detail),response,at:Date.now()}
 }catch{if(!ac.signal.aborted&&!searchPageClosed&&offerRows.get(d)===row&&row.ctrl===ac)row.error=true}
 finally{
  if(row.ctrl===ac){row.busy=false;row.scan=null;
   if(!searchPageClosed&&offerRows.get(d)===row){boardUpdate(d);showAvailable();if(doc===d)document.dispatchEvent(new Event('frQuoteTotals'))}
  }
 }
}
function buildBoard(){
 if(!work||searchPageClosed)return;
 boardReset();mcBind();
 for(const d of docs){
  const id=cleanNum(d.num),card=el('details',null,'fmItem'),label=el('summary'),title=el('b'),info=el('span'),open=el('button','Открыть в редакторе'),inner=el('div'),desc=el('span',null,'wpDesc'),pickButton=el('button','+','wpPick');
  open.hidden=true;open.inert=true;open.type='button';open.setAttribute('aria-label','Открыть в редакторе КП № '+id);
  pickButton.type='button';pickButton.hidden=true;pickButton.setAttribute('aria-label','Сравнение КП № '+id);
  const link=el('a');link.addEventListener('click',()=>{if(offerRows.has(d)){row.seen=true;showAvailable()}});link.href='kp/?n='+encodeURIComponent(id)+(isTest?'&db=t':'');
  link.target='_blank';link.rel='noopener noreferrer';link.title='Открыть КП № '+id+' в новой вкладке';link.setAttribute('aria-label',link.title);
  const name=el('strong',null,'mcSurname');
  const arrow=el('span',null,'mcArrow');arrow.setAttribute('aria-hidden','true');
  title.className='mcHeader';link.className='mcPanel';link.append(name,arrow);
  desc.append(title);label.append(desc,link,pickButton);inner.append(info,open);card.append(label,inner);cards.append(card);
  const row={card,title,panel:link,name,info,open,seen:false,pick:pickButton};row.retry=el('button','Обновить','mcRetry');row.retry.setAttribute('aria-label','Обновить КП № '+id);
  row.retry.type='button';row.retry.hidden=true;inner.append(row.retry);
  row.retry.onclick=()=>{
    if(row.busy||row.mcCtrl||offerRows.get(d)!==row)return;
    row.mcDone=false;row.mcMismatch=false;row.mc=null;row.error=false;
    inspectCard(d,row);mcSchedule()
  };
  offerRows.set(d,row);
  open.onclick=()=>{
   if(!selectDoc(d)){info.textContent='Дождитесь окончания сверки.';return}
   openEditor()
  };
  pickButton.onclick=e=>{
   e.preventDefault();e.stopPropagation();
   if(selectedDocs.has(d))selectedDocs.delete(d);
   else if(selectedDocs.size<2){selectedDocs.add(d);inspectCard(d,row)}
   drawCompare()
  };
  card.ontoggle=()=>{if(card.open)inspectCard(d,row)};
  boardUpdate(d)
 }
 showAvailable()
}
setupBoard();
board.addEventListener('toggle',()=>{if(!board.open){clearTimeout(warmTimer);cancelModelReads()}showAvailable()});
function sourceTotal(card){
 const d=doc;
 if(!d||!card||cleanNum(d.num)!==cleanNum(card.spec)||checks.get(d)?.mismatch)return null;
 const raw=checks.get(d)?.ok?d.lines:offerRows.get(d)?.read?.response?.lines||(!d.originalOnly?d.lines:[]);
 const live=raw.map(mapLine).filter(x=>x.on&&!x.canceled);
 const byKey=live.filter(x=>x.k&&x.k===card.sk);
 const matches=byKey.length?byKey:live.filter(x=>norm(x.n)===norm(card.sn));
 if(!matches.length||matches.some(x=>!Number.isFinite(x.final)||!amount(x)?.fixed))return null;
 const q=matches.reduce((v,x)=>v+x.q,0),gross=matches.reduce((v,x)=>v+x.p*x.q,0);
 const dGross=matches.reduce((v,x)=>v+x.p*x.q*x.d,0);
 if(Math.abs(q-card.sq)>1e-6||Math.abs(gross-card.sp*q)>.005||Math.abs(dGross-(card.sd||0)*gross)>.005+.0101*gross)return null;
 const value=matches.reduce((v,x)=>v+amount(x).net,0);
 return Number.isSafeInteger(value)?{value,q,count:matches.length}:null;
}
function closePreview(){
 if(screen.hidden)return;
 screen.hidden=true;screen.replaceChildren();document.body.classList.remove('fqReading');
 by('fqShow').focus({preventScroll:true});window.scrollTo(0,position);
}
function preview(){
 const s=summary(lines);if(!doc||!s.ok||req||checks.get(doc)?.mismatch)return;
 if(offerRows.has(doc)){offerRows.get(doc).seen=true;showAvailable()}
 position=window.scrollY;
 const bar=el('div',null,'fqActions'),back=el('button','К составу'),print=el('button','Печать / PDF','fqPrimary');
 back.onclick=closePreview;print.onclick=()=>window.print();bar.append(back,print);
 const brand=el('div','FRANMER','fqBrand'),name=el('h1','Коммерческое предложение');
 screen.replaceChildren(bar,brand,name,el('p',source+' · Спецификация № '+cleanNum(doc.num)+' · '+new Date().toLocaleDateString('ru-RU')));
 screen.append(el('strong',money(s.net),'fqBig'),el('p','Предварительный расчёт. Состав и цены требуют подтверждения.'));
 for(const [section,value] of s.groups){
   const h=el('h2',section);h.append(el('span',money(value)));screen.append(h);
   for(const x of s.active.filter(l=>(l.sec||'Прочие позиции')===section)){
     const row=el('div',null,'fqItem'),info=el('div',x.n);
     info.append(el('small',[x.a?'Арт. '+x.a:'',display(x.q)+' '+x.u+' × '+nf.format(x.p)+' ₽',x.d?(x.d<0?'наценка ':'скидка ')+display(Math.abs(x.d))+' %':''].filter(Boolean).join(' · ')));
     row.append(info,el('b',money(amount(x).net)));screen.append(row);
   }
 }
 const total=el('h2','Итого');total.append(el('span',money(s.net)));screen.append(total);
 if(s.discount||s.markup)screen.append(el('p','Скидки '+money(s.discount)+(s.markup?' · Наценки '+money(s.markup):'')+'. Учтены в итоге.'));
 screen.hidden=false;document.body.classList.add('fqReading');window.scrollTo(0,0);back.focus();
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePreview()});
by('fqShow').onclick=preview;
function update(){
 const s=summary(lines),tips=hints(s.active);
 by('fqTotal').textContent=s.ok?money(s.net):'Итог не рассчитан';
 by('fqCount').textContent='Выбрано '+s.active.length+' из '+lines.length;
 by('fqDiscount').textContent=s.ok?'Базовая сумма '+money(s.gross)+' · Скидки '+money(s.discount)+(s.markup?' · Наценки '+money(s.markup):''):'';
 by('fqShow').disabled=!s.ok||!!req||!!checks.get(doc)?.mismatch;
 const isDraft=lines.some(modified);
 msg.textContent=req?'Сверяю с исходным КП…':checks.get(doc)?.message||'Проверьте отменённые позиции и итог по исходному документу.';
 if(!req&&isDraft)msg.textContent+=' В черновике есть изменения.';
 if(lines.some(x=>x.on&&x.swapped))tips.unshift('В КП есть замена. До согласования проверьте параметры, подключение и доступное количество.');
 
 by('fqNote').textContent=!s.active.length?'Выберите хотя бы одну позицию.':s.errors.length?'Проверьте строки '+s.errors.map(i=>i+1).join(', ')+'. Нужны название, количество больше нуля, цена от нуля и скидка от 0 до 100%.':!s.ok?'Проверьте размер сумм.':(s.est?'Расчёт по цене, количеству и скидке. Сверьте округление с 1С. ':'')+'Черновик хранится до обновления страницы. В 1С ничего не записывается.';
 const hint=by('fqHints');hint.hidden=!tips.length;hint.querySelector('summary').textContent='Проверить комплектацию · '+tips.length;
 hint.querySelector('ul').replaceChildren(...tips.map(t=>el('li',t)));
 const parts=by('fqParts');parts.hidden=!s.ok;const box=parts.querySelector('div');box.replaceChildren();
 for(const [key,val] of s.groups){const row=el('p',key);row.append(el('b',money(val)));box.append(row)}
 by('fqReset').disabled=!lines.some(modified);
 if(offerRows.has(doc)){
  if(checks.get(doc)?.ok||isDraft)offerRows.get(doc).seen=true;
  boardUpdate(doc);showAvailable()
 }
}
function filter(){
 const q=norm(search.value),need=q.split(' ');let count=0;
 for(const row of list.children){const x=lines[+row.dataset.i];const a=norm([x.n,x.sec,x.a].join(' '));row.hidden=!need.every(w=>a.includes(w));if(!row.hidden)count++}
 by('fqResults').textContent=!lines.length?'В документе нет строк. Выберите другую спецификацию.':count?(q?'Найдено '+count+'. Фильтр не меняет итог.':''):'Нет совпадений. Попробуйте другое слово.';
}
search.oninput=filter;
function draw(){
 list.replaceChildren();
 for(const x of lines){
   const row=el('div',null,'fqLine');row.dataset.i=x.i;
   const label=el('label'),check=el('input');check.type='checkbox';check.checked=x.on;check.disabled=x.canceled;
   const name=el('span',x.n||'Без названия');name.append(el('small',[x.sec,x.a?'Арт. '+x.a:''].filter(Boolean).join(' · ')));
   label.append(check,name);
   if(x.swapped){
    const sw=el('div','Вместо «'+x.swapped.n+'»','fqSwap'),undo=el('button','Вернуть исходную');
    undo.type='button';undo.onclick=()=>{lines[x.i]=x.swapped;draw()};sw.append(undo);row.append(sw)
   }
   const edit=el('details'),head=el('summary'),price=el('b'),info=el('span'),fields=el('div',null,'fqFields');
   head.append(info,price);edit.append(head,fields);row.append(label,edit);list.append(row);
   function refresh(){
     const val=amount(x);price.textContent=x.canceled?'Отменено':!x.on?'Не включено':val?money(val.net):'Проверить';
     info.textContent=x.canceled?'Строка 1С':[display(x.q)+' '+x.u+' × '+(display(x.p)?nf.format(x.p)+' ₽':'—'),x.d?(x.d<0?'Наценка +':'−')+display(Math.abs(x.d))+' %':''].filter(Boolean).join(' · ');
     row.classList.toggle('fqOff',!x.on);row.classList.toggle('fqError',x.on&&!val);
   }
   for(const [key,title] of [['q','Количество'],['p','Цена, ₽'],['d',x.base.d<0?'Наценка, %':'Скидка, %']]){
     const lab=el('label',title),input=el('input');input.type='text';input.inputMode='decimal';const markup=key==='d'&&x.base.d<0;input.value=display(markup?-x[key]:x[key]);input.disabled=x.canceled||!!x.swapped||markup;
     input.setAttribute('aria-label',title+' · '+x.n);input.autocomplete='off';lab.append(input);fields.append(lab);
     input.oninput=()=>{x[key]=number(input.value);refresh();update()};
     input.onblur=()=>input.setAttribute('aria-invalid',String(x.on&&!amount(x)));
   }
   check.onchange=()=>{x.on=check.checked;refresh();update()};refresh();
 }
 update();filter();
}
function cancelRead(){
 if(req)req.abort();req=null;verify.disabled=false;list.inert=false;by('fqReset').disabled=false;
}
function pick(num){
 cancelRead();
 const id=cleanNum(num),i=docs.findIndex(d=>cleanNum(d.num)===id);closePreview();
 if(i<0){doc=null;lines=[];list.replaceChildren();choose.selectedIndex=-1;numberLabel.textContent='';by('fqForm').hidden=true;warning.hidden=false;warning.textContent='Выберите доступную спецификацию из списка.';return}
 const old=doc;choose.selectedIndex=i;doc=docs[i];boardUpdate(old);numberLabel.textContent='№ '+id;showMemo();idleMessage();
 warning.hidden=true;by('fqForm').hidden=false;
 const needsSource=doc.originalOnly&&!doc.lines.length;
 by('fqEditor').hidden=!!needsSource;
 verify.textContent=needsSource?'Загрузить исходное КП':'Сверить с исходным КП';
 const native=typeof window.frReadDocument==='function';
 verify.hidden=!native;original.hidden=!native;
 if(native)original.href='kp/?n='+encodeURIComponent(id)+(isTest?'&db=t':'');
 if(!drafts.has(doc))drafts.set(doc,doc.lines.map(mapLine));lines=drafts.get(doc);
 by('fqOrigin').textContent=source+' · '+docs.length+' спец. · Только чтение';
 search.value='';draw();
 if(needsSource&&!checks.has(doc))msg.textContent='Из списка взят только номер. Состав и цены загрузятся из исходного КП.';
 if(window.frOffice){
   const current=doc;
   queueMicrotask(()=>{
     if(current!==doc||!anSession())return;
     mcBind();
     const row=offerRows.get(doc);
     if(row&&!row.mc&&!row.mcCtrl&&mcEligible()){row.mcDone=true;mcRead(doc,row)}
     if(needsSource&&!checks.has(doc)&&!req)verify.onclick();
     document.dispatchEvent(new Event('frQuoteTotals'))
   })
 }
 if(root.open&&editor.open&&needsSource&&!checks.has(doc))verify.onclick();
}
choose.onchange=()=>{if(docs[choose.selectedIndex]){pick(docs[choose.selectedIndex].num);if(by('dbSpec')){by('dbSpec').selectedIndex=choose.selectedIndex;by('dbSpec').dispatchEvent(new Event('change'))}else window.frChooseDocument?.(doc.num)}};
by('fqReset').onclick=()=>{if(doc&&confirm('Вернуть состав и цены из 1С для № '+cleanNum(doc.num)+'? Правки этого КП будут потеряны.')){drafts.delete(doc);pick(doc.num)}};
window.addEventListener('beforeunload',event=>{
 if(dirty()&&!window.frNavigating){event.preventDefault();event.returnValue=''}
});
function clear(){
 cancelRead();stopVoice();mkClose();task.value='';briefs.clear();memo.textContent='';memo.hidden=true;idleMessage();boardReset();checks.clear();msg.textContent='';original.removeAttribute('href');original.hidden=true; closePreview();if(rec){rec.abort();rec=null}drafts.clear();docs=[];doc=null;lines=[];source='';
 choose.replaceChildren();list.replaceChildren();search.value='';numberLabel.textContent='';by('fqForm').hidden=true;
 for(const id of ['fqOrigin','fqNote','fqCount','fqDiscount','fqTotal','fqResults','fqSpeech'])by(id).textContent='';
 by('fqParts').querySelector('div').replaceChildren();by('fqHints').querySelector('ul').replaceChildren();
 warning.hidden=false;warning.textContent='Для расчёта загрузите спецификации из 1С.';
}
function fromNumbers(nums,selected){
 clear();isTest=false;source='Исходное КП';
 docs=nums.filter(n=>/^\d{1,11}$/.test(n)&&+n>0).sort((a,b)=>+b-+a).map(num=>({num,originalOnly:true,lines:[]}));
 docs.forEach((d,i)=>choose.add(new Option('№ '+cleanNum(d.num),String(i))));
 buildBoard();if(docs.length)pick(selected)
}
editor.addEventListener('toggle',()=>{
 if(editor.open&&root.open&&doc?.originalOnly&&!doc.lines.length&&!checks.has(doc)&&!req)verify.onclick()
});
function load(w,selected,onlyList=false){
 if(onlyList&&window.frOffice&&!anConfirmed){
   clear();isTest=false;source='Исходное КП';
   docs=w.specs.map(x=>({num:x.num,originalOnly:true,lines:[]})).sort((a,b)=>+b.num-+a.num);
   docs.forEach((d,i)=>choose.add(new Option('№ '+cleanNum(d.num),String(i))));
   buildBoard();return
 }
 clear();if(!w?.ok||!w.live||!Array.isArray(w.specs)||!['t','p','prod','work','r','main','production'].includes(w.db))return;
 isTest=w.db==='t';source=isTest?'Тестовая 1С':'Рабочая 1С';
 docs=w.specs.filter(d=>d&&/^\d+$/.test(String(d.num))&&Array.isArray(d.lines)).sort((a,b)=>Number(b.num)-Number(a.num));
 if(window.frOffice)docs=docs.map(d=>d.lines.length?d:{...d,originalOnly:true,emptyOfficeLines:true});
 docs.forEach((d,i)=>choose.add(new Option('№ '+cleanNum(d.num)+' · '+d.lines.length+' поз.',String(i))));
 buildBoard();if(onlyList)return;if(docs.length)pick(selected||docs[0].num);else warning.textContent='Нет доступных спецификаций.';
}
const speak=by('fqTalk'),Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
if(Speech){speak.hidden=false;speak.onclick=()=>{
 if(rec){rec.stop();return}
 try{
 const r=rec=new Speech();r.lang='ru-RU';r.continuous=false;
 r.onresult=e=>{if(rec!==r)return;search.value=e.results[0][0].transcript;filter()};
 r.onerror=e=>{
    if(rec!==r)return;
    if(['not-allowed','service-not-allowed','audio-capture'].includes(e?.error))micUnavailable(by('fqSpeech'));
    else by('fqSpeech').textContent='Речь не распознана. Введите запрос вручную.'
  };
 r.onend=()=>{if(rec===r)rec=null;speak.textContent='Диктовать'};
 by('fqSpeech').textContent='';speak.textContent='Стоп';r.start();
 }catch{rec=null;speak.textContent='Диктовать';micUnavailable(by('fqSpeech'))}
}}
verify.onclick=async()=>{
 if(!doc||req||!window.frReadDocument)return;
 if(lines.some(modified)&&!confirm('Заменить правки текущего КП суммами из 1С?'))return;
 const prev=doc,ac=req=new AbortController();verify.disabled=true;list.inert=true;by('fqShow').disabled=true;by('fqReset').disabled=true;
 msg.textContent='Загружаю строки из 1С…';
 try{
  const recent=offerRows.get(prev)?.read;
  const response=prev.originalOnly&&!prev.lines.length&&recent&&Date.now()-recent.at<60000?recent.response:await window.frReadDocument(prev,isTest,ac.signal);
  if(prev!==doc||req!==ac)return;
  const exact=response.lines.map(mapLine),total=summary(exact);
  if(!response.lines.length){checks.set(doc,{})}else{ /* 20.12 Артём: без сверок, берём строки из 1С как есть */
   doc.lines=response.lines;drafts.set(doc,exact);
   const row=offerRows.get(doc);
   if(row){row.mcMismatch=false;row.read={net:total.net,n:total.active.length,model:titleFor(exact),response,at:Date.now()};row.error=false}
   choose.options[choose.selectedIndex].textContent='№ '+cleanNum(doc.num)+' · '+exact.length+' поз.';
   checks.set(doc,{ok:true});
  }
 }catch{
  if(req===ac)checks.set(doc,{});
 }finally{if(req===ac){cancelRead();pick(doc.num);document.dispatchEvent(new Event('frQuoteTotals'))}}
};
function replace(c){
 const stop=t=>{alert(t);return false};
 if(req||!doc||cleanNum(doc.num)!==cleanNum(c.spec)||c.aq<c.sq||!Number.isFinite(c.P)||c.P<0||!c.stockId||!c.sk||!c.ak)return stop('Сначала откройте нужную спецификацию и проверьте наличие.');
 if(doc.originalOnly&&(!lines.length||!checks.has(doc)||checks.get(doc)?.mismatch))return stop('Откройте «Создать КП» и дождитесь сверки исходного документа.');
 const found=lines.filter(x=>x.on&&!x.canceled&&(doc.originalOnly?(norm(x.n)===norm(c.sn)&&x.p===c.sp&&x.d===c.sd):x.k===c.sk));
 if(found.length!==1||found[0].q!==c.sq||modified(found[0]))return stop('Для замены нужна одна исходная строка с неизменённым количеством и ценой.');
 if(lines.some(x=>x.on&&!x.canceled&&(x.k===c.ak||x.stockId===c.stockId||(c.aa&&x.a&&norm(x.a)===norm(c.aa))||norm(x.n)===norm(c.an))))return stop('Этот вариант уже есть в КП. Проверьте общее количество.');
 const x=found[0],base=sourceTotal(c);
 if(!base||base.count!==1)return stop('Сначала сверьте сумму исходной позиции с 1С.');
 const change=cents(x.q*c.P)-base.value;
 if(!confirm('Заменить «'+x.n+'» на «'+c.an+'» в черновике? '+(change>0?'Доплата ':change<0?'Экономия ':'Разница ')+money(Math.abs(change))+'. Проверьте совместимость перед согласованием.'))return false;
 lines[x.i]={...mapLine({k:c.ak,n:c.an,a:c.aa,sec:x.sec,q:x.q,p:c.P,d:0,unit:x.u},x.i),swapped:x,stockId:c.stockId};
 search.value='';draw();root.open=true;editor.open=true;return true
}
window.addEventListener('storage',e=>{if(e.key===null||e.key==='franmer-partner'||e.key==='fr_db')closeSearchPage()});
window.addEventListener('fr-db-change',closeSearchPage);
window.addEventListener('pagehide',()=>{searchPageClosed=true;clear()});
window.addEventListener('pageshow',e=>{if(e.persisted){closeSearchPage();location.reload()}});
function reviewContext(){
 if(!doc||by('fqForm').hidden)return null;
 const num=cleanNum(doc.num),row=offerRows.get(doc),s=summary(lines);
 const extra={};
 if(window.frOffice){
   const client=row?.mc;
   Object.assign(extra,{client:client?.label,date:client?.when,address:client?.address,model:modelTitles(lines).join(', '),
     pending:!!row?.mcCtrl,sourceAmount:client?.amount,sourceNet:client?.net,reading:!!req,issue:checks.get(doc)?.message,
     draft:lines.some(modified),stats:s,items:lines.map(x=>({...x,cost:amount(x)?.net,changed:modified(x)}))});
 }
 return {...extra,num,label:row?.mc?.label||'',total:lines.length&&s.ok?money(s.net):'',canPrint:!!lines.length&&!by('fqShow').disabled};
}
window.frQuote={release:2317,officeFind,endFind,openEditor,sourceTotal,load,fromNumbers,pick,clear,dirty,replace,reviewContext};
})();

/* Adapt the existing calculator in place. All original action and price bindings stay on their elements. */
(()=>{
'use strict';
if(typeof document==='undefined')return;
const stack=document.getElementById('stack');if(!stack)return;
const item=(tag,cls,value)=>{const a=document.createElement(tag);a.className=cls;if(value!=null)a.textContent=value;return a};
const num=n=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(n);
function imageFor(node,c,original){
 if(!c||typeof RT==='undefined'||!RT)return;
 let id=c.stockId;
 if(original){
  const pool=Object.keys(RT);
  let keys=c.sk?pool.filter(id=>Array.isArray(RT[id]?.ref)&&RT[id].ref.includes(c.sk)):[];
  if(keys.length===0&&c.sa)keys=pool.filter(id=>Array.isArray(RT[id]?.art)&&RT[id].art.some(a=>String(a)===String(c.sa)));
  if(keys.length!==1)return;
  id=keys[0]
 }
 if(!id||!Object.hasOwn(RT,id)||!/^[a-z0-9_-]{1,64}$/i.test(id))return;
 const img=item('img','wpGear');img.alt='';img.loading='lazy';img.decoding='async';
 img.onerror=()=>{img.remove();node.classList.remove('wpPic')};
 node.classList.add('wpPic');node.prepend(img);img.src='../img/'+id+'.jpg'
}
function prices(node,labels){
 for(const [i,pair] of [...node.querySelectorAll('.fw')].entries()){
   const label=item('span','wpUnit',labels[i]||'');pair.prepend(label)
 }
}
// Display the saved 1C line total, never reconstruct it from rounded unit prices.
function reconcile(){
 if(document.documentElement.classList.contains('ofc1b'))return; /* 20.12 Артём: «Не нужно никаких проверок» — в офисах без сверок с 1С */
 if(typeof cards==='undefined'||!Array.isArray(cards)||!window.frQuote?.sourceTotal)return;
 for(const tile of stack.querySelectorAll('.pf')){
  const group=cards.filter(c=>gk(c)===tile.dataset.g),card=group[0];if(!card)continue;
  const source=tile.querySelector('.cl.sp'),base=window.frQuote.sourceTotal(card);
  if(!source)continue;
  const value=source.querySelector('.w3'),label=value?.closest('.fw')?.querySelector('.wpUnit'),small=source.querySelector('.wpRowPrice');
  const unit=base?num(base.value/(100*base.q)):'—';
  if(value)value.textContent=unit;
  if(label)label.textContent=base?(base.q===1?'Цена в КП':'Средняя за ед.'):'Сверка с 1С';
  if(small)small.textContent=base?num(base.value/100)+' ₽'+(base.q!==1?' за '+num(base.q)+' шт.':''):'Сверить с 1С';
  if(!small){
   let line=source.querySelector('.wpNet');
   if(!line){line=item('span','wpUnit wpNet');source.querySelector('.ln')?.append(line)}
   line.textContent=base?(base.q===1?'':'В КП за '+num(base.q)+' шт. · '+num(base.value/100)+' ₽'):'Нет подтверждённой суммы строки 1С';
   line.hidden=!line.textContent
  }
  for(const box of tile.querySelectorAll('.cl.c')){
   const x=group.find(c=>c.id===box.dataset.id),line=box.querySelector('.wpLine4');
   if(!x||!line)continue;
   const proposal=box.querySelector('[data-a=toQuote]');
   if(proposal)proposal.disabled=!base||base.count!==1||x.aq<base.q;
   const partial=x.aq<x.sq;
   if(!base||partial||!Number.isFinite(x.P)){
    line.replaceChildren(item('span','',partial?'Частичная замена. Разница за весь объём не рассчитывается.':'Для сравнения нужна подтверждённая сумма из 1С.'));
    continue
   }
   const delta=Math.round(x.P*base.q*100)-base.value,up=delta>0;
   const heading=item('span','',(!delta?'Без изменения цены':up?'Доплата клиента':'Экономия клиента')+(base.q===1?'':' за '+num(base.q)+' шт.'));
   const span=item('span','v');
   function metric(value,units,percent){
    const e=item('input','fld'+(percent?' p':'')+(up?' mk':' grn'));e.readOnly=true;e.tabIndex=-1;
    e.value=(up?'+':'')+value;e.title=e.value+' '+units;e.setAttribute('aria-label',heading.textContent+', '+units);
    span.append(e,item('span','u',units))
   }
   if(up&&base.value>0)metric(pct(100*delta/base.value),'%',true);
   metric(num(Math.abs(delta)/100),'₽',false);line.replaceChildren(heading,span)
  }
 }
}
document.addEventListener('frQuoteTotals',reconcile);

function decorate(){
 if(typeof cards==='undefined'||!Array.isArray(cards))return;
 const OFC=document.documentElement.classList.contains('ofc1b'); /* 20.12 Артём: в офисах плашки по макету, без перестройки (фото, подписи, «Расчёт +», «Свернуть −») */
 if(!OFC){
 const hero=stack.querySelector('.tot');
 if(hero){
  const name=hero.querySelector('.tl');if(name)name.textContent='Ваш возможный бонус';
  const tx=hero.querySelector('.tx');
  tx?.append(item('span','wpLegend','Расчёт по ценам и остаткам сайта'));
  const pill=hero.querySelector('.pill');if(pill)hero.append(pill);
  hero.title='Показать все совпадения';
  const title=stack.querySelector('.wh .ttl');if(title)title.textContent='Варианты для проверки совместимости';
 }
 for(const tile of stack.querySelectorAll('.pf')){
   const group=typeof gk==='function'?cards.filter(c=>gk(c)===tile.dataset.g):[];
   const c=group[0],source=tile.querySelector('.cl.sp'),isShort=source?.classList.contains('c0');
   if(source){
    imageFor(source,c,true);
    if(isShort&&c){
     const n=group.length;
     const variants=item('span','wpVariants',n+' '+(n%10===1&&n%100!==11?'аналог':n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?'аналога':'аналогов'));
     const note=item('span','mcTotal','Сумма в КП');
     const foot=item('div','mcBottom');
     const panel=item('div','mcStockPanel');
     panel.append(note,source.querySelector('.ln'));
     foot.append(source.querySelector('.pmr'),variants);source.append(panel,foot);
     const fee=source.querySelector('.pmr');const small=fee?.querySelector('.pa');
     if(small?.firstChild?.nodeType===3)small.firstChild.nodeValue=small.textContent.includes('—')?'Бонус —':'Бонус до ';
     const single=source.querySelector('.w3')?.textContent?.trim();
     note.append(item('strong','wpRowPrice',single&&single!=='—'?single+' ₽':'Сверить с 1С'))
    }else if(!isShort)prices(source,['Количество','Скидка','За единицу'])
   }
   for(const alt of tile.querySelectorAll('.cl.av')){
    const x=group.find(c=>c.id===alt.dataset.id);imageFor(alt,x,false);
    const origin=String(x?.src||'');
    const originLabel=/^Розница из 1С/.test(origin)?'Розница 1С':/^Цена поставщика/.test(origin)?'Поставщик':origin?'Мониторинг':'Цена сайта';
    prices(alt,['Склад сайта',x&&x.P>x.R?'Наценка':'Скидка',originLabel+' за ед.']);
    const percent=alt.querySelector('.w2');
    if(percent&&x&&x.P>x.R)percent.textContent=percent.textContent.replace(/^[-−]/,'+');
    if(x&&Number.isFinite(x.r1)&&x.r1>0&&x.r1!==x.R){
     alt.querySelector('.ln')?.append(item('span','wpUnit','Розница 1С по выгрузке · '+num(x.r1)+' ₽'))
    }
    alt.setAttribute('aria-expanded',String(!!alt.parentElement.querySelector('.cl.c')));
    alt.querySelector('.bt')?.append(item('span','wpCalcHint',alt.getAttribute('aria-expanded')==='true'?'Свернуть':'Расчёт'));
   }
   for(const box of tile.querySelectorAll('.cl.c')){
    const x=group.find(c=>c.id===box.dataset.id);
    for(const [index,line] of [...box.querySelectorAll('.cr')].entries()){
     line.classList.add('wpLine'+index);
     if(index===1&&x?.mt)line.firstElementChild.textContent='Минимальная цена по правилу компании';
     if(index===0)line.firstElementChild.textContent='Цена клиенту за единицу';
     if(index===2)line.firstElementChild.textContent=x&&x.P>x.R?'Наценка за единицу':'Скидка за единицу';
     const label=line.firstElementChild.textContent.trim();
     for(const field of line.querySelectorAll('input')){
       field.setAttribute('aria-label',label+(field.classList.contains('p')?', %':', ₽'));
       if(field.hasAttribute('readonly'))field.title=field.value+' '+(field.classList.contains('p')?'%':'₽');
     }
    }
    const reset=box.querySelector('[data-a=reset]');if(reset)reset.setAttribute('aria-label','Вернуть розничную цену');
    if(x&&Number.isFinite(x.P)){
      const q=Math.min(x.sq,x.aq),amount=item('div','wpAmount',q<x.sq?'Цена частичной замены за '+num(q)+' шт.':'Для клиента за '+num(q)+' шт.');
      amount.append(item('strong','',num(x.P*q)+' ₽'));
      const bar=item('div','mcResult');
      const close=item('button','mcClose','Свернуть расчёт');
      close.type='button';
      close.addEventListener('click',e=>{
       e.stopPropagation();
       const av=box.closest('.blk')?.querySelector('.av[data-a="acalc"]');
       if(!av||av.dataset.id!==box.dataset.id)return;
       const key=tile.dataset.g,id=av.dataset.id;
       av.click();
       requestAnimationFrame(()=>{
        const row=[...stack.querySelectorAll('.pf')].find(t=>t.dataset.g===key);
        [...(row?.querySelectorAll('.av')||[])].find(a=>a.dataset.id===id)?.focus({preventScroll:false});
       });
      });
      bar.append(amount,close);
      box.insertBefore(bar,box.querySelector('[data-a=toQuote]'));
    }
   }
 }
 }
 reconcile();
 for(const node of stack.querySelectorAll('.tk,.tw,.sp[data-a],.av[data-a],.tot')){
   node.setAttribute('role','button');node.tabIndex=0;
   if(node.classList.contains('sp'))node.setAttribute('aria-expanded',String(node.dataset.a==='spec'));
   if(node.dataset.tip)node.setAttribute('aria-label',node.classList.contains('tk')?'Приоритет · '+node.dataset.tip:'Источник цены · '+node.innerText.trim())
 }
}
stack.addEventListener('keydown',e=>{
 if(e.key==='Escape'){const tip=document.getElementById('tip');if(tip)tip.style.display='none';stack.querySelectorAll('.tk.on,.tw.on').forEach(t=>t.classList.remove('on'));return}
 if(!['Enter',' '].includes(e.key)||!e.target.matches('[role=button]'))return;
 e.preventDefault();
 const node=e.target,key=node.closest('.pf')?.dataset.g,id=node.dataset.id;
 node.click();
 if(!node.isConnected){
  const tile=[...stack.querySelectorAll('.pf')].find(t=>t.dataset.g===key);
  const target=id?[...(tile?.querySelectorAll('.av')||[])].find(el=>el.dataset.id===id):tile?.querySelector('.sp');
  (target||stack.querySelector('.tot'))?.focus({preventScroll:true})
 }
});
new MutationObserver(decorate).observe(stack,{childList:true});
})();
