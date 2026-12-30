/* «Продажи» в папке Franmer Shop на /svodkaart (30.12, Артём: «в сводку сразу бы мне попадало, что была продана такая-то позиция, перешли к нам по такому-то запросу, если есть эти данные,
   ввели вот такие-то данные… клиента. Вот такое наименование с возможностью перехода в это наименование»).
   Данных здесь нет: всё отдаёт сервер в поле svpr, и только по коду владельца. Нет поля (Ксения, прежний сервер), нет и плитки.
   Каждая продажа отдельная карточка: что купили со ссылкой на страницу товара, сумма, чем заплатили, как получит, что ввёл покупатель, откуда пришёл. Чего нет, так и подписано.
   Зелёное, кружок с цифрой и «увидел» ведёт сама «Сводка», как у остальных разделов. Подключён одной строкой в конце index.html. Убрать: стереть её. */
(function(){'use strict';
if(window.SVPRSAYT||typeof draw!=='function'||typeof papka!=='function'||typeof papk!=='function'||typeof fix!=='function'||typeof SK!=='object'||typeof DK!=='object'||!window.PLIT)return;
var OLD={f:'',L:[],b:'',er:'',busy:0},SH={},GO=false,NB='\u00a0',NO='<i>не указал</i>';
DIR.svpr='shop';SK.svpr='svpr';DK.shop.push('svpr');
var s=document.createElement('style');s.textContent='.svpr{padding:13px 15px 12px}.svpr+.svpr{margin-top:9px}.svpr .svprh{display:flex;justify-content:space-between;align-items:baseline;gap:12px}.svpr .svprh b{font-weight:750;font-size:17px;line-height:1.25;white-space:nowrap}.svpr .svprh span{font-size:13.5px;color:var(--mut)}.hot.svpr .svprh span b{font-weight:650;font-size:13.5px;color:#0b6b3a}'+
'.svprt{display:flex;gap:11px;align-items:center;margin-top:9px;color:inherit;text-decoration:none}.svprt img{flex:none;width:46px;height:46px;border-radius:10px;background:#fff;object-fit:contain}.svprt>span{flex:1;min-width:0}.svprt u{display:block;font-weight:600;font-size:15px;line-height:1.3;color:var(--blue);text-decoration:none;overflow-wrap:anywhere}.svprt small{display:block;margin-top:2px;font-size:13.5px;line-height:1.35;color:var(--mut)}.svprt svg{flex:none}'+
'.svprk{margin-top:11px;padding-top:4px;box-shadow:0 -1px 0 #edf1f8}.hot .svprk{box-shadow:0 -1px 0 #c9e9d6}.svprk h3{margin:9px 0 2px;font-size:13px;font-weight:400;line-height:1.3;color:var(--mut)}.svprk p{display:flex;gap:12px;padding:3.5px 0;font-size:14.5px;line-height:1.38}.svprk p>span{flex:none;width:92px;color:var(--mut)}.svprk p>b{flex:1;min-width:0;font-weight:550;overflow-wrap:anywhere;white-space:pre-line}.svprk p>b i{font-style:normal;font-weight:400;color:var(--mut)}.svprk a{color:var(--blue);text-decoration:none}'+
'.svpr .mo{margin-top:10px}.svpr .mo[aria-expanded=true] svg{transform:rotate(180deg)}';
document.head.appendChild(s);

var kv=function(k,v){return'<p><span>'+k+'</span><b>'+v+'</b></p>'},gr=function(t){return'<i>'+t+'</i>'};
var qty=function(i){return String(i.q).replace('.',',')+NB+i.u};
var ARR='<svg width="8" height="13" viewBox="0 0 8 13" aria-hidden="true"><path d="M1.500 1.500l5 5-5 5" fill="none" stroke="#1852aa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* что купили: вся строка ведёт на страницу товара */
function item(i){var t='<span><u>'+esc(i.n)+'</u><small>'+esc([qty(i),i.p!=null&&i.q!==1?'по '+rub(i.p):'',i.p!=null?i.q!==1?'всего '+rub(i.p*i.q):rub(i.p):'',i.a?'артикул '+i.a:''].filter(Boolean).join(' · '))+'</small></span>';
  var im=i.img?'<img src="'+esc(i.img)+'" alt="" loading="lazy" width="46" height="46">':'';
  return i.url?'<a class="svprt" href="'+esc(i.url)+'" target="_blank" rel="noopener">'+im+t+ARR+'</a>':'<div class="svprt">'+im+t+'</div>'}
function who(x){var z=String(x.ph||'').replace(/[^\d+]/g,''),h=[kv('Имя',x.nm?esc(x.nm):NO),kv('Телефон',x.ph?'<a href="tel:'+esc(z)+'">'+esc(x.ph)+'</a>':NO),kv('Почта',x.em?'<a href="mailto:'+esc(x.em)+'">'+esc(x.em)+'</a>':NO)];
  if(x.pt)h.push(kv('Куда',esc(x.pt)));else if(x.adr)h.push(kv('Адрес',esc(x.adr)));
  h.push(kv('Комментарий',x.com?esc(x.com):gr('не написал')));return h.join('')}
function src(x){var o=x.src;if(!o)return kv('Источник',gr('не сохранился: сайт пока не записывает, откуда пришёл покупатель'));
  var h=[kv('Источник',esc(o.t))];
  if(o.q)h.push(kv('Запрос','«'+esc(o.q)+'»'));else if(o.w)h.push(kv('Запрос',gr('не виден, '+esc(o.w))));
  if(o.c)h.push(kv('Кампания',esc(o.c)));
  if(o.l){var it=(x.L||[]).filter(function(i){return i.url&&i.url.slice(-o.l.length)===o.l&&o.l.length>1})[0];h.push(kv('Открыл сначала','<a href="https://franmer-shop.ru'+esc(o.l)+'" target="_blank" rel="noopener">'+esc(o.ln||(it?(x.L.length>1?it.n:'страницу этого товара'):decodeURI(o.l)))+'</a>'))}
  if(o.lt)h.push(kv('Зашёл',esc(/^\d\d:/.test(o.lt)?'в '+o.lt:o.lt)));return h.join('')}
function card(x,i){var on=x.i in SH?SH[x.i]:i===0||!!x.new;
  return'<article class="c svpr'+(x.new?' hot':'')+'"'+dn_('svpr',x)+' data-i="'+esc(x.i)+'"><div class="svprh"><span>'+(x.new?'<b class="nx">Новая, </b>оплачено в ':'Оплачено в ')+esc(x.h)+(x.k?', '+esc(x.k==='СБП'?x.k:x.k.charAt(0).toLowerCase()+x.k.slice(1)):'')+'</span><b>'+rub(x.s)+'</b></div>'+
    x.L.map(item).join('')+(on?'<div class="svprk">'+
      '<h3>Что ввёл покупатель</h3>'+who(x)+'<h3>Откуда пришёл</h3>'+src(x)+'<h3>Заказ</h3>'+
      kv('Оплата',x.k?esc(x.k):gr('способ Робокасса пока не назвала'))+kv('Получение',x.dt?esc(x.dt)+(x.ds?', '+rub(x.ds):''):gr('не указано'))+kv('Номер',esc(x.no)+(x.z?'<br>'+gr('в письме Тае заявка № '+esc(x.z)):''))+'</div>':'')+
    '<button class="mo" type="button" data-sh="'+(on?0:1)+'" aria-expanded="'+on+'"><span>'+(on?'Свернуть':'Кто купил и откуда пришёл')+'</span>'+CHEV+'</button></article>'}
function all_(){var O=D.svpr;if(OLD.f!==(O.b||''))OLD={f:O.b||'',L:[],b:O.b||'',er:'',busy:0};var S={};O.L.forEach(function(x){S[x.i]=1});return O.L.concat(OLD.L.filter(function(x){return!S[x.i]}))}
function view(){var O=D.svpr,T=O.T||{};if(O.er)return bad('Продажи не прочитались',{msg:'Попробую ещё раз сама через минуту.'});
  var L=all_(),h=[],d='',G={};L.forEach(function(x){var g=G[x.d]||(G[x.d]={n:0,s:0});g.n++;g.s+=x.s});
  if(!L.length)return'<div class="c"><b style="font-weight:600">Оплаченных заказов пока нет</b><p class="f">Как только кто-то оплатит на franmer-shop.ru, продажа появится здесь и придёт уведомление.</p></div>';
  if(T.an>1)h.push('<p class="n" style="margin:0 2px">Всего с начала '+T.an+NB+pl(T.an,'продажа','продажи','продаж')+' на '+rub(T.at)+'.</p>');
  if(!T.n)h.push('<p class="sub">Сегодня: пока ни одной</p>');
  L.forEach(function(x,i){if(x.d!==d){d=x.d;var g=G[d],end=i+g.n<L.length||!OLD.b;h.push('<p class="sub">'+esc(d===D.today?'Сегодня':dn(d))+(end?'<span>'+g.n+' на '+rub(g.s)+'</span>':'')+'</p>')}h.push(card(x,i))});
  if(OLD.er)h.push('<p class="msg">'+esc(OLD.er)+'</p>');
  if(OLD.b)h.push('<button class="b2" type="button" data-old'+(OLD.busy?' disabled':'')+'>'+(OLD.busy?'Загружаю…':'Показать раньше')+'</button>');
  h.push('<p class="n">Здесь только оплаченное на сайте. Возврат денег сюда не попадает, он виден в кабинете Робокассы.</p>');return h.join('')}
function show(){var e=$('svpr');if(e)e.lastElementChild.innerHTML=view()}
async function old(){if(OLD.busy||!OLD.b)return;var o=OLD;o.busy=1;o.er='';show();var r=await api('svpr&b='+encodeURIComponent(o.b),{ms:30000});o.busy=0;if(o!==OLD)return;
  if(r.ok&&r.L){o.L=o.L.concat(r.L);o.b=r.b||''}else o.er=r.message||'Не загрузилось. Нажми ещё раз.';show()}
function tap(e){var b=e.target.closest('button');if(!b)return;if('old'in b.dataset)return void old();
  if(b.dataset.sh){var a=b.closest('[data-i]'),i=a.dataset.i,on=b.dataset.sh==='1',L=all_(),k=L.findIndex(function(x){return x.i===i});SH[i]=on;if(k<0)return;var t=document.createElement('div');t.innerHTML=card(L[k],k);a.replaceWith(t.firstChild)}}
/* плитка первой в Franmer Shop */
function put(){var O=D&&D.svpr,d=$('d-shop'),f=d&&d.querySelector('.fs');if(!O||!f||$('svpr'))return;
  var T=O.T||{},x=O.L[0],n=newN('svpr'),la=x&&!T.n?'последняя '+(x.d===ydd()?'вчера':dm(x.d))+' в '+x.h+', '+rub(x.s):'';
  f.insertAdjacentHTML('afterbegin',papk('svpr','Продажи',O.er?null:T.n?rub(T.t):x?'сегодня нет':'пока не было',T.n?T.n+' '+pl(T.n,'продажа','продажи','продаж'):0,n,view(),la));
  var e=$('svpr'),b=e.firstElementChild;b.onclick=function(){var on=OPF!=='svpr';papka(on?'svpr':'');PLIT.at(b,on)};e.lastElementChild.addEventListener('click',tap);
  var t=$('t-shop'),i=t&&t.querySelector('i'),w=DK.shop.reduce(function(a,k){return a+newN(k)},0);if(t&&w){if(!i){i=document.createElement('i');t.appendChild(i)}i.textContent=w;i.setAttribute('aria-label','новое: '+w)}
  PLIT.sync();go()}
/* нажал на уведомление о продаже */
function go(){if(!GO||!$('svpr'))return;GO=false;var x=$('spx');if(x&&!$('sp').hidden&&!$('sp').querySelector('.rc'))x.click();if(OPF!=='svpr')papka('svpr');var e=$('svpr'),f=function(){e.scrollIntoView({block:'start'})};f();setTimeout(f,400)}
if(location.hash==='#k=svpr'){GO=true;try{history.replaceState(null,'',location.pathname)}catch(e){}}
if('serviceWorker'in navigator&&navigator.serviceWorker.addEventListener)navigator.serviceWorker.addEventListener('message',function(e){if(e.data&&e.data.k==='svpr'&&CODE){GO=true;load()}});
/* раз в минуту «Сводка» сравнивает свежий ответ с показанным: о новой продаже говорим ей меткой в src */
var draw0=draw,fix0=fix;
fix=function(d){d=fix0(d);if(d&&d.svpr)d.src=Object.assign({},d.src,{svpr:JSON.stringify([d.svpr.er,(d.svpr.T||{}).an,(d.svpr.L||[]).map(function(x){return x.i+x.k+x.z})])});return d};
draw=function(){draw0.apply(this,arguments);try{put()}catch(e){}};
document.addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='IMG'&&t.closest('.svprt'))t.remove()},true);
window.SVPRSAYT={v:1};
if(D)try{put()}catch(e){}
})();
