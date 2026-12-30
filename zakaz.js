/* Экран заказа после оплаты (30.12). Артём: «я вот просто оплатил, я даже не знаю. Номер заказа. Ничего нету».
   Адрес страницы zakaz.html#КОД: код случайный, его знает только покупатель, поэтому страницу можно обновить, открыть в другом окне и на другом телефоне.
   Верим только серверу: /stock?pay=status. Пока на нём нет подробностей заказа (блок ZK_V), товары берём из того, что корзина запомнила на этом телефоне */
(()=>{
const box=document.getElementById('zk'),HOST='https:/'+'/vm2612045462.vds.ru',K='fr-zak',
 LS=()=>{try{const a=JSON.parse(localStorage.getItem(K)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}},
 put=(t,o)=>{try{const a=LS(),i=a.findIndex(x=>x.t===t);if(i<0)a.unshift({t,...o});else Object.assign(a[i],o);localStorage.setItem(K,JSON.stringify(a.slice(0,10)))}catch(e){}},
 E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),rub=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽',
 PIC={ok:'<circle cx="48" cy="48" r="48" fill="#2f8a3e"/><path d="M27 50l14 14 28-31" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>',no:'<circle cx="48" cy="48" r="48" fill="#e3262f"/><path d="M33 33l30 30M63 33L33 63" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>',wait:'<circle cx="48" cy="48" r="48" fill="#2670d6"/><path d="M48 26v24l15 10" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'},
 svg=k=>'<svg viewBox="0 0 96 96" aria-hidden="true">'+PIC[k]+'</svg>',top=(k,h,x)=>'<div class="zkc zkt">'+svg(k)+'<h1>'+h+'</h1>'+(x||'')+'</div>',
 now=()=>window.__NOW||Date.now(),shut=()=>new Date(now()+108e5).toISOString().slice(0,10)<'2027-01-11',   /* склад закрыт до 11 января, как в корзине */
 MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],when=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)T(\d\d:\d\d)/.exec(s||'');return m?+m[3]+' '+MON[m[2]-1]+' '+m[1]+', '+m[4]:''},
 pic=s=>{s=String(s||'');return /^(https:\/\/[^"<>]+|[\w./-]+)$/.test(s)&&!/^\/\//.test(s)?s:''},
 SV={car:'Легковая машина',truck:'Грузовая машина',pvz:'В пункт выдачи',door:'Курьером до двери'},
 MAP='https:/'+'/yandex.ru/maps/?whatshere%5Bpoint%5D=37.438300%2C55.633330&whatshere%5Bzoom%5D=18&ll=37.438300%2C55.633330&z=18';
let T='',tm=0,n=0;
const code=()=>{const m=/^#([\w-]{16,64})$/.exec(location.hash);return m?m[1]:(LS().find(x=>x.st==='paid')||{}).t||''};
function ask(){clearTimeout(tm);const t=T,c=new AbortController(),k=setTimeout(()=>c.abort(),20000);
  fetch(HOST+'/stock?pay=status',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({t}),cache:'no-store',signal:c.signal}).then(r=>r.json()).then(j=>j&&j.st?j:Promise.reject()).catch(()=>fetch(HOST+'/stock?pay=status&t='+encodeURIComponent(t),{cache:'no-store',signal:c.signal}).then(r=>r.json())).catch(()=>null).then(j=>{clearTimeout(k);if(t===T)show(j)})}
function show(j){n++;const S=LS().find(x=>x.t===T)||{};
  if(!j||!j.st){if(S.st==='paid'&&S.j)draw(S.j,S);else if(!box.querySelector('[data-net]'))box.innerHTML=top('wait','Нет связи с магазином','<p class="at" data-net>Пробуем ещё раз. Если вы уже заплатили, второй раз платить не нужно.</p>');tm=setTimeout(ask,Math.min(30000,4000*n));return}
  if(j.st==='paid'){const o=Object.assign({},j);put(T,{st:'paid',no:j.n||j.no,j:o});draw(o,S);
    /* номер заказа появляется, когда заказ дошёл до магазина: обычно несколько секунд; ссылка отслеживания позже */
    if(j.zk&&!j.n&&!j.test&&n<40)tm=setTimeout(ask,n<12?4000:15000);return}
  if(j.st==='fail'){box.innerHTML=S.t||/^#/.test(location.hash)&&S.st?top('no','Оплата не прошла','<p class="at">Банк не подтвердил оплату. Товары остались в корзине.</p>')+'<a class="b p" href="./">Вернуться в магазин</a>':none();return}
  box.innerHTML=top('wait','Ждём ответ банка','<p class="at">Обычно это несколько секунд. Если вы уже заплатили, второй раз платить не нужно.</p>');tm=setTimeout(ask,n<20?3000:15000)}
const none=()=>top('wait','Заказ не найден','<p class="at">Откройте ссылку на заказ целиком или вернитесь в магазин с того телефона, с которого платили.</p>')+'<a class="b p" href="./">Вернуться в магазин</a>';
function draw(j,S){const it=j.items||S.items||[],d=j.dost||S.dost||(j.ship?{t:j.ship.s,sum:j.ship.sum,adr:j.ship.v}:{t:'self'}),self=!d.t||d.t==='self',num=j.n||j.no,soon=!!j.zk&&!j.n&&!j.test,h=shut(),far=d.t==='pvz'||d.t==='door';
  document.title='Заказ № '+num+' | FRANMER';
  let H='<div class="zkc zkt">'+svg('ok')+'<h1>Заказ оплачен</h1>'+(soon?'<p class="no s">Номер сейчас появится</p>':'<p class="no'+(String(num).length>8?' s':'')+'">№\u00a0'+E(num)+'</p>')+'<p class="at">'+E(when(j.at||S.at))+'</p>'+(j.test?'<p class="t">Это пробный платёж, деньги не списаны.</p>':'')+'</div>';
  H+='<div class="zkc"><h2>Как получить</h2>'+(self?
    '<p class="big">Самовывоз со склада'+(h?' с 11 января':'')+'</p><p><a href="'+E(MAP)+'" target="_blank" rel="noopener">БЦ «Румянцево»</a>, Киевское ш., 22-й км, д. 4, стр. 1, блок А, этаж 6, склад № 411А</p><p>Пн–пт с 10:00 до 18:00, суббота и воскресенье выходные</p>'+(soon?'':'<p class="ho">На складе назовите номер заказа: <b>'+E(num)+'</b></p>')
   :'<p class="big">Привезёт Яндекс Доставка</p><p>'+E(SV[d.t]||'')+(d.pt?': '+E(d.pt):d.adr?': '+E(d.adr):'')+'</p>'+(d.pt&&d.adr?'<p class="m">'+E(d.adr)+'</p>':'')+(h?'<p class="ho">Склад работает с 11 января. '+(far?'Отправим заказ':'Машина приедет')+' не раньше этой даты.</p>':'')+(!h&&d.days?'<p class="m">Срок доставки от '+E(d.days)+' дн.</p>':'')
     +(/^https:\/\//.test(j.trk||'')?'<a class="b p" href="'+E(j.trk)+'" target="_blank" rel="noopener">Где мой заказ</a>':'trk' in j?'<p class="m">Когда передадим заказ Яндексу, здесь появится ссылка «Где мой заказ».</p>':''))+'</div>';
  H+='<div class="zkc"><h2>Что вы купили</h2>'+(it.length?'<ul class="zki">'+it.map(x=>'<li><div class="im">'+(pic(x.img)?'<img src="'+E(pic(x.img))+'" alt="">':'')+'</div><div class="n">'+E(x.n)+'</div><div class="q"><span>'+E(x.q)+'\u00a0шт. по '+rub(x.p)+'</span><b>'+rub(x.p*x.q)+'</b></div></li>').join('')+'</ul>':'')
    +'<div class="zks">'+(d.sum?'<p><span>Товары</span><b>'+rub(j.sum-d.sum)+'</b></p><p><span>Доставка</span><b>'+rub(d.sum)+'</b></p>':'')+'<p class="all"><span>Оплачено</span><b>'+rub(j.sum)+'</b></p></div></div>';
  H+='<div class="zkc"><h2>Чек и вопросы</h2><p>Чек придёт на почту'+(j.mail?' '+E(j.mail):', которую вы указали при оплате')+'.</p><p>Вопросы по заказу: <a href="mailto:service@franmerpools.ru?subject='+encodeURIComponent('Заказ № '+num)+'">service@franmerpools.ru</a>. Напишите номер заказа.</p><button type="button" class="b" id="zkl">Сохранить ссылку на заказ</button></div><a class="b p" href="./">Вернуться в магазин</a>';
  if(box.__h===H)return;box.__h=H;box.innerHTML=H;for(const i of box.querySelectorAll('.zki img'))i.onerror=()=>i.remove();
  const b=document.getElementById('zkl'),u=location.origin+location.pathname+'#'+T;b.onclick=()=>{const cp=()=>navigator.clipboard.writeText(u).then(()=>{b.textContent='Ссылка скопирована';setTimeout(()=>b.textContent='Сохранить ссылку на заказ',2500)}).catch(()=>{b.textContent='Скопируйте адрес этой страницы'});
    if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({title:'Заказ № '+num,url:u}).catch(e=>{if(e&&e.name!=='AbortError')cp()});else cp()}}
function go(){T=code();n=0;box.__h='';if(!T){box.innerHTML=none();return}if(!location.hash)history.replaceState(history.state,'','#'+T);const S=LS().find(x=>x.t===T);if(S&&S.st==='paid'&&S.j)draw(S.j,S);ask()}
addEventListener('hashchange',go);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&T){n=0;ask()}});go();
})();
