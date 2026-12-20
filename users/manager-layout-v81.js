(() => {
'use strict';
const by = id => document.getElementById(id);
const el = (tag, text, cls) => {
 const n = document.createElement(tag);
 if (text != null) n.textContent = text;
 if (cls) n.className = cls;
 return n;
};
const button = (text, fn) => {const n=el('button',text);n.type='button';n.onclick=fn;return n};
function start(){
 const work=by('frWork'),settings=by('wpProfile');
 if(!work||!settings||!by('fmOffers')||by('frManagerLaunch'))return;
 const paths=[
 ['current','Текущее КП','M5 3h10l4 4v14H5zM9 10h6M9 14h6M9 18h4'],
 ['quote','Создать КП','M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4M13 21h8'],
 ['stock','Аналоги','M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M8 4l9 5'],
 ['ask','Спросить 1С','M12 2q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10M19 2v5M16.5 4.5h5'],
 ['inbox','Сообщения','M3 4h18v13H9l-6 4zM7 9h10M7 13h6'],
 ['draw','Чертежи','M3 21V3l18 18H3zM7 17v-5l5 5zM14 4h7v7']
 ];
 const nav=el('nav');nav.id='frManagerLaunch';nav.setAttribute('aria-label','Разделы менеджера');
 const position=el('p',null,'frManagerAnnounce');position.setAttribute('role','status');position.hidden=true;
 const context=el('section',null,'frManagerContext');
 const meta=el('p',null,'frManagerMeta'),heading=el('h2','Текущее КП'),
 value=el('div',null,'frManagerValue'),amount=el('strong'),valueLabel=el('span','Сумма спецификации'),
 history=button('История КП',()=>choose('history',true)),print=button('Печать КП',()=>by('fqShow')?.click());
 print.className='frManagerPrint';value.append(valueLabel,amount,print);context.append(meta,heading,value,history);
 const ribbon=el('div',null,'frManagerRibbon');ribbon.hidden=true;
 const rbText=el('span'),rbSum=el('strong');ribbon.append(rbText,rbSum);
 work.before(nav,position,context,ribbon);work.classList.add('frManagerTabs');
 const buttons=new Map(),labels=new Map(paths.map(([id,label])=>[id,label]));
 const byTab={history:'fmOffers',quote:'frQuote',stock:'frStock',ask:'pmaiw',inbox:'pmasw',draw:'frDrawings'};
 let current='current';
 const shown=n=>Boolean(n&&!n.hidden&&!n.closest('[hidden]')&&(n.id!=='pmaiw'&&n.id!=='pmasw'||n.classList.contains('ok')));
 function contextRefresh(){
  const d=window.frQuote?.reviewContext?.()??null;
  const total=d?.total||'';
  meta.textContent=d?.num?'Спецификация № '+d.num:'';
  heading.textContent=d?.label|| (d?.num?'Текущее КП':'КП не открыто');
  value.hidden=!total;amount.textContent=total;
  print.hidden=!d?.canPrint;
  rbText.textContent=d?.num?(d.label?d.label+' · ':'')+'№ '+d.num:'';
  rbSum.textContent=total;
  ribbon.hidden=current==='current'||!d?.num;
 }
 function choose(k, focus=false, open=true){
  if(k!=='current'&&!Object.hasOwn(byTab,k))return;
  if(k==='ask'||k==='inbox'){
   const target=by(byTab[k]);
   if(!shown(target)){position.hidden=false;position.textContent='Этот раздел недоступен для текущего профиля.';return;}
  }
  position.hidden=true;position.textContent='';
  current=k;work.dataset.managerTab=k;context.hidden=k!=='current';
  for(const [id,n] of buttons)n.setAttribute('aria-pressed',String(id===(k==='history'?'current':k)));
  if(open&&k!=='current'){
   const target=by(byTab[k]);
   if(target?.tagName==='DETAILS')target.open=true;
   if((k==='ask'||k==='inbox')&&!target.classList.contains('opn'))(k==='ask'?by('pmaio'):target.querySelector('.ast'))?.click();
   if(focus){
    (target?.querySelector('summary, button, h2')||target)?.focus({preventScroll:true});
    nav.scrollIntoView({block:'nearest'});
   }
  }
  contextRefresh();
 }
 for(const [id,label,p] of paths){
  const n=button(null,()=>choose(id,true));
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  const path=document.createElementNS(svg.namespaceURI,'path');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  path.setAttribute('d',p);svg.append(path);n.append(svg,document.createTextNode(label));
  n.dataset.tab=id;n.setAttribute('aria-controls', id==='current'?'frManagerCurrent':byTab[id]);buttons.set(id,n);
 }
 context.id='frManagerCurrent';
 const ids=[...buttons.keys()];
 const actor=typeof anUser==='string'&&!window.__PMview?anUser:null;
 const key=actor?'fr-manager-launch:v1:'+actor:null;
 let order=[...ids];
 try{if(key){const stored=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(stored)){const valid=[...new Set(stored.filter(x=>buttons.has(x)))];order=[...valid,...ids.filter(x=>!valid.includes(x))]}}}catch{}
 const apply=()=>{for(const id of order)nav.append(buttons.get(id))};apply();
 function save(){try{if(key)localStorage.setItem(key,JSON.stringify(order))}catch{}}
 const dlg=el('dialog',null,'frOrderDialog'),dt=el('h2','Порядок разделов'),list=el('ol'),status=el('p',null,'frOrderStatus'),foot=el('div',null,'frOrderFoot');
 dt.id='frManagerOrderTitle';dt.tabIndex=-1;dlg.setAttribute('aria-labelledby',dt.id);status.setAttribute('role','status');
 const render=(keep,dir)=>{
  list.replaceChildren();
  order.forEach((id,i)=>{
   const li=el('li');li.append(el('span',labels.get(id)));
   for(const step of [-1,1]){
    const move=button(step===-1?'↑':'↓',()=>{
     const j=order.indexOf(id),k=j+step;
     if(k<0||k>=order.length)return;
     [order[j],order[k]]=[order[k],order[j]];apply();save();render(id,step);status.textContent=labels.get(id)+': позиция '+(k+1)+' из '+order.length;
    });
    move.disabled=i+step<0||i+step>=order.length;move.dataset.id=id;move.dataset.dir=String(step);
    move.setAttribute('aria-label',labels.get(id)+(step<0?': выше':': ниже'));li.append(move);
   }
   list.append(li);
  });
  if(keep)([...list.querySelectorAll('button:enabled')].find(b=>b.dataset.id===keep&&b.dataset.dir===String(dir))||[...list.querySelectorAll('button:enabled')].find(b=>b.dataset.id===keep)||done).focus();
 };
 const reset=button('Сбросить порядок',()=>{order=[...ids];apply();save();render();status.textContent='Исходный порядок восстановлен.'});
 const done=button('Готово',()=>dlg.close());foot.append(reset,done);dlg.append(dt,list,status,foot);
 const menu=document.querySelector('button[aria-controls="wpProfile"]');
 const orderBtn=button('Порядок разделов',()=>{if(!settings.hidden)menu?.click();render();status.textContent='';dlg.showModal();dt.focus()});
 orderBtn.setAttribute('aria-haspopup','dialog');settings.prepend(orderBtn);document.body.append(dlg);
 dlg.addEventListener('close',()=>menu?.focus({preventScroll:true}));
 document.addEventListener('frManagerOpenPanel',e=>{const k={fmOffers:'history',frQuote:'quote',wpEditor:'quote',frSpec:'history',frStock:'stock'}[e.detail];if(k&&k!==current)choose(k,false,false)});
 const watch=new MutationObserver(contextRefresh);
 for(const id of ['fqNumber','fqTotal','fmCards']){const target=by(id);if(target)watch.observe(target,{childList:true,subtree:true,characterData:true});}
 document.addEventListener('frQuoteTotals',contextRefresh);
 choose('current');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
else start();
})();
