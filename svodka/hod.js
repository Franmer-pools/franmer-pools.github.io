/* «В работе» в «Сводке» (30.12, Артём: «ползунок, если что-то грузится, и оно еще не загрузилось… Мы с Ксенией не поймем, то ли мы что-то забыли… дать ТЗ, то ли оно еще не дошло…
   в плане стоит что-то, то есть пока 0%, да, или в процессе. У нас постоянно будет добавляться. И я бы тогда видел это»; 13:10: «Применил ты это, не применил, если пообещал применить»).
   Плитка и раздел на /svodkaart, /gendir и /svodka: что грузится прямо сейчас (процент от самого источника) и задания папками. Названий заданий здесь нет, их отдаёт сервер по коду: /rectr?svod=hod.
   Зелёная цифра на плитке: сколько ещё не готово. Гаснет сама, когда готово всё. Зелёная папка и карточка: появилось или поменялось с прошлого раза, белеет, когда раздел закрыли.
   И бегущая полоска там, где страница что-то загружает, а процента взять неоткуда.
   Отдельный файл: плитку и раздел добавляет сам после каждой перерисовки. Подключён одной строкой в конце index.html. Убрать: стереть эту строку. */
(function(){'use strict';
if(window.HODSV||typeof draw!=='function'||typeof dt!=='function'||typeof SD!=='object'||!window.PLIT)return;
var R=null,OFF=false,ERR='',BUSY=false,LT=0,F='',ALL=false,N={},IN=false,TM1=0,SIG='',NB='\u00a0';
SD.hd=['nt'];   /* 'nt' открыт всегда: кому что показать, решает сервер */
var FD=[['zhd','Ждёт твоего «да»','Дальше без твоего ответа не пойдёт.'],['plan','В плане','Ещё не начинали, поэтому 0%.'],['delo','Делаю','Полоска показывает, сколько шагов уже сделано.'],['ust','Ждёт загрузки','Уже сделано, стоит в очереди на загрузку.'],['got','Стоит','Применено за две недели, свежее сверху.']];
var s=document.createElement('style');s.id='hdcss';s.textContent='#pg:has(#t-hd.on) #pl,#pg:has(#t-hd.on) #plm,#pg:has(#t-hd.on) #arb,#pg:has(#t-hd.on) .vkm,#d-hd:has(.plb)>h2{display:none}.hd .vkb .arb{margin:0 0 9px}.hd .vkb+.c{margin-top:0}'+   /* полосы старых звонков и выкладки товаров здесь уже есть внутри */
'.hb{display:block;height:6px;margin:8px 0 7px;border-radius:3px;background:#e6edf7;overflow:hidden}.hb i{display:block;height:100%;border-radius:3px;background:#1f63c4;transition:width .6s}.hb.gr i{background:#0f8a4b}.hb.st i{background:#c98a2b}.hot .hb{background:#c9ecd7}'+
'.hr{display:flex;justify-content:space-between;align-items:baseline;gap:12px}.hr b{min-width:0;font-weight:600;font-size:15px;line-height:1.3;overflow-wrap:anywhere}.hr strong{flex:none;font-weight:750;font-size:15px;white-space:nowrap}.hr strong.o{font-weight:400;font-size:13px;color:var(--mut)}.hr strong.gr{color:#0b6b3a}'+
'.hd .c p{font-size:13.5px;line-height:1.4;color:var(--mut)}.hd .c p.t{margin-top:4px;color:var(--ink)}.hd .c .hb+p,.hd .c p+p{margin-top:0}.hd .c .hr+p{margin-top:4px}.hd .c p.wa{color:#a3480a;font-weight:600}.hd .c p.s{font-weight:600;color:#0b6b3a}.hd .hr2{margin-top:10px}.hd .pls{margin-top:9px}.hd .plt.hot>b{color:#0b6b3a}.hd .c:first-child{margin-top:0}.hd .plb+.n{margin-top:0}'+
/* загрузка без процента: полоска бежит, числа не выдумываем */
'.hdl::after{content:"";display:block;width:100%;height:4px;margin-top:7px;border-radius:2px;background:linear-gradient(90deg,#e0eafa 0 35%,#1f63c4 50%,#e0eafa 65% 100%) 100% 0/300% 100%;animation:hdl 1.5s linear infinite}@keyframes hdl{to{background-position:0 0}}.dt>b.hdl{width:calc(100% - 5px)}.dt.on>b.hdl::after{background-image:linear-gradient(90deg,#3f74c4 0 35%,#fff 50%,#3f74c4 65% 100%)}@media(prefers-reduced-motion:reduce){.hdl::after{animation:none;background-position:50% 0}}';
document.head.appendChild(s);

/* ---- задание ---- */
var fo=function(x){return x.st==='plan'?'plan':x.st==='gotovo'?'got':x.st==='otvet'?'zhd':x.st==='ochered'?'ust':'delo'};
var pct=function(x){return x.st==='plan'?0:x.st==='gotovo'?100:x.sh&&x.sh[0]<x.sh[1]?Math.floor(x.sh[0]*100/x.sh[1]):null};
var isnew=function(x){return x.new||N[x.id]};
var open_=function(){return R.L.filter(function(x){return x.st!=='gotovo'})};
var wh=function(a){return a.slice(0,10)===D.today?'сегодня в '+hm(a):a.slice(0,10)===ydd()?'вчера в '+hm(a):dm(a)+' в '+hm(a)};
var bar=function(p,c){return'<u class="hb'+(c?' '+c:'')+'" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p+'"><i style="width:'+p+'%"></i></u>'};
var steps=function(x){return x.sh?x.sh[0]===x.sh[1]?'все шаги сделаны':'сделано '+x.sh[0]+' из '+x.sh[1]+' '+pl(x.sh[1],'шага','шагов','шагов'):''};
function card(x){var f=fo(x),p=pct(x),g=f==='got',L=[],t=x.w,d=Math.floor(x.h/24);
  if(x.st==='zhdem'&&t&&!/жд[её]/i.test(t))t='Ждём: '+t;
  if(!t)t=x.st==='ochered'?'Сделано, ждёт своей очереди на загрузку.':x.st==='zhdem'?'Ждём ответа других.':x.st==='otvet'?(R.u==='d'?'Ждёт ответа Артёма.':'Ждёт твоего ответа.'):'';
  if(x.ad&&(!g||x.ad<x.sd))L.push((g?'обещано ':x.a?x.a+', ':'дошло ')+wh(x.ad));if(!g&&f!=='plan'&&steps(x))L.push(steps(x));
  return'<div class="c'+(isnew(x)?' hot':'')+'"><div class="hr"><b>'+esc(x.n)+'</b><strong class="'+(g?'gr':p==null?'o':'')+'">'+(g?'стоит':p!=null?p+'%':f==='ust'?'в очереди':f==='zhd'||x.st==='zhdem'?'ждёт':'делаю')+'</strong></div>'+(g?'<p class="t s">'+(x.sd?'Поставлено '+wh(x.sd):'Стоит, а когда поставлено, не записано')+'</p>':'')+(!g&&p!=null?bar(p,f==='zhd'||x.st==='zhdem'?'st':''):'')+(t?'<p class="t">'+esc(t)+'</p>':'')+(L.length?'<p>'+esc(L.join(' · '))+'</p>':'')+(f==='delo'&&x.cd&&d>=1?'<p class="wa">Без перемен '+d+' '+pl(d,'день','дня','дней')+'</p>':'')+'</div>'}
/* загрузка: процент отдал сам источник; нет процента — слова */
function load_(x){var w=x.st==='e'?'остановилось':x.st==='q'?'в очереди':'идёт',n=function(v){return String(v).replace(/\B(?=(\d{3})+$)/g,NB)};
  return'<div class="c"><div class="hr"><b>'+esc(x.n)+'</b><strong'+(x.p==null?' class="o"':'')+'>'+(x.p!=null?x.p||!x.d?x.p+'%':'меньше'+NB+'1%':w)+'</strong></div>'+(x.p!=null?bar(Math.max(x.p,x.d?1:0),x.st==='e'?'st':''):x.st==='r'?'<div class="hdl"></div>':'')+(x.t||x.w?'<p'+(x.p==null&&x.st==='r'?' style="margin-top:7px"':'')+'>'+(x.t?'Готово '+n(x.d)+' из '+n(x.t)+'. ':'')+esc(x.w)+'</p>':'')+'</div>'}

/* ---- раздел ---- */
var dela=function(n){return n+NB+pl(n,'дело','дела','дел')};
function warn(){var h='';if(R.old)h+='<div class="c bad"><b>'+(R.at?'Список заданий не обновлялся '+(R.at.slice(0,10)===D.today?'с '+hm(R.at):'с '+dm(R.at)+', '+hm(R.at)):'Список заданий ещё не пришёл')+'</b><p>'+(R.at?'Новые задания могли сюда ещё не попасть.':'Как придёт, задания появятся сами.')+'</p></div>';
  (R.er||[]).forEach(function(t){h+='<div class="c bad"><p>'+esc(t)+'</p></div>'});return h}
/* «Выкладываю товары на сайт» считает vykladka.js соседнего канала: берём ту же полосу, своих чисел не заводим */
var vk=function(){var e=document.querySelector('.vkb .arb');return e?e.outerHTML:''},VK=false;
var fn=function(f){return f[0]==='zhd'&&R.u==='d'?['zhd','Ждёт Артёма','Дальше без ответа Артёма не пойдёт.']:f};
function view(){if(!R)return'<div class="c">'+(ERR?'<b style="font-weight:650">Раздел не открылся</b><p>'+esc(ERR)+'</p>':'<p class="hdl">Загружаю, что в работе…</p>')+'</div>';
  var f=F&&FD.filter(function(x){return x[0]===F})[0],L=R.L,A;
  if(f){f=fn(f);A=L.filter(function(x){return fo(x)===f[0]});var n=ALL||A.length<=13?A.length:12;
    return PLIT.bar({p:'В работе',n:f[1],v:A.length?dela(A.length):'пусто',z:!A.length})+'<p class="n" style="margin-bottom:9px">'+f[2]+'</p>'+(A.length?A.slice(0,n).map(card).join('')+(n<A.length?'<button class="b2" type="button" data-all="1">Показать ещё '+(A.length-n)+'</button>':''):'<div class="c">Сейчас здесь ничего нет.</div>')}
  A=L.filter(function(x){return x.ad&&x.st!=='gotovo'}).sort(function(a,b){return a.ad<b.ad?1:-1})[0];var G=L.filter(function(x){return x.st==='gotovo'&&x.sd}).sort(function(a,b){return a.sd<b.sd?1:-1})[0];
  return warn()+(A||G?'<div class="c">'+(G?'<p>Последнее поставлено '+wh(G.sd)+'</p><div class="hr"><b>'+esc(G.n)+'</b></div>':'')+(A?'<p'+(G?' class="hr2"':'')+'>Последнее задание дошло '+wh(A.ad)+'</p><div class="hr"><b>'+esc(A.n)+'</b></div>':'')+'</div>':'')+
    '<p class="n" style="margin-bottom:0">Дал задание, а его здесь нет? Напиши мне ещё раз, проверю, дошло ли.</p>'+
    '<h2>Грузится сейчас</h2>'+(window.VYKL?VYKL.html().replace('></div>','>'+vk()+'</div>'):'')+(R.X.length?R.X.map(load_).join(''):vk()?'':'<div class="c"><b style="font-weight:600">Всё загружено</b></div>')+
    '<h2>Задания</h2>'+PLIT.grid(FD.map(function(f){f=fn(f);var A=L.filter(function(x){return fo(x)===f[0]}),w=A.filter(isnew).length,td=f[0]==='got'?A.filter(function(x){return x.sd.slice(0,10)===D.today}).length:0;
      return PLIT.tile({n:f[1],v:A.length?dela(A.length):'пусто',z:!A.length,s:f[0]==='plan'&&A.length?'0%':td?'сегодня: '+td:w?pl(w,'новое','новых','новых')+': '+w:'',c:w?'hot':'',a:'data-f="'+f[0]+'" data-gl="hod/'+f[0]+'"'})}))}
function word(){var k=function(f){return R.L.filter(function(x){return fo(x)===f}).length};return R.X.length||VK?'грузится':k('zhd')?'ждёт «да»':k('ust')?'в очереди':k('delo')?'делаю':k('plan')?'в плане':'всё стоит'}
function show(){VK=!!vk();var t=$('t-hd'),b=document.querySelector('#d-hd .hd');if(!t)return;
  var x=t.querySelector('b'),i=t.querySelector('i'),n=R?open_().length+R.X.length+(VK?1:0):0;x.className=R&&n?'':'o';x.textContent=R?word():ERR?'нет данных':'смотрю…';
  if(n){if(!i){i=document.createElement('i');t.appendChild(i)}i.textContent=n;i.setAttribute('aria-label','ещё не готово: '+n)}else if(i)i.remove();
  if(b)b.innerHTML=view()}
function close_(){if(!F)return false;F='';ALL=false;show();return true}
function tap(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.f){F=b.dataset.f;ALL=false;show();PLIT.at($('d-hd'),1)}else if(b.dataset.up){close_();PLIT.at($('d-hd'),0)}else if(b.dataset.all){ALL=true;show()}}
/* раздел открыт: всё показанное увидено. Зелёное держим, пока он не закроет */
function seen(){if(!R||OPD!=='hd'||document.hidden)return;var w=R.L.filter(function(x){return x.new});if(!w.length)return;w.forEach(function(x){N[x.id]=1;x.new=0});api('hod',{body:{t:R.gt},keep:1})}
function ask(){clearTimeout(TM1);if(BUSY||OFF||!CODE||!D)return;if(document.hidden)return;BUSY=true;var c=CODE;
  api('hod'+(OPD==='hd'?'&o=1':'')).then(function(r){BUSY=false;if(c!==CODE){R=null;SIG='';return ask()}LT=Date.now();
    if(r.ok&&r.L){var g=JSON.stringify([r.L,r.X,r.er,r.old,r.old&&r.at]);R=r;ERR='';if(!$('t-hd'))put();if(g!==SIG||r.L.some(function(x){return x.new})){SIG=g;show()}seen()}
    else if(r.http===404){OFF=true;var t=$('t-hd'),d=$('d-hd');if(OPD==='hd')dir('');if(t)t.remove();if(d)d.remove();return}      /* сервер ещё без этого раздела: плитки нет */
    else{ERR=r.message||'Сервер не ответил.';if(!R)show()}
    next()})}
function next(){clearTimeout(TM1);TM1=setTimeout(ask,OPD==='hd'?15000:60000)}

/* ---- встроиться: после «Доли прибыли», а где её нет, после Franmer Shop ---- */
function put(){var a=$('t-mz')||$('t-shop')||$('t-bas'),z=$('d-shop')||$('d-bas'),x;if(OFF||!$('dirs')||!a||!z||$('t-hd'))return;
  a.insertAdjacentHTML('afterend',dt('hd','В работе',['смотрю…',0],0));$('t-hd').onclick=function(){if(OPD==='hd'&&close_())return;papka('');F='';dir(OPD==='hd'?'':'hd');show()};
  x=document.createElement('div');x.className='dr';x.id='d-hd';x.hidden=OPD!=='hd';x.innerHTML='<h2>В работе</h2><div class="hd"></div>';z.parentNode.insertBefore(x,z.nextSibling);x.addEventListener('click',tap);show();
  if(Date.now()-LT>10000)ask()}
var draw0=draw,dir0=dir;
draw=function(){draw0.apply(this,arguments);try{put()}catch(e){}};
dir=function(id){var was=OPD;dir0(id);if(was==='hd'&&id!=='hd'){N={};F='';ALL=false;if(R)show()}if(id==='hd'&&was!=='hd'){if(R){show();seen()}ask()}};
document.addEventListener('visibilitychange',function(){if(!document.hidden&&Date.now()-LT>15000)ask()});

/* ---- бегущая полоска у всего, что страница загружает: свои слова у разделов прежние, полоску добавляем рядом ---- */
var RX=/^\s*(смотрю…|(Загружаю|Открываю|Читаю|Собираю|Делю|Отмечаю)[^.]*(…|минуты)$)/,Q='.dt>b,.plt>b,.msg,.lead,.mut,.when,.c>b',W=0;
function strip(){W=0;if(R&&VK!==!!vk())show();var A=$('pg').querySelectorAll(Q);for(var i=0;i<A.length;i++){var e=A[i],on=RX.test(e.textContent)&&e.id!=='gm';if(e.classList.contains('hdl')!==on&&!e.closest('.hd'))e.classList.toggle('hdl',on)}}
if(window.MutationObserver)new MutationObserver(function(){if(!W)W=requestAnimationFrame(strip)}).observe($('pg'),{childList:true,subtree:true,characterData:true});
strip();
window.HODSV={v:2,get:function(){return R},fold:fo};
if(D)try{put()}catch(e){}
})();
