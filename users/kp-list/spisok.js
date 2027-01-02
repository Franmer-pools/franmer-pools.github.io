/* FRANMER 30.12: список КП менеджера. Отсюда: посмотреть глазами клиента, сделать ссылку для клиента. Данные /rectr?kp=list, 1С только читаем */
(function(){'use strict';
const $=i=>document.getElementById(i),el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;if(t==='button')e.type='button';return e},add=(p,...k)=>{p.append(...k.filter(Boolean));return p};
const Q=new URLSearchParams(location.search),OF=/^[12]$/.test(Q.get('of')||'')?Q.get('of'):'';let PU=null;try{PU=JSON.parse(localStorage.getItem('franmer-partner')||'null')}catch(e){}
const MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],rub=v=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(Math.round(v))+' ₽';
if(OF)$('bk').href=OF==='1'?'/officeR/':'/officeSh/';
const FR=(p,o)=>window.__FRF?window.__FRF(p,o):fetch('https://vm2612045462.vds.ru'+p,o);
async function api(p,d){const c=new AbortController(),t=setTimeout(()=>c.abort(),70000);try{return await(await FR('/rectr?'+p,{method:d?'POST':'GET',headers:{'X-Code':PU.c,...(d?{'Content-Type':'text/plain'}:{})},body:d?JSON.stringify(d):undefined,cache:'no-store',signal:c.signal})).json()}catch(e){return{ok:false,message:'Нет связи с сервером. Проверьте интернет и повторите.'}}finally{clearTimeout(t)}}
const btn=(t,f,c)=>{const b=el('button',t,'b '+(c||''));b.onclick=f;return b};
const msg=(t,f)=>$('l').replaceChildren(add(el('div',null,'m'),el('div',t),f?btn('Повторить',f,'y'):null));
const url=t=>location.origin+'/kp/?t='+t;
function card(r){const k=el('div',null,'k'),[Y,M,D]=r.dt.split('-'),z=el('div');z.style.marginBottom='8px';
 const ready=(note)=>{const u=url(r.t),R=el('div',null,'r'),cp=btn('Скопировать ссылку',async()=>{try{await navigator.clipboard.writeText(u);cp.textContent='Скопировано'}catch(e){const s=getSelection(),g=document.createRange();g.selectNodeContents(ln);s.removeAllRanges();s.addRange(g);cp.textContent='Ссылка выделена, скопируйте'}setTimeout(()=>cp.textContent='Скопировать ссылку',2500)},'y'),ln=el('span',u);
  const of=btn('Закрыть ссылку',async()=>{if(of.dataset.y!=='1'){of.dataset.y='1';of.textContent='Точно закрыть? Клиент не откроет КП';return}of.disabled=true;const j=await api('kp=link',{n:r.n,on:0});if(j.ok){r.t='';none()}else{of.disabled=false;of.textContent=j.message||'Не получилось. Повторите'}},'x');
  add(R,el('b',note||'Ссылка для клиента готова'),ln,add(el('div',null,'a'),cp,navigator.share?btn('Отправить',()=>navigator.share({title:'Коммерческое предложение № '+r.n,url:u}).catch(()=>{})):null,of));z.replaceChildren(R)};
 const none=()=>{const er=el('p');er.hidden=true;const mk=btn('Сделать ссылку для клиента',async()=>{mk.disabled=true;mk.textContent='Делаю ссылку…';const j=await api('kp=link',{n:r.n,on:1});if(j.ok&&j.t){r.t=j.t;ready()}else{mk.disabled=false;mk.textContent='Сделать ссылку для клиента';er.textContent=j.message||'Не получилось. Повторите.';er.hidden=false}},'y');z.replaceChildren(add(el('div',null,'a'),mk),er)};
 const see=el('a','Посмотреть, как увидит клиент','b');see.href='/users/kp/?n='+r.n+(Q.get('im')==='1'?'&im=1':'');see.target='_blank';see.rel='noopener';
 const pv=el('a','Как клиент смотрел: '+r.z,'b');pv.href='povtor.html?n='+r.n+(OF?'&of='+OF:'');
 r.t?ready():none();return add(k,add(el('div',null,'t'),el('b',r.cl||'Клиент не указан'),el('strong',rub(r.s))),el('p','КП № '+r.n+' от '+ +D+' '+MON[M-1]+' '+Y+(r.mg?' · '+r.mg:'')),z,add(el('div',null,'a'),see,r.z?pv:null))}
let no=0;async function load(q){const my=++no;msg('Загружаю КП из 1С…');const j=await api('kp=list'+(q?'&q='+q:'')+(OF?'&of='+OF:''));if(my!==no)return;
 if(!j||!j.ok)return msg(j&&j.message||'КП сейчас не загрузились.',()=>load(q));if(!j.rows.length)return msg(q?'КП № '+q+' в вашем офисе не нашлось. Проверьте номер.':'КП пока нет.');
 $('l').replaceChildren(...j.rows.map(card));}
$('f').onsubmit=e=>{e.preventDefault();load($('q').value.replace(/\D/g,''))};
if(!PU||!PU.c)msg('Сначала войдите в кабинет.');else load('')
})();
