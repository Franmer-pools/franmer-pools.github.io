/* «Ликвид» и «Неликвид» в «Сводке» (25.12, Артём: «Можешь вообще сделать разделы ликвид и не ликвид. Я захожу в раздел, и там я уже назначаю скидку»).
   Две папки в ряду сверху, плитки рисует страница (index.html, dt), здесь сумма на плитке и содержимое. Внутри группы, нажал: товары. Скидка — одна строка внутри группы («это не главное, что возглавляет»),
   проценты видно только по «Изменить», записывает только «Поставить». Данные и скидки: /stock?lk=1, ликвид в groups, неликвид в rest. Нет rest — сервер его ещё не умеет, так и пишем.
   Убрать: стереть в index.html строку со script likvid-sv.js, обе папки пропадут, остальное работает. Связь пропала после нажатия: не гадаем, а спрашиваем сервер, что записано. */
(function(){'use strict';
if(window.LKSV)return;
var O={code:function(){return''},hosts:[]},HI=0,D=null,ST='',MS='',AT=0,sec='',open='',more=false,ed=false,pick=null,busy=false,note='',bad='',who='',seq=0;
var box=function(k){return document.querySelector('.lkb[data-k='+k+']')},NB='\u00a0';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var num=function(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,NB)},rub=function(n){return num(n)+NB+'₽'};
var mln=function(n){return n>=1e6?(n/1e6).toFixed(1).replace('.',',').replace(',0','')+NB+'млн'+NB+'₽':rub(n)};
var pl=function(n,a,b,c){var x=n%100,y=n%10;return num(n)+NB+(x>10&&x<20?c:y===1?a:y>1&&y<5?b:c)};
var sum=function(L){return L.reduce(function(s,x){return s+x.q*x.p},0)},qty=function(L){return L.reduce(function(s,x){return s+x.q},0)};
var LST=function(k){return k==='nl'?D.rest:D.groups},NM={lk:'Ликвид',nl:'Неликвид'};
var all=function(k){return LST(k).reduce(function(a,g){return a.concat(g.items)},[])},G=function(id){return(LST(sec)||[]).filter(function(x){return x.g===id})[0]},cur=function(g){return g&&g.pct||0},PC={lk:[5,10,15,20],nl:[5,10,15,20,30,50]},PN=function(p){return p?p+'%':'как у всех'};   /* 0 — своей скидки у группы нет, цены по общему правилу */
var CH='<svg class="lkc" width="8" height="13" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m1.5 1.5 6 6-6 6"/></svg>';
var CSS='.lkb .g+.g{box-shadow:0 -1px 0 #edf1f8}.lkb .gh{display:flex;align-items:center;gap:10px;width:100%;padding:10px 0;text-align:left}.lkb .g:first-child .gh{padding-top:3px}.lkb .g:last-child .gh[aria-expanded=false]{padding-bottom:3px}'+
'.lkb .nm{flex:1;min-width:0;font-weight:600;font-size:15px;line-height:1.3}.lkb small{display:block;margin-top:2px;font-weight:400;font-size:13px;line-height:1.35;color:var(--mut)}'+
'.lkb .gh>b{flex:none;font-weight:650;font-size:15px;white-space:nowrap}'+
'.lkb .lkc{flex:none;color:#93a2b8;transition:transform .18s}.lkb [aria-expanded=true]>.lkc{transform:rotate(90deg)}'+
'.lkb .sr{display:flex;align-items:center;gap:7px;padding:9px 0 11px;box-shadow:0 -1px 0 #edf1f8;font-size:14px;color:var(--mut)}.lkb .sr b{font-weight:600;color:var(--ink)}.lkb .tx{padding:7px 13px;border-radius:11px;background:#e3edfb;color:var(--blue);font-weight:600;font-size:14px;line-height:1.3}.lkb .sr .tx{margin-left:auto}.lkb .mr{margin:9px 0 11px}.lkb .tx.q{color:var(--mut);font-weight:400}'+
'.lkb .pp{display:flex;flex-wrap:wrap;gap:6px;padding-bottom:10px}.lkb .pb{display:flex;align-items:center;justify-content:center;min-width:52px;min-height:36px;padding:4px 10px;border-radius:10px;background:#eff4fc;font-weight:500;font-size:14px;line-height:1.2}.lkb .pb[aria-pressed=true]{background:#d3e4fb;color:var(--blue);font-weight:650}.lkb .pb:disabled{opacity:.6}'+
'.lkb .cf>b{font-weight:650}.lkb .cf{padding-bottom:9px;font-size:14px;line-height:1.4}.lkb .cf div{display:flex;gap:8px;margin-top:10px}.lkb .go,.lkb .nogo{min-height:46px;padding:8px 18px;border-radius:12px;font-size:16px;line-height:1.2;text-align:center}.lkb .go,.lkb .nogo{display:flex;align-items:center;justify-content:center;margin:0}.lkb .go{flex:1;background:var(--blue);color:#fff;font-weight:650}.lkb .nogo{flex:none;background:#eff4fc;color:var(--ink);font-weight:500}.lkb .ok,.lkb .no{padding-bottom:10px;font-size:14px;line-height:1.4;color:#0b6b3a}.lkb .no{color:#a3480a}.lkb .ok b,.lkb .no b{font-weight:650}'+
'.lkb .it2{display:flex;align-items:center;gap:10px;padding:9px 0}.lkb .it2+.it2{box-shadow:0 -1px 0 #edf1f8}.lkb .it2 .nm{font-weight:400;font-size:14px}.lkb .it2>b{flex:none;font-weight:650;font-size:15px;white-space:nowrap}.lkb .it2 i{font-style:normal;color:#0b6b3a;font-weight:600}'+
'.lkb .ph{flex:none;width:38px;height:38px;object-fit:contain;border-radius:8px}@media(prefers-reduced-motion:reduce){.lkb .lkc{transition:none}}';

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
  t.className=e||!A.length?'o':'';t.textContent=e?ST===''?'смотрю…':'нет данных':A.length?mln(sum(A)).replace(/(млн).*/,'$1'):'пусто';if(h)h.textContent=e||(A.length?rub(sum(A))+', '+pl(A.length,'товар','товара','товаров'):'сейчас нет')}
