/* «Ликвид» и «Неликвид» в «Сводке» (25.12, Артём: «Можешь вообще сделать разделы ликвид и не ликвид. Я захожу в раздел, и там я уже назначаю скидку»).
   Две папки в ряду сверху, плитки рисует страница (index.html, dt), здесь сумма на плитке и содержимое. Внутри группы, нажал: товары. Скидка — одна строка внутри группы («это не главное, что возглавляет»),
   проценты видно только по «Изменить», записывает только «Поставить». Данные и скидки: /stock?lk=1, ликвид в groups, неликвид в rest. Нет rest — сервер его ещё не умеет, так и пишем.
   29.12, папки по спросу (Артём 26–27.12: «давай сделаем категории ликвидности», «отдельный раздел возвраты», «Да, делай»): есть в ответе folders — вместо двух списков рисуем папки (F-часть ниже):
   в «Ликвиде» разделы «Продаются» и «Под присмотром» и настройки, в «Неликвиде» раздел «Распродать». Названия, порядок, подсказки, проценты приходят с сервера (LK_FOLD), здесь их нет.
   Программа только предлагает; папку меняет «Переложить». Нет folders — экран прежний.
   29.12, свободный остаток не с сайта (Артём: «трубы, фитинги, затворы, электрика… целая папка внутри этой папки», «Свободный остаток (без галочки на сайт)»): приходит в folders[].sk,
   раскрывается внутри каждой папки над товарами сайта. Скидок там нет, сумма по рознице 1С. Нет sk — экран прежний.
   30.12, «Запчасти для наших клиентов» (Артём: «особым образом это в папке показал… на какую сумму… разделы какие»): отметка zp у товаров в folders. Первая строка каждой плитки, внутри разделы.
   Товар остаётся и в своей папке, в сумме плитки он один раз. Фамилии приходят только с сервера по коду. Нет отметок — папки нет.
   30.12, папки вместо строчек (Артём: «такие же папки, квадратненькие… Строчки — это просто записи»): папка по спросу, группа, раздел и «Настройки» — маленькие папки (вид в plitki.js, PLIT), внутри шапка с «Назад».
   Открыт всегда один уровень; строками остались только товары и сами настройки.
   30.12, новые на сайте: пока сервер не прочитал по товару 1С, приходит raw у товара и общий pg {n,p,s}. Тогда пишем «ещё считаю», папку не предлагаем, сверху полоса. Нет pg — полосы нет.
   Убрать: стереть в index.html строку со script likvid-sv.js, обе папки пропадут, остальное работает. Связь пропала после нажатия: не гадаем, а спрашиваем сервер, что записано. */
