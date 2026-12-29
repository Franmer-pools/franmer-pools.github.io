/* FRANMER 23.12, пределы ожидания 29.12: связь «Редактора чертежей» (mgr-sheet.html, закрытый фрейм) с кабинетом.
   Фрейм кода сотрудника не видит: он просит, эта страница спрашивает Google (чтение чертежа) и 1С (договор открытого КП, только чтение). */
(function(){
'use strict';
if(window.__frDraw)return;window.__frDraw=1;
const M=window.__PM,code=()=>(M&&M.PU&&M.PU.c)||'';
const frame=e=>{const f=document.querySelector('#frDrawings iframe');return f&&f.contentWindow===e.source?f:null};
let GT=null;
async function geo(){
 if(M?.PU?.o)return '';if(GT&&GT.e>Date.now()+60000)return GT.t;
 let net=0;const r=await window.__FRF('/geo',{headers:{'X-Code':code()},cache:'no-store',signal:AbortSignal.timeout?.(20000)}).then(r=>r.json()).catch(()=>{net=1;return null});
 if(r?.ok&&r.t){GT={t:r.t,e:+String(r.t).split('.')[1]*1000||0};return r.t}if(net)throw{geo:1};return ''}
async function gas(b){
 const c=new AbortController(),t=setTimeout(()=>c.abort(),120000);
 try{const g=await geo();const r=await fetch(M.GAS,{method:'POST',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({kind:'drw',k:code(),g},b))});return await r.json()}
 catch(x){return{ok:false,net:1,message:x?.geo?'Наш сервер сейчас не ответил, поэтому чтение не началось.':c.signal.aborted?'Чтение не ответило за две минуты.':'Нет связи. Проверьте интернет.'}}finally{clearTimeout(t)}}
async function oq(p){
 const r=await window.__FRF('/oq?p='+encodeURIComponent(p),{headers:{'X-Code':code()},cache:'no-store',signal:AbortSignal.timeout?.(45000)});
 const j=await r.json();if(!j.ok)throw Error(j.message||'');return j.rows||[]}
/* договор открытого КП: номер КП -> спецификация -> Catalog_ДоговорыКонтрагентов */
async function contract(){
 const kp=(document.getElementById('fqNumber')?.textContent||'').replace(/\D/g,'');
 if(!kp)return{ok:true,kp:''};
 try{
  const s=(await oq("Document_ЛФБ_СпецификацияНаБассейн?$filter=Number eq '"+kp.padStart(11,'0')+"'&$select=Ref_Key,Number,Контрагент_Key&$top=1"))[0];
  if(!s)return{ok:true,kp,list:[]};
  const L=await oq("Catalog_ДоговорыКонтрагентов?$filter=ЛФБ_СпецификацияНаБассейн_Key eq guid'"+s.Ref_Key+"' and DeletionMark eq false&$select=Description,НомерДоговора,ДатаДоговора,ЛФБ_ТипДоговора&$top=30");
  let who='';try{who=s['Контрагент_Key']?((await oq("Catalog_Контрагенты(guid'"+s['Контрагент_Key']+"')?$select=Description"))[0]||{}).Description||'':''}catch{}
  return{ok:true,kp,who,list:L.filter(x=>x['НомерДоговора']).map(x=>{const m=/№\s*(.+?)\s+от\s+(\d\d\.\d\d\.\d{4})/.exec(x.Description||''),d=String(x['ДатаДоговора']||'').slice(0,10).split('-').reverse().join('.');
   return{n:'№ '+(m?m[1]:String(x['НомерДоговора']).split('\\')[0])+' от '+(m?m[2]:d),t:x['ЛФБ_ТипДоговора']||'',d:x['ДатаДоговора']||''}}).sort((a,b)=>a.d<b.d?1:-1)}
 }catch{return{ok:false,kp}}}
addEventListener('message',async e=>{
 const f=frame(e),d=e.data;if(!f||!d)return;
 if(Number.isInteger(d.sheetHeight)&&d.sheetHeight>=2500&&d.sheetHeight<9000)f.style.height=d.sheetHeight+'px';
 if(d.frDraw!==1||!Number.isInteger(d.id))return;
 let r;
 if(d.a==='contract')r=await contract();
 else if(d.a==='read')r=await gas({a:'read',mt:d.mt,b64:d.b64,w:d.w,h:d.h,fast:d.fast?1:0}).then(x=>M.PU?.o&&!M.PU.cl&&x&&x.ok?Object.assign(x,{own:1}):x);   // цену и время видит только владелец
 else if(d.a==='words')r=await gas({a:'words',t:String(d.t||''),now:d.now});
 else return;
 if(document.contains(f))f.contentWindow.postMessage({frDraw:2,id:d.id,r},'*')});
})();
