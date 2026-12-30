/* «В работе» в «Сводке» (30.12, Артём: «ползунок, если что-то грузится, и оно еще не загрузилось… Мы с Ксенией не поймем, то ли мы что-то забыли… дать ТЗ, то ли оно еще не дошло…
   в плане стоит что-то, то есть пока 0%, да, или в процессе. У нас постоянно будет добавляться. И я бы тогда видел это»; 13:10: «Применил ты это, не применил, если пообещал применить»).
   Плитка и раздел на /svodkaart, /gendir и /svodka: что грузится прямо сейчас (процент от самого источника) и задания папками. Названий заданий здесь нет, их отдаёт сервер по коду: /rectr?svod=hod.
   Зелёная цифра на плитке: сколько ещё не готово. Гаснет сама, когда готово всё. Зелёная папка и карточка: появилось или поменялось с прошлого раза, белеет, когда раздел закрыли.
   И бегущая полоска там, где страница что-то загружает, а процента взять неоткуда.
   Выпуск 3 (30.12 21:44, Артём: «Где ждет моего да? То есть я из приложения не могу нажать да? Надо где-то искать в твоих недрах»; 21:48: «Ты же макет должен прислать… Вообще непонятно»):
   на вопросе кнопки ответа, пояснение и макет; дела, где нужно его действие, в своей папке. Нажатие это запись ответа. «Прочитано» пишем, только когда чат сам это отметил.
   Отдельный файл: плитку и раздел добавляет сам после каждой перерисовки. Подключён одной строкой в конце index.html. Убрать: стереть эту строку. */
