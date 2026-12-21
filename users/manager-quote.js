/* Internal, authenticated render. Never put codes or customer information in links. */
(()=>{
'use strict';
const by=id=>document.getElementById(id);
let versionPending=false;
async function checkVersion(){
 if(versionPending||document.hidden)return;
 versionPending=true;
 try{
  const r=await fetch('manager-version.txt',{cache:'no-store',credentials:'omit'});
  const v=(await r.text()).trim();
  if(!r.ok||!/^\d{4,8}$/.test(v)||Number(v)<=Number(window.frQuote?.release||2303))return;
  const btn=by('frRefresh');btn.hidden=false;btn.textContent='Обновить до версии '+v;
  btn.onclick=()=>{
   if(!window.frQuote?.dirty()||confirm('Загрузить новую версию? Правки КП в этой вкладке будут сброшены.')){window.frNavigating=true;location.replace(window.frIso?location.pathname:'mgr.html?v='+v)}
  };
  by('frTools').prepend(btn)
 }catch{}finally{versionPending=false}
}
window.addEventListener('pageshow',checkVersion);
document.addEventListener('visibilitychange',checkVersion);
/* Compare only values on the existing, same-origin offer. It displays whole roubles. */
const normalize=s=>String(s??'').trim().toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ');
const parseAmount=s=>{const t=String(s).replace(/[\s₽]/g,'').replace(',','.');return /^\d+(?:\.\d+)?$/.test(t)?Number(t):NaN};
function compare(d,page){
 if(page.getElementById('num1')?.textContent.trim()!==String(+d.num))throw Error();
 const total=parseAmount(page.getElementById('grand')?.textContent);
 const positions=[...page.querySelectorAll('#blocks .pos')];
 if(!Number.isFinite(total)||!positions.length||positions.length>=500)throw Error();
 const left=positions.map(row=>{
  const detail=row.querySelector('small')?.textContent||'';
  const m=detail.match(/^(.+?)\s*×\s*(.+?)(?:\s+Скидка\s+(-?[\d.,]+)%)?$/i);
  if(!m)throw Error();
  const section=row.closest('details')?.querySelector(':scope > summary span')?.textContent||'';
  const n=row.querySelector('div')?.firstChild?.textContent.trim();
  return {n,section,name:normalize(n),q:parseAmount(m[1]),p:m[2]==='цена не указана'?0:parseAmount(m[2]),d:m[3]?.startsWith('-')?-parseAmount(m[3].slice(1)):parseAmount(m[3]||'0'),sum:parseAmount(row.querySelector('b')?.textContent)};
 });
 if(d.originalOnly){
  return {total,lines:left.map(row=>({n:row.n,q:row.q,p:row.p,d:row.d,Сумма:row.sum,sec:row.section}))}
 }
 const fail={lines:[],total};
 const lines=[];
 for(const line of d.lines){
  if(line?.Отменено||line?.canceled||line?.cancelled){lines.push(line);continue}
  const want=Number(line.d??0); /* 20.12: наценку страница КП клиенту не подписывает — там 0; цена на странице округлена до рубля (старые КП с копейками) */
  const i=left.findIndex(other=>other.name===normalize(line?.n)&&Math.abs(other.q-Number(line.q))<0.01&&Math.abs(other.p-Number(line.p))<=0.5&&(Math.abs(other.d-want)<0.1||(want<0&&other.d===0)));
  if(i<0){lines.push(line);continue} /* 20.12 Артём: без сверок — строку оставляем как есть */
  const [picked]=left.splice(i,1);
  if(!Number.isFinite(picked.sum))throw Error();
  lines.push({...line,Сумма:picked.sum});
 }
 /* 20.12: в виджете только оборудование, а в КП ещё чаша, монтаж и услуги. Сверяем только строки виджета:
    итог — сумма этих же строк в КП, иначе предупреждение было почти у каждого КП. */
 const part=lines.filter(x=>!(x?.Отменено||x?.canceled||x?.cancelled)&&Number.isFinite(x.Сумма)).reduce((a,x)=>a+x.Сумма,0);
 return {lines,total:Math.round(part*100)/100};
}
window.frReadDocument=(d,test,signal)=>new Promise((resolve,reject)=>{
 if(!/^\d{1,11}$/.test(d.num)||signal.aborted){reject(Error());return}
 const frame=document.createElement('iframe');
 frame.hidden=true;frame.tabIndex=-1;frame.title='Сверка с исходным КП';
 frame.referrerPolicy='no-referrer';
 let timer,observer;
 const done=v=>{clearTimeout(timer);observer?.disconnect();signal.removeEventListener('abort',abort);frame.remove();if(v)resolve(v);else reject(Error())};
 const abort=()=>done();
 timer=setTimeout(abort,60000);
 signal.addEventListener('abort',abort,{once:true});
 frame.onload=()=>{
  const read=()=>{
   try{
    const page=frame.contentDocument;
    if(!page?.getElementById('kp'))return abort();
    if(!page.getElementById('kp').hidden)return done(compare(d,page));
    if(/ошиб|не удалось|не найден|нужен вход/i.test(page.getElementById('kpmsg')?.textContent||''))abort();
   }catch{abort()}
  };
  if(!frame.contentDocument)return abort();
  observer=new MutationObserver(read);observer.observe(frame.contentDocument,{subtree:true,childList:true,attributes:true});read()
 };
 frame.src='kp/?n='+String(+d.num)+(test?'&db=t':'');
 document.body.append(frame);
});
/* Backwards compatible view for old lists without a database identifier.
   Import document numbers only. Item details come from the original offer. */
function connectOriginalList(){
 const state=by('status'),input=by('num'),release=by('frRelease')?.querySelector('span');
 if(!state||!input||!window.frQuote?.fromNumbers)return;
 if(release)release.textContent='Виджет менеджера · '+(window.frQuote.release||'обновляется');
 const originalPick=window.frChooseDocument;
 const label='База не подтверждена. КП недоступно';
 const replacement='Список без метки базы. Расчёт — только из исходного КП';
 let active=null;
 const legacy=()=>typeof SNAP!=='undefined'&&Array.isArray(SNAP)&&!anConfirmed&&!anTest&&!anClosed;
 function sync(){
  if(!legacy()){active=null;return}
  if(!state.textContent.startsWith(label))return;
  const nums=SNAP.map(item=>String(item.num));
  if(!nums.some(n=>+n===+input.value))return;
  state.textContent=state.textContent.replace(label,replacement);
  if(active===SNAP)return;
  active=SNAP;
  window.frQuote.fromNumbers(nums,input.value)
 }
 window.frChooseDocument=num=>{
  if(!legacy())return originalPick?.(num);
  if(active!==SNAP||!SNAP.some(d=>+d.num===+num))return;
  anClearCards();
  input.value=String(+num);
  state.textContent='Выбрано КП №'+Number(num)+'. Чтобы обновить аналоги, нажмите «Проверить».';
 };
 new MutationObserver(sync).observe(state,{childList:true});
 sync()
}
document.addEventListener('DOMContentLoaded',connectOriginalList,{once:true});
})();
