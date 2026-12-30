/* Отвечает ли 1С и сам сервер «Сводки» (30.12, Артём: «на скрине написано „Сейчас сбоев нет“. А на самом деле в 1С сбой есть»; «любой процесс, который стоит на отсечке от сервера, его нужно как-то там подсвечивать индикацией розовенькой и подписывать»).
   Сам ни 1С, ни сервер лишний раз не спрашивает: смотрит, что пришло в обычном ответе «Сводки». Есть на сервере блок S1C (поле onec), берёт время оттуда; нет, понимает по отметкам оплат, счетов и сбора дня.
   Соседям: SVYAZ.stop() — '' или готовая подпись «1С не отвечает с 14:17»; SVYAZ.v() — {s:1 отвечает|0 нет|2 перепроверяем|null не знаем, f, at, t}; событие 'svyaz' на window. Цвета: --sboy, --sboyt, --norm, --normt.
   На /gendir и /svodka/ только признак и цвета, вид страницы не меняется. Подключён одной строкой в конце index.html; без файла страница работает по-старому. */
(function(){'use strict';
if(window.SVYAZ||typeof draw!=='function'||typeof api!=='function')return;
var MIN=60000,K='svodka-svyaz'+(SVK.s||''),M={},ST={s:null,f:'',at:'',ok:''},SV=null,R0=0,TRY=0,FN=0,FF=0,SEEN=null,SRVB=false,SIG='';
try{M=JSON.parse(LS.g(K)||'{}')||{}}catch(e){}
if(!M.g)M.g={};if(!M.h)M.h=[];
var css=':root{--sboy:#ffeef1;--sboyt:#92243c;--norm:#ebf9f0;--normt:#0b6b3a}.c.sbo{background:var(--sboy)}.c.sbo strong{color:var(--sboyt)!important}.c.sbn{background:var(--norm)}.c.sbn b{color:var(--normt)}'+
'#ksb.sbo b{font-weight:650;font-size:15.5px;line-height:1.35;color:var(--sboyt)}#ksb.sbo .f{margin-top:3px}.art:has(#t-sb[aria-pressed=true]) #ksb{display:none}'+
/* плитка «Сбои» и её копия среди «Моих плашек» */
'[data-sb=bad] #t-sb:not(.on),[data-sb=bad] .glp[data-pin="t/sb"]{background:var(--sboy)!important}[data-sb=ok] #t-sb:not(.on),[data-sb=ok] .glp[data-pin="t/sb"]{background:var(--norm)!important}'+
'[data-sb=bad] #t-sb:not(.on) b,[data-sb=bad] .glp[data-pin="t/sb"] b{color:var(--sboyt)}[data-sb=ok] #t-sb:not(.on) b,[data-sb=ok] .glp[data-pin="t/sb"] b{color:var(--normt)}#t-sb b{line-height:1.15}'+
'[data-sb=bad] :is(#t-sb:not(.on),.glp[data-pin="t/sb"])>svg:first-child path:first-child{fill:#ea7d99}[data-sb=bad] :is(#t-sb:not(.on),.glp[data-pin="t/sb"])>svg:first-child path:last-child{fill:#f6b4c5}[data-sb=ok] :is(#t-sb:not(.on),.glp[data-pin="t/sb"])>svg:first-child path:first-child{fill:#6cc492}[data-sb=ok] :is(#t-sb:not(.on),.glp[data-pin="t/sb"])>svg:first-child path:last-child{fill:#b0e2c5}';
var e0=document.createElement('style');e0.textContent=css;document.head.appendChild(e0);

/* ---- время: всё по Москве, строкой 2026-12-30T14:17 ---- */
var iso=function(t){return new Date(t+180*MIN).toISOString().slice(0,16)},ms=function(a){return a?Date.parse(a+':00+03:00'):0};
var IS=/^\d{4}-\d\d-\d\dT\d\d:\d\d/,HM=/^\d\d:\d\d$/;
var at_=function(h,d,now){if(!HM.test(h||'')||!d)return'';var a=d+'T'+h;return ms(a)>now+2*MIN?iso(ms(a)-1440*MIN):a};
var top_=function(L,now){return L.filter(function(a){return IS.test(a||'')&&ms(a)<=now+2*MIN}).map(function(a){return a.slice(0,16)}).sort().pop()||''};
var hhmm=function(a){return a?(a.slice(0,10)===iso(Date.now()).slice(0,10)?'':a.slice(8,10)+'.'+a.slice(5,7)+' ')+a.slice(11,16):''};
var keep=function(){LS.s(K,JSON.stringify(M))};

/* ---- что говорит о 1С обычный ответ сервера ----
   Оплаты и счета сервер читает из 1С каждые пять минут, каждое со своей отметкой об ошибке; список клиентов раз в полчаса и реже (late: последняя попытка не удалась).
   Одна ошибка ещё не сбой: ждём второго подтверждения, вторым считается другой сбор или время */
function calc(r){
  var now=r.gt>1e9?r.gt*1000:Date.now(),n=iso(now),o=r.onec,op=r.op||{},iv=r.iv||{},x=(r.src||{}).kl||{},s=null,ok='',f='',at='';
  SRVB=!!(o&&typeof o==='object'&&'s'in o);
  if(SRVB){s=[0,1,2].indexOf(o.s)<0?null:o.s;f=o.f||'';ok=o.ok||'';at=o.at||'';M.net=M.b='';M.h=[];M.ap=o.ap?1:0}
  else{
    var up=r.upd&&r.upd!==r.at?at_(r.upd,r.today,now):'',any=r.upd?up||at_(r.upd,r.atd||r.today,now):'',late=x.late?at_(x.late,r.day||r.today,now):x.ok===0?at_(x.t,r.day||r.today,now):'',a=!!op.er,b=!!iv.er;
    ok=top_([up,op.at,iv.at,x.ok?at_(x.t,r.day||r.today,now):'',M.ok],now);
    if(a||b||late){if(!M.b||now-ms(M.l)>15*MIN)M.b=n;M.l=n}else M.b='';
    if(r.off||!r.op&&!r.iv)s=null;
    else if(a&&b)s=M.net||late||up&&now-ms(up)>=7*MIN||now-ms(M.b)>=4*MIN?0:2;
    else if(a||b)s=2;
    else if(late&&!(up&&up>=late))s=M.net?0:2;      /* сервер только что перезапустился и ещё не пробовал: последнее, что известно, это неудача */
    else s=any&&now-ms(any)<=20*MIN?1:null;
    if(s===0){var w=top_([M.net,ok],now)||M.b;if(w!==M.net)M.ap=up||ms(M.b)-ms(w)<=10*MIN||late&&ms(late)-ms(w)<=10*MIN?0:1;M.net=f=w;at=n}
    else if(s===1){at=any;M.ok=top_([M.ok,any],now);if(M.net){M.h.unshift([M.net,at]);M.h=M.h.slice(0,5);M.net=''}}
    else if(s===2)at=n}
  ST={s:s,f:f,at:at,ok:ok};
  /* остальное, без чего раздел показывает старое. Показываем, только если не прошло за двенадцать минут */
  var G={op:s!==0&&op.er,iv:s!==0&&iv.er,vs:(r.vs||{}).er,tk:(r.tk||{}).er,vp:(r.vp||{}).er,pm:(r.pm||{}).er};
  for(var k in G)if(G[k]){var z=M.g[k];if(!z||now-ms(z.l)>30*MIN)z=M.g[k]={f:n};z.l=n}else delete M.g[k];
  keep()}
var GN={op:['Оплаты не обновляются','1С отвечает, а оплаты из неё не читаются.'],iv:['Счета не обновляются','1С отвечает, а счета из неё не читаются.'],vs:['Посетители не обновляются','Яндекс Метрика не отдаёт новые данные.'],
  tk:['Разговоры с клиентами не читаются','Список звонков сейчас не собрался.'],vp:['Вопросы сотрудников не читаются','Журнал вопросов сейчас не отвечает.'],pm:['Разговоры с помощницей не читаются','Список разговоров сейчас не собрался.']};
var feeds=function(){return Object.keys(M.g).filter(function(k){return GN[k]&&ms(M.g[k].l)-ms(M.g[k].f)>=12*MIN})};

/* ---- ответил ли сам сервер. Не ответил дважды: смотрим, есть ли интернет у телефона, иначе обвиним сервер зря ---- */
function see(r){TRY=Date.now();if(r&&r.ok&&r.today){R0=TRY;FN=FF=0;SV=null;SEEN=r;calc(r);return chg()}
  if(!r||!r.net)return;FN++;FF=FF||TRY;if(FN<2||TRY-FF<45000&&!SV)return;var f=iso(R0||FF),was=FN;
  fetch('/svodka/manifest.webmanifest?t='+TRY,{cache:'no-store'}).then(function(z){return z.ok},function(){return false}).then(function(y){if(FN>=was&&FN){SV={k:y?'srv':'net',f:SV?SV.f:f};chg()}})}
var api0=api;api=function(q,o){var p=api0.apply(this,arguments);if(q==='get'&&p&&p.then)p.then(see,function(){});return p};
var live=function(){return SV||!R0||Date.now()-R0>6*MIN?null:ST.s};
var stop=function(){return SV?SV.k==='srv'?'Сервер «Сводки» не отвечает с '+hhmm(SV.f):'':live()===0?'1С не отвечает '+(M.ap?'примерно ':'')+'с '+hhmm(ST.f):''};
function chg(){var g=JSON.stringify([live(),ST.f,SV,feeds(),M.h.length]);if(g===SIG){tick1();return}SIG=g;if(ART&&D&&SEEN)try{fresh1c()}catch(e){}window.dispatchEvent(new Event('svyaz'))}
/* страницу листают или слушают: сама она в это время не обновляется, а признак должен быть свежим */
setInterval(function(){if(document.hidden||!CODE||!D)return;if(Date.now()-TRY>(FN?25000:110000)){TRY=Date.now();api('get')}else chg()},15000);

/* ---- «Сбои» на /svodkaart ---- */
var WHAT='оплаты, счета, «Ближе всего к покупке», «Ликвид», «Неликвид» и «Доля прибыли»';
function add(R){var T=function(a){return sbT(a)},L=[];
  if(live()===0&&!R.some(function(x){return x.o&&/^1С не отвечает/.test(x.h)}))L.push({h:'1С не отвечает',x:'Стоят '+WHAT+': там последние цифры, которые успели прийти. '+(M.ap?'Время примерное: это последний ответ, о котором я знаю. ':'')+'Заработает, сбой уйдёт сам.',f:T(ST.f),t:'',o:1});
  if(SV&&SV.k==='srv')L.push({h:'Сервер «Сводки» не отвечает',x:'На экране прежние цифры. Отвечает ли 1С, сейчас не узнать.',f:T(SV.f),t:'',o:1});
  feeds().forEach(function(k){L.push({h:GN[k][0],x:GN[k][1],f:T(M.g[k].f),t:'',o:1})});
  M.h.forEach(function(z){var f=T(z[0]),i=R.findIndex(function(x){return sbK(x.f)<sbK(f)});R.splice(i<0?R.length:i,0,{h:'1С не отвечала',x:'Стояли '+WHAT+'.',f:f,t:T(z[1]),o:0})});
  R.unshift.apply(R,L);return R}
var base=function(){return!!(D.sb&&D.ks&&D.ks.on)};
var fine=function(n){return!n&&base()&&live()===1};
function tile(n){var s=live(),w=SV&&SV.k==='srv'?['нет связи']:s===0?['1С не<br>отвечает']:n?[n+' '+pl(n,'сбой','сбоя','сбоев')]:fine(n)?['нет сбоев',0]:s===2&&base()?['проверяю',0]:[null];document.documentElement.dataset.sb=n?'bad':fine(n)?'ok':'';return w}
function head(n){var s=live(),c=function(k,b,p){return'<div class="c'+k+'"><b style="font-weight:650">'+b+'</b>'+(p?'<p class="f">'+p+'</p>':'')+'</div>'},l=ST.ok?'Последний раз отвечала в '+hhmm(ST.ok)+'. ':'';
  if(fine(n))return c(' sbn','Сейчас сбоев нет','1С отвечает, сайты и звонки проверены.');
  if(SV)return SV.k==='srv'?'':c('','Нет связи с '+hhmm(SV.f),'Похоже, на телефоне пропал интернет. Есть ли сбои, сейчас не узнать.');
  if(s===2)return c('','1С не ответила, проверяю ещё раз',l+'Если это сбой, здесь станет розовым.');
  if(s===null)return c('','Не знаю, отвечает ли 1С',l+'Сервер давно её не проверял.');
  return n?'':base()?'':D.sb?c('','1С отвечает, со звонками сбоев нет'):c('','1С отвечает')}
function row(){var s=live(),w=s===1?'отвечает':s===0?'не отвечает':s===2?'проверяю ещё раз':'не знаю';return'<h2>Отвечает ли 1С<span id="svat">'+chk()+'</span></h2><div class="c"><div class="r"><b>1С</b>'+(s===0?'<strong style="color:#b3261e">'+w+'</strong>':'<span class="no">'+w+'</span>')+'</div>'+(s!==1&&ST.ok?'<p class="f">Последний ответ в '+hhmm(ST.ok)+'.</p>':'')+'</div>'}
var chk=function(){return live()!==null&&ST.at?'проверено в '+hhmm(ST.at):''};
var tick1=function(){var e=$('svat');if(e)e.textContent=chk()};
function strip(){var L=(SV&&SV.k==='srv'||live()===0?[stop()]:[]).concat(ksBad()?ksT():[],feeds().map(function(k){return GN[k][0]}));return'<button class="c sbo" id="ksb" type="button"'+(L.length?'':' hidden')+'><b>'+L.map(esc).join('<br>')+'</b><p class="f" style="color:var(--blue);font-weight:600">Подробности в папке «Сбои»</p></button>'}
/* состояние сменилось, а страницу не перерисовывали: меняем только своё */
function fresh1c(){var t=$('t-sb'),k=$('ksb'),d=$('d-sb'),z=document.createElement('div'),o=k&&k.onclick;if(!t||!d)return;
  z.innerHTML=sbD();t.querySelector('b').replaceWith(z.querySelector('b'));if(k){z.innerHTML=strip();z=z.firstChild;z.onclick=o;k.replaceWith(z)}
  var q=d.querySelector('details[open]');if(!q)d.innerHTML='<h2>Сбои</h2>'+sbV();if(window.GLSV&&GLSV.sync)GLSV.sync()}

var draw0=draw;draw=function(){if(D&&D!==SEEN&&D.today){R0=R0||Date.now();if(!SEEN){R0=TRY=Date.now()}SEEN=D;calc(D)}
  draw0.apply(this,arguments);var g=JSON.stringify([live(),ST.f,SV,feeds(),M.h.length]);if(g!==SIG){SIG=g;window.dispatchEvent(new Event('svyaz'))}};
window.SVYAZ={v:function(){return{s:live(),f:live()===0?ST.f:'',at:live()===null?'':ST.at,t:stop()}},stop:stop,ver:1,add:add,tile:tile,head:head,row:row,strip:strip};
if(D)try{draw()}catch(e){}
})();