(function(){'use strict';
if(window.HODSV||typeof draw!=='function'||typeof dt!=='function'||typeof SD!=='object'||!window.PLIT)return;
var R=null,OFF=false,ERR='',BUSY=false,LT=0,F='',ALL=false,N={},IN=false,TM1=0,SIG='',NB='\u00a0';
SD.hd=['nt'];   /* 'nt' открыт всегда: кому что показать, решает сервер */
var SRC=(document.currentScript||{}).src||location.origin+'/svodka/hod.js',TX={},WR={},CH={},SND={},ER={},CP={},MK={},PN=0,LATE=0;
var FD=[['zhd','Вопросы к тебе','Ответь прямо здесь, на карточке.'],['act','Твои дела','Это можешь сделать только ты.'],['plan','В плане','Ещё не начинали, поэтому 0%.'],['delo','Делаю','Полоска показывает, сколько шагов уже сделано.'],['ust','Ждёт загрузки','Уже сделано, стоит в очереди на загрузку.'],['got','Стоит','Применено за две недели, свежее сверху.']];
var s=document.createElement('style');s.id='hdcss';s.textContent='#pg:has(#t-hd.on) #pl,#pg:has(#t-hd.on) #plm,#pg:has(#t-hd.on) #arb,#pg:has(#t-hd.on) .vkm,#d-hd:has(.plb)>h2{display:none}.hd .vkb .arb{margin:0 0 9px}.hd .vkb+.c{margin-top:0}'+   /* полосы старых звонков и выкладки товаров здесь уже есть внутри */
'.hb{display:block;height:6px;margin:8px 0 7px;border-radius:3px;background:#e6edf7;overflow:hidden}.hb i{display:block;height:100%;border-radius:3px;background:#1f63c4;transition:width .6s}.hb.gr i{background:#0f8a4b}.hb.st i{background:#c98a2b}.hot .hb{background:#c9ecd7}'+
'.hr{display:flex;justify-content:space-between;align-items:baseline;gap:12px}.hr b{min-width:0;font-weight:600;font-size:15px;line-height:1.3;overflow-wrap:anywhere}.hr strong{flex:none;font-weight:750;font-size:15px;white-space:nowrap}.hr strong.o{font-weight:400;font-size:13px;color:var(--mut)}.hr strong.gr{color:#0b6b3a}'+
'.hd .c p{font-size:13.5px;line-height:1.4;color:var(--mut)}.hd .c p.t{margin-top:4px;color:var(--ink)}.hd .c .hb+p,.hd .c p+p{margin-top:0}.hd .c .hr+p{margin-top:4px}.hd .c p.wa{color:#a3480a;font-weight:600}.hd .c p.s{font-weight:600;color:#0b6b3a}.hd .hr2{margin-top:10px}.hd .pls{margin-top:9px}.hd .plt.hot>b{color:#0b6b3a}.hd .c:first-child{margin-top:0}.hd .plb+.n{margin-top:0}'+
'.hd .c p.q{margin-top:9px;color:var(--ink);font-weight:650;font-size:15.5px;line-height:1.35}.hd .c p.cf{margin-top:9px;color:#a3480a}.hd .c p.no{margin-top:9px}.hd .c p.er{margin-top:8px;color:#b3261e;font-weight:600}.hd .c p.an{margin-top:9px;color:var(--ink);font-size:14.5px;overflow-wrap:anywhere}.hd .c p.an b{font-weight:650}.hd .c .an+p{margin-top:3px}'+
'.ha{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}.ha button,.ha a{flex:0 1 auto;min-width:50px;padding:9px 11px;border-radius:12px;background:#e3edfb;color:var(--blue);font-weight:600;font-size:14px;line-height:1.3;text-align:center;text-decoration:none}.ha .m{background:var(--blue);color:#fff}.ha button:disabled{opacity:.55}.hot .ha button:not(.m),.hot .ha a:not(.m){background:#fff}'+
'.hd textarea{display:block;width:100%;box-sizing:border-box;margin-top:10px;padding:10px 12px;border:0;border-radius:12px;background:#f0f4fa;color:var(--ink);font:400 16px/1.35 inherit;font-family:inherit;resize:none;outline:none}.hot textarea{background:#fff}'+
'.hms{display:flex;gap:8px;margin-top:10px;overflow-x:auto;-webkit-overflow-scrolling:touch}.hm{position:relative;flex:1 0 46%;min-width:0;height:250px;padding:0;border-radius:12px;background:#eef2f8;overflow:hidden;color:var(--mut);font-size:13.5px}.hm:only-child{flex-basis:100%}.hm img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}.hm span{position:absolute;left:8px;bottom:8px;padding:6px 11px;border-radius:10px;background:#e3edfb;color:var(--blue);font-weight:600;font-size:13px}'+
'#hmv{position:fixed;inset:0;z-index:9999;background:#e9edf3;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:calc(env(safe-area-inset-top) + 58px) 10px calc(env(safe-area-inset-bottom) + 16px)}#hmv img{display:block;width:100%;max-width:560px;margin:0 auto;border-radius:12px}#hmv button{position:fixed;top:calc(env(safe-area-inset-top) + 9px);right:12px;padding:9px 16px;border-radius:12px;background:var(--blue,#1f63c4);color:#fff;font-weight:600;font-size:14.5px}'+
/* загрузка без процента: полоска бежит, числа не выдумываем */
'.hdl::after{content:"";display:block;width:100%;height:4px;margin-top:7px;border-radius:2px;background:linear-gradient(90deg,#e0eafa 0 35%,#1f63c4 50%,#e0eafa 65% 100%) 100% 0/300% 100%;animation:hdl 1.5s linear infinite}@keyframes hdl{to{background-position:0 0}}.dt>b.hdl{width:calc(100% - 5px)}.dt.on>b.hdl::after{background-image:linear-gradient(90deg,#3f74c4 0 35%,#fff 50%,#3f74c4 65% 100%)}@media(prefers-reduced-motion:reduce){.hdl::after{animation:none;background-position:50% 0}}';
document.head.appendChild(s);

/* ---- задание ---- */
var vid=function(x){return x.vid||(/\?\s*$/.test(x.w||'')?'q':'delo')};      /* сервер ещё прежний: делим сами, кнопок нет */
var ans=function(x){return x.ot&&!x.ot.old&&!CH[x.id]?x.ot:null};
var fo=function(x){return x.st==='plan'?'plan':x.st==='gotovo'?'got':x.st==='otvet'?vid(x)==='delo'?'act':'zhd':x.st==='ochered'?'ust':'delo'};
var pct=function(x){return x.st==='plan'?0:x.st==='gotovo'?100:x.sh&&x.sh[0]<x.sh[1]?Math.floor(x.sh[0]*100/x.sh[1]):null};
var isnew=function(x){return x.new||N[x.id]};
var open_=function(){return R.L.filter(function(x){return x.st!=='gotovo'})};
var wh=function(a){return a.slice(0,10)===D.today?'сегодня в '+hm(a):a.slice(0,10)===ydd()?'вчера в '+hm(a):dm(a)+' в '+hm(a)};
var bar=function(p,c){return'<u class="hb'+(c?' '+c:'')+'" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p+'"><i style="width:'+p+'%"></i></u>'};
var steps=function(x){return x.sh?x.sh[0]===x.sh[1]?'все шаги сделаны':'сделано '+x.sh[0]+' из '+x.sh[1]+' '+pl(x.sh[1],'шага','шагов','шагов'):''};
function card(x){var f=fo(x),p=pct(x),g=f==='got',L=[],t=x.w,d=Math.floor(x.h/24);
  if(x.st==='zhdem'&&t&&!/жд[её]/i.test(t))t='Ждём: '+t;
  if(x.st==='otvet')return ask_(x);
  if(!t)t=x.st==='ochered'?'Сделано, ждёт своей очереди на загрузку.':x.st==='zhdem'?'Ждём ответа других.':'';
  if(x.ad&&(!g||x.ad<x.sd))L.push((g?'обещано ':x.a?x.a+', ':'дошло ')+wh(x.ad));if(!g&&f!=='plan'&&steps(x))L.push(steps(x));
  return'<div class="c'+(isnew(x)?' hot':'')+'"><div class="hr"><b>'+esc(x.n)+'</b><strong class="'+(g?'gr':p==null?'o':'')+'">'+(g?'стоит':p!=null?p+'%':f==='ust'?'в очереди':x.st==='zhdem'?'ждёт':'делаю')+'</strong></div>'+(g?'<p class="t s">'+(x.sd?'Поставлено '+wh(x.sd):'Стоит, а когда поставлено, не записано')+'</p>':'')+(!g&&p!=null?bar(p,x.st==='zhdem'?'st':''):'')+(t?'<p class="t">'+esc(t)+'</p>':'')+(L.length?'<p>'+esc(L.join(' · '))+'</p>':'')+(f==='delo'&&x.cd&&d>=1?'<p class="wa">Без перемен '+d+' '+pl(d,'день','дня','дней')+'</p>':'')+'</div>'}
/* вопрос или его дело: пояснение, макет, сам вопрос, кнопки. Ответ виден на карточке, пока чат его не разобрал */
var SL={da:'Да',net:'Нет',sdelal:'Сделал',ne:'Не понял, объясни проще'};
var said=function(o){return SL[o.v]||o.t};
function ask_(x){var d=vid(x)==='delo',o=ans(x),v=x.qh?x.vid:'',S=SND[x.id],w=x.w||(d?'':'Нужен ответ.'),b=function(k,n,m){return'<button type="button" data-an="'+k+'" data-id="'+x.id+'"'+(m?' class="m"':'')+(S?' disabled':'')+'>'+n+'</button>'},h='',W=WR[x.id]||!o&&v==='slova';
  if(x.e)h+='<p class="t">'+esc(x.e)+'</p>';
  if(x.mk&&x.mk.length)h+='<div class="hms">'+x.mk.map(function(m){return'<button class="hm" type="button" data-mk="'+esc(m)+'" aria-label="Открыть макет">'+(MK[m]&&MK[m].u?'<img alt="" src="'+MK[m].u+'"><span>Открыть целиком</span>':MK[m]&&MK[m].e?'Макет не открылся. Нажми, попробую ещё раз.':'Открываю макет…')+'</button>'}).join('')+'</div>';
  else if(v&&!d&&/рисун|макет|картин|пробн|образ[ец]/i.test(x.n+' '+w))h+='<p class="no">Макет сюда пока не приложили.</p>';
  if(w)h+='<p class="'+(d?'t':'q')+'">'+esc(w)+'</p>';
  if(x.lk)h+='<div class="ha"><a href="'+esc(x.lk)+'" target="_blank" rel="noopener">Открыть, о чём речь</a></div>';
  if(v&&x.cf&&!d)h+='<p class="cf">'+(o?'Сделаю только после твоего «да» в чате.':'Здесь ответ только запишется. Сделаю после твоего «да» в чате.')+'</p>';
  if(x.ot&&x.ot.old&&v)h+='<p class="no">Прошлый ответ «'+esc(said(x.ot))+'» был до того, как вопрос поменялся.</p>';
  if(o&&!W)h+='<p class="an">Твой ответ: <b>'+esc(said(o))+'</b></p><p>'+wh(o.at)+'. '+(o.rd?'Claude прочитал '+wh(o.rd)+'.':'Записано, Claude ещё не прочитал.')+'</p>'+'<div class="ha">'+b('chg','Поменять')+'</div>';
  else if(v){if(W)h+='<textarea rows="2" maxlength="1000" data-tx="'+x.id+'" placeholder="'+(v==='slova'&&!x.cf?'Напиши или продиктуй ответ':'Напиши или продиктуй')+'" aria-label="Ответ">'+esc(TX[x.id]||'')+'</textarea>';
    h+='<div class="ha">'+(S?'<button type="button" disabled>Записываю…</button>':(W?b('txt','Ответить',1):v==='da'?b('da','Да',1)+b('net','Нет')+b('wr','Написать'):d?b('sdelal','Сделал',1)+b('wr','Написать'):'')+(d||W&&v!=='slova'?'':b('ne','Не понял'))+(CH[x.id]||W&&v!=='slova'?b('back','Отмена'):''))+'</div>'}
  else if(!d&&R.u!=='d')h+='<p>Ответь мне в чате.</p>';
  if(ER[x.id])h+='<p class="er">'+esc(ER[x.id])+'</p>';
  return'<div class="c'+(isnew(x)?' hot':'')+'"><div class="hr"><b>'+esc(x.n)+'</b></div>'+h+'</div>'}
/* ответы, которых чаты ещё не прочли. Сами собой они до чата не доходят: прочтёт при ближайшей проверке, а сразу — если вставить в чат */
function sent(A){var G={},K=[];A.forEach(function(x){var o=ans(x);if(!x.qh||!o||o.rd)return;var k=x.cu+'|'+x.ch;if(!G[k]){G[k]=[];K.push(k)}G[k].push(x)});if(!K.length)return'';
  return'<div class="c"><p class="t" style="margin-top:0">Ответы записаны. Claude увидит их, когда в следующий раз заглянет в список. Нужно сразу: скопируй и вставь в чат.</p>'+K.map(function(k){var L=G[k],c=CP[k]===txt(L);
    return'<div class="ha">'+(c?'<a class="m" href="'+esc(L[0].cu)+'" target="_blank" rel="noopener">Скопировано. Открыть чат'+(L[0].ch?' «'+esc(L[0].ch)+'»':'')+'</a>':'<button type="button" data-cp="'+esc(k)+'">Скопировать для чата'+(L[0].ch?' «'+esc(L[0].ch)+'»':'')+': '+L.length+' '+pl(L.length,'ответ','ответа','ответов')+'</button>')+'</div>'}).join('')+'</div>'}
var txt=function(L){return'Мои ответы на вопросы из «Сводки»:\n'+L.map(function(x,i){return(i+1)+'. '+x.n+(x.w?' ('+x.w+')':'')+': '+said(ans(x))}).join('\n')};
function copy(k){var L=R.L.filter(function(x){return x.qh&&ans(x)&&!ans(x).rd&&x.cu+'|'+x.ch===k}),t=txt(L),ok=function(){CP[k]=t;show()},old=function(){var e=document.createElement('textarea');e.value=t;e.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(e);e.select();e.setSelectionRange(0,t.length);var r=false;try{r=document.execCommand('copy')}catch(_){}e.remove();if(r)ok()};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,old);else old()}
function send_(id,v){var x=R.L.filter(function(x){return x.id===id})[0],t=(TX[id]||'').trim();if(!x||SND[id])return;delete ER[id];
  if(v==='txt'&&!t){ER[id]='Сначала напиши ответ.';return show(1)}
  SND[id]=1;PN++;show(1);var c=CODE;
  api('hod',{body:{a:'otvet',id:id,q:x.qh,v:v,t:v==='txt'?t:''}}).then(function(r){delete SND[id];PN++;if(c!==CODE)return;
    if(r.ok&&r.saved){R=r;SIG='';delete TX[id];delete WR[id];delete CH[id]}
    else{ER[id]=r.net||r.http>=500?'Не записалось. Нажми ещё раз.':r.message||'Не записалось. Нажми ещё раз.';if(r.gone){SIG='';LT=0;setTimeout(ask,50)}}
    show(1)})}
/* макет лежит на сайте шифром, ключ приходит вместе с карточкой */
function mak(m){if(MK[m]&&!MK[m].e)return;MK[m]={};var p=m.split(':');
  fetch(new URL('m/'+p[0]+'.bin',SRC)).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){var k=new Uint8Array(p[1].match(/../g).map(function(h){return parseInt(h,16)}));
    return crypto.subtle.importKey('raw',k,'AES-GCM',false,['decrypt']).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(b,0,12)},k,new Uint8Array(b,12))})})
  .then(function(b){var a=new Uint8Array(b);MK[m]={u:URL.createObjectURL(new Blob([b],{type:a[0]===137?'image/png':a[0]===255?'image/jpeg':'image/webp'}))};show()}).catch(function(){MK[m]={e:1};show()})}