(function(){'use strict';
if(window.LKSV)return;
var O={code:function(){return''},hosts:[]},HI=0,D=null,ST='',MS='',AT=0,sec='',open='',more=false,ed=false,pick=null,busy=false,note='',bad='',who='',seq=0,fo='',srt='d',mv='',mt='',ck='',cv=null,sb='',sg='',zo=false,zg='',cf=false,OPN=false;
var box=function(k){return document.querySelector('.lkb[data-k='+k+']')},NB='\u00a0';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var num=function(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,NB)},rub=function(n){return num(n)+NB+'₽'};
var mln=function(n){return n>=1e6?(n/1e6).toFixed(1).replace('.',',').replace(',0','')+NB+'млн'+NB+'₽':rub(n)};
var pl=function(n,a,b,c){var x=n%100,y=n%10;return num(n)+NB+(x>10&&x<20?c:y===1?a:y>1&&y<5?b:c)};
var sum=function(L){return L.reduce(function(s,x){return s+x.q*x.p},0)},qty=function(L){return L.reduce(function(s,x){return s+x.q},0)};
var LST=function(k){return k==='nl'?D.rest:D.groups},NM={lk:'Ликвид',nl:'Неликвид'};
var all=function(k){return LST(k).reduce(function(a,g){return a.concat(g.items)},[])},G=function(id){return(LST(sec)||[]).filter(function(x){return x.g===id})[0]},cur=function(g){return g&&g.pct||0},PC={lk:[5,10,15,20],nl:[5,10,15,20,30,50]},PN=function(p){return p?p+'%':'как у всех'};   /* 0 — своей скидки у группы нет, цены по общему правилу */
var CSS='.lkb .pg{margin:10px 0 12px}.lkb .pt{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-weight:600;font-size:15px;line-height:1.3}.lkb .pp1{flex:none;font-style:normal;font-weight:650;color:var(--blue)}.lkb .pl{height:8px;margin:9px 0 10px;border-radius:4px;background:#e3edfb;overflow:hidden}.lkb .pl u{display:block;height:100%;border-radius:4px;background:var(--blue);transition:width .6s}.lkb .pg p{font-size:13px;line-height:1.4;color:var(--mut)}'+
'.lkb .nm{flex:1;min-width:0;font-weight:600;font-size:15px;line-height:1.3}.lkb small{display:block;margin-top:2px;font-weight:400;font-size:13px;line-height:1.35;color:var(--mut)}'+
'.lkb .sr{display:flex;align-items:center;gap:7px;padding:9px 0 11px;box-shadow:0 -1px 0 #edf1f8;font-size:14px;color:var(--mut)}.lkb .sr b{font-weight:600;color:var(--ink)}.lkb .tx{padding:7px 13px;border-radius:11px;background:#e3edfb;color:var(--blue);font-weight:600;font-size:14px;line-height:1.3}.lkb .sr .tx{margin-left:auto}.lkb .mr{margin:9px 0 11px}.lkb .tx.q{color:var(--mut);font-weight:400}'+
'.lkb .pp{display:flex;flex-wrap:wrap;gap:6px;padding-bottom:10px}.lkb .pb{display:flex;align-items:center;justify-content:center;min-width:52px;min-height:36px;padding:4px 10px;border-radius:10px;background:#eff4fc;font-weight:500;font-size:14px;line-height:1.2}.lkb .pb[aria-pressed=true]{background:#d3e4fb;color:var(--blue);font-weight:650}.lkb .pb:disabled{opacity:.6}'+
'.lkb .cf>b{font-weight:650}.lkb .cf{padding-bottom:9px;font-size:14px;line-height:1.4}.lkb .cf div{display:flex;gap:8px;margin-top:10px}.lkb .go,.lkb .nogo{min-height:46px;padding:8px 18px;border-radius:12px;font-size:16px;line-height:1.2;text-align:center}.lkb .go,.lkb .nogo{display:flex;align-items:center;justify-content:center;margin:0}.lkb .go{flex:1;background:var(--blue);color:#fff;font-weight:650}.lkb .nogo{flex:none;background:#eff4fc;color:var(--ink);font-weight:500}.lkb .ok,.lkb .no{padding-bottom:10px;font-size:14px;line-height:1.4;color:#0b6b3a}.lkb .no{color:#a3480a}.lkb .ok b,.lkb .no b{font-weight:650}'+
'.lkb .it2{display:flex;align-items:center;gap:10px;padding:9px 0}.lkb .it2+.it2{box-shadow:0 -1px 0 #edf1f8}.lkb .it2 .nm{font-weight:400;font-size:14px}.lkb .it2>b{flex:none;font-weight:650;font-size:15px;white-space:nowrap}.lkb .it2 i{font-style:normal;color:#0b6b3a;font-weight:600}'+
'.lkb .ph{flex:none;width:38px;height:38px;object-fit:contain;border-radius:8px}';

CSS+='.lkb h3{font-size:15px;font-weight:750;line-height:1.3;margin:16px 2px 8px}.lkb h3:first-child{margin-top:4px}.lkb h3 span{font-weight:400;font-size:13px;color:var(--mut);margin-left:6px}.lkb .nm em{display:block;margin-top:3px;font-style:normal;font-weight:600;font-size:13px;line-height:1.3;color:var(--blue)}'+
'.lkb .iw{padding:9px 0 11px;box-shadow:0 -1px 0 #edf1f8}.lkb .iw .it2{padding:0}.lkb .iw .it2 .nm{font-weight:600}.lkb .in dl{display:grid;grid-template-columns:66px 1fr;gap:2px 8px;font-size:13px;line-height:1.35;margin:6px 0 0 48px}.lkb dt{color:var(--mut)}.lkb dd{margin:0;min-width:0}.lkb dd b{font-weight:650}'+
'.lkb .bt{display:flex;flex-wrap:wrap;gap:7px;margin:9px 0 0 48px}.lkb .tx.d{background:var(--blue);color:#fff}.lkb .mv{margin-top:10px;padding:11px 12px 12px;border-radius:13px;background:#f6f9fe;font-size:14px;line-height:1.4}.lkb .mv>b{display:block;font-weight:650;margin-bottom:8px}.lkb .mv .pp{padding-bottom:0}.lkb .mv .pb{min-height:34px;background:#e9f0fb;font-size:13px}.lkb .mv .pb[aria-pressed=true]{background:#d3e4fb}.lkb .mv p{margin-top:9px}.lkb .cf .yn,.lkb .mv .yn{display:flex;gap:8px;margin-top:10px}.lkb .mv .go,.lkb .mv .nogo{font-size:15px;min-height:42px}'+
'.lkb .so{font-size:13px;color:var(--mut);margin:2px 0 6px}.lkb h4{font-size:13px;font-weight:650;color:var(--mut);margin:0;padding:9px 0 7px;box-shadow:0 -1px 0 #edf1f8}.lkb .st{display:flex;align-items:center;gap:10px;width:100%;padding:9px 0;text-align:left;font-size:14px}.lkb .st span{flex:1;min-width:0}.lkb .st b{font-weight:650;color:var(--blue)}.lkb .sc+.sc{box-shadow:0 -1px 0 #edf1f8}'+
'.lkb .nm{overflow-wrap:anywhere}.lkb .sk .iw dl,.lkb .sk .bt{margin-left:0}.lkb .sk .iw .it2>b.o{font-weight:400;font-size:13px;color:var(--mut)}.lkb .tt{margin:-3px 2px 9px;font-size:13px;line-height:1.4;color:var(--mut)}'+
'.lkb .c.zp{background:#e4effd}.lkb .zp .iw{box-shadow:0 -1px 0 #d0e0f6}.lkb .c>.iw:first-child,.lkb .c>.it2:first-child{box-shadow:none;padding-top:2px}.lkb .c>.sr:first-child{box-shadow:none;padding-top:1px}.lkb .in>.pls+.pls,.lkb .in>.pls+.c,.lkb .in>.pls+.so{margin-top:9px}.lkb .in>.so{margin:0 2px 10px;line-height:1.4}.lkb .in>.so em{display:block;margin-top:3px;font-style:normal;font-weight:600;color:var(--blue)}.lkb .in>h4{margin:14px 2px 8px;padding:0;box-shadow:none}.lkb .in>.ok,.lkb .in>.no{padding:0 2px 10px}.lkb .pla h3{margin:0 2px 2px}.lkb .pla .tt{margin:0 2px 1px}.lkb .zp .iw dl{display:grid;grid-template-columns:84px 1fr;gap:2px 8px;font-size:13px;line-height:1.35;margin:6px 0 0}.lkb .zp .tx{background:#cfe1fa}.lkb .zp .ph{background:#fff}';

/* второй адрес пробуем, только если первый не ответил вовсе; повтор той же скидки ничего не портит */
function ask(b){var i=0,H=O.hosts;
  function go(){if(i>=H.length)return Promise.resolve({ok:false,net:1});var h=H[(HI+i)%H.length],c=new AbortController(),t=setTimeout(function(){c.abort()},25000);
    return fetch(h+'/stock?lk=1',{method:b?'POST':'GET',cache:'no-store',signal:c.signal,headers:Object.assign({'X-Code':O.code()||''},b?{'Content-Type':'application/json'}:{}),body:b?JSON.stringify(b):undefined})
      .then(function(r){if(!/json/.test(r.headers.get('content-type')||''))throw new Error('no json');return r.json()}).then(function(j){HI=(HI+i)%H.length;return j||{}},function(){i++;return go()}).finally(function(){clearTimeout(t)})}
  return go()}
function take(r){                 /* ST: '' ещё не знаем, ok, off — на сервере раздела нет, no — отказ, err — не ответил */
  if(r&&r.ok&&Array.isArray(r.groups)){D=r;ST='ok';MS='';AT=Date.now();return true}
  if(r&&r.net){if(!D){ST='err';MS='Сервер не отвечает. Проверь интернет.'}return false}
  if(r&&r.error==='ids'||r&&r.ok&&!r.groups){D=null;ST='off';return false}
  if(!D){ST='err';MS=r&&r.message||'Сервер ответил непонятно.'}return false}
function load(){var n=++seq;if(!D){ST='';draw()}return ask().then(function(r){if(n!==seq||busy)return;take(r);draw()})}

var err=function(){return ST==='off'?'ещё не подключён':ST==='err'?'не собралось':ST===''?'смотрю…':!D.ready?'считается':''};
function row(k){var t=document.querySelector('#t-'+k+' b'),h=document.getElementById('h-'+k),e=err()||(LST(k)?'':'ещё не подключён'),A=e?[]:all(k);if(!t)return;
  if(D&&D.folders&&!e)A=FS(k).reduce(function(a,f){return a.concat(IT(f),SI(f))},[]);
  t.className=e||!A.length?'o':'';t.textContent=e?ST===''?'смотрю…':'нет данных':A.length?mln(sum(A)).replace(/(млн).*/,'$1'):'пусто';if(h)h.textContent=D&&D.folders&&!e?D.pg?'уточняю, '+D.pg.p+'%':'':e||(A.length?rub(sum(A))+', '+pl(A.length,'товар','товара','товаров'):'сейчас нет')}
function draw(){['lk','nl'].forEach(function(k){var b=box(k);if(b){row(k);OPN=false;b.innerHTML=body(k);b.classList.toggle('opn',OPN)}});PLIT.sync();document.dispatchEvent(new Event('lksv'));poll()}
var say=function(b,t){return'<div class="c"><b style="font-weight:600">'+b+'</b><p class="f">'+t+'</p></div>'};
function body(k){var L;
  if(ST==='')return'<div class="c"><p class="mut">Смотрю, что есть на складе…</p></div>';
  if(ST==='err')return'<div class="c bad"><b>'+NM[k]+' не открылся</b><p>'+esc(MS)+' Остальная сводка работает.</p><button class="lk" type="button" data-r="1">Попробовать ещё раз</button></div>';
  if(ST==='off'||D.ready&&!LST(k))return say('Раздел ещё не подключён на сервере','Как подключат, здесь появятся товары и скидки. Делать ничего не нужно.');
  if(!D.ready)return say('Рейтинг ещё считается','Сервер читает расчёты из 1С, это несколько минут. Открой сводку чуть позже.');
  if(D.folders)return fbody(k);
  L=LST(k);if(!all(k).length)return'<div class="c">Сейчас таких товаров на сайте нет.</div>';
  var o=sec===k&&open&&G(open);if(o)return grp(o,k);
  return L.slice().sort(function(a,b){return sum(b.items)-sum(a.items)}).map(function(g){return PLIT.tile({n:g.n,v:rub(sum(g.items)),s:pl(g.items.length,'товар','товара','товаров'),off:g.pct,a:'data-g="'+esc(g.g)+'"'})}).join('')+'<p class="n">'+(k==='lk'?D.m6?'Эти товары за последние 6 месяцев чаще всего были в расчётах и продажах.':'Эти товары чаще других берут в расчётах с 1 января.':D.m6?'Эти товары за последние 6 месяцев в расчётах и продажах были реже.':'Эти товары в расчётах берут редко.')+' Суммы по ценам сайта, скидка уже вычтена.</p>'}
function grp(g,k){var I=g.items,n=!more&&I.length>10?8:I.length;OPN=true;
  return PLIT.bar({p:NM[k],n:g.n,v:rub(sum(I)),s:pl(I.length,'товар','товара','товаров')+', '+num(qty(I))+NB+'шт.'})+'<div class="c">'+I.slice(0,n).map(function(x){return'<div class="it2">'+(x.img?'<img class="ph" loading="lazy" alt="" src="/'+esc(x.img)+'">':'<span class="ph"></span>')+'<span class="nm">'+esc(x.n)+'<small>'+(x.u?'б/у, скидка не меняется, ':'')+num(x.q)+NB+'шт. по '+rub(x.p)+(x.np&&x.np!==x.p?', <i>станет'+NB+rub(x.np)+'</i>':'')+why(x)+'</small></span><b>'+rub(x.q*x.p)+'</b></div>'}).join('')+
    (n<I.length?'<button class="tx mr" type="button" data-more="1">Показать ещё '+(I.length-n)+'</button>':'')+disc(g)+'</div>'}
/* почему на товаре не ровно назначенный процент */
function why(x){return x.why==='z'?'. На сайте '+(x.sd?'−'+x.sd+'%':'без скидки')+': ниже закупки не опускаем':x.why==='n'?'. Цена ниже, но процента не видно: сравнить не с чем':''}
var wai='<p class="cf mut">Скидка записана, цены на сайте ещё меняются.</p>';
function lim(g,p){var l=g.lim&&g.lim[p]||[0,0];return(l[0]?' У '+pl(l[0],'товара','товаров','товаров')+' процент выйдет меньше: ниже закупки цену не опускаем.':'')+(l[1]?' У '+pl(l[1],'товара','товаров','товаров')+' цена снизится, но процента не будет видно: сравнить не с чем.':'')}
/* скидка: строка под товарами; проценты видно только после «Изменить» */
/* что станет с ценами, словами до нажатия. Б/у скидка не касается; кто упёрся в закупку при меньшей из двух скидок, у того цена та же.
   Без своей скидки цены идут по общему правилу (до 20%, у части меньше), поэтому там без числа */
function move(g,p,c){var n=g.items.filter(function(x){return!x.u}).length,z=function(k){return((g.lim||{})[k]||[0])[0]},d=(p||20)-(c||20);
  if(!n)return'Цены не поменяются: здесь только б/у.';
  if(p&&c){n-=z(Math.min(p,c));return n>0?'Цены на '+pl(n,'товар','товара','товаров')+' на сайте '+(d<0?'вырастут':'снизятся')+'.':'Цены не поменяются: ниже закупки не опускаем.'}
  if(p>20&&z(20)>=n)return'Цены не поменяются: ниже закупки не опускаем.';
  return!d?'Цены на сайте почти не поменяются.':d<0?'Цены на сайте вырастут'+(c?'.':' почти у всех товаров группы.'):'Цены на сайте снизятся.'}
function disc(g){var c=cur(g),p=pick!=null?pick:c,w=who===kw(g.g),dv=D.folders&&g.g==='*'&&FS(sec).filter(function(f){return f.id===fo&&f.rest})[0],T=g.g==='*'?D.folders&&FS(sec).some(function(f){return f.id===fo&&f.sk.length})?'Скидка на товары с сайта':'Скидка на всю папку':'Скидка на группу',P=D.folders?FD(fo).pcts:PC[sec],h='<div class="sr"><span>'+T+'</span><b>'+PN(c)+'</b>'+(D.ro||busy?'':'<button class="tx" type="button" data-ed="1" aria-expanded="'+ed+'">'+(ed?'Закрыть':'Изменить')+'</button>')+'</div>'+(dv?'<p class="cf mut">Скидка одна на обе части папки: и здесь, и в'+NB+OT(sec)+'.</p>':'');
  if(ed&&!D.ro){h+='<div class="pp" role="group" aria-label="'+T+'">'+P.concat(c?[0]:[]).map(function(x){return'<button class="pb" type="button" data-p="'+x+'" aria-pressed="'+(x===p)+'"'+(busy?' disabled':'')+'>'+(x?x+'%':'Как у всех')+'</button>'}).join('')+'</div>';
    if(busy)h+='<p class="cf" role="status">Записываю: '+PN(p)+'…</p>';
    else if(p!==c)h+='<div class="cf">Сейчас скидка '+(c?c+'%':'до 20%, как у всех')+'. '+(p?'Поставить '+p+'%?':'Убрать её?')+'<br><b>'+move(g,p,c)+'</b>'+(p?lim(g,p):' Скидка будет до 20%, как у всех товаров.')+'<div><button class="go" type="button" data-go="d">Выполнить</button><button class="nogo" type="button" data-un="1">Не менять</button></div></div>'}
  return h+(w&&bad?'<p class="no" role="alert">'+bad+'</p>':w&&note?'<p class="ok" role="status">'+note+'</p>':g.wait&&!busy?wai:'')}

/* отправить и проверить, что записалось на самом деле: ответа нет — спрашиваем сервер ещё раз. yes(): записано ли то, что просили */
var kw=function(g){return sec+'|'+fo+'|'+g};
function send(b,w,yes,good,was){if(busy)return;busy=true;who=w;note=bad='';seq++;draw();
  ask(b).then(function(r){return r&&r.net?ask().then(function(z){return{z:z,net:1}}):{z:r}}).then(function(o){busy=false;var ok=take(o.z);
    if(ok&&yes()){good();if(O.on)O.on()}
    else if(ok)bad='<b>Не записалось, '+was+'.</b> Нажми ещё раз.';
    else if(o.net)bad='<b>Связь пропала, не знаю, записалось ли.</b> Проверь интернет и нажми ещё раз: дважды не сложится.';
    else bad='<b>Не записалось, '+was+'.</b> '+esc(String(o.z&&o.z.message||'Сервер не принял').replace(/[.\s]+$/,''))+'. Можно попробовать ещё раз.';
    draw()})}
function put(){var g=D.folders?open||'*':open,p=pick,get=function(){return D.folders?FG(fo,g):G(g)};if(busy||!g||p==null)return;var n=get(),was=cur(n),nm=(g==='*'?'папку ':'группу ')+'«'+esc(n.n)+'»';
  send(D.folders?{f:fo,g:g,pct:p,v:0}:sec==='nl'?{g:g,pct:p,v:0,nl:1}:{g:g,pct:p,v:0},kw(g),function(){return cur(get())===p},function(){pick=null;ed=false;var z=get();
    note='<b>Готово: '+(p?'скидка '+p+'% на '+nm:'скидка с '+nm.replace('папку','папки').replace('группу','группы')+' убрана')+'.</b> '+(z&&z.wait?'Цены на сайте поменяются в течение часа.':'')},'скидка прежняя: '+PN(was))}

/* ---------------- папки по спросу (29.12) ---------------- */
var FD=function(id){return D.folders.filter(function(f){return f.id===id})[0]},IT=function(f){return f.groups?f.groups.reduce(function(a,g){return a.concat(g.items)},[]):f.items},
  FG=function(id,g){var f=FD(id);return!f?null:g==='*'?{g:'*',n:f.n,items:f.items,pct:f.pct,lim:f.lim,wait:f.wait}:(f.groups||[]).filter(function(x){return x.g===g})[0]},
  inn=function(f){return(f.id==='vp'?'во':'в')+NB+'«'+f.n+'»'},
  M='января,февраля,марта,апреля,мая,июня,июля,августа,сентября,октября,ноября,декабря'.split(','),
  day=function(d){var a=d.split('-');return+a[2]+NB+M[a[1]-1]+(+a[0]===new Date().getFullYear()?'':NB+a[0])},
  now=function(){return new Date(Date.now()+108e5).toISOString().slice(0,10)},
  days=function(d){return Math.round((Date.parse(now())-Date.parse(d))/864e5)};
/* Плитка = прежнее деление по спросу (Артём 29.12: «все это в папку не ликвид положить. Заходишь в папку, а внутри уже раскидано»): товар, который встречается не реже границы, — «Ликвид», остальное, возвраты и б/у — «Неликвид».
   Папки lk и nl целиком в своей плитке: у них скидки по группам. Прочая папка может лежать в обеих, в каждой своей частью; скидка у неё одна (на сервере fset[папка]) */
function side(x,f){return f.id==='lk'||f.id==='nl'?f.id:f.id==='vz'||x.x||x.u||!((x.c||0)>=D.min)?'nl':'lk'}
/* товары не с сайта: ходовые (расход почти каждый месяц) в «Ликвиде», остальные в «Неликвиде» */
function skp(k,f){return(f.sk||[]).map(function(p){return{id:p.id,n:p.n,groups:p.groups.map(function(g){return{g:g.g,items:g.items.filter(function(x){return(f.id==='lk'||f.id==='nl'?f.id:x.r?'lk':'nl')===k})}}).filter(function(g){return g.items.length})}}).filter(function(p){return p.groups.length})}
var PI=function(p){return p.groups.reduce(function(a,g){return a.concat(g.items)},[])},SI=function(f){return(f.sk||[]).reduce(function(a,p){return a.concat(PI(p))},[])};
function FS(k){var L=[],o=k==='lk'?'nl':'lk';D.folders.forEach(function(f){var I=IT(f),P=I.filter(function(x){return side(x,f)===k}),z,K=skp(k,f);
  if(f.id===o||!P.length&&!K.length&&(I.length||k==='lk'&&f.id!=='lk')&&!(sec===k&&fo===f.id))return;   /* открытую не прячем: в ней ответ «Готово» */
  z=Object.assign({},f);if(!f.groups)z.items=P;z.rest=I.length-P.length;z.sk=K;z.rk=SI(f).length-SI(z).length;f.id===k?L.unshift(z):L.push(z)});return L}
/* сколько лежит: и месяцами, и днями */
function ago(d){var a=d.split('-'),b=now().split('-'),m=(b[0]-a[0])*12+(b[1]-a[1])-(+b[2]<+a[2]?1:0),y=Math.floor(m/12),n=days(d),L=[];if(y)L.push(pl(y,'год','года','лет'));if(m%12)L.push(pl(m%12,'месяц','месяца','месяцев'));return(L.length?L.join(' ')+', ':'')+pl(n,'день','дня','дней')}
function stock(z){return z<1?'меньше месяца':z>60?'больше чем на'+NB+'5'+NB+'лет':'на '+pl(Math.round(z),'месяц','месяца','месяцев')}
function sells(x){return x.n12?num(x.n12)+NB+'шт. за год'+(x.ls?', последняя '+day(x.ls):''):x.ls?'за год не было, последняя '+day(x.ls):'за три года ни одной'}
/* полоса: сервер дочитывает 1С по новым товарам сайта (D.pg). Что прочитано, а каким числам верить рано. Кончилось — полосы нет. in1: внутри папки, показываем, только если такие товары здесь есть */
function pgb(A,in1){var g=D.pg,L,n;if(!g)return'';L=A.filter(function(x){return x.raw});n=g.n;if(in1&&!L.length)return'';
  return'<div class="c pg"><b class="pt"><span>'+(g.s==='r'?'Проверяю новые товары по 1С':g.s==='e'?'1С не ответила, проверка не закончена':'Новые товары ждут проверки по 1С')+'</span><i class="pp1">'+g.p+'%</i></b><div class="pl" role="progressbar" aria-label="Проверка новых товаров" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+g.p+'"><u style="width:'+Math.max(2,g.p)+'%"></u></div><p>'+
    (g.s==='e'?'Повторю в течение получаса. ':g.s==='q'?'Начну в течение пяти минут. ':'')+pl(n,'товар недавно вышел','товара недавно вышли','товаров недавно вышли')+' на сайт, '+(n>1?'их':'его')+' даты и продажи ещё не прочитаны. '+
    (L.length?'Здесь из них '+num(L.length)+' на '+rub(sum(L))+': эта часть суммы предварительная, папка может измениться.':'Здесь их сейчас нет, но часть может сюда перейти.')+' Остальные цифры уже посчитаны.</p></div>'}
/* новые на сайте: пока сервер не прочитал по ним 1С (raw), папку не предлагаем */
function nwl(L){var r=L.filter(function(x){return x.raw}).length,n=L.length-r;return(n?'<em>'+pl(n,'новый на сайте, реши','новых на сайте, реши','новых на сайте, реши')+', где '+(n>1?'им':'ему')+' место</em>':'')+(r?'<em>'+pl(r,'новый на сайте','новых на сайте','новых на сайте')+', ещё считаю</em>':'')}
var PT=0;
function poll(){clearTimeout(PT);PT=0;if(!D||!D.pg)return;PT=setTimeout(function(){PT=0;if(document.hidden||busy)return poll();var n=seq;ask().then(function(r){
    if(n!==seq||busy)return poll();
    if(r&&r.ok&&r.pg&&D.pg&&r.pg.n===D.pg.n&&r.pg.s===D.pg.s){D.pg=r.pg;['lk','nl'].forEach(function(k){if(box(k))row(k)});document.querySelectorAll('.lkb .pg').forEach(function(t){t.querySelector('.pp1').textContent=r.pg.p+'%';t.querySelector('u').style.width=Math.max(2,r.pg.p)+'%';t.querySelector('.pl').setAttribute('aria-valuenow',r.pg.p)});return poll()}
    if(ed||mv||cv!=null||!r||!r.ok)return poll();   /* человек что-то выбирает: не перерисовываем под рукой */
    take(r);draw()})},D.pg.s==='r'?8000:30000)}
function fbody(k){var F=FS(k),A=F.reduce(function(a,f){return a.concat(IT(f))},[]),K=F.reduce(function(a,f){return a.concat(SI(f))},[]),X=D.skx||{},z=X.kit||[0,0],y=X.no||[0,0];
  if(sec===k){if(cf&&k==='nl')return conf(k);if(zo){var zv=zpb(F,k);if(zv)return zv}var fv=fo&&F.filter(function(f){return f.id===fo})[0];if(fv)return fview(fv,k)}
  return'<div class="pla"><h3>Всего<span>'+rub(sum(A)+sum(K))+', '+pl(A.length+K.length,'товар','товара','товаров')+'</span></h3>'+(K.length?'<p class="tt">На сайте '+rub(sum(A))+', не на сайте '+rub(sum(K))+(nop(K)?' и ещё '+pl(nop(K),'товар','товара','товаров')+' без цены':'')+'</p>':'')+(k==='nl'&&window.VYKL?VYKL.html():'')+pgb(A)+'</div>'+zpt(F)+F.map(ftile).join('')+
    (k==='nl'?PLIT.tile({n:'Настройки',v:'сроки и цены',z:1,a:'data-cf="1"'}):'')+'<p class="n">Суммы по ценам сайта, скидка уже вычтена. Папку товара меняют вручную: программа сама ничего не перекладывает.'+(K.length?' У товаров не с сайта сумма по рознице 1С, папку им программа подбирает сама каждый день.':'')+(k==='nl'&&D.skx?' В папки не вошли: '+pl(z[0],'комплект','комплекта','комплектов')+' обвязки на '+rub(z[1])+' и '+pl(y[0],'позиция','позиции','позиций')+' не для продажи на '+rub(y[1])+'.':'')+'</p>'}
var OT=function(k){return'«'+NM[k==='lk'?'nl':'lk']+'е»'};   /* «в Ликвиде» */
var tov=function(n){return pl(n,'товар','товара','товаров')},call=function(I){var n=I.filter(function(x){return x.new&&!x.raw}).length,w=I.filter(function(x){return x.raw}).length,t=I.filter(function(x){return x.to&&!x.new}).length;return[t?'переложить: '+num(t):'',n?'новых: '+num(n):'',w?'ещё считаю: '+num(w):''].filter(Boolean).join(', ')};
function ftile(f){var I=IT(f),A=I.concat(SI(f));return PLIT.tile({n:f.n,v:A.length?rub(sum(A)):'пусто',z:!A.length,s:A.length?tov(A.length):'',off:f.pct,p:call(I),a:'data-f="'+f.id+'"'})}
/* открытая папка: сверху ответ на последнее действие, дальше самый глубокий открытый уровень */
function fview(f,k){var I=IT(f),K=SI(f),A=I.concat(K),to=I.filter(function(x){return x.to&&!x.new}),nw=I.filter(function(x){return x.new}),T=to.filter(function(x,i){return to.every(function(y){return y.to===x.to})}),P=NM[k]+' › '+f.n,
    p=sb&&f.sk.filter(function(x){return x.id===sb})[0],g=!p&&open&&(f.groups||[]).filter(function(x){return x.g===open})[0],q=p&&sg&&p.groups.filter(function(x){return x.g===sg})[0],
    M=who===kw('f')?bad?'<p class="no" role="alert">'+bad+'</p>':note?'<p class="ok" role="status">'+note+'</p>':'':'';OPN=true;
  if(q)return PLIT.bar({p:P+' › '+p.n.replace(/\s*\(.*/,''),n:q.g,v:rs(q.items),s:tov(q.items.length)})+'<div class="in sk">'+M+'<div class="c">'+skl(q.items,f)+'</div></div>';
  if(p)return PLIT.bar({p:P,n:p.n,v:rs(PI(p)),s:tov(PI(p).length)})+'<div class="in">'+M+'<p class="so">Этих товаров на сайте нет, скидки на них не действуют.'+(nop(PI(p))?' '+cap(cnt(PI(p)))+'.':'')+'</p>'+skb(p)+'</div>';
  if(g)return PLIT.bar({p:P,n:g.n,v:rub(sum(g.items)),s:tov(g.items.length)+', '+num(qty(g.items))+NB+'шт.'})+'<div class="in">'+M+pgb(g.items,1)+'<div class="c">'+disc(g)+list(g.items,f)+'</div></div>';
  return PLIT.bar({p:NM[k],n:f.n,v:A.length?rub(sum(A)):'пусто',z:!A.length,s:A.length?tov(A.length):''})+'<div class="in">'+M+pgb(I,1)+'<p class="so">'+cap(esc(f.hint))+'.'+(f.rest+f.rk?' Ещё '+tov(f.rest+f.rk)+' этой папки в'+NB+OT(k)+'.':'')+
    (to.length?'<em>'+num(to.length)+' предлагаю переложить'+(T.length?' '+inn(FD(to[0].to)):'')+'</em>':'')+nwl(nw)+'</p>'+
    (f.sk.length?(I.length?'<h4>Не на сайте: '+tov(K.length)+', '+rs(K)+'</h4>':'')+PLIT.grid(f.sk.map(function(p){return PLIT.tile({n:p.n,v:rs(PI(p)),z:!sum(PI(p)),s:tov(PI(p).length),a:'data-sb="'+p.id+'"'})})):'')+
    (I.length?(K.length?'<h4>На сайте: '+tov(I.length)+', '+rub(sum(I))+'</h4>':'')+(f.groups?grs(f):'<div class="c">'+its(f)+'</div>'):K.length?'':'<div class="c">Сейчас здесь ничего нет.</div>')+'</div>'}
var cap=function(t){return t.charAt(0).toUpperCase()+t.slice(1)};
/* ---------------- не с сайта: папка внутри папки, в ней группы, в группах товары ---------------- */
var nop=function(I){return I.filter(function(x){return!x.p}).length},cnt=function(I){var n=nop(I);return pl(I.length,'товар','товара','товаров')+(n?n===I.length?', цены в 1С нет':', у '+num(n)+' цены нет':'')},
  rs=function(I){var s=sum(I);return s?rub(s):'цены нет'},qn=function(n){return n%1?String(n).replace('.',','):num(n)};
var skb=function(p){return PLIT.grid(p.groups.slice().sort(function(a,b){return sum(b.items)-sum(a.items)}).map(function(g){return PLIT.tile({n:g.g,v:rs(g.items),z:!sum(g.items),s:tov(g.items.length),a:'data-sg="'+esc(g.g)+'"'})}))};
function skl(L,f){var n=!more&&L.length>10?8:L.length;return L.slice(0,n).map(function(x){return skitm(x,f)}).join('')+(n<L.length?'<button class="tx mr" type="button" data-more="1">Показать ещё '+(L.length-n)+'</button>':'')}
/* ---------------- запчасти для наших клиентов: те же товары папок ниже, отобранные по отпуску через сервисников, инженеров и монтажников ---------------- */
function zpl(F){return F.reduce(function(a,f){return a.concat(IT(f).concat(SI(f)).filter(function(x){return x.zp}).map(function(x){return{x:x,f:f}}))},[])}
var ZN='Запчасти для наших клиентов',zps=function(F){return D.zp?zpl(F):[]},zpx=function(Z){return Z.map(function(z){return z.x})};
function zpt(F){var I=zpx(zps(F));return I.length?PLIT.tile({n:ZN,v:rs(I),s:tov(I.length),c:'sp',a:'data-zp="1"'}):''}
function zpb(F,k){var Z=zps(F),S={},I=zpx(Z),K,q;if(!Z.length)return'';OPN=true;
  Z.forEach(function(z){(S[z.x.zp.g]=S[z.x.zp.g]||[]).push(z)});K=Object.keys(S).map(function(g){return{g:g,L:S[g].sort(function(a,b){return b.x.q*b.x.p-a.x.q*a.x.p}),I:zpx(S[g])}}).sort(function(a,b){return sum(b.I)-sum(a.I)});q=zg&&K.filter(function(x){return x.g===zg})[0];
  if(q){var L=q.L,n=!more&&L.length>10?8:L.length;return PLIT.bar({p:NM[k]+' › '+ZN,n:q.g,v:rs(q.I),s:tov(q.I.length)})+'<div class="in"><div class="c zp">'+L.slice(0,n).map(zpi).join('')+(n<L.length?'<button class="tx mr" type="button" data-more="1">Показать ещё '+(L.length-n)+'</button>':'')+'</div></div>'}
  return PLIT.bar({p:NM[k],n:ZN,v:rs(I),s:tov(I.length)})+'<div class="in"><p class="so">Регулярно уходят через сервисников, инженеров и монтажников. Эти же товары лежат и в других папках «'+NM[k]+'а», в общей сумме они посчитаны один раз.'+(nop(I)?' У '+pl(nop(I),'товара','товаров','товаров')+' цены в 1С нет.':'')+'</p>'+
    PLIT.grid(K.map(function(q){return PLIT.tile({n:q.g,v:rs(q.I),z:!sum(q.I),s:tov(q.I.length),c:'sp',a:'data-zg="'+esc(q.g)+'"'})}))+
      '<p class="n">Берём товар, если его отпускали хотя бы в '+(D.zp.min===2?'два разных дня':D.zp.min+' разных дней')+' за год. У сервисников и инженеров это продажа с их склада в 1С, человек известен точно. У монтажников это накладная по тому же заказу рядом с их выездом: кто забрал товар, 1С не пишет. Списанное в работу сюда не входит, там человека нет.</p></div>'}
function zpi(z){var x=z.x,p=x.zp,u=NB+(typeof x.u==='string'?x.u:'шт.'),sk=typeof x.u==='string',y=sk?x.n12||0:(x.n12||0)+(x.wq||0),wl=function(L){return L.map(function(w){return esc(w[0])+NB+pl(w[1],'раз','раза','раз')}).join(', ')},R=[
    ['Отпускали',pl(p.n,'раз','раза','раз')+' за год, '+qn(p.q)+u],['Последний',day(p.l)+(p.m?', к выезду: ':', ')+esc(p.w)]];
  if(p.s)R.push(['Через кого',wl(p.s)]);if(p.b)R.push(['К выездам',wl(p.b)]);
  if(y)R.push(['Весь расход',qn(y)+u+' за год']);
  R.push(['Лежит',x.in?'<b>'+lies(x.in)+'</b>, с '+day(x.in):x.op?'дольше чем с '+day(x.op):'в 1С не записано'],['Папка','«'+esc(z.f.n)+'»']);
  return'<div class="iw"><div class="it2">'+(x.img?'<img class="ph" loading="lazy" alt="" src="/'+esc(x.img)+'">':'')+'<span class="nm">'+esc(nmx(x.n))+'<small>'+qn(x.q)+u+(x.p?' по '+rub(x.p):'')+'</small></span><b'+(x.p?'>'+rub(x.q*x.p):' class="o">цены нет')+'</b></div><dl>'+R.map(function(r){return'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')+'</dl></div>'}
var lies=function(d){return days(d)<31?pl(days(d),'день','дня','дней'):ago(d).replace(/, [^,]*$/,'')};
function skitm(x,f){var u=NB+x.u,w=x.w12||0,R=[
    x.in?['Куплен',day(x.in)+', лежит <b>'+lies(x.in)+'</b>']:x.op?['Куплен','до '+day(x.op)+', точнее в 1С нет']:['Куплен','в 1С не записано'],
    ['Расход',x.n12?qn(x.n12)+u+' за год'+(w>=x.n12?', всё в работу':w?', из них в работу '+qn(w):'')+(x.ls?', последний '+day(x.ls):''):x.ls?'за год не было, последний '+day(x.ls):'за три года не было']];
  if(x.z)R.push(['Запас',stock(x.z)]);if(x.fl)R.push(['Сайт','галочка в 1С стоит, но товар ещё не вышел']);if(x.hand)R.push(['Папка','выбрана вручную']);
  return'<div class="iw"><div class="it2"><span class="nm">'+esc(nmx(x.n))+'<small>'+qn(x.q)+u+(x.p?' по '+rub(x.p):'')+'</small></span><b'+(x.p?'>'+rub(x.q*x.p):' class="o">цены нет')+'</b></div><dl>'+R.map(function(r){return'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')+'</dl>'+
    (D.ro?'':mv===x.id?skm(x,f):'<div class="bt"><button class="tx" type="button" data-mv="'+esc(x.id)+'">Переложить</button></div>')+(who===kw('m'+x.id)&&bad?'<p class="no" role="alert" style="margin-top:9px">'+bad+'</p>':'')+'</div>'}
var SKF=['lk','md','vp','nw','rd','os','nl'];
function skm(x,f){var t=mt==='auto'?{n:'по расчёту'}:mt&&FD(mt),T=SKF.filter(function(i){return i!==f.id}).map(FD);
  return'<div class="mv"><b>Куда переложить?</b><div class="pp" role="group" aria-label="Куда переложить">'+T.map(function(z){return'<button class="pb" type="button" data-mt="'+z.id+'" aria-pressed="'+(z.id===mt)+'"'+(busy?' disabled':'')+'>'+esc(z.n)+'</button>'}).join('')+(x.hand?'<button class="pb" type="button" data-mt="auto" aria-pressed="'+(mt==='auto')+'"'+(busy?' disabled':'')+'>Пусть решает программа</button>':'')+'</div>'+
    '<div class="yn">'+(t?'<button class="go" type="button" data-go="s"'+(busy?' disabled':'')+'>'+(busy?'Записываю…':mt==='auto'?'Выполнить':'Переложить '+inn(t))+'</button>':'')+'<button class="nogo" type="button" data-un="m"'+(busy?' disabled':'')+'>Не менять</button></div></div>'}
function skf(id){var r=null;D.folders.forEach(function(f){SI(f).forEach(function(x){if(x.id===id)r=[x,f]})});return r}
function move2(id,to){var z=skf(id),au=to==='auto';if(!z||!au&&!FD(to))return;
  send({sk:id,f:au?'':to,v:0},kw('m'+id),function(){var y=skf(id);return!y||(au?!y[0].hand:y[1].id===to&&!!y[0].hand)},function(){mv=mt='';who=kw('f');var y=skf(id);
    note='<b>Готово: '+esc(z[0].n.split(',')[0])+(y?' теперь '+inn(y[1]):' уже не в остатке')+'.</b>'},'товар на прежнем месте')}
function grs(f){return PLIT.grid(f.groups.slice().sort(function(a,b){return sum(b.items)-sum(a.items)}).map(function(g){return PLIT.tile({n:g.n,v:rub(sum(g.items)),s:tov(g.items.length),off:g.pct,p:call(g.items),a:'data-g="'+esc(g.g)+'"'})}))}
var SO={d:['Дорогие',function(a,b){return b.q*b.p-a.q*a.p}],c:['Дешёвые',function(a,b){return a.q*a.p-b.q*b.p}],s:['Давние',function(a,b){return a.rd<b.rd?-1:a.rd>b.rd?1:0}],n:['Свежие',function(a,b){return a.rd<b.rd?1:a.rd>b.rd?-1:0}]};
function its(f){var I=f.items,h=f.pcts.length?disc(FG(f.id,'*')):'';
  if(f.id!=='vz')return h+list(I,f);
  I=I.slice().sort(SO[srt][1]);var A=I.filter(function(x){return x.own}),B=I.filter(function(x){return!x.own});
  return h+'<p class="so">Показать сначала</p><div class="pp" role="group" aria-label="Порядок">'+Object.keys(SO).map(function(k){return'<button class="pb" type="button" data-so="'+k+'" aria-pressed="'+(k===srt)+'">'+SO[k][0]+'</button>'}).join('')+'</div>'+
    (A.length?'<h4>Везли под заказ: '+pl(A.length,'товар','товара','товаров')+', '+rub(sum(A))+'</h4>'+A.map(function(x){return itm(x,f)}).join(''):'')+(B.length?'<h4>Обычные: '+pl(B.length,'товар','товара','товаров')+', '+rub(sum(B))+'</h4>'+B.map(function(x){return itm(x,f)}).join(''):'')}
/* что ждёт решения — наверху */
function list(I,f){var L=I.map(function(x,i){return[x.new?0:x.to?1:2,i,x]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).map(function(z){return z[2]}),w=L.filter(function(x){return x.new||x.to}).length,n=more||L.length<=10?L.length:Math.max(8,w);
  return L.slice(0,n).map(function(x){return itm(x,f)}).join('')+(n<L.length?'<button class="tx mr" type="button" data-more="1">Показать ещё '+(L.length-n)+'</button>':'')}
var nmx=function(n){return n.replace(/\s*\([^)]*$/,'')};   /* название обрезано посреди скобки: хвост убираем */
function itm(x,f){var R=[],B='',t=x.to&&FD(x.to),wt=x.new||x.to;
  if(x.rd)R.push(['Вернули',day(x.rd)+(x.rn<x.q?', '+num(x.rn)+' из '+num(x.q)+NB+'шт.':'')],['Лежит','<b>'+ago(x.rd)+'</b>']);
  else if(!x.u)R.push(['Приехал',x.in?day(x.in):x.raw?'ещё считаю':'в 1С не записано'],['Продажи',x.raw?'ещё считаю':sells(x)]);
  if(!x.rd&&x.z)R.push(['Запас',stock(x.z)]);
  if(x.wo&&!x.rd)R.push(['Списали',num(x.wq)+NB+'шт. за год в работу']);
  if(x.x)R.push(['На сайте','нет, скидка не подействует']);
  if(x.hold)R.push(['Скидка',x.hold+'%, осталась прежняя']);
  if(!D.ro&&!x.u&&!x.x&&!x.raw&&mv!==x.id)B='<div class="bt">'+(wt?'<button class="tx d" type="button" data-ok="'+esc(x.id)+'" data-to="'+(x.new?f.id:x.to)+'"'+(busy?' disabled':'')+'>'+(x.new?'Да, сюда':'Переложить '+inn(t))+'</button>'+(x.new?'':'<button class="tx" type="button" data-ok="'+esc(x.id)+'" data-to="'+f.id+'"'+(busy?' disabled':'')+'>Оставить</button>'):'')+'<button class="tx" type="button" data-mv="'+esc(x.id)+'">'+(wt?'В другую':'Переложить')+'</button></div>';
  return'<div class="iw"><div class="it2">'+(x.img?'<img class="ph" loading="lazy" alt="" src="/'+esc(x.img)+'">':'<span class="ph"></span>')+'<span class="nm">'+esc(nmx(x.n))+'<small>'+(x.u?'б/у, скидка не меняется, ':'')+num(x.q)+NB+'шт. по '+rub(x.p)+(x.np&&x.np!==x.p?', <i>станет'+NB+rub(x.np)+'</i>':'')+why(x)+'</small>'+(x.new?'<em>'+(x.raw?'Новый на сайте, идёт проверка':'Новый на сайте, скидки пока нет')+'</em>':'')+'</span><b>'+rub(x.q*x.p)+'</b></div>'+
    (R.length?'<dl>'+R.map(function(r){return'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')+'</dl>':'')+B+(mv===x.id&&!D.ro?mbox(x,f):'')+(who===kw('m'+x.id)&&bad?'<p class="no" role="alert" style="margin:9px 0 0 48px">'+bad+'</p>':'')+'</div>'}
/* скидка товара в папке t: у «Ликвида» и «Неликвида» по группе товара */
var pin=function(x,t){return t.groups?(t.set||{})[x.g]||0:t.pct||0};
function mbox(x,f){var T=D.folders.filter(function(t){return t.pcts.length&&(x.new||t.id!==f.id)&&(t.id!=='vz'||x.rd)}),t=mt&&FD(mt),c=x.new?0:x.hold||pin(x,f),p=t?pin(x,t):0;
  return'<div class="mv"><b>Куда переложить?</b><div class="pp" role="group" aria-label="Куда переложить">'+T.map(function(z){return'<button class="pb" type="button" data-mt="'+z.id+'" aria-pressed="'+(z.id===mt)+'"'+(busy?' disabled':'')+'>'+esc(z.n)+'</button>'}).join('')+'</div>'+
    (t?'<p>'+(p?p===c?'Скидка останется '+c+'%, цена не изменится.':'Там скидка '+p+'%, она будет и у этого товара. Сейчас '+(c?c+'%':'как у всех')+'.':c?'Там своей скидки нет, поэтому останутся прежние '+c+'%.':'Цена не изменится.')+'</p>':'')+
    '<div class="yn">'+(t?'<button class="go" type="button" data-go="m"'+(busy?' disabled':'')+'>'+(busy?'Записываю…':'Переложить '+inn(t))+'</button>':'')+'<button class="nogo" type="button" data-un="m"'+(busy?' disabled':'')+'>Не менять</button></div></div>'}
function item(id){var r=null;D.folders.forEach(function(f){IT(f).forEach(function(x){if(x.id===id&&!x.x)r=[x,f]})});return r}
function move1(id,to){var z=item(id),t=FD(to);if(!z||!t)return;var x=z[0],same=z[1].id===to&&!x.new;
  send({mv:id,f:to,v:0},kw('m'+id),function(){var y=item(id);return!y||y[1].id===to&&!y[0].new&&!(same&&y[0].to)},function(){mv=mt='';who=kw('f');var y=item(id);
    note='<b>Готово: '+esc(x.n.split(',')[0])+(same?' остаётся здесь':' теперь '+inn(t))+'.</b>'+(same?' Больше не предложу.':y&&y[0].np&&y[0].np!==y[0].p?' Цена на сайте поменяется в течение часа.':' Цена на сайте прежняя.')},'товар на прежнем месте')}
/* сроки и порог цены: меняют только предложения */
var MW=function(c,v){var t=c.t.replace('{}',c.k==='dor'?num(v):v);return/^до|^больше/.test(t)?t:t.replace(/месяц\S*/,pl(v,'месяц','месяца','месяцев').split(NB)[1])};
function conf(k){OPN=true;return PLIT.bar({p:NM[k],n:'Настройки'})+'<div class="in"><div class="c">'+D.cfg.map(function(c){var on=ck===c.k,p=cv!=null?cv:c.v,w=who==='c'+c.k;
    return'<div class="sc"><button class="st" type="button" data-ck="'+c.k+'" aria-expanded="'+on+'"'+(D.ro?' disabled':'')+'><span>'+esc(c.n)+'</span><b>'+MW(c,c.v)+'</b></button>'+
      (on?'<div class="pp" role="group" aria-label="'+esc(c.n)+'">'+c.o.map(function(v){return'<button class="pb" type="button" data-cv="'+v+'" aria-pressed="'+(v===p)+'"'+(busy?' disabled':'')+'>'+num(v)+'</button>'}).join('')+'</div>'+(p!==c.v?'<div class="cf">Поставить '+MW(c,p)+'? Поменяются только предложения, товары с сайта останутся в своих папках.'+(D.skx?' Товары не с сайта разложатся заново.':'')+'<div><button class="go" type="button" data-go="c"'+(busy?' disabled':'')+'>'+(busy?'Записываю…':'Выполнить')+'</button><button class="nogo" type="button" data-un="c">Не менять</button></div></div>':''):'')+
      (w&&bad?'<p class="no" role="alert">'+bad+'</p>':w&&note?'<p class="ok" role="status">'+note+'</p>':'')+'</div>'}).join('')+'</div><p class="n">Эти числа предложила программа. По ним она решает, что предложить переложить.</p></div>'}
function putc(){var k=ck,v=cv,get=function(){return D.cfg.filter(function(c){return c.k===k})[0]},b={};if(v==null)return;b[k]=v;
  send({cfg:b,v:0},'c'+k,function(){return get().v===v},function(){ck='';cv=null;note='<b>Готово: '+MW(get(),v)+'.</b> Предложения пересчитаны.'},'осталось '+MW(get(),get().v))}
function foc(s){var b=box(sec),e=b&&b.querySelector(s);if(e)e.focus({preventScroll:true})}
/* на уровень выше; возвращает, какую папку мы закрыли: на неё вернётся выделение */
var b0=function(){return box(sec)},fresh=function(){mv=mt=ck='';cv=pick=null;ed=more=false};
function up(){var s;fresh();note=bad='';if(cf){cf=false;return'[data-cf]'}if(zg){s='[data-zg="'+zg+'"]';zg='';return s}if(zo){zo=false;return'[data-zp]'}if(sg){s='[data-sg="'+sg+'"]';sg='';return s}if(sb){s='[data-sb="'+sb+'"]';sb='';return s}if(open){s='[data-g="'+open+'"]';open='';return s}s='[data-f="'+fo+'"]';fo='';return s}
function shut(k){if(sec!==k||!(cf||zo||fo||open)||busy)return false;fresh();note=bad='';cf=zo=false;zg=sb=sg=open=fo='';draw();return true}
['lk','nl'].forEach(function(k){PLIT.reg(k,function(){return shut(k)})});
function tap(e){var b=e.target.closest('button');if(!b||busy)return;var d=b.dataset,k=b.closest('.lkb').dataset.k;
  if(k!==sec){sec=k;zo=cf=false;zg='';sb=sg=open=fo=mv=mt=ck='';cv=pick=null;ed=more=false;note=bad=''}   /* другая папка: чужая группа и невыставленный процент не переезжают */
  if(d.r)return void load();
  if(d.up){var s=up();draw();PLIT.at(b0(),0);return foc(s)}
  if(d.zp||d.zg||d.cf||d.f||d.sb||d.sg||d.g){if(d.zp){zo=true;zg=''}else if(d.zg)zg=d.zg;else if(d.cf)cf=true;else if(d.f){fo=d.f;sb=sg=open=''}else if(d.sb){sb=d.sb;sg=open=''}else if(d.sg)sg=d.sg;else{sb=sg='';open=d.g}
    fresh();if(!d.g||who!==kw(open))note=bad='';draw();PLIT.at(b0(),1);return foc('.plb')}
  if(d.so){srt=d.so;draw();return foc('[data-so="'+srt+'"]')}
  if(d.mv){mv=d.mv;mt='';note=bad='';draw();return foc('.mv .pb')}
  if(d.mt){mt=d.mt;note=bad='';draw();return foc('[data-mt="'+mt+'"]')}
  if(d.ok)return move1(d.ok,d.to);
  if(d.ck){ck=ck===d.ck?'':d.ck;cv=null;note=bad='';draw();return foc('[data-ck="'+d.ck+'"]')}
  if(d.cv){cv=+d.cv;note=bad='';draw();return foc('[data-cv="'+cv+'"]')}
  if(d.un==='m'){mv=mt='';note=bad='';return draw()}
  if(d.un==='c'){cv=null;note=bad='';return draw()}
  if(d.go==='m')return move1(mv,mt);
  if(d.go==='s')return move2(mv,mt);
  if(d.go==='c')return putc();
  if(d.more){more=true;return draw()}
  if(d.ed){ed=!ed;pick=null;note=bad='';draw();return foc('[data-ed]')}
  if(d.p){pick=+d.p;note=bad='';draw();return foc('[data-p="'+pick+'"]')}
  if(d.un){pick=null;note=bad='';draw();return foc('.pp [aria-pressed=true]')}
  if(d.go)put()}

/* страница перерисовывается сама: открытая группа и выбранный процент остаются */
function mount(o){Object.assign(O,o||{});if(!document.getElementById('lkcss')){var s=document.createElement('style');s.id='lkcss';s.textContent=CSS;document.head.appendChild(s)}
  ['lk','nl'].forEach(function(k){var b=box(k);if(b)b.onclick=tap});draw();if(!busy&&(!D||Date.now()-AT>60000))load()}
/* что лежит на свободном складе и не видно на сайте: ключи 1С, у «Возвратов» первые 8 знаков. null: сервер ещё не ответил */
function free(){if(err()||!D.folders||!D.skx)return null;return D.folders.reduce(function(a,f){return a.concat(SI(f),IT(f).filter(function(x){return x.x}))},[]).map(function(x){return x.id})}
window.LKSV={mount:mount,free:free,list:function(k){return err()||!LST(k)?null:D.folders?FS(k).reduce(function(a,f){return a.concat(IT(f))},[]):all(k)},refresh:function(){return busy?Promise.resolve():load()}};   /* refresh: обновление сводки жестом */
/* плашки на главной (glavnaya.js). Путь: f= папка, g= группа, s= раздел «не с сайта», q= группа в нём, zp запчасти, zg= их раздел, cf настройки. get отдаёт то же, что рисует папка: её же функции, только плашку не рисуем, а забираем */
LKSV.pin={on:function(){return!!(D&&D.ready&&D.folders)},busy:function(){return busy},
  own:function(d){return d.f?'f='+d.f:d.g?'g='+d.g:d.sb?'s='+d.sb:d.sg?'q='+d.sg:d.zp?'zp':d.zg?'zg='+d.zg:d.cf?'cf':''},
  at:function(k){return sec!==k?[]:cf?['cf']:zo?zg?['zp','zg='+zg]:['zp']:fo?['f='+fo].concat(sb?['s='+sb].concat(sg?['q='+sg]:[]):open?['g='+open]:[]):[]},
  get:function(k,P){if(ST===''||ST==='ok'&&!D.ready)return'wait';if(!LKSV.pin.on())return'err';
    var F=FS(k),v=function(t){return(P.filter(function(x){return x.indexOf(t+'=')===0})[0]||'').slice(t.length+1)},f,g,p,I,o=null,w=NM[k],T=PLIT.tile;PLIT.tile=function(x){o=o||x;return''};
    try{if(P[0]==='cf')o={n:'Настройки',v:'сроки и цены',z:1};
      else if(P[0]==='zp'){if(P[1]){w=ZN;I=zpx(zps(F)).filter(function(x){return x.zp.g===v('zg')});if(I.length)o={n:v('zg'),v:rs(I),z:!sum(I),s:tov(I.length)}}else zpt(F)}
      else if(f=F.filter(function(x){return x.id===v('f')})[0]){
        if(!P[1])ftile(f);
        else if(v('g')){w=f.n;g=(f.groups||[]).filter(function(x){return x.g===v('g')&&x.items.length});if(g.length)grs({groups:g})}
        else if(p=(f.sk||[]).filter(function(x){return x.id===v('s')})[0]){if(!v('q')){w=f.n;o={n:p.n,v:rs(PI(p)),z:!sum(PI(p)),s:tov(PI(p).length)}}else{w=p.n.replace(/\s*\(.*/,'');g=p.groups.filter(function(x){return x.g===v('q')});if(g.length)skb({groups:g})}}}
    }finally{PLIT.tile=T}
    return o?Object.assign({},o,{a:'',w:w}):'none'},
  go:function(k,P){if(busy)return false;sec=k;zo=cf=false;zg=sb=sg=open=fo='';fresh();note=bad='';
    P.forEach(function(x){var i=x.indexOf('='),a=i<0?x:x.slice(0,i),b=x.slice(i+1);if(a==='cf')cf=true;else if(a==='zp')zo=!!(D&&D.folders&&zps(FS(k)).length);else if(a==='zg')zg=b;else if(a==='f')fo=b;else if(a==='g')open=b;else if(a==='s')sb=b;else if(a==='q')sg=b});draw();return true}};
})();
