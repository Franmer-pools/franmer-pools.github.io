/* Полосы загрузки в «Сводке» (30.12): одно правило на все, и на будущие тоже.
   Артём 14:55: «ровно до тех пор, пока это все не прогрузится. Как только прогрузится, оно должно автоматически пропадать».
   Артём 14:59: «любой процесс, который стоит на отсечке от сервера, его нужно… подсвечивать индикацией розовенькой и подписывать».
   Стоит: светло-розовый фон и строка «Стоит: …, с какого времени». Причина только известная, времени не знаем: не пишем. Связь вернулась: всё уходит само.
   Причину даёт window.SVYAZ (svyaz.js, пакет sboi-1c): SVYAZ.stop() -> «1С не отвечает с 14:17», «Сервер «Сводки» не отвечает с 14:50» или пусто; событие 'svyaz'. Нет его: говорим только то, что видит сама страница: данные не обновляются с такого-то времени.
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
/* счёт не меняется два часа и дольше: с какого времени */
function still(k,n){var z=M.s||(M.s={});if(!z[k]||z[k][0]!==n){z[k]=[n,Date.now()];save()}return Date.now()-z[k][1]>72e5?z[k][1]:0}
/* ---- почему стоит ---- */
/* one: эта полоса живёт от 1С. Молчит только 1С: остальных полос не касается */
var svz=function(one){var t='';try{t=window.SVYAZ&&SVYAZ.stop()||''}catch(e){}return t&&(one||!/^1С/.test(t))?String(t).replace(/\.$/,''):''};
function why(one,own){var i,t=svz(one);if(t)return{r:1,w:t};
  for(i=0;i<own.length;i++)if(bad(own[i])){t=ok(own[i]);t=t?' не обновляются с '+when(t):' не приходят';
    return{w:navigator.onLine===false?'Нет интернета, данные'+t:own[i]==='sv'?'Сервер не отвечает, данные'+t:own[i]==='lk'?'Данные со склада'+t:'Данные с сайта'+t}}
  return null}
var arh=function(){try{return(D.tk||{}).arh||null}catch(e){return null}};
function calls(){var A=arh(),z,x;if(!A||!A.left)return null;if(A.why)return why(0,[])||{r:1,w:A.why};z=still('ar',A.done);
  return why(0,['sv'])||(z?{r:1,w:'счёт не меняется с '+when(z)}:null)}
/* полоса на странице -> почему стоит */
var RULES=[['#arb',calls],
  ['.vkb .arb',function(){return why(1,['sv','lk','site'])}],
  ['.lkb .pg',function(e){return why(1,['sv','lk'])||(/не ответила/.test(e.querySelector('.pt').textContent)?{r:1,w:''}:null)}],
  ['.hd>.c',function(e){var b=e.querySelector('.hr>b'),H=window.HODSV&&HODSV.get(),x=H&&b&&e.parentNode.querySelector(':scope>h2')&&H.X.filter(function(x){return x.n===b.textContent})[0];
    return!x?null:x.id==='arh'?calls():why(x.id==='pg',['sv'])||(x.st==='e'?{r:1,w:x.w}:null)}]];
function paint(){clearTimeout(OBS);OBS=0;RULES.forEach(function(r){document.querySelectorAll('#pg '+r[0]).forEach(function(e){var z=null;try{z=r[1](e)}catch(x){}
  var p=e.querySelector(':scope>.pw'),rest,t;if(!z){if(p)p.remove();if(e.classList.contains('sto'))e.classList.remove('sto');return}
  rest=[].map.call(e.children,function(c){return c===p?'':c.textContent}).join(' ');
  t=!z.r?z.w+'.':z.w&&rest.indexOf(z.w)<0?'Стоит: '+z.w+'.':'Стоит.';
  if(!p){p=document.createElement('p');p.className='pw';var a=e.querySelector(':scope>u,:scope>.pl,:scope>.hdl')||e.firstElementChild;a.insertAdjacentElement('afterend',p)}
  if(p.textContent!==t)p.textContent=t;if(!e.classList.contains('sto'))e.classList.add('sto')})})}
var s=document.createElement('style');s.id='polcss';s.textContent='#pg .sto{background:var(--sboy,#ffeef1)}#pg .sto .pw{font-size:13.5px;line-height:1.4;font-weight:650;color:var(--sboyt,#92243c);margin:0 0 3px}#pg .sto>u,#pg .sto>.pl{background:#f8dbe1}#pg .sto>u i,#pg .sto>.pl u{background:#e3a3b0}#pg .sto>.hdl{display:none}';document.head.appendChild(s);
window.addEventListener('svyaz',function(){document.dispatchEvent(new Event('pol'));try{if(SVYAZ.v().s===1)again()}catch(e){}});
document.addEventListener('pol',mark);document.addEventListener('lksv',mark);
/* список склада не пришёл: раз в две минуты спрашиваем снова, чтобы розовое ушло само. Человек внутри папок ликвида: не перерисовываем под рукой */
function again(){if(document.hidden||!bad('lk')||!window.LKSV||!LKSV.refresh||document.querySelector('#t-lk.on,#t-nl.on'))return;LKSV.refresh()}
setInterval(again,120000);
document.addEventListener('DOMContentLoaded',function(){var g=document.getElementById('pg');if(g&&window.MutationObserver)new MutationObserver(mark).observe(g,{childList:true,subtree:true});mark()});
window.POL={v:1,ok:ok,bad:bad,when:when,keep:keep,kept:kept,paint:paint,again:again};
})();