function big(m){var o=MK[m];if(!o||o.e){mak(m);return show()}if(!o.u||$('hmv'))return;var e=document.createElement('div');e.id='hmv';e.innerHTML='<img alt="Макет" src="'+o.u+'"><button type="button">Закрыть</button>';e.onclick=function(x){if(x.target.tagName!=='IMG')e.remove()};document.body.appendChild(e)}
/* загрузка: процент отдал сам источник; нет процента — слова */
function load_(x){var w=x.st==='e'?'остановилось':x.st==='q'?'в очереди':'идёт',n=function(v){return String(v).replace(/\B(?=(\d{3})+$)/g,NB)};
  return'<div class="c"><div class="hr"><b>'+esc(x.n)+'</b><strong'+(x.p==null?' class="o"':'')+'>'+(x.p!=null?x.p||!x.d?x.p+'%':'меньше'+NB+'1%':w)+'</strong></div>'+(x.p!=null?bar(Math.max(x.p,x.d?1:0),x.st==='e'?'st':''):x.st==='r'?'<div class="hdl"></div>':'')+(x.t||x.w?'<p'+(x.p==null&&x.st==='r'?' style="margin-top:7px"':'')+'>'+(x.t?'Готово '+n(x.d)+' из '+n(x.t)+'. ':'')+esc(x.w)+'</p>':'')+'</div>'}

