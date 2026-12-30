/* FRANMER 30.12: комментарии сотрудников к экспериментальному КП. Лежат на нашем сервере (/rectr?kp=com), клиенты их не получают */
(function(){'use strict';
const $=i=>document.getElementById(i),el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e},MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const OF=new URLSearchParams(location.search).get('of');if(OF==='1')$('bk').href='/officeR/';if(OF==='2')$('bk').href='/officeSh/';let PU=null;try{PU=JSON.parse(localStorage.getItem('franmer-partner')||'null')}catch(e){}
const FR=(p,o)=>window.__FRF?window.__FRF(p,o):fetch('https://vm2612045462.vds.ru'+p,o);
async function api(d){const c=new AbortController(),t=setTimeout(()=>c.abort(),30000);try{return await(await FR('/rectr?kp=com',{method:d?'POST':'GET',headers:{'X-Code':PU.c,...(d?{'Content-Type':'text/plain'}:{})},body:d?JSON.stringify(d):undefined,cache:'no-store',signal:c.signal})).json()}catch(e){return{ok:false,message:'Нет связи. Текст на месте, нажмите ещё раз.'}}finally{clearTimeout(t)}}
const when=t=>{const [d,h]=String(t||'').split('T'),[,m,x]=d.split('-');return x?+x+' '+MON[m-1]+', '+(h||'').slice(0,5):''};
function show(j){if(!j.ok){$('er').textContent=j.message||'Не получилось. Повторите.';return 0}$('er').textContent='';
 $('l').replaceChildren(...j.rows.slice().reverse().map(r=>{const k=el('div',null,'k'),t=el('div',null,'t');t.append(el('b',r.w||'Сотрудник'),el('small',when(r.t)));k.append(t,el('p',r.x,'p'));
  if(r.my){const b=el('button','Удалить','x');b.type='button';b.onclick=async()=>{if(b.dataset.y!=='1'){b.dataset.y='1';b.textContent='Точно удалить?';return}b.disabled=true;if(!show(await api({del:r.id})))b.disabled=false};k.append(b)}return k}));return 1}
$('go').onclick=async()=>{const v=$('x').value.trim();if(!v)return $('x').focus();$('go').disabled=true;$('go').textContent='Отправляю…';if(show(await api({b:'all',bt:'',x:v})))$('x').value='';$('go').disabled=false;$('go').textContent='Отправить'};
if(!PU||!PU.c){$('l').append(el('div','Сначала войдите в кабинет.','m'));$('go').disabled=true}else api().then(show)})();
