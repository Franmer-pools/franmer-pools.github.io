/* «Ликвид» и «Неликвид» в «Сводке» (25.12, Артём: «Можешь вообще сделать разделы ликвид и не ликвид. Я захожу в раздел, и там я уже назначаю скидку»).
   Две строки с суммой и числом товаров на сайте. Нажал: группы, ещё раз: товары. Скидка — одна строка внутри группы («это не главное, что возглавляет»),
   проценты видно только по «Изменить», записывает только «Поставить». Данные и скидки: /stock?lk=1, ликвид в groups, неликвид в rest. Нет rest — сервер его ещё не умеет, так и пишем.
   Убрать: vstroit.py … ubrat, остальное работает как прежде. Связь пропала после нажатия: не гадаем, а спрашиваем сервер, что записано. */
(function(){'use strict';
if(window.LKSV)return;
var O={code:function(){return''},hosts:[]},HI=0,D=null,ST='',MS='',AT=0,sec='',open='',more=false,ed=false,pick=null,busy=false,note='',bad='',who='',seq=0;
var $=function(i){return document.getElementById(i)},NB='\u00a0';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var num=function(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,NB)},rub=function(n){return num(n)+NB+'₽'};
var mln=function(n){return n>=1e6?(n/1e6).toFixed(1).replace('.',',').replace(',0','')+NB+'млн'+NB+'₽':rub(n)};
var pl=function(n,a,b,c){var x=n%100,y=n%10;return num(n)+NB+(x>10&&x<20?c:y===1?a:y>1&&y<5?b:c)};
var sum=function(L){return L.reduce(function(s,x){return s+x.q*x.p},0)},qty=function(L){return L.reduce(function(s,x){return s+x.q},0)};
var LST=function(k){return k==='nl'?D.rest:D.groups},NM={lk:'Ликвид',nl:'Неликвид'};
var all=function(k){return LST(k).reduce(function(a,g){return a.concat(g.items)},[])},G=function(id){return(LST(sec)||[]).filter(function(x){return x.g===id})[0]},cur=function(g){return g&&g.pct||20};
var CH='<svg class="lkc" width="8" height="13" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m1.5 1.5 6 6-6 6"/></svg>';
var CSS='#lkb .g+.g{box-shadow:0 -1px 0 #edf1f8}#lkb .gh{display:flex;align-items:center;gap:10px;width:100%;padding:10px 0;text-align:left}#lkb .g:first-child .gh{padding-top:3px}#lkb .g:last-child .gh[aria-expanded=false]{padding-bottom:3px}'+
'#lkb .nm{flex:1;min-width:0;font-weight:600;font-size:15px;line-height:1.3}#lkb small{display:block;margin-top:2px;font-weight:400;font-size:13px;line-height:1.35;color:var(--mut)}'+
'#lkb .gh>b{flex:none;font-weight:650;font-size:15px;white-space:nowrap}#lkb .sh{padding:0}#lkb .sh .nm{font-weight:750;font-size:17px}#lkb .sh>b{font-weight:750;font-size:17px}#lkb .in{margin-top:9px;box-shadow:0 -1px 0 #edf1f8}#lkb .in .g:first-child .gh{padding-top:12px}'+
'#lkb .lkc{flex:none;color:#93a2b8;transition:transform .18s}#lkb [aria-expanded=true]>.lkc{transform:rotate(90deg)}'+
'#lkb .sr{display:flex;align-items:baseline;gap:7px;padding:9px 0 11px;box-shadow:0 -1px 0 #edf1f8;font-size:14px;color:var(--mut)}#lkb .sr b{font-weight:600;color:var(--ink)}#lkb .tx{padding:4px 0;color:var(--blue);font-weight:600;font-size:14px}#lkb .mr{padding:9px 0}#lkb .tx.q{color:var(--mut);font-weight:400}'+
'#lkb .pp{display:flex;gap:6px;padding-bottom:10px}#lkb .pb{display:flex;align-items:center;justify-content:center;min-width:52px;min-height:36px;padding:4px 10px;border-radius:10px;background:#eff4fc;font-weight:500;font-size:14px;line-height:1.2}#lkb .pb[aria-pressed=true]{background:#d3e4fb;color:var(--blue);font-weight:650}#lkb .pb:disabled{opacity:.6}'+
'#lkb .cf{padding-bottom:9px;font-size:14px;line-height:1.4}#lkb .cf div{display:flex;gap:20px;margin-top:3px}#lkb .ok,#lkb .no{padding-bottom:10px;font-size:14px;line-height:1.4;color:#0b6b3a}#lkb .no{color:#a3480a}#lkb .ok b,#lkb .no b{font-weight:650}'+
'#lkb .it2{display:flex;align-items:center;gap:10px;padding:9px 0}#lkb .it2+.it2{box-shadow:0 -1px 0 #edf1f8}#lkb .it2 .nm{font-weight:400;font-size:14px}#lkb .it2>b{flex:none;font-weight:650;font-size:15px;white-space:nowrap}#lkb .it2 i{font-style:normal;color:#0b6b3a;font-weight:600}'+
'#lkb .ph{flex:none;width:38px;height:38px;object-fit:contain;border-radius:8px}@media(prefers-reduced-motion:reduce){#lkb .lkc{transition:none}}';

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
function row(k){var t=k==='nl'?$('lkn'):$('lkt');if(!t)return;var e=err()||(LST(k)?'':'ещё не подключён'),A=e?[]:all(k);
  t.innerHTML='<span>'+NM[k]+' на сайте</span>'+(e?'<b class="o">'+e+'</b>':A.length?'<b>'+mln(sum(A))+'<i>'+pl(A.length,'товар','товара','товаров')+'</i></b>':'<b class="o">сейчас нет</b>')}
function draw(){var b=$('lkb');if(!b)return;row('lk');row('nl');
  if(ST==='')return b.innerHTML='<div class="c"><p class="mut">Смотрю, что есть на складе…</p></div>';
  if(ST==='off')return b.innerHTML='<div class="c"><b style="font-weight:600">Раздел ещё не подключён на сервере</b><p class="f">Как подключат, здесь появятся товары и скидки. Делать ничего не нужно.</p></div>';
  if(ST==='err'){b.innerHTML='<div class="c bad"><b>Ликвид не открылся</b><p>'+esc(MS)+' Остальная сводка работает.</p><button class="lk" type="button" data-r="1">Попробовать ещё раз</button></div>';return}
  if(!D.ready)return b.innerHTML='<div class="c"><b style="font-weight:600">Рейтинг ещё считается</b><p class="f">Сервер читает расчёты из 1С, это несколько минут. Открой сводку чуть позже.</p></div>';
  b.innerHTML=part('lk')+part('nl')+'<p class="n">Ликвид чаще других берут в расчётах с 1 января. Суммы по ценам сайта, скидка уже вычтена.</p>'}
function part(k){var L=LST(k),on=sec===k,A;
  if(!L)return'<div class="c"><div class="gh sh"><span class="nm">'+NM[k]+'<small>ещё не подключён на сервере</small></span></div></div>';
  A=all(k);if(!A.length)return'<div class="c"><div class="gh sh"><span class="nm">'+NM[k]+'<small>сейчас таких товаров на сайте нет</small></span></div></div>';
  return'<div class="c"><button class="gh sh" type="button" data-s="'+k+'" aria-expanded="'+on+'"><span class="nm">'+NM[k]+'<small>'+pl(A.length,'товар','товара','товаров')+' на сайте</small></span><b>'+rub(sum(A))+'</b>'+CH+'</button>'+
    (on?'<div class="in">'+L.slice().sort(function(a,b){return sum(b.items)-sum(a.items)}).map(grp).join('')+'</div>':'')+'</div>'}
function grp(g){var on=open===g.g,I=g.items,n=on&&!more&&I.length>10?8:I.length;
  var h='<div class="g'+(on?' on':'')+'"><button class="gh" type="button" data-g="'+esc(g.g)+'" aria-expanded="'+on+'"><span class="nm">'+esc(g.n)+'<small>'+pl(I.length,'товар','товара','товаров')+', '+num(qty(I))+NB+'шт.</small></span><b>'+rub(sum(I))+'</b>'+CH+'</button>';
  if(!on)return h+'</div>';
  return h+I.slice(0,n).map(function(x){return'<div class="it2">'+(x.img?'<img class="ph" loading="lazy" alt="" src="/'+esc(x.img)+'">':'<span class="ph"></span>')+'<span class="nm">'+esc(x.n)+'<small>'+(x.u?'б/у, скидка не меняется, ':'')+num(x.q)+NB+'шт. по '+rub(x.p)+(x.np&&x.np!==x.p?', <i>станет'+NB+rub(x.np)+'</i>':'')+'</small></span><b>'+rub(x.q*x.p)+'</b></div>'}).join('')+
    (n<I.length?'<button class="tx mr" type="button" data-more="1">Показать ещё '+(I.length-n)+'</button>':'')+disc(g)+'</div>'}
/* скидка: строка под товарами; проценты видно только после «Изменить» */
function disc(g){var c=cur(g),p=pick!=null?pick:c,w=who===sec+g.g,h='<div class="sr"><span>Скидка на группу</span><b>'+c+'%</b>'+(D.ro||busy?'':'<button class="tx" type="button" data-ed="1" aria-expanded="'+ed+'">'+(ed?'Закрыть':'Изменить')+'</button>')+'</div>';
  if(ed&&!D.ro){h+='<div class="pp" role="group" aria-label="Скидка на группу">'+[5,10,15,20].map(function(x){return'<button class="pb" type="button" data-p="'+x+'" aria-pressed="'+(x===p)+'"'+(busy?' disabled':'')+'>'+x+'%</button>'}).join('')+'</div>';
    if(busy)h+='<p class="cf" role="status">Записываю скидку '+p+'%…</p>';
    else if(p!==c)h+='<div class="cf">Поставить '+p+'% на «'+esc(g.n)+'»'+(sec==='nl'?' в неликвиде':'')+'? Цены на сайте поменяются.<div><button class="tx" type="button" data-go="1">Поставить '+p+'%</button><button class="tx q" type="button" data-un="1">Не менять</button></div></div>'}
  return h+(w&&bad?'<p class="no" role="alert">'+bad+'</p>':w&&note?'<p class="ok" role="status">'+note+'</p>':g.wait&&!busy?'<p class="cf mut">Скидка записана, цены на сайте ещё меняются.</p>':'')}

function put(){var g=open,p=pick;if(busy||!g||p==null)return;var n=G(g),was=cur(n),nm='«'+esc(n.n)+'»';busy=true;who=sec+g;note=bad='';seq++;draw();
  ask(sec==='nl'?{g:g,pct:p===20?0:p,v:0,nl:1}:{g:g,pct:p===20?0:p,v:0}).then(function(r){
    if(r&&r.net)return ask().then(function(z){return{z:z,net:1}});   /* ответа нет: узнаём, что записано на самом деле */
    return{z:r}}).then(function(o){busy=false;var ok=take(o.z),c=ok?cur(G(g)):null;
    if(ok&&c===p){pick=null;ed=false;note='<b>Готово: скидка '+p+'% на группу '+nm+'.</b> '+(G(g)&&G(g).wait?'Цены на сайте поменяются в течение часа.':'')}
    else if(ok)bad='<b>Не записалось, скидка прежняя: '+c+'%.</b> Нажми «Поставить» ещё раз.';
    else if(o.net){bad='<b>Связь пропала, не знаю, записалась ли скидка.</b> Проверь интернет и нажми «Поставить» ещё раз: дважды она не сложится.'}
    else bad='<b>Не записалось, скидка прежняя: '+was+'%.</b> '+esc(String(o.z&&o.z.message||'Сервер не принял').replace(/[.\s]+$/,''))+'. Можно попробовать ещё раз.';
    draw()})}
function foc(s){var e=$('lkb').querySelector(s);if(e)e.focus({preventScroll:true})}
function tap(e){var b=e.target.closest('button');if(!b||busy)return;var d=b.dataset;
  if(d.r)return void load();
  if(d.g){open=open===d.g?'':d.g;pick=null;ed=more=false;if(who!==sec+open)note=bad='';draw();return foc('[data-g="'+d.g+'"]')}
  if(d.s){sec=sec===d.s?'':d.s;open='';pick=null;ed=more=false;note=bad='';draw();return foc('[data-s="'+d.s+'"]')}
  if(d.more){more=true;return draw()}
  if(d.ed){ed=!ed;pick=null;note=bad='';draw();return foc('[data-ed]')}
  if(d.p){pick=+d.p;note=bad='';draw();return foc('[data-p="'+pick+'"]')}
  if(d.un){pick=null;note=bad='';draw();return foc('.pp [aria-pressed=true]')}
  if(d.go)put()}

/* страница перерисовывается сама: открытая группа и выбранный процент остаются */
function mount(el,o){if(!el)return;Object.assign(O,o||{});if(!$('lkcss')){var s=document.createElement('style');s.id='lkcss';s.textContent=CSS;document.head.appendChild(s)}
  el.innerHTML='<h2 id="lkh">Ликвид и неликвид</h2><div id="lkb"></div>';el.onclick=tap;
  var ts=$('ts');if(ts&&!$('lkt'))[['lkt','lk'],['lkn','nl']].forEach(function(z){var a=document.createElement('a');a.className='p';a.id=z[0];a.href='#lkh';ts.appendChild(a);
    a.onclick=function(){if(ST==='ok'&&D.ready&&LST(z[1])&&!busy&&sec!==z[1]){sec=z[1];open='';pick=null;ed=more=false;note=bad='';draw()}}})
  draw();if(!busy&&(!D||Date.now()-AT>60000))load()}
window.LKSV={mount:mount,refresh:function(){return busy?Promise.resolve():load()}};   /* refresh: обновление сводки жестом */
})();