function draw(){['lk','nl'].forEach(function(k){var b=box(k);if(b){row(k);b.innerHTML=body(k)}})}
var say=function(b,t){return'<div class="c"><b style="font-weight:600">'+b+'</b><p class="f">'+t+'</p></div>'};
function body(k){var L;
  if(ST==='')return'<div class="c"><p class="mut">Смотрю, что есть на складе…</p></div>';
  if(ST==='err')return'<div class="c bad"><b>'+NM[k]+' не открылся</b><p>'+esc(MS)+' Остальная сводка работает.</p><button class="lk" type="button" data-r="1">Попробовать ещё раз</button></div>';
  if(ST==='off'||D.ready&&!LST(k))return say('Раздел ещё не подключён на сервере','Как подключат, здесь появятся товары и скидки. Делать ничего не нужно.');
  if(!D.ready)return say('Рейтинг ещё считается','Сервер читает расчёты из 1С, это несколько минут. Открой сводку чуть позже.');
  L=LST(k);if(!all(k).length)return'<div class="c">Сейчас таких товаров на сайте нет.</div>';
  return'<div class="c">'+L.slice().sort(function(a,b){return sum(b.items)-sum(a.items)}).map(function(g){return grp(g,k)}).join('')+'</div><p class="n">'+(k==='lk'?D.m6?'Эти товары за последние 6 месяцев чаще всего были в расчётах и продажах.':'Эти товары чаще других берут в расчётах с 1 января.':D.m6?'Эти товары за последние 6 месяцев в расчётах и продажах были реже.':'Эти товары в расчётах берут редко.')+' Суммы по ценам сайта, скидка уже вычтена.</p>'}
