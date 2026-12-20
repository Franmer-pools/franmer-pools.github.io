/* 20.12 Артём «клиента Вайно так и не нашел»: офис получает только 30 последних КП. Здесь поиск по фамилии и номеру
   прямо в 1С по всем КП (через /oq), найденное старое КП добавляется к списку офиса и открывается как обычное. */
(()=>{
 {const st=document.createElement('style');st.textContent='#officeState.ofWait{display:flex;align-items:center;gap:8px}#officeState.ofWait::before{content:\'\';flex:none;width:18px;height:18px;background:url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23334cdb\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><path d=\'M6 2h12M6 22h12\'/><path d=\'M7 2c0 5 10 6 10 10S7 17 7 22\'/><path d=\'M17 2c0 5-10 6-10 10s10 5 10 10\'/><path d=\'M9 19h6\' stroke-width=\'3\'/></svg>") center/contain no-repeat;animation:ofHour 1.6s ease-in-out infinite}@keyframes ofHour{0%,40%{transform:rotate(0)}60%,100%{transform:rotate(180deg)}}@media (prefers-reduced-motion:reduce){#officeState.ofWait::before{animation-duration:4s}}';document.head.append(st)}
 const SEC=['Рециркуляция','ПодогревВоды','Обеззараживание','Электрооборудование','Аксессуары'];
 const OFN={1:'Р',2:'Ш'};
 const store=window.frOld=window.frOld||[];
 const clean=n=>String(n??'').trim().replace(/^0+(?=\d)/,'');
 const esc=s=>String(s).replace(/'/g,"''");
 const pad=n=>String(+n).padStart(11,'0');
 async function q(path,signal){
  const d=await anFetch('/oq?p='+encodeURIComponent(path),20000,signal||new AbortController().signal,{headers:{'X-Code':anActor.c}});
  if(![1,true].includes(d?.ok)||!Array.isArray(d.rows)||d.denied)throw Error(d?.message||'Нет ответа 1С');
  return d.rows
 }
 async function names(ent,keys,signal,fields='Ref_Key,Description'){
  const out={},ks=[...new Set(keys.filter(k=>/^[0-9a-f-]{36}$/.test(k||'')&&!/^0{8}-/.test(k)))];
  for(let i=0;i<ks.length;i+=15){
   const part=ks.slice(i,i+15).map(k=>"Ref_Key eq guid'"+k+"'").join(' or ');
   for(const r of await q(ent+'?$filter='+part+'&$select='+fields+'&$top=50',signal))out[r.Ref_Key]=r
  }
  return out
 }
 async function heads(filter,signal){
  const rows=await q("Document_ЛФБ_СпецификацияНаБассейн?$filter=("+filter+") and DeletionMark eq false&$select=Ref_Key,Number,Date,Контрагент_Key,Ответственный_Key,СтруктурнаяЕдиницаПродажи_Key&$orderby=Date desc&$top=40",signal);
  const [cl,of,mg]=await Promise.all([
   names('Catalog_Контрагенты',rows.map(r=>r.Контрагент_Key),signal),
   names('Catalog_СтруктурныеЕдиницы',rows.map(r=>r.СтруктурнаяЕдиницаПродажи_Key),signal),
   names('Catalog_Сотрудники',rows.map(r=>r.Ответственный_Key),signal)]);
  return rows.map(r=>{
   const off=of[r.СтруктурнаяЕдиницаПродажи_Key]?.Description||'';
   return {ref:r.Ref_Key,num:clean(r.Number),date:String(r.Date||'').slice(0,10),client:cl[r.Контрагент_Key]?.Description||'',
    off,office:matchOffice(off),offName:OFN[matchOffice(off)]||off||'без офиса',mgr:mg[r.Ответственный_Key]?.Description||''}
  })
 }
 async function find(term,signal){
  const t=String(term||'').trim().replace(/\s+/g,' ').slice(0,60);
  if(t.length<2)return [];
  const cs=await q("Catalog_Контрагенты?$filter=substringof('"+esc(t)+"',Description) and DeletionMark eq false&$select=Ref_Key&$top=30",signal);
  if(!cs.length)return [];
  const out=[];
  for(let i=0;i<cs.length;i+=15)
   out.push(...await heads(cs.slice(i,i+15).map(c=>"Контрагент_Key eq guid'"+c.Ref_Key+"'").join(' or '),signal));
  return out
 }
 async function byNumber(n,signal){return (await heads("Number eq '"+pad(n)+"'",signal))[0]||null}
 /* скидку берём из суммы строки: слово «наценка» в запросе 1С закрыто не владельцу */
 const disc=r=>{const g=(+r.Цена||0)*(+r.Количество||0);return g>0?Math.round((1-(+r.Сумма||0)/g)*10000)/100:0};
 async function load(h,signal){
  if(store.some(s=>clean(s.num)===h.num))return true;
  const sec='('+SEC.map(s=>"Раздел eq '"+s+"'").join(' or ')+') and Отменено eq false and Цена gt 0';
  const rows=await q("Document_ЛФБ_СпецификацияНаБассейн_Запасы?$filter=Ref_Key eq guid'"+h.ref+"' and "+sec+"&$select=LineNumber,Раздел,Номенклатура,Цена,Сумма,Количество&$top=1000",signal);
  if(!rows.length)return false;
  rows.sort((a,b)=>(+a.LineNumber||0)-(+b.LineNumber||0));
  const nm=await names('Catalog_Номенклатура',rows.map(r=>r.Номенклатура),signal,'Ref_Key,Description,Артикул');
  store.push({num:h.num,date:h.date,mgr:h.mgr,off:h.off,lines:rows.map(r=>({sec:r.Раздел,k:r.Номенклатура,
   n:(nm[r.Номенклатура]?.Description||'').trim(),a:(nm[r.Номенклатура]?.Артикул||'').trim(),q:r.Количество,p:r.Цена,d:disc(r)}))});
  return true
 }
 window.frOldSearch={find,byNumber,load}
 /* 20.12 Артём «Смотри в продаже тогда, а не в КП»: аналоги подбираем к тому, что клиенту реально продано
    (проведённые расходные накладные по клиенту этого КП, только товары, без услуг) */
 const soldCache=new Map();
 async function sold(num,signal){
  const n=pad(clean(num));if(soldCache.has(n))return soldCache.get(n);
  const sp=(await q("Document_ЛФБ_СпецификацияНаБассейн?$filter=Number eq '"+n+"'&$select=Контрагент_Key&$top=1",signal))[0];
  const ck=sp?.Контрагент_Key;if(!ck||/^0{8}-/.test(ck))return [];
  const docs=await q("Document_РасходнаяНакладная?$filter=Контрагент_Key eq guid'"+ck+"' and Posted eq true and DeletionMark eq false&$select=Ref_Key&$top=500",signal);
  const agg=new Map();
  for(let i=0;i<docs.length;i+=15){
   const part=docs.slice(i,i+15).map(d=>"Ref_Key eq guid'"+d.Ref_Key+"'").join(' or ');
   for(const r of await q("Document_РасходнаяНакладная_Запасы?$filter=("+part+") and ТипНоменклатурыЗапас eq true&$select=Номенклатура_Key,Количество,Цена,Сумма&$top=2000",signal)){
    const k=r.Номенклатура_Key;if(!k||/^0{8}-/.test(k)||!(+r.Количество>0))continue;
    const o=agg.get(k)||{q:0,g:0,s:0};o.q+=+r.Количество;o.g+=(+r.Цена||0)*(+r.Количество);o.s+=+r.Сумма||0;agg.set(k,o)
   }
  }
  const nm=await names('Catalog_Номенклатура',[...agg.keys()],signal,'Ref_Key,Description,Артикул');
  const out=[...agg].map(([k,o])=>({sec:'Продано клиенту',k,n:(nm[k]?.Description||'').trim(),a:(nm[k]?.Артикул||'').trim(),q:o.q,
   p:o.q?Math.round(o.g/o.q*100)/100:0,d:o.g>0?Math.max(0,Math.min(100,Math.round((1-o.s/o.g)*10000)/100)):0})).filter(l=>l.n);
  soldCache.set(n,out);return out
 }
 window.frSoldLines=sold;
 /* 20.12 Артём «Аналоги… ничего не работает»: что происходит с подбором, пишем прямо в блоке «Аналоги со склада» */
 const stockNote=()=>{const box=document.getElementById('frStock'),st=document.getElementById('status'),stack=document.getElementById('stack');if(!window.frOffice||!box||!st||!stack)return;
  let n=document.getElementById('ofStockNote');if(!n){n=document.createElement('p');n.id='ofStockNote';n.className='frExplain';stack.before(n)}
  const t=(st.textContent||'').trim(),num=(document.getElementById('num')?.value||'').trim();box.querySelectorAll(':scope>p.frExplain:not(#ofStockNote)').forEach(x=>x.hidden=true); /* 20.12: заглушку «Сверьте совместимость…» убрать */
  n.textContent=stack.children.length?'':(!num||!t||/^Загружаю/.test(t)?'Сначала откройте КП в «Текущее КП», тогда здесь появятся аналоги.':/нет вариантов/.test(t)?'Аналогов на складе нет':/Проверяю|Получаю|Смотрю/.test(t)?'Подбираю аналоги…':/Не удалось|Нет реестра|не подтверждены/.test(t)?'Не удалось загрузить склад. Откройте КП ещё раз.':'')}; /* 20.12: без служебной строки, одна простая фраза */
 /* 20.12 Артём: «Спросить 1С» не открывалось — в офисах блок окна переименован в pmadmai, а показ вкладки знал только frInbox */
 {const st=document.createElement('style');st.textContent='html.wp15 body .frDesk #frWork.frManagerTabs:is([data-manager-tab=ask],[data-manager-tab=inbox])>#pmadmai:not([hidden]){display:block!important}html.wp15 body .frDesk #frWork.frManagerTabs[data-manager-tab=ask] #pmadmai #pmasw,html.wp15 body .frDesk #frWork.frManagerTabs[data-manager-tab=inbox] #pmadmai #pmaiw{display:none!important}';document.head.append(st)}
 const hook=()=>{const st=document.getElementById('status'),stack=document.getElementById('stack');if(!st||!stack)return;const o=new MutationObserver(stockNote);o.observe(st,{childList:true,characterData:true,subtree:true});o.observe(stack,{childList:true});document.getElementById('num')?.addEventListener('input',stockNote);setInterval(stockNote,1500);stockNote()};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else hook();
 /* 20.12 Артём: мелким текстом, в каком офисе он сейчас */
 const mark=()=>{const r=document.getElementById('frRelease'),n=OFN[window.frOffice];if(!r||!n||r.querySelector('.ofHere'))return;
  const t=document.createElement('span');t.className='ofHere';t.textContent='Офис '+n;const v=r.querySelector('span');if(v){v.hidden=true;v.after(t)}else r.prepend(t)}; /* 20.12 Артём: номер версии «2316» не нужен */
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mark);else mark();
})();
