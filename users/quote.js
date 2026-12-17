/* FRANMER. Read-only 1C input. Drafts never leave this page. */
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
 if(![net,gross].every(Number.isSafeInteger)||net<0||(net>gross&&d>=0)||(net<gross&&d<0))return null;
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
const dirty=()=>[...drafts.values()].some(arr=>arr.some(modified));
const numberLabel=by('fqNumber'),choose=by('fqSelect'),list=by('fqRows'),search=by('fqSearch'),warning=by('fqWaiting');
/* Only the current employee's available list. No demo records or browser storage. */
const work=by('frWork'),board=el('details',null,'frBlock'),cards=el('div'),offerRows=new Map();
const counter=el('span','0','fmCount'),query=el('input'),more=el('button'),notice=el('p'),clearQuery=el('button','Сбросить'),openedOnly=el('button','Открытые');
let take=5,justOpened=false;
function setupBoard(){
 if(!work)return;
 // Use this release's stylesheet even if the entry page is in the browser cache.
 const style=document.querySelector('link[rel=stylesheet][href^="quote.css"]');
 if(style&&!getComputedStyle(document.documentElement).getPropertyValue('--fm2303')){
   const css=el('link');css.rel='stylesheet';css.href='quote.css?v=2303';document.head.append(css)
 }
 board.id='fmOffers';board.open=true;
 const top=work.closest('.frDesk').querySelector('.top'),brand=top.querySelector('strong');
 const logo=el('img');logo.src='kp/logo.png';logo.alt='FRANMER';logo.width=90;logo.height=41;
 logo.onerror=()=>{logo.remove();brand.textContent='FRANMER · Менеджер'};
 brand.textContent='Менеджер';top.prepend(logo);
 const ver=el('small','Виджет 2303','fmVer');brand.append(ver);
 const label=el('summary','КП по спецификациям');label.append(counter);
 const toolbar=el('div',null,'fmFind');query.type='search';query.id='fmQuery';query.placeholder='Номер КП';query.autocomplete='off';query.inputMode='numeric';query.setAttribute('aria-label','Найти КП по номеру');
 for(const b of [more,clearQuery,openedOnly])b.type='button';
 openedOnly.setAttribute('aria-pressed','false');openedOnly.title='КП, открытые в этой вкладке';
 clearQuery.hidden=true;toolbar.append(query,clearQuery,openedOnly);cards.id='fmCards';
 notice.setAttribute('role','status');notice.textContent='Получаю номера из 1С…';more.hidden=true;
 board.append(label,toolbar,notice,cards,more);work.insertBefore(board,work.firstChild);
 const stock=by('frStock');if(stock)stock.open=false;
 const jump=el('button','К списку КП','fmJump');jump.type='button';
 by('frTools').prepend(jump);jump.onclick=()=>{board.open=true;board.scrollIntoView({block:'start'});query.focus({preventScroll:true})};
 const positionBoard=()=>jump.hidden=work.firstElementChild===board;
 new MutationObserver(positionBoard).observe(work,{childList:true});positionBoard();
 const add=el('button','К списку КП','fmBack');add.type='button';
 add.onclick=()=>{board.open=true;board.scrollIntoView({block:'start'});query.focus({preventScroll:true})};
 by('fqForm').insertBefore(add,by('fqForm').firstChild);
 query.oninput=()=>{take=5;showAvailable()};
 clearQuery.onclick=()=>{query.value='';query.oninput();query.focus()};
 openedOnly.onclick=()=>{justOpened=!justOpened;openedOnly.setAttribute('aria-pressed',String(justOpened));take=5;showAvailable()};
 more.onclick=()=>{take+=5;showAvailable()};
}
function showAvailable(){
 if(!work)return;
 const q=query.value.replace(/[№\s]/g,'');clearQuery.hidden=!query.value;
 let count=0;
 for(const [d,row] of offerRows){
  const found=(!justOpened||row.seen)&&String(d.num).includes(q);
  row.card.hidden=!found||++count>take
 }
 counter.textContent=String(offerRows.size);
 const rest=count-Math.min(count,take);more.hidden=rest<1;more.textContent='Показать ещё '+Math.min(rest,5);
 notice.textContent=!offerRows.size?'Выберите спецификацию в разделе 1С.':!count?(justOpened?'Нет открытых КП по этому запросу. Снимите фильтр «Открытые».':'Совпадений нет. Проверьте номер КП.'):(justOpened?'Открытые в этой вкладке':'Доступные номера из 1С')+' · '+Math.min(count,take)+' из '+count;
}
function boardUpdate(d){
 const row=offerRows.get(d);if(!row)return;
 const draft=drafts.get(d),isDirty=draft?.some(modified),check=checks.get(d);
 const sums=draft?.length?summary(draft):null,valid=sums?.ok&&!check?.mismatch;
 const exact=valid&&check?.message?.includes('совпал')&&!isDirty&&!sums.est;
 const active=d===doc;row.card.classList.toggle('fmActive',active);
 const read=check?.mismatch||isDirty?null:row.read;
 row.total.textContent=valid&&(!sums.est||isDirty)?money(sums.net):read?money(read.net):'';
 row.caption.textContent=check?.mismatch?'Проверьте итог':isDirty?'Черновик':exact?'Сверено':read?'Исходное КП':active?'Выбрано':'';
 const n=valid?sums.active.length:read?.n;
 row.info.textContent=row.busy?'Сверяю с исходным КП…':row.error?'Сумма недоступна. Откройте расчёт для повторной сверки.':check?.mismatch?'Суммы не совпали. Откройте состав для проверки.':n?'Позиций в расчёте · '+n+(isDirty?' · Правки в этой вкладке':''):'Откройте состав для проверки позиций.';
 row.open.disabled=!!row.busy;
}
function boardReset(){
 for(const row of offerRows.values())row.ctrl?.abort();
 offerRows.clear();cards.replaceChildren();take=5;query.value='';justOpened=false;openedOnly.setAttribute('aria-pressed','false');showAvailable()
}
function buildBoard(){
 if(!work)return;
 boardReset();
 for(const d of docs){
  const id=cleanNum(d.num),card=el('details',null,'fmItem'),title=el('summary'),num=el('b','№ '+id),caption=el('span',null,'fmCaption'),total=el('strong'),info=el('span'),open=el('button','Открыть в редакторе'),inner=el('div');
  open.type='button';open.setAttribute('aria-label','Открыть в редакторе КП № '+id);
  title.append(num,caption,total);inner.append(info,open);card.append(title,inner);cards.append(card);
  const row={card,total,caption,info,open,seen:false};offerRows.set(d,row);
  open.onclick=()=>{
   if(!offerRows.has(d)||choose.disabled||req||!docs.includes(d)){info.textContent='Дождитесь окончания сверки.';return}
   row.seen=true;
   if(d!==doc){choose.selectedIndex=docs.indexOf(d);choose.dispatchEvent(new Event('change'))}
   root.open=true;root.scrollIntoView({block:'start'});root.querySelector('summary').focus({preventScroll:true});
  };
  card.ontoggle=async()=>{
   if(!card.open||!offerRows.has(d))return;
   row.seen=true;showAvailable();boardUpdate(d);
   if(row.read||row.busy||checks.get(d)?.mismatch||drafts.get(d)?.some(modified)||!window.frReadDocument||choose.disabled||req||row.total.textContent)return;
   row.ctrl=new AbortController();row.busy=true;row.error=false;boardUpdate(d);
   try{
    const response=await window.frReadDocument(d,isTest,row.ctrl.signal);
    if(!offerRows.has(d)||row.ctrl.signal.aborted)return;
    const s=summary(response.lines.map(mapLine));
    if(!s.ok||s.est||s.net!==cents(response.total))throw Error();
    row.read={net:s.net,n:s.active.length};
   }catch{row.error=true}
   finally{row.busy=false;boardUpdate(d)}
  };
  boardUpdate(d);
 }
 showAvailable()
}
setupBoard();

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
  if(checks.get(doc)?.message?.includes('совпал')||isDraft)offerRows.get(doc).seen=true;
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
 const old=doc;choose.selectedIndex=i;doc=docs[i];boardUpdate(old);numberLabel.textContent='№ '+id;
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
 if(root.open&&needsSource&&!checks.has(doc))verify.onclick();
}
choose.onchange=()=>{if(docs[choose.selectedIndex]){pick(docs[choose.selectedIndex].num);if(by('dbSpec')){by('dbSpec').selectedIndex=choose.selectedIndex;by('dbSpec').dispatchEvent(new Event('change'))}else window.frChooseDocument?.(doc.num)}};
by('fqReset').onclick=()=>{if(doc&&confirm('Вернуть состав и цены из 1С для № '+cleanNum(doc.num)+'? Правки этого КП будут потеряны.')){drafts.delete(doc);pick(doc.num)}};
window.addEventListener('beforeunload',event=>{
 if(dirty()&&!window.frNavigating){event.preventDefault();event.returnValue=''}
});
function clear(){
 cancelRead();boardReset();checks.clear();msg.textContent='';original.removeAttribute('href');original.hidden=true; closePreview();if(rec){rec.abort();rec=null}drafts.clear();docs=[];doc=null;lines=[];source='';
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
root.addEventListener('toggle',()=>{
 if(root.open&&doc?.originalOnly&&!doc.lines.length&&!checks.has(doc)&&!req)verify.onclick()
});
function load(w){
 clear();if(!w?.ok||!w.live||!Array.isArray(w.specs)||!['t','p','prod','work','r','main','production'].includes(w.db))return;
 isTest=w.db==='t';source=isTest?'Тестовая 1С':'Рабочая 1С';
 docs=w.specs.filter(d=>d&&/^\d+$/.test(String(d.num))&&Array.isArray(d.lines)).sort((a,b)=>Number(b.num)-Number(a.num));
 docs.forEach((d,i)=>choose.add(new Option('№ '+cleanNum(d.num)+' · '+d.lines.length+' поз.',String(i))));
 buildBoard();if(docs.length)pick(docs[0].num);else warning.textContent='Нет доступных спецификаций.';
}
const speak=by('fqTalk'),Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
if(Speech){speak.hidden=false;speak.onclick=()=>{
 if(rec){rec.stop();return}
 try{
 const r=rec=new Speech();r.lang='ru-RU';r.continuous=false;
 r.onresult=e=>{if(rec!==r)return;search.value=e.results[0][0].transcript;filter()};
 r.onerror=()=>{if(rec===r)by('fqSpeech').textContent='Речь не распознана. Введите запрос вручную.'};
 r.onend=()=>{if(rec===r)rec=null;speak.textContent='Диктовать'};
 by('fqSpeech').textContent='';speak.textContent='Стоп';r.start();
 }catch{rec=null;speak.textContent='Диктовать';by('fqSpeech').textContent='Микрофон недоступен. Введите запрос вручную.'}
}}
verify.onclick=async()=>{
 if(!doc||req||!window.frReadDocument)return;
 if(lines.some(modified)&&!confirm('Заменить правки текущего КП суммами исходного КП в целых рублях после успешной сверки?'))return;
 const prev=doc,ac=req=new AbortController();verify.disabled=true;list.inert=true;by('fqShow').disabled=true;by('fqReset').disabled=true;
 msg.textContent='Сверяю с исходным КП…';
 try{
  const response=await window.frReadDocument(prev,isTest,ac.signal);
  if(prev!==doc||req!==ac)return;
  const exact=response.lines.map(mapLine),total=summary(exact);
  if(!total.ok||total.est||total.net!==cents(response.total)){
   checks.set(doc,{mismatch:true,message:'Не совпали строки или итог исходного КП. Проверьте состав и округление до печати.'});
  }else{
   doc.lines=response.lines;drafts.set(doc,exact);
   choose.options[choose.selectedIndex].textContent='№ '+cleanNum(doc.num)+' · '+exact.length+' поз.';
   checks.set(doc,{message:doc.originalOnly?'Итог по строкам совпал с исходным КП · '+money(total.net)+'. Суммы в целых рублях.':'Строки и итог совпали с исходным КП в целых рублях · '+money(total.net)+'. Отменено строк — '+exact.filter(x=>x.canceled).length+'.'});
  }
 }catch{
  if(req===ac)checks.set(doc,{mismatch:checks.get(doc)?.mismatch,message:'Сверка недоступна. Состав не изменён. Проверьте исходное КП.'});
 }finally{if(req===ac){cancelRead();pick(doc.num)}}
};
function replace(c){
 const stop=t=>{alert(t);return false};
 if(req||!doc||cleanNum(doc.num)!==cleanNum(c.spec)||c.aq<c.sq||!Number.isFinite(c.P)||c.P<0||!c.stockId||!c.sk||!c.ak)return stop('Сначала откройте нужную спецификацию и проверьте наличие.');
 if(doc.originalOnly&&(!lines.length||!checks.has(doc)||checks.get(doc)?.mismatch))return stop('Откройте «Создать КП» и дождитесь сверки исходного документа.');
 const found=lines.filter(x=>x.on&&!x.canceled&&(doc.originalOnly?(norm(x.n)===norm(c.sn)&&x.p===c.sp&&x.d===c.sd):x.k===c.sk));
 if(found.length!==1||found[0].q!==c.sq||modified(found[0]))return stop('Для замены нужна одна исходная строка с неизменённым количеством и ценой.');
 if(lines.some(x=>x.k===c.ak||x.stockId===c.stockId||norm(x.n)===norm(c.an)))return stop('Этот вариант уже есть в КП. Проверьте общее количество.');
 const x=found[0],change=cents(x.q*c.P)-(amount(x)?.net??0);
 if(!confirm('Заменить «'+x.n+'» на «'+c.an+'» в черновике? '+(change>0?'Доплата ':change<0?'Экономия ':'Разница ')+money(Math.abs(change))+'. Проверьте совместимость перед согласованием.'))return false;
 lines[x.i]={...mapLine({k:c.ak,n:c.an,a:c.aa,sec:x.sec,q:x.q,p:c.P,d:0,unit:x.u},x.i),swapped:x,stockId:c.stockId};
 search.value='';draw();return true
}
window.addEventListener('pagehide',()=>{clear()});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
window.frQuote={release:2303,load,fromNumbers,pick,clear,dirty,replace};
})();