/* ---- раздел ---- */
var dela=function(n,f){return n+NB+(f==='zhd'?pl(n,'вопрос','вопроса','вопросов'):pl(n,'дело','дела','дел'))};
function warn(){var h='';if(R.old)h+='<div class="c bad"><b>'+(R.at?'Список заданий не обновлялся '+(R.at.slice(0,10)===D.today?'с '+hm(R.at):'с '+dm(R.at)+', '+hm(R.at)):'Список заданий ещё не пришёл')+'</b><p>'+(R.at?'Новые задания могли сюда ещё не попасть.':'Как придёт, задания появятся сами.')+'</p></div>';
  (R.er||[]).forEach(function(t){h+='<div class="c bad"><p>'+esc(t)+'</p></div>'});return h}
/* «Выкладываю товары на сайт» считает vykladka.js соседнего канала: берём ту же полосу, своих чисел не заводим */
var vk=function(){var e=document.querySelector('.vkb .arb');return e?e.outerHTML:''},VK=false;
var fn=function(f){return f[0]==='zhd'&&R.u==='d'?['zhd','Вопросы к Артёму','Дальше без ответа Артёма не пойдёт.']:f[0]==='act'&&R.u==='d'?['act','Дела Артёма','Это может сделать только Артём.']:f};
function view(){if(!R)return'<div class="c">'+(ERR?'<b style="font-weight:650">Раздел не открылся</b><p>'+esc(ERR)+'</p>':'<p class="hdl">Загружаю, что в работе…</p>')+'</div>';
  var f=F&&FD.filter(function(x){return x[0]===F})[0],L=R.L,A;
  if(f){f=fn(f);A=L.filter(function(x){return fo(x)===f[0]});if(f[0]==='zhd'||f[0]==='act')A=A.filter(function(x){return!ans(x)}).concat(A.filter(ans));var n=ALL||A.length<=13?A.length:12;
    return PLIT.bar({p:'В работе',n:f[1],v:A.length?dela(A.length,f[0]):'пусто',z:!A.length})+'<p class="n" style="margin-bottom:9px">'+f[2]+'</p>'+(A.length?sent(A)+A.slice(0,n).map(card).join('')+(n<A.length?'<button class="b2" type="button" data-all="1">Показать ещё '+(A.length-n)+'</button>':''):'<div class="c">Сейчас здесь ничего нет.</div>')}
  A=L.filter(function(x){return x.ad&&x.st!=='gotovo'}).sort(function(a,b){return a.ad<b.ad?1:-1})[0];var G=L.filter(function(x){return x.st==='gotovo'&&x.sd}).sort(function(a,b){return a.sd<b.sd?1:-1})[0];
  return warn()+(A||G?'<div class="c">'+(G?'<p>Последнее поставлено '+wh(G.sd)+'</p><div class="hr"><b>'+esc(G.n)+'</b></div>':'')+(A?'<p'+(G?' class="hr2"':'')+'>Последнее задание дошло '+wh(A.ad)+'</p><div class="hr"><b>'+esc(A.n)+'</b></div>':'')+'</div>':'')+
    '<p class="n" style="margin-bottom:0">Дал задание, а его здесь нет? Напиши мне ещё раз, проверю, дошло ли.</p>'+
    '<h2>'+(LIVE()||!R.X.length&&!vk()?'Грузится сейчас':'Загрузка остановлена')+'</h2>'+(window.VYKL?VYKL.html().replace('></div>','>'+vk()+'</div>'):'')+(R.X.length?R.X.map(load_).join(''):vk()?'':'<div class="c"><b style="font-weight:600">Всё загружено</b></div>')+
    '<h2>Задания</h2>'+PLIT.grid(FD.map(function(f){f=fn(f);var A=L.filter(function(x){return fo(x)===f[0]}),w=A.filter(isnew).length,un=f[0]==='zhd'&&A.some(ans)?A.filter(function(x){return!ans(x)}).length:-1,td=f[0]==='got'?A.filter(function(x){return x.sd.slice(0,10)===D.today}).length:0;
      return PLIT.tile({n:f[1],v:A.length?dela(A.length,f[0]):'пусто',z:!A.length,s:f[0]==='plan'&&A.length?'0%':un===0?'ответил на все':un>0?'без ответа: '+un:td?'сегодня: '+td:w?pl(w,'новое','новых','новых')+': '+w:'',c:w?'hot':'',a:'data-f="'+f[0]+'" data-gl="hod/'+f[0]+'"'})}))}
