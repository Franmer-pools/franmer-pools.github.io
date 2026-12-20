/* 20.12 Артём «клиента Вайно так и не нашел»: офис получает только 30 последних КП. Здесь поиск по фамилии и номеру
   прямо в 1С по всем КП (через /oq), найденное старое КП добавляется к списку офиса и открывается как обычное. */
(()=>{
 const SEC=['Рециркуляция','ПодогревВоды','Обеззараживание','Электрооборудование','Аксессуары'];
 const OFN={1:'Р',2:'Ш'};
 const store=window.frOld=window.frOld||[];
 const clean=n=>String(n??'').trim().replace(/^0+(?=\d)/,'');
 const esc=s=>String(s).replace(/'/g,"''");
 const pad=n=>String(+n).padStart(11,'0');
 async function q(path,signal){
  const d=await anFetch('/oq?p='+encodeURIComponent(path),20000,signal,{headers:{'X-Code':anActor.c}});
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
 async function load(h,signal){
  if(store.some(s=>clean(s.num)===h.num))return true;
  const sec='('+SEC.map(s=>"Раздел eq '"+s+"'").join(' or ')+') and Отменено eq false and Цена gt 0';
  const rows=await q("Document_ЛФБ_СпецификацияНаБассейн_Запасы?$filter=Ref_Key eq guid'"+h.ref+"' and "+sec+"&$select=LineNumber,Раздел,Номенклатура,Цена,ПроцентСкидкиНаценки,Количество&$top=1000",signal);
  if(!rows.length)return false;
  rows.sort((a,b)=>(+a.LineNumber||0)-(+b.LineNumber||0));
  const nm=await names('Catalog_Номенклатура',rows.map(r=>r.Номенклатура),signal,'Ref_Key,Description,Артикул');
  store.push({num:h.num,date:h.date,mgr:h.mgr,off:h.off,lines:rows.map(r=>({sec:r.Раздел,k:r.Номенклатура,
   n:(nm[r.Номенклатура]?.Description||'').trim(),a:(nm[r.Номенклатура]?.Артикул||'').trim(),q:r.Количество,p:r.Цена,d:r.ПроцентСкидкиНаценки}))});
  return true
 }
 window.frOldSearch={find,byNumber,load}
})();
