/* «Доля прибыли» в «Сводке» владельца (30.12, Артём: «просто доля прибыли… чем ближе товар к ликвиду, тем меньше менеджер на нем заработает… чем ближе к неликвиду, тем больше я готов отдать»;
   «галочки уже стоят… если мне что-то не нравится, я изменю»; «Разделы для меня — это папки… квадратненькие»; 09:43: «речь про долю деления с менеджерами… а не маржинальность. Поэтому называй правильно»). 09:48: «разным группам сотрудников хочу разные давать доли прибыли». 10:18: «Убери из списка операторов и строителей».
   Сначала группы папками, внутри группы ступени тоже папки; ступень открывается под своим рядом.
   Отдельный файл: сам добавляет плитку и раздел после каждой перерисовки страницы. Подключён одной строкой в конце index.html. Убрать: стереть эту строку.
   Только /svodkaart. На /gendir и на старом адресе не показывается и сервер ни о чём не спрашивает. Цен, закупки и долей здесь нет: их отдаёт сервер по коду владельца (/stock?mz=1).
   Рубли сотрудника посчитаны сервером одной формулой, здесь только выбираем столбец доли. */
(function(){'use strict';
if(window.MZSV||typeof ART==='undefined'||!ART||typeof draw!=='function'||typeof dt!=='function'||typeof SD!=='object')return;
var R=null,WHY='',LB=false,LT=0,HI=0,G='',F='',ALL={},YY=0,BUSY='',NOTE=null,BACK=null,NB='\u00a0';
SD.mz=['nt'];   /* 'nt' открыт всегда: кому показывать, решает адрес и сервер */
var num=function(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,NB)},r_=function(n){return num(n)+NB+'₽'},
  big=function(n){return n>=999500?(n/1e6).toFixed(1).replace('.',',').replace(',0','')+NB+'млн'+NB+'₽':n>=9950?Math.round(n/1e3)+NB+'тыс.'+NB+'₽':r_(n)},
  tov=function(n){return num(n)+NB+pl(n,'товар','товара','товаров')},tva=function(n){return num(n)+NB+pl(n,'товара','товаров','товаров')};
/* кому, кого, кто, кому во множественном */
var W={s:['сервиснику','сервисника','сервисники','сервисникам'],m:['менеджеру','менеджера','менеджеры','менеджерам'],b:['монтажнику','монтажника','монтажники','монтажникам'],i:['инженеру','инженера','инженеры','инженерам']};
var fold=function(a,b){return'<svg width="26" height="21" viewBox="0 0 32 26" aria-hidden="true"><path fill="'+a+'" d="M2 5.5A3.5 3.5 0 0 1 5.500 2h6.300c1 0 1.900.4 2.500 1.100L16 5h10.500A3.500 3.500 0 0 1 30 8.500V20H2z"/><path fill="'+b+'" d="M2 11.500A2.500 2.500 0 0 1 4.500 9h23a2.500 2.500 0 0 1 2.500 2.500v9a3.500 3.500 0 0 1-3.500 3.500h-21A3.500 3.500 0 0 1 2 20.500z"/></svg>'};
var mix=function(a,b,k){return'#'+[0,1,2].map(function(i){var h=function(c){return parseInt(c.substr(1+2*i,2),16)};return('0'+Math.round(h(a)+(h(b)-h(a))*k).toString(16)).slice(-2)}).join('')};
var s=document.createElement('style');s.textContent='#pg:has(#t-mz.on) #pl,#pg:has(#t-mz.on) #plm{display:none}#t-mz.on svg.pi path:first-child{fill:#8fbaf5}#t-mz svg.pi{width:27px;height:27px;margin-bottom:5px}.mz small{display:block;font-weight:400;font-size:13px;line-height:1.4;color:var(--mut)}'+
'.mz .br{display:flex;height:9px;border-radius:9px;overflow:hidden;background:#f2a7b5}.mz .br i{display:block;background:#2f74d8}.mz .rw{display:flex;justify-content:space-between;gap:12px}.mz .rw span:last-child{text-align:right}.mz .rw span{font-size:13px;line-height:1.35;color:var(--mut)}.mz .rw b{display:block;color:var(--ink);font-weight:750;font-size:19px;letter-spacing:-.02em;line-height:1.2}.mz .sum .br{margin:9px 0 8px;height:12px}.mz .sum .t{font-weight:650;font-size:15px;line-height:1.35}'+
'.mz .vs,.mz .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.mz .vb,.mz .st{display:flex;flex-direction:column;align-items:flex-start;min-width:0;padding:9px 9px 10px;border-radius:15px;background:#fff;box-shadow:var(--sh);text-align:left;transition:background .15s}.mz .vb{min-height:78px}.mz .vb span,.mz .st span{font-weight:600;font-size:13px;line-height:1.2;letter-spacing:-.01em;overflow-wrap:anywhere}.mz .vb small{margin-top:auto;padding-top:5px;font-size:12px;line-height:1.3}'+
'.mz .st{min-height:112px}.mz .st svg{display:block;margin-bottom:5px}.mz .st b{margin-top:auto;padding-top:5px;font-weight:750;font-size:20px;line-height:1.1;letter-spacing:-.02em}.mz .st .br{width:100%;height:5px;margin-top:6px}.mz .on{background:var(--blue);color:#fff}.mz .on small{color:#d5e3f8}.mz .st.on .br i{background:#7fb0f5}'+
'.mz .ax{display:flex;justify-content:space-between;gap:12px;margin:0 3px 8px;font-size:13px;line-height:1.35;color:var(--mut)}.mz .ax.z{margin:8px 3px 0;justify-content:flex-end;text-align:right}'+
'.mz .op{grid-column:1/-1;padding:13px 14px 14px;border-radius:17px;background:#fff;box-shadow:var(--sh)}.mz .op h3{font-size:16px;font-weight:700;line-height:1.3;margin:0}.mz .op h3+small{margin-top:3px}.mz .q{font-size:14px;font-weight:600;margin:13px 0 7px}.mz .pp{display:flex;flex-wrap:wrap;gap:6px}.mz .pb{min-width:47px;min-height:35px;padding:4px 9px;border-radius:10px;background:#eff4fc;font-weight:500;font-size:14px;line-height:1.2}.mz .pb[aria-pressed=true]{background:var(--blue);color:#fff;font-weight:650}.mz .pb:disabled{opacity:.6}'+
'.mz .bk{display:flex;align-items:center;gap:11px;width:100%;margin:0 0 8px;text-align:left}.mz .bk i{flex:none;padding:9px 12px 9px 11px;border-radius:12px;background:#dfeafc;color:var(--blue);font-style:normal;font-weight:650;font-size:14px;line-height:1.25}.mz .bk span{flex:1;min-width:0;font-weight:750;font-size:16px;line-height:1.22}.mz .bk span small{font-size:12px;line-height:1.25}.mz .bk svg{vertical-align:-1px;margin-right:7px}.mz .ud{display:flex;align-items:center;gap:8px;margin-top:12px}.mz .ud span{flex:1;font-size:14px;font-weight:600;line-height:1.3}.mz .ud .tx{margin:0}.mz .ud .tx:disabled{opacity:.45}'+
'.mz .st.gp{min-height:122px}.mz .st.gp b{font-size:18px;white-space:nowrap}.mz .st.gp small{margin-top:5px;font-size:12px;line-height:1.25}.mz .gr.g2,.mz .wh{grid-template-columns:repeat(2,minmax(0,1fr))}.mz .wh{display:grid;gap:5px;margin-top:8px}.mz .wh span{padding:5px 7px 6px;border-radius:9px;background:#f3f7fd;font-size:12px;line-height:1.25;color:var(--mut)}.mz .wh b{display:block;font-size:13px;font-weight:600;color:var(--ink);white-space:nowrap}.mz .wh .me{background:#fdeaee}.mz .wh .me b{font-weight:750}#d-mz:has(>.mz.in1)>h2{display:none}'+
'.mz .rn .rw b{font-size:17px;white-space:nowrap}'+
'.mz .fl{margin-top:12px;padding:11px 13px 12px;border-radius:14px;background:#f3f7fd}.mz .fl .br{margin:8px 0 7px}.mz .fl .t{font-size:14px;font-weight:600;line-height:1.35}.mz .fl .rw b{font-size:16px}.mz .fl>small{margin-top:9px}.mz .iw{padding:12px 0 11px}.mz .iw+.iw{box-shadow:0 -1px 0 #edf1f8}.mz .iw .br{margin:8px 0 5px;height:7px}.mz .iw .rw b{display:inline;font-size:14px;font-weight:650;letter-spacing:0}.mz .iw>small{margin-top:3px}.mz .it2{display:flex;align-items:center;gap:10px}.mz .ph{flex:none;width:40px;height:40px;object-fit:contain;border-radius:8px}.mz .it2 span:not(.ph){flex:1;min-width:0;font-weight:600;font-size:14px;line-height:1.3;overflow-wrap:anywhere}'+
'.mz h4{font-size:13px;font-weight:650;color:var(--mut);margin:15px 0 0}.mz .tx{margin-top:9px;padding:7px 13px;border-radius:100px;background:#eaf1fd;color:var(--blue);font-weight:600;font-size:14px;line-height:1.3}.mz .ok,.mz .er{margin:10px 2px 0;font-size:14px;line-height:1.4;font-weight:600;color:#1f7a30}.mz .er{color:#c8161f}.mz .ok .tx{margin:0 0 0 8px;padding:4px 11px;font-size:13px}.mz .hw{font-size:14px;line-height:1.45}@media(prefers-reduced-motion:reduce){.mz *{transition:none!important}}';
document.head.appendChild(s);

/* второй адрес пробуем, только если первый не ответил вовсе */
function ask(b){var i=0;function go(){if(i>=HOSTS.length)return Promise.resolve({ok:false,net:1});var h=HOSTS[(HI+i)%HOSTS.length],c=new AbortController(),t=setTimeout(function(){c.abort()},25000);
  return fetch(h+'/stock?mz=1',{method:b?'POST':'GET',cache:'no-store',signal:c.signal,headers:Object.assign({'X-Code':CODE},b?{'Content-Type':'application/json'}:{}),body:b?JSON.stringify(b):undefined})
    .then(function(r){if(!/json/.test(r.headers.get('content-type')||''))throw 0;return r.json()}).then(function(j){HI=(HI+i)%HOSTS.length;return j||{}},function(){i++;return go()}).finally(function(){clearTimeout(t)})}return go()}
function take(r){if(r&&r.ok&&r.groups){R=r;WHY='';LT=Date.now();return true}WHY=r&&r.net?'Сервер не отвечает. Проверь интернет.':r&&r.ok||r&&r.error?'off':r&&r.message||'Сервер ответил непонятно.';return false}
function load1(){if(LB||BUSY)return;LB=true;show();ask().then(function(r){LB=false;take(r);show()})}

/* ---- расчёт: рубли сотрудника с одной штуки готовые, выбираем столбец доли группы; остальная прибыль Артёму. Группы между собой не складываем: штуку продаёт кто-то один ---- */
var ST=function(id){return R.steps.filter(function(f){return f.id===id})[0]},GR=function(id){return R.groups.filter(function(g){return g.id===id})[0]},PR=function(x){return Math.max(0,x.rs-x.p)},EM=function(x,p){return x.d[R.pcts.indexOf(p)]},sum=function(L,g){return L.reduce(function(s,x){return s+x.q*g(x)},0)},ok1=function(x){return!x.w};
var all=function(){return R.steps.reduce(function(s,f){return s+sum(f.items.filter(ok1),PR)},0)},em=function(P){return R.steps.reduce(function(s,f){return s+sum(f.items.filter(ok1),function(x){return EM(x,P[f.id])})},0)};   /* P: доли одной группы по ступеням */
var lim=function(L){return[Math.min.apply(0,L),Math.max.apply(0,L)]},vals=function(P){return R.steps.map(function(f){return P[f.id]})},rng=function(L){var z=lim(L);return z[0]===z[1]?z[0]+'%':z[0]+'–'+z[1]+'%'};
var mln=function(a,b){return b>=999500?((a/1e6).toFixed(1)+'–'+(b/1e6).toFixed(1)).replace(/\./g,',').replace(/,0/g,'')+NB+'млн'+NB+'₽':num(a/1e3)+'–'+num(b/1e3)+NB+'тыс.'+NB+'₽'};
var bar=function(me,e){var a=me+e;return'<div class="br" aria-hidden="true"><i style="width:'+(a?Math.round(me/a*1000)/10:100)+'%"></i></div>'};
var rw=function(a,b,c,d){return'<div class="rw"><span><b>'+a+'</b>'+b+'</span><span><b>'+c+'</b>'+d+'</span></div>'};

function item(x,f,g){var e=EM(x,g.pct[f.id]),me=PR(x)-e,h='<div class="iw"><div class="it2">'+(x.img?'<img class="ph" loading="lazy" alt="" src="/'+esc(x.img)+'">':'<span class="ph"></span>')+'<span>'+esc(x.n.replace(/\s*\([^)]*$/,''))+'<small>'+num(x.q)+NB+'шт., закупка '+r_(x.p)+', на сайте '+r_(x.rs)+'</small></span></div>';
  if(x.w)return h+'<small>'+(x.w===1?'Прибыли нет: на сайте не дороже закупки. Дешевле сайта не продаём.':'Закупка в 1С похожа на ошибку, прибыль не делю. Дешевле сайта не продаём.')+'</small></div>';
  return h+bar(me,e)+'<div class="rw"><span>тебе <b>'+r_(me)+'</b></span><span>'+W[g.id][0]+' <b>'+r_(e)+'</b></span></div><small>Дешевле '+r_(x.rs-e)+' не продаст. Получит тот, кто продал:</small><div class="wh">'+R.groups.map(function(y){return'<span'+(y.id===g.id?' class="me"':'')+'>'+W[y.id][2].charAt(0).toUpperCase()+W[y.id][2].slice(1)+'<b>'+r_(EM(x,y.pct[f.id]))+'</b></span>'}).join('')+'</div></div>'}
function body(f,g){var p=g.pct[f.id],w=W[g.id],L=f.items,Q=L.filter(ok1),P=sum(Q,PR),e=sum(Q,function(x){return EM(x,p)}),n0=sum(Q,function(x){return x[g.now]}),k=g.id+f.id,n=ALL[k]||L.length<=6?L.length:5;
  return'<div class="op" id="mzop"><h3>'+esc(f.n)+'</h3><small>'+esc(f.why)+'</small><p class="q">Сколько прибыли отдать '+w[0]+'</p><div class="pp" role="group" aria-label="Доля '+w[1]+'">'+R.pcts.map(function(x){return'<button class="pb" type="button" data-p="'+x+'" aria-pressed="'+(x===p)+'"'+(BUSY||R.ro?' disabled':'')+'>'+x+'%</button>'}).join('')+'</div>'+note(k)+
    (!L.length?'<p class="f">У товаров этой ступени в 1С нет закупки, прибыль не посчитать. У них всё по-старому.</p>':'<div class="fl"><div class="t">Если всё из этой папки продадут '+w[2]+'</div>'+bar(P-e,e)+rw(big(P-e),'тебе',big(e),w[3])+
    '<small>'+(R.live&&g.on?'Раньше':'Сейчас')+' они могли бы забрать здесь '+(n0?big(n0):'0'+NB+'₽')+'.</small></div><h4>'+tov(L.length)+(f.no?', ещё у '+f.no+' нет закупки в 1С':'')+'</h4>'+L.slice(0,n).map(function(x){return item(x,f,g)}).join('')+(n<L.length?'<button class="tx" type="button" data-all="1">Показать ещё '+(L.length-n)+'</button>':''))+'</div>'}
function note(k){return NOTE&&NOTE.f===k?'<p class="'+(NOTE.er?'er" role="alert':'ok" role="status')+'">'+NOTE.t+(BACK&&!NOTE.er?'<button class="tx" type="button" data-un="1">Вернуть</button>':'')+'</p>':''}
function step(f,i,g){var k=R.steps.length>1?i/(R.steps.length-1):0,on=F===f.id,p=g.pct[f.id];return'<button class="st'+(on?' on':'')+'" type="button" data-f="'+f.id+'" aria-expanded="'+on+'" aria-label="'+esc(f.n)+': '+W[g.id][0]+' '+p+'% прибыли">'+(on?fold('#7fa9e6','#fff'):fold(mix('#8fb8f0','#ee93a5',k),mix('#c3dafa','#fbd3da',k)))+'<span>'+esc(f.n)+'</span><b>'+p+'%</b>'+bar(100-p,p)+'</button>'}
function grid(g){var h='',S=R.steps,o=S.map(function(f){return f.id}).indexOf(F),end=o<0?-1:Math.min(S.length-1,o-o%3+2);
  S.forEach(function(f,i){h+=step(f,i,g);if(i===end)h+=body(S[o],g)});return h}
/* группа папкой: доли от и до, полоска — какая часть всей прибыли уйдёт, если весь склад продаст она одна */
function gtile(g){var T=all(),e=em(g.pct);return'<button class="st gp" type="button" data-g="'+g.id+'" aria-label="'+esc(g.n)+': '+rng(vals(g.pct))+' прибыли">'+fold('#8fb8f0','#c3dafa')+'<span>'+esc(g.n)+'</span><b>'+rng(vals(g.pct))+'</b>'+bar(T-e,e)+'<small>до '+big(e)+'</small></button>'}
function gview(g){var T=all(),e=em(g.pct),w=W[g.id],v=vals(g.pct),z=lim(v);
  return'<button class="bk" type="button" data-up="1" aria-label="Назад ко всем группам"><i><svg width="8" height="13" viewBox="0 0 8 13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.500 1.500l-5 5 5 5"/></svg>Назад</i><span><small>Доля прибыли</small>'+esc(g.n)+'</span></button>'+
    '<div class="c sum"><div class="t">Если весь склад продадут '+w[2]+'</div>'+bar(T-e,e)+rw(big(T-e),'тебе',big(e),w[3])+'<div class="ud"><span>Все ступени сразу</span><button class="tx" type="button" data-s="-1"'+(BUSY||R.ro||!z[1]?' disabled':'')+'>Меньше</button><button class="tx" type="button" data-s="1"'+(BUSY||R.ro||z[0]===R.pcts[R.pcts.length-1]?' disabled':'')+'>Больше</button></div>'+note(g.id)+'</div>'+
    '<p class="n">'+esc(g.why)+'</p><h2>Доля '+w[1]+' по ступеням</h2><p class="ax"><span>Берут сами, отдаём меньше</span></p><div class="gr">'+grid(g)+'</div><p class="ax z"><span>Никто не берёт, отдаём больше</span></p>'}
function ost(){var o=R.ost,t=day(D.today)-day(o.s)<864e5;
  return'<h2>Остаток тает</h2><div class="c"><p class="hw">'+(t?'Считать, сколько ушло со склада, начали сегодня. Завтра здесь будет первое число.':'С '+dm(o.s)+' со склада '+pl(o.n,'ушла','ушли','ушло')+' <b>'+num(o.n)+NB+pl(o.n,'штука','штуки','штук')+'</b>'+(o.g?', '+tov(o.g)+' '+pl(o.g,'закончился','закончились','закончились'):'')+'.')+' В наличии '+tov(o.k)+', из них у '+num(o.one)+' осталась последняя штука.</p></div>'}
function view(){if(!R)return WHY==='off'?'<div class="c"><b style="font-weight:600">Раздел ещё не подключён на сервере</b><p class="f">Как подключат, он заработает сам.</p></div>':WHY?'<div class="c bad"><b>«Доля прибыли» не открылась</b><p>'+esc(WHY)+'</p><button class="lk" type="button" data-r="1">Попробовать ещё раз</button></div>':'<div class="c"><p class="mut">Делю прибыль…</p></div>';
  if(!R.ready)return'<div class="c">Папки ещё раскладываются. Открой раздел через несколько минут.</div>';
  if(G&&GR(G))return gview(GR(G));
  var T=all(),E=lim(R.groups.map(function(g){return em(g.pct)})),own=Object.keys(R.st.lv).concat(Object.keys(R.st.sh)).filter(function(x,i,a){return a.indexOf(x)===i}).length;
  return'<div class="c sum rn"><div class="t">Вся прибыль склада '+big(T)+'</div><div style="height:7px"></div>'+rw(mln(T-E[1],T-E[0]),'тебе',mln(E[0],E[1]),'сотруднику')+'</div><p class="n">Сколько именно, зависит от того, кто продал: у каждой группы своя доля. Прибыль это цена на сайте минус закупка. Скидку клиенту сотрудник даёт из своей доли. '+(R.live?'Доли уже действуют.':'Пока это расчёт: у сотрудников прежние цены.')+'</p>'+
    '<h2>Доля каждой группы</h2><p class="ax"><span>Больше влияют на продажу, больше получают</span></p><div class="gr g2">'+R.groups.map(gtile).join('')+'</div>'+
    '<h2>Готовые раскладки для всех групп</h2><div class="vs">'+R.vars.map(function(v){var on=v.id===R.st.var&&!own,e=lim(R.groups.map(function(g){return em(v.p[g.id])}));return'<button class="vb'+(on?' on':'')+'" type="button" data-v="'+v.id+'" aria-pressed="'+on+'"'+(BUSY||R.ro?' disabled':'')+'><span>'+esc(v.n)+'</span><small>тебе<br>'+mln(T-e[1],T-e[0])+'</small></button>'}).join('')+'</div>'+note('var')+(own?'<p class="n">Сейчас стоит твоя раскладка: '+pl(own,'изменена','изменены','изменено')+' '+num(own)+NB+pl(own,'группа','группы','групп')+'.</p>':'')+ost()+
    '<p class="n">Доли расставлены на глаз, это не норма: меняй любую. Б/у, товаров не с сайта и товаров без закупки здесь нет.</p>'}

/* записать и показать то, что записалось на самом деле; ответа нет — спрашиваем ещё раз */
function send(b,w,yes,good,back){if(BUSY)return;BUSY=w;NOTE=null;show();ask(b).then(function(r){return r&&r.net?ask():r}).then(function(r){BUSY='';var ok=take(r)&&yes();BACK=ok?back:null;
  NOTE=ok?{f:w,t:good}:{f:w,er:1,t:'Не записалось, осталось как было. '+(r&&!r.net&&r.message?esc(r.message):'Проверь интернет и нажми ещё раз.')};WHY=R?'':WHY;show()})}
var str=function(o){return o&&typeof o==='object'?'{'+Object.keys(o).sort().map(function(k){return k+':'+str(o[k])}).join()+'}':String(o)},same=function(b){return str(R.st)===str(b)};
function out(){G=F='';NOTE=BACK=null;show();if(YY!=null)try{window.scrollTo(0,YY)}catch(e){}}
function tap(e){var b=e.target.closest('button');if(!b||BUSY)return;var d=b.dataset,g=R&&G&&GR(G),f=g&&F&&ST(F),was=R&&JSON.parse(JSON.stringify(R.st||{}));
  if(d.r)return load1();
  if(d.g){YY=window.scrollY||0;G=d.g;F='';NOTE=BACK=null;show();var q=$('d-mz');if(q&&q.getBoundingClientRect().top<0&&q.scrollIntoView)q.scrollIntoView({block:'start'});q=document.querySelector('.mz .bk');if(q)q.focus({preventScroll:true});return}
  if(d.up)return out();
  if(d.f){F=F===d.f?'':d.f;NOTE=BACK=null;show();var x=document.querySelector('.mz [data-f="'+d.f+'"]');if(x){x.focus({preventScroll:true});if(F&&x.scrollIntoView)x.scrollIntoView({block:'start',behavior:'smooth'})}return}
  if(d.all){ALL[G+F]=1;return show()}
  if(d.un&&BACK){var k=BACK;return send({st:k},NOTE.f,function(){return same(k)},'Вернулось как было.',null)}
  if(d.s&&g){var u=+d.s,n=g.id,to=((was.lv||{})[n]||0)+u;return send({g:n,lv:to},n,function(){return(R.st.lv[n]||0)===to},'Записано: '+W[n][3]+' теперь '+(u>0?'больше':'меньше')+' на всех ступенях.',was)}
  if(d.p&&f&&+d.p!==g.pct[f.id]){var p=+d.p,m=g.id,h=f.id;return send({g:m,f:h,pct:p},m+h,function(){return GR(m)&&GR(m).pct[h]===p},'Записано: '+W[m][0]+' '+p+'%.',was)}
  if(d.v){var v={var:d.v,lv:{},sh:{}};if(!same(v))send({var:d.v},'var',function(){return same(v)},'Раскладка поставлена всем группам.',was)}}
function show(){var b=document.querySelector('#d-mz .mz'),t=document.querySelector('#t-mz b');
  if(t){var P=R?R.groups.reduce(function(a,g){return a.concat(vals(g.pct))},[]):[];t.className=P.length?'':'o';t.textContent=P.length?rng(P):WHY==='off'?'скоро':WHY?'нет данных':'смотрю…'}
  if(b){b.innerHTML=view();b.classList.toggle('in1',!!(R&&G&&R.ready))}}

/* ---- встроиться в страницу: своя плитка с кружком, третья в ряду, чтобы была видна сразу ---- */
function put(){var a=$('t-shop')||$('t-bas'),z=$('d-shop')||$('d-bas'),x;if(!$('dirs')||!a||!z||$('t-mz'))return;
  a.insertAdjacentHTML('afterend',dt('mz','Доля прибыли',['смотрю…',0],0));x=$('t-mz');x.querySelector('svg').outerHTML='<svg class="pi" viewBox="0 0 28 28" aria-hidden="true"><path fill="#2f74d8" d="M13 3a12 12 0 1 0 12 12H13z"/><path fill="#f2a7b5" d="M16 1a11 11 0 0 1 11 11H16z"/></svg>';x.onclick=function(){if(OPD==='mz'&&G)return out();papka('');G=F='';show();dir(OPD==='mz'?'':'mz')};
  x=document.createElement('div');x.className='dr';x.id='d-mz';x.hidden=OPD!=='mz';x.innerHTML='<h2>Доля прибыли</h2><div class="mz"></div>';z.parentNode.insertBefore(x,z.nextSibling);x.addEventListener('click',tap);
  show();if(!LB&&(!R||Date.now()-LT>600000))load1()}
var draw0=draw,dir0=dir;
draw=function(){draw0.apply(this,arguments);try{put()}catch(e){}};
dir=function(id){dir0(id);if(id==='mz'&&Date.now()-LT>(WHY?3000:60000))load1()};
window.MZSV={v:5,calc:EM,get:function(){return R}};
/* плашки на главной (glavnaya.js): группа g= и ступень f= в ней. Числа те же, что на папках раздела */
MZSV.pin={on:function(){return!!(R&&R.ready)},at:function(){return G?['g='+G].concat(F?['f='+F]:[]):[]},
  get:function(P){if(!R)return WHY?'err':'wait';if(!R.ready)return'wait';var g=GR(P[0].slice(2)),f=P[1]&&ST(P[1].slice(2));return!g||P[1]&&!f?'none':f?{n:f.n,v:g.pct[f.id]+'%',s:'прибыли',w:g.n}:{n:g.n,v:rng(vals(g.pct)),s:'до '+big(em(g.pct))}},
  go:function(P){G=P[0]?P[0].slice(2):'';F=P[1]?P[1].slice(2):'';NOTE=BACK=null;YY=null;show()}};
if(D)try{put()}catch(e){}
})();