/* стоящая загрузка не «грузится»: движется ли она, знает polosy.js */
var LIVE=function(){var q=function(k){return window.POL&&POL.stop&&POL.stop(k)};return R.X.some(function(x){return!q(x)})||VK&&!q('vk')};
document.addEventListener('pol',function(){if(R)show()});
function word(){var k=function(f){return R.L.filter(function(x){return fo(x)===f&&!(x.st==='otvet'&&ans(x))}).length};return LIVE()?'грузится':k('zhd')?k('zhd')>1?'вопросы':'вопрос':k('ust')?'в очереди':k('delo')?'делаю':k('plan')?'в плане':k('act')?'есть дела':open_().length||R.X.length||VK?'ждёт':'всё стоит'}
var typing=function(){var a=document.activeElement;return!!(a&&a.tagName==='TEXTAREA'&&a.closest('#d-hd .hd'))};
function show(f1){VK=!!vk();var t=$('t-hd'),b=document.querySelector('#d-hd .hd');if(!t)return;
  var x=t.querySelector('b'),i=t.querySelector('i'),n=R?open_().length+R.X.length+(VK?1:0):0;x.className=R&&n?'':'o';x.textContent=R?word():ERR?'нет данных':'смотрю…';
  if(n){if(!i){i=document.createElement('i');t.appendChild(i)}i.textContent=n;i.setAttribute('aria-label','ещё не готово: '+n)}else if(i)i.remove();
  if(!b)return;if(!f1&&typing()){LATE=LATE||1;return}      /* он пишет или диктует: не выдёргиваем поле из-под пальцев */
  if(LATE===1)LATE=0;b.innerHTML=view();if(R&&(F==='zhd'||F==='act'))R.L.forEach(function(x){if(x.st==='otvet'&&fo(x)===F)(x.mk||[]).forEach(function(m){if(!MK[m])mak(m)})})}