function grp(g,k){var on=sec===k&&open===g.g,I=g.items,n=on&&!more&&I.length>10?8:I.length;
  var h='<div class="g'+(on?' on':'')+'"><button class="gh" type="button" data-g="'+esc(g.g)+'" aria-expanded="'+on+'"><span class="nm">'+esc(g.n)+'<small>'+pl(I.length,'товар','товара','товаров')+', '+num(qty(I))+NB+'шт.</small></span><b>'+rub(sum(I))+'</b>'+CH+'</button>';
  if(!on)return h+'</div>';
  return h+I.slice(0,n).map(function(x){return'<div class="it2">'+(x.img?'<img class="ph" loading="lazy" alt="" src="/'+esc(x.img)+'">':'<span class="ph"></span>')+'<span class="nm">'+esc(x.n)+'<small>'+(x.u?'б/у, скидка не меняется, ':'')+num(x.q)+NB+'шт. по '+rub(x.p)+(x.np&&x.np!==x.p?', <i>станет'+NB+rub(x.np)+'</i>':'')+why(x)+'</small></span><b>'+rub(x.q*x.p)+'</b></div>'}).join('')+
    (n<I.length?'<button class="tx mr" type="button" data-more="1">Показать ещё '+(I.length-n)+'</button>':'')+disc(g)+'</div>'}
/* почему на товаре не ровно назначенный процент */
function why(x){return x.why==='z'?'. На сайте '+(x.sd?'−'+x.sd+'%':'без скидки')+': ниже закупки не опускаем':x.why==='n'?'. Цена ниже, но процента не видно: сравнить не с чем':''}
function lim(g,p){var l=g.lim&&g.lim[p]||[0,0];return(l[0]?' У '+pl(l[0],'товара','товаров','товаров')+' процент выйдет меньше: ниже закупки цену не опускаем.':'')+(l[1]?' У '+pl(l[1],'товара','товаров','товаров')+' цена снизится, но процента не будет видно: сравнить не с чем.':'')}
/* скидка: строка под товарами; проценты видно только после «Изменить» */
/* что станет с ценами, словами до нажатия. Б/у скидка не касается; кто упёрся в закупку при меньшей из двух скидок, у того цена та же.
   Без своей скидки цены идут по общему правилу (до 20%, у части меньше), поэтому там без числа */
function move(g,p,c){var n=g.items.filter(function(x){return!x.u}).length,z=function(k){return((g.lim||{})[k]||[0])[0]},d=(p||20)-(c||20);
  if(!n)return'Цены не поменяются: здесь только б/у.';
  if(p&&c){n-=z(Math.min(p,c));return n>0?'Цены на '+pl(n,'товар','товара','товаров')+' на сайте '+(d<0?'вырастут':'снизятся')+'.':'Цены не поменяются: ниже закупки не опускаем.'}
  if(p>20&&z(20)>=n)return'Цены не поменяются: ниже закупки не опускаем.';
  return!d?'Цены на сайте почти не поменяются.':d<0?'Цены на сайте вырастут'+(c?'.':' почти у всех товаров группы.'):'Цены на сайте снизятся.'}
