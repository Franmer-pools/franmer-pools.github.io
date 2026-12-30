/* Полосы загрузки в «Сводке» (30.12): одно правило на все, и на будущие тоже.
   Артём 14:55: «ровно до тех пор, пока это все не прогрузится. Как только прогрузится, оно должно автоматически пропадать».
   Артём 14:59: «любой процесс, который стоит на отсечке от сервера, его нужно… подсвечивать индикацией розовенькой и подписывать».
   Стоит: светло-розовый фон и строка «Стоит: …, с какого времени». Причина только известная, времени не знаем: не пишем. Связь вернулась: всё уходит само.
   Причину даёт window.SVYAZ (svyaz.js, пакет sboi-1c): SVYAZ.stop() -> «1С не отвечает с 14:17», «Сервер «Сводки» не отвечает с 14:50» или пусто; событие 'svyaz'. Нет его: говорим только то, что видит сама страница: данные не обновляются с такого-то времени.
   Артём 22:10 (выпуск 2): «чтобы в ползунках я видел, как медленно все идет… там как зависло 282 выгружено, и все, и так висит уже очень давно».
   Когда число сдвинулось, помнит сервер (блок «ползунки», поле P в /rectr?svod=hod). Идёт: «Последний товар в 13:12». Час без перемен: «Остановлено с 13:12» и чего ждёт. Причины не знаем: так и пишем.
   Новая полоса: добавить строку в RULES. Чисел полос здесь не считаем. */