function close_(){if(!F)return false;F='';ALL=false;show(1);return true}
function tap(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.mk)big(b.dataset.mk);else if(b.dataset.cp)copy(b.dataset.cp);else if(b.dataset.an){var i=b.dataset.id,k=b.dataset.an;if(k==='wr'||k==='chg'||k==='back'){delete ER[i];var x=R.L.filter(function(x){return x.id===i})[0]||{};
    if(k==='back'){delete WR[i];delete TX[i];delete CH[i]}else{if(k==='chg')CH[i]=1;if(k==='wr'||x.vid==='slova')WR[i]=1;if(x.ot&&!x.ot.old&&x.ot.v==='txt'&&!TX[i])TX[i]=x.ot.t}
    show(1);if(k!=='back'){var e=document.querySelector('#d-hd textarea[data-tx="'+i+'"]');if(e)e.focus()}}else send_(i,k)}else if(b.dataset.f){F=b.dataset.f;ALL=false;show(1);PLIT.at($('d-hd'),1)}else if(b.dataset.up){close_();PLIT.at($('d-hd'),0)}else if(b.dataset.all){ALL=true;show()}}
/* раздел открыт: всё показанное увидено. Зелёное держим, пока он не закроет */
function seen(){if(!R||OPD!=='hd'||document.hidden)return;var w=R.L.filter(function(x){return x.new});if(!w.length)return;w.forEach(function(x){N[x.id]=1;x.new=0});api('hod',{body:{t:R.gt},keep:1})}
function ask(){clearTimeout(TM1);if(BUSY||OFF||!CODE||!D)return;if(document.hidden)return;BUSY=true;var c=CODE,pn=PN;
  api('hod'+(OPD==='hd'?'&o=1':'')).then(function(r){BUSY=false;if(c!==CODE){R=null;SIG='';return ask()}LT=Date.now();if(pn!==PN)return next();      /* пока шёл ответ, он нажал кнопку: этот список уже старый */
    if(r.ok&&r.L){var g=JSON.stringify([r.L,r.X,r.er,r.old,r.old&&r.at,r.P]);R=r;ERR='';if(!$('t-hd'))put();if(g!==SIG||r.L.some(function(x){return x.new})){SIG=g;show()}seen()}
    else if(r.http===404){OFF=true;var t=$('t-hd'),d=$('d-hd');if(OPD==='hd')dir('');if(t)t.remove();if(d)d.remove();return}      /* сервер ещё без этого раздела: плитки нет */
    else{ERR=r.message||'Сервер не ответил.';if(!R)show()}
    next()})}
