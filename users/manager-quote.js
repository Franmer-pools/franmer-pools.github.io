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
  if(!r.ok||!/^\d{4,8}$/.test(v)||Number(v)<=2300)return;
  const btn=by('frRefresh');btn.hidden=false;btn.textContent='Обновить до версии '+v;
  btn.onclick=()=>{
   if(!window.frQuote?.dirty()||confirm('Загрузить новую версию? Правки КП в этой вкладке будут сброшены.')){window.frNavigating=true;location.replace('mgr.html?v='+v)}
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
  const m=detail.match(/^(.+?)\s*×\s*(.+?)(?:\s+Скидка\s+([\d.,]+)%)?$/i);
  if(!m)throw Error();
  return {name:normalize(row.querySelector('div')?.firstChild?.textContent),q:parseAmount(m[1]),p:m[2]==='цена не указана'?0:parseAmount(m[2]),d:parseAmount(m[3]||'0'),sum:parseAmount(row.querySelector('b')?.textContent)};
 });
 const fail={lines:[],total};
 const lines=[];
 for(const line of d.lines){
  if(line?.Отменено||line?.canceled||line?.cancelled){lines.push(line);continue}
  const i=left.findIndex(other=>other.name===normalize(line?.n)&&other.q===Number(line.q)&&other.p===Number(line.p)&&other.d===Number(line.d??0));
  if(i<0){if(line?.q===0){lines.push(line);continue}return fail}
  const [picked]=left.splice(i,1);
  if(!Number.isFinite(picked.sum))throw Error();
  lines.push({...line,Сумма:picked.sum});
 }
 if(left.length)return fail;
 return {lines,total};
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
})();