function disc(g){var c=cur(g),p=pick!=null?pick:c,w=who===sec+g.g,h='<div class="sr"><span>Скидка на группу</span><b>'+PN(c)+'</b>'+(D.ro||busy?'':'<button class="tx" type="button" data-ed="1" aria-expanded="'+ed+'">'+(ed?'Закрыть':'Изменить')+'</button>')+'</div>';
  if(ed&&!D.ro){h+='<div class="pp" role="group" aria-label="Скидка на группу">'+PC[sec].concat(c?[0]:[]).map(function(x){return'<button class="pb" type="button" data-p="'+x+'" aria-pressed="'+(x===p)+'"'+(busy?' disabled':'')+'>'+(x?x+'%':'Как у всех')+'</button>'}).join('')+'</div>';
    if(busy)h+='<p class="cf" role="status">Записываю: '+PN(p)+'…</p>';
    else if(p!==c)h+='<div class="cf">Сейчас скидка '+(c?c+'%':'до 20%, как у всех')+'. '+(p?'Поставить '+p+'%?':'Убрать её?')+'<br><b>'+move(g,p,c)+'</b>'+(p?lim(g,p):' Скидка будет до 20%, как у всех товаров.')+'<div><button class="go" type="button" data-go="1">Выполнить</button><button class="nogo" type="button" data-un="1">Не менять</button></div></div>'}
  return h+(w&&bad?'<p class="no" role="alert">'+bad+'</p>':w&&note?'<p class="ok" role="status">'+note+'</p>':g.wait&&!busy?'<p class="cf mut">Скидка записана, цены на сайте ещё меняются.</p>':'')}

function put(){var g=open,p=pick;if(busy||!g||p==null)return;var n=G(g),was=cur(n),nm='«'+esc(n.n)+'»';busy=true;who=sec+g;note=bad='';seq++;draw();
  ask(sec==='nl'?{g:g,pct:p,v:0,nl:1}:{g:g,pct:p,v:0}).then(function(r){
    if(r&&r.net)return ask().then(function(z){return{z:z,net:1}});   /* ответа нет: узнаём, что записано на самом деле */
    return{z:r}}).then(function(o){busy=false;var ok=take(o.z),c=ok?cur(G(g)):null;
    if(ok&&c===p){pick=null;ed=false;note='<b>Готово: '+(p?'скидка '+p+'% на группу '+nm:'скидка с группы '+nm+' убрана')+'.</b> '+(G(g)&&G(g).wait?'Цены на сайте поменяются в течение часа.':'');if(O.on)O.on()}
    else if(ok)bad='<b>Не записалось, скидка прежняя: '+PN(c)+'.</b> Нажми «Выполнить» ещё раз.';
    else if(o.net){bad='<b>Связь пропала, не знаю, записалась ли скидка.</b> Проверь интернет и нажми «Выполнить» ещё раз: дважды она не сложится.'}
    else bad='<b>Не записалось, скидка прежняя: '+PN(was)+'.</b> '+esc(String(o.z&&o.z.message||'Сервер не принял').replace(/[.\s]+$/,''))+'. Можно попробовать ещё раз.';
    draw()})}
function foc(s){var b=box(sec),e=b&&b.querySelector(s);if(e)e.focus({preventScroll:true})}
function tap(e){var b=e.target.closest('button');if(!b||busy)return;var d=b.dataset,k=b.closest('.lkb').dataset.k;
  if(k!==sec){sec=k;open='';pick=null;ed=more=false;note=bad=''}   /* другая папка: чужая группа и невыставленный процент не переезжают */
  if(d.r)return void load();
  if(d.g){open=open===d.g?'':d.g;pick=null;ed=more=false;if(who!==sec+open)note=bad='';draw();return foc('[data-g="'+d.g+'"]')}
  if(d.more){more=true;return draw()}
  if(d.ed){ed=!ed;pick=null;note=bad='';draw();return foc('[data-ed]')}
  if(d.p){pick=+d.p;note=bad='';draw();return foc('[data-p="'+pick+'"]')}
  if(d.un){pick=null;note=bad='';draw();return foc('.pp [aria-pressed=true]')}
  if(d.go)put()}

/* страница перерисовывается сама: открытая группа и выбранный процент остаются */
function mount(o){Object.assign(O,o||{});if(!document.getElementById('lkcss')){var s=document.createElement('style');s.id='lkcss';s.textContent=CSS;document.head.appendChild(s)}
  ['lk','nl'].forEach(function(k){var b=box(k);if(b)b.onclick=tap});draw();if(!busy&&(!D||Date.now()-AT>60000))load()}
window.LKSV={mount:mount,refresh:function(){return busy?Promise.resolve():load()}};   /* refresh: обновление сводки жестом */
})();