function next(){clearTimeout(TM1);TM1=setTimeout(ask,OPD==='hd'?15000:60000)}

/* ---- встроиться: после «Доли прибыли», а где её нет, после Franmer Shop ---- */
function put(){var a=$('t-mz')||$('t-shop')||$('t-bas'),z=$('d-shop')||$('d-bas'),x;if(OFF||!$('dirs')||!a||!z||$('t-hd'))return;
  a.insertAdjacentHTML('afterend',dt('hd','В работе',['смотрю…',0],0));$('t-hd').onclick=function(){if(OPD==='hd'&&close_())return;papka('');F='';dir(OPD==='hd'?'':'hd');show()};
  x=document.createElement('div');x.className='dr';x.id='d-hd';x.hidden=OPD!=='hd';x.innerHTML='<h2>В работе</h2><div class="hd"></div>';z.parentNode.insertBefore(x,z.nextSibling);x.addEventListener('click',tap);x.addEventListener('input',function(e){var i=e.target.dataset.tx;if(i){TX[i]=e.target.value;e.target.style.height='auto';e.target.style.height=Math.min(220,e.target.scrollHeight)+'px'}});x.addEventListener('focusout',function(){setTimeout(function(){if(!LATE||typing())return;var l=LATE;LATE=0;if(l===2)draw();else show()},500)});show();
  if(Date.now()-LT>10000)ask()}