(function(){'use strict';
if(window.POL)return;
var KEY='sv-pol',M={},S={},OBS=0,TM=0;try{M=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
var save=function(){try{localStorage.setItem(KEY,JSON.stringify(M))}catch(e){}};
var mark=function(){if(!OBS)OBS=setTimeout(paint,30)};
/* ---- когда страница последний раз получила данные ---- */
var SRC=[['lk',/\/stock\?lk=1/],['sv',/[?&]svod=get(&|$)/],['site',/\/montazh\/retail\.json/]];
var st=function(k){return S[k]||(S[k]={f:0})},ok=function(k){return(M.ok||{})[k]||0},bad=function(k){return st(k).f>1};   /* два обрыва подряд (оба адреса молчат) или прямой отказ сервера словами */
function note(k,good,sure){var was=bad(k);if(good){(M.ok||(M.ok={}))[k]=Date.now();st(k).f=0;save()}else st(k).f+=sure?2:1;
  if(was!==bad(k))setTimeout(function(){document.dispatchEvent(new Event('pol'))},0);mark()}
var F0=window.fetch;
if(F0)window.fetch=function(u){var p=F0.apply(this,arguments),a=String(u&&u.url||u),k=SRC.filter(function(x){return x[1].test(a)})[0];
  if(k&&!document.hidden)p.then(function(r){note(k[0],r.ok,/json/.test(r.headers.get('content-type')||''))},function(){if(!document.hidden)note(k[0],false)});return p};
/* ---- время словами, московское ---- */
var MS='Europe/Moscow',dd=function(t){return new Date(t).toLocaleDateString('ru-RU',{timeZone:MS,day:'numeric',month:'long'})};
function when(t){if(typeof t==='string')t=/T\d\d:\d\d/.test(t)?Date.parse(t.slice(0,16)+':00+03:00'):0;if(!t)return'';
  var h=new Date(t).toLocaleTimeString('ru-RU',{timeZone:MS,hour:'2-digit',minute:'2-digit'});return dd(t)===dd(Date.now())?h:dd(t)+', '+h}
/* ---- последние числа полосы: 0 закончено, {v,t} числа и их время, undefined ещё не видели ---- */
function keep(k,v){var z=M.v||(M.v={}),n=v?{v:v,t:ok('lk')||Date.now()}:0;if(JSON.stringify(z[k])!==JSON.stringify(n)){z[k]=n;save()}}
var kept=function(k){return(M.v||{})[k]};
/* сдвиг полосы k: {t: когда, s: стоит, a: видим не с начала, up, h: сколько за час, w: чего ждёт}. Сервер ещё не умеет: помним по этому телефону, с какого времени число то же */
var HOUR=36e5;
function move(k,n){var z,P=null;try{P=(HODSV.get()||{}).P}catch(e){}
  if(P&&P[k]&&(P[k].n==null||n==null||P[k].n===n)){z=P[k];return{t:Date.parse(z.t+':00+03:00'),s:z.s,a:z.a,up:z.up,h:z.h,w:z.w}}
  if(n==null)return null;z=M.s||(M.s={});if(!z[k]||z[k][0]!==n){z[k]=[n,Date.now()];save()}
  return{t:z[k][1],s:Date.now()-z[k][1]>=HOUR?1:0,a:1,w:''}}
/* словами. nm: что считаем («товар», «звонок»), rest: что сказать, когда причины нет */
function say(m,nm,rest){if(!m)return null;var t=when(m.t);
  if(m.s)return{r:1,m:1,w:'Остановлено'+(m.a?', не меняется по крайней мере с ':' с ')+t+'. '+(m.w?m.w.charAt(0).toUpperCase()+m.w.slice(1):rest==null?'Почему, не записано':rest)};
  return m.a?null:{go:1,w:(m.up?nm?'Идёт. Последний '+nm+' в ':'Идёт. Сдвинулось в ':'Число поменялось в ')+t+(m.up&&m.h>1?', за час '+m.h:'')}}
/* данные не приходят: говорим об этом; стоит и само по себе: и то и другое */
function both(net,m){return net&&m&&m.m?{r:1,m:1,w:m.w+'. '+net.w}:net||m}
/* ---- почему стоит ---- */
/* one: эта полоса живёт от 1С. Молчит только 1С: остальных полос не касается */
var svz=function(one){var t='';try{t=window.SVYAZ&&SVYAZ.stop()||''}catch(e){}return t&&(one||!/^1С/.test(t))?String(t).replace(/\.$/,''):''};
function why(one,own){var i,t=svz(one);if(t)return{r:1,w:t};
  for(i=0;i<own.length;i++)if(bad(own[i])){t=ok(own[i]);t=t?' не обновляются с '+when(t):' не приходят';
    return{w:navigator.onLine===false?'Нет интернета, данные'+t:own[i]==='sv'?'Сервер не отвечает, данные'+t:own[i]==='lk'?'Данные со склада'+t:'Данные с сайта'+t}}
  return null}
var arh=function(){try{return(D.tk||{}).arh||null}catch(e){return null}};
function calls(){var A=arh();if(!A||!A.left)return null;var net=why(0,A.why?[]:['sv']),m=say(move('arh',A.done),'звонок',A.why?'':null);
  return both(net,A.why&&!(m&&m.m)?{r:1,w:A.why}:m)}      /* почему ждёт, полоса пишет сама ниже */
/* товары на сайт: сколько ждёт и чего, полоса пишет сама ниже */
function goods(e){var K=kept('vk'),R=K&&K.v,n=R?R.on:null,m=n==null?null:move('vk',n);
  return both(why(1,['sv','lk','site']),say(m,'товар',R&&R.g?'Почему готовые карточки не выложены, не записано':'Чего ждут остальные, написано ниже'))}
/* полоса на странице -> почему стоит */
var RULES=[['#arb',calls],
  ['.vkb .arb',goods],
  ['.lkb .pg',function(e){return both(why(1,['sv','lk'])||(/не ответила/.test(e.querySelector('.pt').textContent)?{r:1,w:''}:null),say(move('pg',null)))}],
  ['.hd>.c',function(e){var b=e.querySelector('.hr>b'),H=window.HODSV&&HODSV.get(),x=H&&b&&e.parentNode.querySelector(':scope>h2')&&H.X.filter(function(x){return x.n===b.textContent})[0];
    return!x?null:load(x)}]];
function load(x){return x.id==='arh'?calls():x.st==='q'?why(x.id==='pg',['sv']):both(why(x.id==='pg',['sv'])||(x.st==='e'?{r:1,w:x.w}:null),say(move(x.id,null)))}
/* для плитки «В работе»: эта загрузка сейчас стоит? */
function stop(x){var z=null;try{z=x==='vk'?goods():load(x)}catch(e){}return!!(z&&!z.go)}
function paint(){clearTimeout(OBS);OBS=0;RULES.forEach(function(r){document.querySelectorAll('#pg '+r[0]).forEach(function(e){var z=null;try{z=r[1](e)}catch(x){}
  var p=e.querySelector(':scope>.pw'),rest,t;if(!z){if(p)p.remove();if(e.classList.contains('sto'))e.classList.remove('sto');return}
  rest=[].map.call(e.children,function(c){return c===p?'':c.textContent}).join(' ');
  t=!z.r||z.m?z.w.replace(/[.\s]+$/,'')+'.':z.w&&rest.indexOf(z.w)<0?'Стоит: '+z.w+'.':'Стоит.';
  if(!p){p=document.createElement('p');p.className='pw';var a=e.querySelector(':scope>u,:scope>.pl,:scope>.hdl')||e.firstElementChild;a.insertAdjacentElement('afterend',p)}
  if(p.textContent!==t)p.textContent=t;if(e.classList.contains('sto')===!!z.go)e.classList.toggle('sto',!z.go)})})}
var s=document.createElement('style');s.id='polcss';s.textContent='#pg .pw{font-size:13.5px;line-height:1.4;font-weight:600;color:#2b3a52;margin:0 0 3px}#pg .sto{background:var(--sboy,#ffeef1)}#pg .sto .pw{font-size:13.5px;line-height:1.4;font-weight:650;color:var(--sboyt,#92243c);margin:0 0 3px}#pg .sto>u,#pg .sto>.pl{background:#f8dbe1}#pg .sto>u i,#pg .sto>.pl u{background:#e3a3b0}#pg .sto>.hdl{display:none}';document.head.appendChild(s);
window.addEventListener('svyaz',function(){document.dispatchEvent(new Event('pol'));try{if(SVYAZ.v().s===1)again()}catch(e){}});
document.addEventListener('pol',mark);document.addEventListener('lksv',mark);
/* список склада не пришёл: раз в две минуты спрашиваем снова, чтобы розовое ушло само. Человек внутри папок ликвида: не перерисовываем под рукой */
function again(){if(document.hidden||!bad('lk')||!window.LKSV||!LKSV.refresh||document.querySelector('#t-lk.on,#t-nl.on'))return;LKSV.refresh()}
setInterval(again,120000);
document.addEventListener('DOMContentLoaded',function(){var g=document.getElementById('pg');if(g&&window.MutationObserver)new MutationObserver(mark).observe(g,{childList:true,subtree:true});mark()});
window.POL={v:2,stop:stop,ok:ok,bad:bad,when:when,keep:keep,kept:kept,paint:paint,again:again};
})();