var draw0=draw,dir0=dir;
draw=function(){if(D&&typing()){LATE=2;return}draw0.apply(this,arguments);try{put()}catch(e){}};      /* сама страница тоже ждёт, пока он допишет: перерисовка убрала бы поле и клавиатуру */
dir=function(id){var was=OPD;dir0(id);if(was==='hd'&&id!=='hd'){N={};F='';ALL=false;if(R)show()}if(id==='hd'&&was!=='hd'){if(R){show();seen()}ask()}};
document.addEventListener('visibilitychange',function(){if(!document.hidden&&Date.now()-LT>15000)ask()});

/* ---- бегущая полоска у всего, что страница загружает: свои слова у разделов прежние, полоску добавляем рядом ---- */
var RX=/^\s*(смотрю…|(Загружаю|Открываю|Читаю|Собираю|Делю|Отмечаю)[^.]*(…|минуты)$)/,Q='.dt>b,.plt>b,.msg,.lead,.mut,.when,.c>b',W=0;
function strip(){W=0;if(R&&VK!==!!vk())show();var A=$('pg').querySelectorAll(Q);for(var i=0;i<A.length;i++){var e=A[i],on=RX.test(e.textContent)&&e.id!=='gm';if(e.classList.contains('hdl')!==on&&!e.closest('.hd'))e.classList.toggle('hdl',on)}}
if(window.MutationObserver)new MutationObserver(function(){if(!W)W=requestAnimationFrame(strip)}).observe($('pg'),{childList:true,subtree:true,characterData:true});
strip();
window.HODSV={v:3,get:function(){return R},fold:fo};
if(D)try{put()}catch(e){}
})();
