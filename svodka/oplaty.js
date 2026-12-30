/* «Оплаты за сервисы» в «Сводке» владельца (29.12, Артём: «Сделай мне наверху в моей сводке Франмер еще одну верхнеуровневое меню, плашку… все оплаты, ссылки, сколько израсходовано, какие числа следующих платежей»).
   Отдельный файл: сам добавляет плитку и раздел после каждой перерисовки страницы. Подключён одной строкой в конце index.html. Убрать: стереть эту строку.
   На /svodkaart всё, на /gendir только просмотр: без правок и карт, сервер ей в них тоже отказывает, напоминаний у неё нет (29.12 18:30, Артём: «мне не нужно, чтобы она подключала на оплата сервисов никакие уведомления»). На старом адресе плитки нет и сервер ничего не спрашиваем. Названий и сумм здесь нет, их отдаёт только сервер по коду владельца.
   Программа сама ничего не платит: «Оплатить» открывает страницу сервиса, «Записать оплату» только записывает. */
(function(){'use strict';
if(window.OZSV||typeof draw!=='function'||typeof SD!=='object'||typeof api!=='function'||!(ART||GD))return;
var RO=GD,QS='oz&p='+(RO?'gd':'art');   /* RO: /gendir, только просмотр (29.12, Артём: «просто пусть, чтобы она видела суммы») */
var R=null,WHY='',LB=false,LT=0,T=0,OP='',FM=null,MSG=null,AL={},NALL=false,OFF=false,HA='',TW='',PM=0,PO={},PQ=0,GO=false,ME='',PH='',NB='\u00a0';
SD.oz=[RO?'nt':'oz'];   /* 'nt' открыт всегда: раздела оплат в списке Ксении нет нарочно, доступ проверяет сервер */
var SY={RUB:'₽',USD:'$',EUR:'€'},RN_={USD:'доллар',EUR:'евро',SGD:'сингапурский доллар'},CN={RUB:'₽ рубли',USD:'$ доллары',EUR:'€ евро',SGD:'SGD сингапурские доллары'};
var num=function(n){var a=Math.abs(n).toFixed(2).split('.');return(n<0?'−':'')+a[0].replace(/\B(?=(\d{3})+$)/g,NB)+(a[1]==='00'?'':','+a[1])};
var mon=function(s,c){return num(s)+NB+(!c||c==='?'?'(валюту не знаю)':SY[c]||c)};
var dmy=function(d){return dm(d).replace(' ',NB)+(d.slice(0,4)===R.t.slice(0,4)?'':NB+d.slice(0,4))};
var dml=function(d){return dm(d).replace(' ',NB)+(d.slice(0,4)===R.t.slice(0,4)||dn_(d)<200&&dn_(d)>0?'':NB+d.slice(0,4))};
var dn_=function(d){return Math.round((day(d)-day(R.t))/864e5)};
var days=function(n){return n+NB+pl(n,'день','дня','дней')};
var PER={'7d':'каждую неделю','1m':'каждый месяц','2m':'раз в 2 месяца','3m':'раз в 3 месяца','6m':'раз в полгода','1y':'раз в год','use':'по расходу, сколько потратили','one':'один раз'};
var per=function(p){if(!p)return'не знаю';if(PER[p])return PER[p];var n=+p.slice(0,-1),u=p.slice(-1);return'раз в '+n+' '+(u==='d'?pl(n,'день','дня','дней'):u==='m'?pl(n,'месяц','месяца','месяцев'):pl(n,'год','года','лет'))};
var MN='январь февраль март апрель май июнь июль август сентябрь октябрь ноябрь декабрь'.split(' '),MP='январе феврале марте апреле мае июне июле августе сентябре октябре ноябре декабре'.split(' ');
var CV='<svg class="cv" width="15" height="9" viewBox="0 0 15 9" fill="none" stroke="#93a2b8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m1.500 1.500 6 6 6-6"/></svg>';
var s=document.createElement('style');s.textContent='#t-oz{width:91px}#pg:has(#t-oz.on) #pl,#pg:has(#t-oz.on) #plm{display:none}.oz .c{margin-top:9px}.oz .c:first-child{margin-top:0}'+
'.oz h3{font-size:15px;font-weight:750;line-height:1.3;margin-bottom:3px}.oz small{display:block;font-size:13px;line-height:1.35;color:var(--mut);font-weight:400}.oz .dk{color:var(--mut)}'+
/* ближайшие */
'.oz .nr{display:flex;align-items:center;gap:12px;width:100%;padding:9px 0;text-align:left}.oz .nr+.nr{box-shadow:0 -1px 0 #edf1f8}.oz .nr:last-of-type{padding-bottom:3px}.oz .nr span{flex:1;min-width:0;font-weight:600;font-size:15px;line-height:1.3;overflow-wrap:anywhere}.oz .nr b{flex:none;max-width:48%;text-align:right;font-weight:750;font-size:16px;line-height:1.25}.oz .nr b.o,.oz .kv b.o,.oz .hr b.o{font-weight:400;font-size:14px;color:var(--mut)}'+
'.oz .nr.w{background:#fff3dd;border-radius:11px;margin:5px -7px;width:calc(100% + 14px);padding:9px 10px;box-shadow:none}.oz .nr.w+.nr{box-shadow:none}.oz .w small,.oz .wt{color:#a3480a;font-weight:600}.oz .nr.s small{color:var(--blue);font-weight:600}'+
/* две плашки: иностранные и российские */
'.oz .two{display:flex;gap:9px}.oz .two .c{flex:1;min-width:0;margin-top:0;padding:12px 13px 10px;text-align:left;display:flex;flex-direction:column;color:var(--ink)}.oz .two .c>span{font-size:14px;font-weight:600;line-height:1.3}.oz .two .c>b{font-size:21px;font-weight:780;line-height:1.25;margin-top:5px}.oz .two .c>b em{display:block;font-size:13px;line-height:1.3}.oz .two .c>small{margin-top:3px}.oz .two .c>i{margin-top:auto;padding-top:7px;font-style:normal;font-weight:600;font-size:13.5px;color:var(--blue);display:flex;align-items:center;gap:6px}.oz .two .cv{width:12px;transition:transform .18s}.oz .two .on .cv{transform:rotate(180deg)}'+
'.oz .li{display:flex;align-items:baseline;justify-content:space-between;gap:12px;width:100%;padding:8px 0;text-align:left;font-weight:400;font-size:15px;line-height:1.3;color:var(--ink)}.oz .li+.li{box-shadow:0 -1px 0 #edf1f8}.oz .li>span{flex:1;min-width:0;overflow-wrap:anywhere}.oz .li>b{flex:none;max-width:56%;text-align:right;font-weight:700}.oz .li.z>b{font-weight:400;font-size:14px;color:var(--mut)}'+
/* привлечение клиентов */
'.oz .ak-pv{padding:13px 14px 8px}.oz .ak-pv .ak-ph{display:flex;align-items:center;gap:10px}.oz .ak-pv h3{flex:1;min-width:0;margin:0}.oz .ak-pn{flex:none;display:flex;align-items:center;margin:-5px -9px -5px 0}.oz .ak-pn b{min-width:62px;text-align:center;font-size:14px;font-weight:600;line-height:1.2}.oz .ak-pn button{width:34px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:11px}.oz .ak-pn .cv{stroke:var(--blue);width:13px}.oz .ak-pn button:first-child .cv{transform:rotate(90deg)}.oz .ak-pn button:last-child .cv{transform:rotate(-90deg)}.oz .ak-pn button:disabled{opacity:.3}'+
'.oz .ak-pt{display:block;font-size:29px;font-weight:800;line-height:1.2;margin:7px 0 2px;letter-spacing:-.01em}.oz .ak-pl{margin-top:9px}.oz .ak-pl .li{padding:10px 0;align-items:center;font-size:15.5px}.oz .ak-pl .li,.oz .ak-pl .ak-pd{box-shadow:0 -1px 0 #edf1f8}.oz .ak-pl .li>span{font-weight:500}.oz .ak-pl .li>b{font-weight:750}.oz .ak-pl .li .cv{flex:none;width:12px;margin-left:-3px;transition:transform .18s}.oz .ak-pl .on .cv{transform:rotate(180deg)}.oz .ak-pl .on>span{font-weight:700}.oz .ak-pd{margin:0 -7px 8px;padding:2px 10px;border-radius:12px;background:#f2f6fc}.oz .ak-pl .ak-pd{box-shadow:none}.oz .ak-pd .hr{padding:8px 0}.oz .ak-pd .hr b{font-size:14.5px}'+
'.oz .bl_+.two{margin-top:9px}.oz .bl_ .g{display:flex;align-items:center;justify-content:center;width:100%;min-height:46px;margin-top:11px;padding:9px 12px;border-radius:13px;background:var(--blue);color:#fff;font-weight:650;font-size:15.5px;line-height:1.2}.oz .bl_ .g:disabled{opacity:.6}'+
'.oz .sw{display:flex;align-items:center;gap:12px}.oz .sw>span{flex:1;min-width:0;font-size:15px;font-weight:600;line-height:1.3}.oz .sw .tx{flex:none}'+
/* сервис */
'.oz .hd{display:flex;align-items:baseline;justify-content:space-between;margin:17px 2px 0}.oz .hd b{font-size:16px;font-weight:750}.oz .hd span{font-size:14px;color:var(--mut)}'+
'.oz .sv{scroll-margin-top:10px;padding:10px 14px}.oz .sv.on{padding:12px 14px}.oz .rw{display:flex;align-items:flex-start;gap:12px;font-weight:400}.oz .sh{flex:1;min-width:0;padding:0;text-align:left;display:block}.oz .sh>span{display:block;font-weight:700;font-size:15px;line-height:1.3;overflow-wrap:anywhere}.oz .on .sh>span{font-size:16px}.oz .cb{flex:none;padding:8px 0 8px 4px}.oz .cb .cv{display:block;transition:transform .18s}.oz .sv.on .cv{transform:rotate(180deg)}'+
'.oz .rt{flex:none;max-width:52%;text-align:right}.oz .rt b{display:block;font-weight:750;font-size:15px;line-height:1.3}.oz .rt b.o{font-weight:400;font-size:13px;color:var(--mut);line-height:1.45}.oz .rt .bl{color:var(--blue)}.oz .ft{display:flex;align-items:center;gap:8px;margin-top:3px}.oz .ft>span{flex:1;min-width:0;font-size:13px;line-height:1.35;color:var(--mut)}.oz .ft>a{flex:none;padding:5px 12px;border-radius:10px;background:#e3edfb;color:var(--blue);font-weight:600;font-size:13.5px;line-height:1.3;text-decoration:none}.oz .ft>a.g{background:var(--blue);color:#fff}'+
'.oz .kv{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-top:5px;font-size:14px;line-height:1.35}.oz .kv>span{color:var(--mut);flex:none}.oz .kv b{font-weight:700;text-align:right;min-width:0;overflow-wrap:anywhere}.oz .kv.m b{font-weight:500}.oz .rw+.kv{margin-top:8px}.oz em{font-style:normal;font-weight:400;font-size:13px;color:var(--mut)}.oz .wt em{color:inherit}'+
'.oz .bt{display:flex;gap:8px;margin-top:11px}.oz .bt>*{flex:1;display:flex;align-items:center;justify-content:center;min-height:38px;padding:7px 10px;border-radius:12px;background:#e3edfb;color:var(--blue);font-weight:600;font-size:14px;line-height:1.2;text-align:center;text-decoration:none}.oz .bt>.g{background:var(--blue);color:#fff}.oz .bt>:disabled{opacity:.6}'+
'.oz .lg_{margin-top:5px;font-size:13px;line-height:1.35;color:var(--mut);overflow-wrap:anywhere}.oz .lg_ b{font-weight:600;color:var(--ink)}.oz .au{margin-top:9px;padding:9px 11px;border-radius:12px;background:#e2f6ea;font-size:14px;line-height:1.4}.oz .hk{margin-top:9px;padding:9px 11px 6px;border-radius:12px;background:#f2f6fc}.oz .hk>b{display:block;font-size:14px;font-weight:700;line-height:1.3}'+
'.oz .nt_{margin-top:9px;font-size:14px;line-height:1.4}.oz .rt small{line-height:1.3}.oz .ft>span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.oz .in{margin-top:12px;padding-top:3px;box-shadow:0 -1px 0 #edf1f8}.oz .in h4{font-size:14px;font-weight:750;margin:13px 0 1px}.oz .hr{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:6px 0;font-size:14px;line-height:1.35}.oz .hr+.hr{box-shadow:0 -1px 0 #edf1f8}.oz .hr span{min-width:0;overflow-wrap:anywhere}.oz .hr b{flex:none;font-weight:650}.oz .tx{padding:4px 0;color:var(--blue);font-weight:600;font-size:14px;line-height:1.3}.oz .hr .tx{padding:0;font-size:13px}'+
/* запись и правка */
'.oz .fm{margin-top:12px;padding:12px;border-radius:14px;background:#f2f6fc}.oz .c>.fm:first-child{margin-top:0}.oz .fm>b{display:block;font-size:15px;font-weight:750;line-height:1.3}.oz label{display:block;margin-top:9px;font-size:13px;line-height:1.35;color:var(--mut)}.oz label i{font-style:normal;color:#a3480a}'+
'.oz .fm input,.oz .fm select{display:block;width:100%;min-width:0;height:42px;margin-top:3px;border:0;border-radius:11px;background:#fff;color:var(--ink);font:500 16px/1.2 Onest,Arial,sans-serif;padding:0 11px;-webkit-appearance:none;appearance:none;box-shadow:var(--sh)}.oz .fm input[type=date]{text-align:left}.oz .fm input::-webkit-date-and-time-value{text-align:left}.oz .fm input::placeholder{color:#7c8aa1;opacity:1;font-weight:400}.oz .fm select{padding-right:28px;background:#fff url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'11\' height=\'7\' fill=\'none\' stroke=\'%2393a2b8\' stroke-width=\'1.8\'%3E%3Cpath d=\'m1 1 4.500 4.500L10 1\'/%3E%3C/svg%3E") no-repeat right 11px center}'+
'.oz .tw{display:flex;gap:9px}.oz .tw label{flex:1;min-width:0}.oz .er{margin-top:9px;color:#a3480a;font-weight:600;font-size:14px;line-height:1.35}'+
'.oz .ok{background:#e2f6ea;border-radius:13px;padding:10px 12px;margin-top:11px;font-size:14px;line-height:1.4}.oz .ok b{font-weight:700;color:#0b6b3a}.oz .c>.ok:first-child{margin-top:0}';
document.head.appendChild(s);

/* ---- сервер ---- */
function take(r){R=r;WHY='';LT=Date.now()}
function load1(){if(LB)return;LB=true;clearTimeout(T);show();
  api(QS,{ms:20000}).then(function(r){LB=false;if(r.ok&&r.S){take(r);try{phone()}catch(e){}if(r.busy&&r.nod||r.prv&&r.prv.busy&&PQ++<20)T=setTimeout(load1,2500);else PQ=0}else WHY=r.http===404?'off':r.message||'Сервер ответил непонятно.';show()})}
var rid=function(){var a=new Uint8Array(9);crypto.getRandomValues(a);return Array.from(a,function(x){return(x%36).toString(36)}).join('')+Date.now().toString(36).slice(-6)};
/* одно нажатие = один номер: если связь оборвалась и телефон повторил, сервер второй раз не запишет */
function send(b,done){if(FM&&FM.busy)return;var f=FM;b.q=f?f.q:rid();if(f){f.busy=1;f.er=''}show();
  api(QS,{body:b,ms:45000}).then(function(r){if(f)f.busy=0;
    if(r.ok&&r.S){take(r);done(r)}else{var m=r.net?'Нет связи, пока не записала. Нажми ещё раз, дважды не запишется.':r.message||'Не записалось.';if(f)f.er=m;else MSG={i:b.i,bad:m}}show()})}

/* ---- слова ---- */
var by=function(i){return R.S.filter(function(x){return x.i===i})[0]};
var sumw=function(x){return x.nx.s==null?'':(x.nx.qs?'<em>примерно</em> ':'')+mon(x.nx.s,x.cur)};
function when(x){var n=x.nx.dd;if(n==null)return'';
  if(x.est)return n<2?'Пополнится само, может в любой день':'Пополнится само, примерно '+dml(x.nx.d)+', может и раньше';
  if(x.per==='use')return n<0?'Деньги должны были кончиться '+dmy(x.nx.d)+', проверь':'Денег хватит '+(x.nx.qd?'примерно ':'')+'до '+dml(x.nx.d)+(n===0?', это сегодня':n<=30?', это '+days(n):'');
  if(n<0)return x.nx.st==='chk'?'Должно было списаться '+dmy(x.nx.d)+', проверь':'Просрочен на '+days(-n)+', срок был '+dmy(x.nx.d);
  return(n===0?'Сегодня':n===1?'Завтра':n===2?'Послезавтра':'Через '+days(n))+', '+(x.nx.qd?'примерно ':'')+dml(x.nx.d)}
/* списывается само: платить руками не нужно, нужно только, чтобы на карте лежали деньги (30.12 15:15, Артём увидел «сегодня» у Gemini и пошёл платить) */
var self=function(x){return x.auto===1&&!x.off&&!x.free};
var hold=function(x){return x.nx.s==null||x.pb||RO?'':(x.card?'на карте '+esc(x.card):'на карте')+' держи '+(x.nx.qs?'примерно ':'')+mon(x.nx.s,x.cur)};
/* под каким логином куплен (30.12 15:15, Артём: «чтобы ты вписывал еще в сводке логин»). Прежний сервер логинов не знает: тогда строки нет */
var LGS=function(){return!RO&&R.S.some(function(x){return x.lg})};
var lgn=function(x){return LGS()?'<div class="lg_">Логин: '+(x.lg?'<b>'+esc(x.lg)+'</b>':'не проверен')+'</div>':''};
var how=function(x){return x.auto===1?'спишется само':x.auto===0?RO?'платим сами':'платишь сам':''};
var lines=function(L){return L.map(function(x){return'<i>'+mon(x[1],x[0])+'</i>'}).join('')};
var plus=function(L){return L.map(function(x){return mon(x[1],x[0])}).join(' + ')};

/* ---- экран ---- */
function view(){
  if(!R){
    if(WHY==='off')return'<div class="c"><b style="font-weight:600">Раздел ещё не подключён на сервере</b><p class="f">Как подключат, здесь появятся оплаты. Делать ничего не нужно.</p></div>';
    if(WHY)return'<div class="c bad"><b>Оплаты не открылись</b><p>'+esc(WHY)+' Остальная сводка работает.</p><button class="lk" type="button" data-oz="re">Попробовать ещё раз</button></div>';
    return'<div class="c"><p class="mut">Открываю оплаты…</p></div>'}
  var h='';if(WHY)h+='<div class="c bad"><b>Обновить не получилось</b><p>'+esc(WHY==='off'?'Сервер сейчас не отвечает.':WHY)+' Показываю то, что было.</p><button class="lk" type="button" data-oz="re">Попробовать ещё раз</button></div>';
  if(R.nod)h+='<div class="c"><b style="font-weight:600">'+(R.busy?'Забираю список сервисов…':'Список сервисов ещё не пришёл на сервер')+'</b><p class="f">'+(R.busy?'Это несколько секунд, появится сам.':'Он появится здесь сам.'+(RO?'':' Свой сервис можно добавить уже сейчас.'))+'</p></div>';
  var G=[0,1,2,3].map(function(g){return R.S.filter(function(x){return(x.g==null?x.off?3:1:x.g)===g})}),ON=G[0].concat(G[1],G[2]),OF=G[3];
  var top=!RO&&R.uv&&(PH!=='on'||!R.uv.on);if(top)h+=bell_();if(ON.length)h+=two();h+=prv();if(ON.length)h+=near(ON);if(!top)h+=bell_();
  h+=part_(0,RO?'Скоро платить':'Скоро платить самому',G[0].filter(function(x){return!self(x)}),99)+part_(3,'Скоро спишется само',G[0].filter(self),99)+part_(1,G[0].length?'Остальные, сначала крупные':'Сначала крупные',G[1],6)+part_(2,'Сумму не знаю',G[2],4);
  if(MSG&&!MSG.i)h+='<div class="c">'+said()+'</div>';
  if(!RO)h+=FM&&FM.a==='add'?'<div class="c" id="oz-add">'+form()+'</div>':'<button class="b2" type="button" data-oz="add">Добавить сервис</button>';
  if(OF.length)h+='<div class="hd"><b>Бесплатные и отключённые</b><button class="tx" type="button" data-oz="off">'+(OFF?'Скрыть':'Показать '+OF.length)+'</button></div>'+(OFF?OF.map(svc).join(''):'');
  return h+'<p class="n">'+(R.at?'Собрано из почты и кабинетов '+dmy(R.at)+'. ':'')+'«Примерно» значит, что я посчитала по прошлым платежам.'+(RO?'':' Твои правки важнее собранного.')+'</p>'}
function part_(g,t,L,n){if(!L.length)return'';var S=AL[g]||L.length<=n+1?L:L.slice(0,n);if(OP&&S.length<L.length&&L.slice(n).some(function(x){return x.i===OP}))S=L;
  return'<div class="hd"><b>'+t+'</b><span>'+L.length+'</span></div>'+S.map(svc).join('')+(S.length<L.length?'<button class="b2" type="button" data-oz="all" data-g="'+g+'">Показать ещё '+(L.length-S.length)+'</button>':'')}
function near(ON){var A=ON.filter(function(x){return x.nx.dd!=null}).sort(function(a,b){return a.nx.dd-b.nx.dd}),B=A.filter(function(x){return x.nx.dd<=30}),L=B.length>3?B:A.slice(0,4),n=NALL||L.length<=5?L.length:Math.max(4,L.filter(function(x){return x.nx.st}).length);
  if(!A.length)return'<div class="c" id="oz-near"><h3>Ближайшие платежи</h3><p class="mut">Ни у одного сервиса не знаю дату следующего платежа.'+(RO?'':' Открой сервис и нажми «Исправить».')+'</p></div>';
  return'<div class="c" id="oz-near" style="scroll-margin-top:10px"><h3>Ближайшие платежи</h3>'+L.slice(0,n).map(function(x){var st=x.nx.st,w=sumw(x);return'<button class="nr'+(st==='late'||st==='chk'||st==='low'?' w':st?' s':'')+'" type="button" data-oz="go" data-i="'+x.i+'"><span>'+esc(x.n)+'<small>'+when(x)+(x.nx.dd>=0&&x.per!=='use'&&how(x)?', '+how(x):'')+(x.card&&x.nx.dd<=30?', карта '+esc(x.card):'')+'</small></span>'+(w?'<b>'+w+'</b>':x.bal&&x.bal.s!=null&&x.per==='use'?'<b><em>осталось</em> '+mon(x.bal.s,x.bal.cur)+'</b>':'<b class="o">сумму не знаю</b>')+'</button>'}).join('')+
    (n<L.length?'<button class="tx" type="button" data-oz="near" style="margin-top:7px">Показать ещё '+(L.length-n)+'</button>':'')+cards_(ON)+'</div>'}
/* сколько держать на картах: всё, что спишется само за 30 дней, по картам и валютам */
function cards_(ON){if(RO)return'';var C={},O=[];ON.forEach(function(x){var n=x.nx;if(!self(x)||x.pb||n.dd==null||n.dd<0||n.dd>30||n.s==null)return;var k=x.card||'';if(!C[k]){C[k]={};O.push(k)}C[k][x.cur]=(C[k][x.cur]||0)+n.s});
  if(!O.length)return'';O.sort(function(a,b){return a?b?a<b?-1:1:-1:1});
  return'<div class="hk"><b>Сколько держать на картах</b><small>Спишется само за 30 дней, платить руками не нужно.</small>'+O.map(function(k){return'<div class="hr"><span>'+(k?esc(k):'Карта не указана')+'</span><b>'+Object.keys(C[k]).sort().map(function(c){return mon(+C[k][c].toFixed(2),c)}).join(' + ')+'</b></div>'}).join('')+'</div>'}
var ab=function(k){return'с '+dmy(k.a)+' по '+dmy(k.b)};
var KU=function(c){return R.k&&R.k.K[c]};
/* расход за месяц: иностранные в долларах, российские в рублях. Чего не нашли, не ноль, а отдельная строка */
function two(){var W=R.two;if(!W)return'';var m=+W.ym.slice(5)-1;
  var one=function(g,t,c){var z=W[g],p=W.p&&W.p[g],u=z.U.length;return'<button class="c'+(TW===g?' on':'')+'" type="button" data-oz="two" data-g="'+g+'" aria-expanded="'+(TW===g)+'"><span>'+t+'</span><b>'+(z.q?'<em>примерно</em>':'')+mon(Math.round(z.t),c)+'</b><small>расход за '+MN[m]+'</small>'+(p?'<small>за '+MN[(m+11)%12]+' '+(p[1]?'примерно ':'')+mon(Math.round(p[0]),c)+'</small>':'')+(u?'<small>ещё у '+u+' '+pl(u,'сервиса','сервисов','сервисов')+' сумма не найдена</small>':'')+'<i>'+(TW===g?'Скрыть':'Из чего сложилось')+CV+'</i></button>'};
  return'<div class="two">'+one('in','Иностранные сервисы','USD')+one('ru','Российские сервисы','RUB')+'</div>'+(TW?comp(W[TW],TW==='ru'?'RUB':'USD',MP[m]):'')+(TW==='ru'?'':ads(W.ru.N.filter(own),1))}
var own=function(x){var P=R.prv;return!(P&&P.M.length&&P.x.indexOf(x.i)>=0)};
/* привлечение клиентов (29.12 20:05, Артём: «Пиши все расходы на привлечение клиентов с первого числа каждого месяца в месяц отчета»). Приходит только на /svodkaart: на других адресах сервер этого не отдаёт */
function prv(){var P=R.prv;if(!P||RO)return'';var H='<h3>Привлечение клиентов</h3>';
  if(!P.M.length)return'<div class="c ak-pv">'+H+'<p class="mut" style="margin:4px 0 5px">'+(P.busy||!P.er?'Читаю платежи банка из 1С, это несколько секунд.':'1С сейчас не отвечает. Попробую ещё раз сама, делать ничего не нужно.')+'</p></div>';
  if(PM>=P.M.length)PM=0;var M=P.M[PM],y=M.m.slice(0,4),m=+M.m.slice(5)-1,V=P.M[PM+1],now=M.m===R.t.slice(0,7),d=+R.t.slice(8),
    ar=function(n,t,x){return'<button type="button" data-oz="pm" data-n="'+n+'" aria-label="'+t+'"'+(x?' disabled':'')+'>'+CV+'</button>'},r0=function(n){return mon(Math.round(n),'RUB')},
    old=P.at.slice(0,10)!==R.t;
  return'<div class="c ak-pv" id="oz-prv"><div class="ak-ph">'+H+'<span class="ak-pn">'+ar(1,'Месяц раньше',!V)+'<b>'+MN[m]+(y===R.t.slice(0,4)?'':'<br>'+y)+'</b>'+ar(-1,'Месяц позже',!PM)+'</span></div><b class="ak-pt">'+r0(M.s)+'</b><small>'+(now?d>1?'с 1 по '+d+NB+MON[m]:'за 1'+NB+MON[m]:'за весь месяц')+(V&&now?', за весь '+MN[+V.m.slice(5)-1]+' было '+r0(V.s):'')+'</small>'+
    '<div class="ak-pl">'+(M.L.length?M.L.map(function(x,i){var o=!!PO[x.n];return'<button class="li'+(o?' on':'')+'" type="button" data-oz="po" data-n="'+esc(x.n)+'" aria-expanded="'+o+'"><span>'+esc(x.n)+'</span><b>'+mon(x.s,'RUB')+'</b>'+CV+'</button>'+(o?'<div class="ak-pd">'+x.R.map(function(p){return'<div class="hr"><span>'+esc(p.t)+'<small>'+dmy(p.d)+(p.w?', '+esc(p.w):'')+'</small></span><b>'+mon(p.s,'RUB')+'</b></div>'}).join('')+'</div>':'')}).join(''):'<p class="mut" style="padding:4px 0 7px">'+(now?'Платежей в этом месяце пока нет.':'Платежей в этом месяце не было.')+'</p>')+'</div>'+
    (P.er&&!P.busy?'<small class="wt" style="padding:3px 0 6px;color:#a3480a">1С сейчас не отвечает. Это прочитано '+(old?dmy(P.at.slice(0,10))+' ':'')+'в '+hm(P.at)+', попробую ещё раз сама.</small>':'<small style="padding:3px 0 6px">Из банка и кассы в 1С, прочитано '+(old?dmy(P.at.slice(0,10))+' ':'')+'в '+hm(P.at)+'. Лиды, реклама и Calltouch в плашку «Российские сервисы» не входят.</small>')+'</div>'}
function ads(L,c){if(!L.length)return'';var u=L.every(function(x){return x.cur===L[0].cur&&x.a===L[0].a&&x.b===L[0].b}),n=0;L.forEach(function(x){n+=x.s});
  var one=function(x){return'<button class="li" type="button" data-oz="go" data-i="'+x.i+'"><span>'+esc(x.n)+(u&&c?'':'<small>'+ab(x)+'</small>')+'</span><b>'+mon(x.s,x.cur)+'</b></button>'};
  return c?'<div class="c"><h3>Реклама, отдельно</h3><small>Потрачено '+(u?ab(L[0]):'за разные сроки')+'. По месяцам не разбито, поэтому в '+(u?'итог':'итоги')+' выше не вошло.</small>'+L.map(one).join('')+(u&&L.length>1?'<div class="li"><span>Вместе</span><b>'+mon(n,L[0].cur)+'</b></div>':'')+'</div>':L.map(one).join('')}
function comp(z,c,m){var C={};
  var h=z.L.map(function(x){var same=x.a.length===1&&x.a[0][0]===c;x.a.forEach(function(y){if(y[0]!==c)C[y[0]]=1});
    return'<button class="li" type="button" data-oz="go" data-i="'+x.i+'"><span>'+esc(x.n)+(x.w||x.u?'<small>'+[x.w,x.u?'есть платёж без суммы':''].filter(Boolean).join(', ')+'</small>':'')+'</span><b>'+(same?mon(x.t,c):x.t==null?plus(x.a)+'<small>курса нет, в итог не вошло</small>':'<em>примерно</em> '+mon(x.t,c)+'<small>'+plus(x.a)+'</small>')+'</b></button>'}).join('');
  var K=Object.keys(C).filter(function(k){return KU(k)&&KU('USD')||k==='RUB'&&KU('USD')}).map(function(k){return k==='RUB'?'':(RN_[k]||k)+' '+num(+(KU(k)/(c==='RUB'?1:KU('USD'))).toFixed(2))+NB+SY[c]}).filter(Boolean);
  return'<div class="c"><h3>'+(c==='RUB'?'Российские':'Иностранные')+', расход в '+m+'</h3>'+(h||'<p class="mut">Платежей в этом месяце пока нет.</p>')+(z.N.filter(own).length?'<h3 style="margin-top:12px">По месяцам не разбито, в итог не вошло</h3>'+ads(z.N.filter(own),0):'')+
    (z.U.length?'<h3 style="margin-top:12px">Сумма не найдена, в итог не вошли</h3>'+z.U.map(function(x){return'<button class="li z" type="button" data-oz="go" data-i="'+x.i+'"><span>'+esc(x.n)+'</span><b>'+(RO?'не найдена':'вписать')+'</b></button>'}).join(''):'')+
    (K.length?'<p class="f">Перевела по курсу ЦБ на '+dmy(R.k.at)+': '+K.join(', ')+'. Банк мог списать немного больше.</p>':'')+'</div>'}
/* напоминание накануне (29.12, Артём с айфона: «Что-то я не увидел там кнопки «Включить уведомления» в разделе, где оплаты за сервисы»): пока на этом телефоне не включено, стоит первым в разделе.
   16:48 он же: «Ты поставил галочку, что будут приходить уведомления, и все. Зачем мне там еще что-то нажимать?» Включены уведомления «Сводки»: записывается сам, здесь одна строка без кнопок, проверочное сервер шлёт сам.
   PH: '' ещё смотрим, on записан, off можно включить, saf айфон не со значка, no запрещены в телефоне, nil этот браузер не умеет */
var ICO='«Сводка Арт»',DEV=IOS||/Android|Mobile/.test(UA)?'телефон':'компьютер',ETOM=DEV==='телефон'?'этом телефоне':'этом компьютере';
function bell_(){var u=R.uv;if(!u||RO)return'';var w=MSG&&MSG.wait,h,t,b='';if(u.on&&PH==='on')return'<p class="n" id="oz-bell" role="status">Напоминания приходят на этот '+DEV+', накануне платежа в 10:00 по Москве.</p>';
  if(!u.on){h='Напоминания выключены';t='О платежах накануне не напишу.';b='<button class="g" type="button" data-oz="uv"'+(w?' disabled':'')+'>Включить напоминания</button>'}
  else if(PH==='saf'){h='Здесь напоминания не включить';t='Сейчас «Сводка» открыта в браузере. Открой её значком '+ICO+' на экране «Домой»: айфон присылает уведомления только с него.'}
  else if(PH==='no'){h='Уведомления запрещены в настройках';t=IOS?'Открой Настройки, Уведомления, '+ICO+' и включи «Допуск уведомлений». Потом вернись сюда.':'Нажми на значок слева от адреса страницы, разреши уведомления и обнови страницу.'}
  else if(PH==='nil'){h='Этот браузер уведомления не показывает';t='Открой «Сводку» на айфоне значком '+ICO+' и включи их там.'}
  else if(!PH){h='Напоминания о платежах';t='Смотрю, включены ли уведомления на '+ETOM+'…'}
  else{h='Напоминания о платежах не включены';t='Включи, и накануне платежа напишу, сколько спишут и сколько должно быть на карте.';b='<button class="g" type="button" data-oz="sub"'+(w?' disabled':'')+'>'+(w?'Включаю…':'Включить уведомления')+'</button>'}
  return'<div class="c bl_" id="oz-bell"><div class="sw"><span>'+h+'<small>'+t+'</small></span>'+'</div>'+b+(MSG&&MSG.uv?'<p class="'+(MSG.bad?'er':'f')+'" role="status">'+esc(MSG.uv)+'</p>':'')+'</div>'}
/* правый столбец свёрнутой строки: когда и сколько, словами */
function rgt(x,w){var st=x.nx.st,use=x.per==='use',o=function(t){return'<b class="o">'+t+'</b>'},q=x.nx.qd?'<em>примерно</em> ':'';
  if(x.off||x.free)return o(x.off?'отключён':'бесплатно');
  if(x.kn&&!x.nx.d&&!w)return'<b>'+mon(x.kn.s,x.cur)+'</b><small>потрачено '+ab(x.kn)+'</small>';
  var c=st==='late'||st==='chk'||st==='low'?'wt':st?'bl':'',a=x.nx.d?'<b class="'+c+'">'+(use&&!x.est?'<em>хватит до</em> ':q)+dml(x.nx.d)+'</b>':x.per==='one'&&x.h.length?o('больше не нужен'):use?o('по расходу'):x.per&&w?o(per(x.per)):x.bal&&x.bal.t?'':o('дату не знаю');
  var b=x.mo?'<b>'+mon(x.mo,x.cur)+'<em> в месяц</em></b>':w?'<b>'+(use&&!x.est?'<em>по</em> ':'')+w+'</b>':use?x.bal&&x.bal.s!=null?'<b><em>осталось</em> '+mon(x.bal.s,x.bal.cur)+'</b>':'':x.bal&&x.bal.t?'<b>'+mon(x.bal.s,x.bal.cur)+'</b><small>'+esc(x.bal.t.toLowerCase())+'</small>':x.per==='one'&&x.h.length?'':o('сумму не знаю');
  return a+b}
function svc(x){var on=OP===x.i,st=x.nx.st,w=sumw(x),pay=x.auto!==1&&!x.off&&!x.free&&(x.nx.d||w||x.per),u=x.url?'<a class="'+(pay&&st&&st!=='chk'?'g':'')+'" href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">'+(pay?'Оплатить':'Кабинет')+'</a>':'';
  var spent=x.sp.length?(x.hn?'не меньше ':'')+plus(x.sp):x.kn?mon(x.kn.s,x.cur):x.h.length?'сумму не знаю':'не знаю',first=x.h.length?x.h[x.h.length-1].d:'',warn=st==='late'||st==='chk'||st==='low';
  var sp='<div class="kv"><span>Потрачено</span><b'+(x.sp.length||x.kn?'':' class="o"')+'>'+spent+(x.sp.length?'<small>с '+dmy(first)+', '+x.h.length+' '+pl(x.h.length,'платёж','платежа','платежей')+'</small>':x.kn?'<small>'+ab(x.kn)+', одной суммой</small>':'')+'</b></div>',id='<div class="c sv'+(on?' on':'')+'" id="oz-'+x.i+'"',cb='<button class="cb" type="button" data-oz="op" data-i="'+x.i+'" aria-label="'+(on?'Свернуть':'Подробнее')+'">'+CV+'</button>';
  if(!on)return id+' data-oz="op" data-i="'+x.i+'"><div class="rw"><button class="sh" type="button" data-oz="op" data-i="'+x.i+'" aria-expanded="false"><span>'+esc(x.n)+(x.d?'<small>'+esc(x.d)+'</small>':'')+'</span></button><div class="rt">'+rgt(x,w)+'</div></div>'+
    lgn(x)+(MSG&&MSG.i===x.i?said():'')+'<div class="ft"><span>'+(x.sp.length?'Потрачено '+spent:x.kn?'Дат оплат не видно':x.note?esc(x.note):'Сколько потрачено, не знаю')+'</span>'+u+cb+'</div></div>';
  return id+'><div class="rw"><button class="sh" type="button" data-oz="op" data-i="'+x.i+'" aria-expanded="true"><span>'+esc(x.n)+(x.d?'<small>'+esc(x.d)+'</small>':'')+'</span></button>'+cb+'</div>'+lgn(x)+
    (self(x)&&x.nx.dd!=null&&x.nx.st!=='chk'?'<div class="au"><b>Платить руками не нужно.</b> '+(x.est?'Пополнится само, когда останется меньше 7 SGD.':'Спишется само.')+(hold(x)?' '+hold(x).replace('на','На')+'.':'')+'</div>':'')+
    (x.off||x.free?'<div class="kv"><span>'+(x.off?'Отключён':'Бесплатно')+'</span><b class="o">платить не нужно</b></div>':'<div class="kv"><span>'+(x.est?'Пополнится само':self(x)&&x.per!=='use'?'Спишется само':x.per==='use'&&x.nx.d?'Денег хватит до':'Следующий платёж')+'</span><b'+(x.nx.d?warn?' class="wt"':'':' class="o"')+'>'+(x.nx.d?(x.nx.qd?'<em>примерно</em> ':'')+dml(x.nx.d)+(st?'<small style="font-weight:600;color:'+(st==='soon'?'var(--blue)':'inherit')+'">'+(st==='late'?'просрочен на '+days(-x.nx.dd):st==='chk'?x.per==='use'?'деньги должны были кончиться, проверь':'должно было списаться, проверь':(x.est?'может в любой день':['сегодня','завтра','послезавтра'][x.nx.dd])||(x.per==='use'&&!x.est?'это ':'через ')+days(x.nx.dd))+'</small>':''):x.per==='one'&&x.h.length?'больше не нужен':x.per==='use'?'по расходу, даты нет':w?'дату не знаю':'не знаю')+'</b></div>'+
      (x.mo?'<div class="kv"><span>Уходит в месяц</span><b>'+mon(x.mo,x.cur)+'</b></div>':'')+(w||x.nx.d&&x.per!=='use'?'<div class="kv"><span>'+(x.per==='use'?'Сумма пополнения':'Сумма')+'</span><b'+(w?'':' class="o"')+'>'+(w||'не знаю')+'</b></div>':''))+sp+inner(x,u)+'</div>'}
function inner(x,u){var f=FM&&FM.i===x.i,b='';
  if(MSG&&MSG.i===x.i)b+=said();
  if(x.note&&!f)b+='<p class="nt_">'+esc(x.note)+'</p>';b+=f?form(x):RO&&!u?'':'<div class="bt">'+u+(RO?'':(x.off||x.free?'':'<button type="button" data-oz="paid" data-i="'+x.i+'">Оплачено</button>')+'<button type="button" data-oz="edit" data-i="'+x.i+'">Исправить</button>')+'</div>';
  b+='<div class="in"><div class="kv m"><span>Как часто</span><b>'+per(x.per)+'</b></div><div class="kv m"><span>Кто платит</span><b>'+(x.auto===1?'списывается само':x.auto===0?RO?'платим сами':'платишь сам':'не знаю')+'</b></div>'+(RO?'':'<div class="kv m"><span>Карта</span><b>'+(x.card?esc(x.card):x.pb?'не нужна, списывается с баланса сервиса':'не указана')+'</b></div>')+
    (x.est?'<div class="kv m"><span>Осталось примерно</span><b>'+mon(x.est.s,x.cur)+'<small>точный остаток видно только у Google</small></b></div>':'')+(x.bal&&x.bal.s!=null&&!x.est?'<div class="kv m"><span>'+esc(x.bal.t||'Остаток на счёте')+'</span><b>'+mon(x.bal.s,x.bal.cur)+(x.bal.at?'<small>на '+dmy(x.bal.at)+'</small>':'')+'</b></div>':'')+(x.url?'':'<div class="kv m"><span>Страница оплаты</span><b>не знаю</b></div>')+
    (x.src?'<div class="kv m"><span>Откуда знаю</span><b>'+esc(x.src)+'</b></div>':'');
  var H=x.h,n=HA===x.i||H.length<=6?H.length:5;b+='<h4>История платежей</h4>'+(H.length?H.slice(0,n).map(function(p){return'<div class="hr"><span>'+dmy(p.d)+(p.t||p.q||p.my?'<small>'+[p.t?esc(p.t):'',p.q?'предположительно':'',p.my?RO?'отметил Артём':'ты отметил':''].filter(Boolean).join(', ')+'</small>':'')+'</span><span style="text-align:right;flex:none"><b'+(p.s==null?' class="o"':'')+'>'+(p.s==null?'сумму не знаю':mon(p.s,p.cur))+'</b>'+(p.my&&!RO?'<br><button class="tx" type="button" data-oz="undo" data-i="'+x.i+'" data-k="'+p.k+'">Отменить</button>':'')+'</span></div>'}).join('')+(n<H.length?'<button class="tx" type="button" data-oz="hist" data-i="'+x.i+'" style="margin-top:5px">Показать все, ещё '+(H.length-n)+'</button>':''):'<p class="mut" style="font-size:14px">Платежей не нашла.</p>')+(x.hn&&H.length?'<p class="f">Более ранние платежи могли не найтись.</p>':'');
  return b+(x.my&&!f&&!RO?'<button class="tx" type="button" data-oz="del" data-i="'+x.i+'" style="margin-top:9px">Удалить этот сервис</button>':'')+'</div>'}
function said(){return MSG.bad?'<p class="er">'+esc(MSG.bad)+'</p>':'<div class="ok" role="status"><b>'+MSG.h+'</b> '+MSG.t+(MSG.k?'<br><button class="tx" type="button" data-oz="undo" data-i="'+(MSG.i||MSG.u)+'" data-k="'+MSG.k+'">Отменить</button>':'')+'</div>'}
/* ---- запись оплаты, правка, новый сервис ---- */
var inp=function(k,l,t,ph){return'<label>'+l+'<input name="'+k+'" type="'+(t==='date'?'date':t==='url'?'url':'text')+'"'+(t==='sum'?' inputmode="decimal"':'')+' autocomplete="off" placeholder="'+(ph||'')+'" value="'+esc(FM.v[k])+'"'+(FM.a==='paid'&&k==='d'?' max="'+R.t+'"':'')+(FM.busy?' disabled':'')+'></label>'};
var sel=function(k,l,O){return'<label>'+l+'<select name="'+k+'"'+(FM.busy?' disabled':'')+'>'+O.map(function(o){return'<option value="'+o[0]+'"'+(String(FM.v[k])===String(o[0])?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select></label>'};
function form(x){var a=FM.a,cs=Object.keys(CN);if(FM.v.cur&&cs.indexOf(FM.v.cur)<0)cs.push(FM.v.cur);
  var CO=(FM.v.cur?[]:[['','не знаю']]).concat(cs.map(function(c){return[c,CN[c]||c]})),ps=['1m','3m','6m','1y','7d','use','one'];if(FM.v.per&&ps.indexOf(FM.v.per)<0)ps.unshift(FM.v.per);
  var PO=[['','не знаю']].concat(ps.map(function(p){return[p,per(p)]})),b='<div class="fm"><b>'+(a==='paid'?'Записать оплату':a==='add'?'Новый сервис':'Исправить')+'</b>';
  if(a==='paid')b+='<small>Деньги отсюда не уходят, это только запись.</small><div class="tw">'+inp('s','Сколько заплатил','sum','не знаю')+inp('d','Когда','date')+'</div>'+sel('cur','Валюта',CO);
  else{if(a==='add')b+=inp('n','Название','text','Например, хостинг')+inp('d','Для чего','text','Можно не заполнять');
    b+='<div class="tw">'+inp('ns','Сумма','sum','не знаю')+sel('cur','Валюта',CO)+'</div>'+inp('nd','Дата следующего платежа','date')+sel('per','Как часто',PO)+sel('auto','Кто платит',[['','не знаю'],['0','плачу сам'],['1','списывается само']])+'<label>Карта: название и последние 4 цифры<input name="card" type="text" list="oz-cards" autocomplete="off" placeholder="Например, Visa 1234" value="'+esc(FM.v.card)+'"'+(FM.busy?' disabled':'')+'><datalist id="oz-cards">'+(R.cards||[]).map(function(c){return'<option value="'+esc(c)+'">'}).join('')+'</datalist></label><small style="margin-top:4px">Полный номер карты сюда не пиши, он не сохранится.</small>'+(a==='add'||LGS()?inp('lg','Логин: почта, телефон или номер договора','text','не знаю')+'<small style="margin-top:4px">Пароль сюда не пиши.</small>':'')+inp('url','Ссылка на страницу оплаты','url','https://')}
  return b+(FM.er?'<p class="er" role="alert">'+esc(FM.er)+'</p>':'')+'<div class="bt"><button class="g" type="button" data-oz="save"'+(FM.busy?' disabled':'')+'>'+(FM.busy?'Записываю…':a==='paid'?'Записать':a==='add'?'Добавить':'Сохранить')+'</button><button type="button" data-oz="no"'+(FM.busy?' disabled':'')+'>Не надо</button></div></div>'}
var st=function(n){return n==null?'':String(n).replace('.',',')};
function open_(a,x){MSG=null;FM={a:a,i:x?x.i:'',q:rid(),er:'',busy:0};
  FM.v=a==='paid'?{s:st(x.nx.s),d:R.t,cur:x.cur||''}:a==='add'?{n:'',d:'',ns:'',cur:'RUB',nd:'',per:'1m',auto:'',card:'',lg:'',url:''}:{ns:st(x.nx.s),cur:x.cur||'',nd:x.nx.d||'',per:x.per||'',auto:x.auto==null?'':String(x.auto),card:x.card||'',lg:x.lg||'',url:x.url||''};FM.w=Object.assign({},FM.v)}
function money(t){t=String(t).replace(/[\s\u00a0₽$€]/g,'').replace(',','.');if(!t)return null;return/^\d{1,9}(\.\d{1,2})?$/.test(t)?+t:NaN}
function save(){var v=FM.v,a=FM.a,i=FM.i,m=money(a==='paid'?v.s:v.ns);
  if(m!==m){FM.er='Сумму впиши цифрами, например 1990 или 19,90.';return show()}
  if(a==='paid'){if(!v.d){FM.er='Поставь дату оплаты.';return show()}
    return send({a:'paid',i:i,d:v.d,s:m,cur:v.cur},function(r){var x=by(i),n=x&&x.nx;FM=null;MSG={i:i,k:r.did,h:'Записала оплату: '+(m==null?'':mon(m,v.cur)+', ')+dmy(v.d)+'.',t:n&&n.d?'Следующий платёж '+(n.qd?'примерно ':'')+dml(n.d)+'.':x&&x.per==='one'?'':'Дату следующего не знаю, впиши её через «Исправить».'}})}
  if(v.card){var D=v.card.replace(/\D/g,'');if(D.length>4){v.card='';FM.er='Полный номер карты здесь не храню, это опасно: я его стёрла и никуда не отправила. Впиши название и последние 4 цифры, например Visa 1234.';return show()}
    if(D.length!==4||!/(^|\D)\d{4}\s*$/.test(v.card)){FM.er='Карта: впиши название и в конце последние 4 цифры, например Visa 1234.';return show()}}
  var f={};['n','d','cur','per','card','lg','url','nd'].forEach(function(k){if(k in v&&(a==='add'&&(k!=='lg'||v[k])||v[k]!==FM.w[k]))f[k]=v[k].trim()});if(a==='add'||v.ns!==FM.w.ns)f.ns=m;if(a==='add'||v.auto!==FM.w.auto)f.auto=v.auto===''?null:+v.auto;
  if(a==='add'&&!f.n){FM.er='Впиши название.';return show()}if(!Object.keys(f).length){FM=null;return show()}
  send(a==='add'?{a:'add',f:f}:{a:'edit',i:i,f:f},function(r){FM=null;if(a==='add'){MSG={i:r.i,k:r.did,h:'Добавила.',t:''};OP=r.i;setTimeout(function(){to(r.i)},30)}else MSG={i:i,k:r.did,h:'Исправила.',t:''}})}

function to(i){var e=$('oz-'+i);if(e)e.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
function tap(e){if(e.target.closest('a'))return;var b=e.target.closest('[data-oz]');if(!b)return;var a=b.dataset.oz,i=b.dataset.i,x=R&&i?by(i):null;if(RO&&!/^(re|all|near|two|off|hist|op|go)$/.test(a))return;
  if(a==='re')return load1();if(a==='all')AL[b.dataset.g]=1;else if(a==='near')NALL=true;else if(a==='pm'){PM=Math.max(0,PM+ +b.dataset.n);PO={}}else if(a==='po')PO[b.dataset.n]=!PO[b.dataset.n];else if(a==='two')TW=TW===b.dataset.g?'':b.dataset.g;else if(a==='uv'){var on=R.uv.on?0:1;return bellsend({a:'uv',v:on},'')}else if(a==='sub')return subs();else if(a==='off')OFF=!OFF;else if(a==='hist')HA=i;
  else if(a==='op'){OP=OP===i?'':i;HA='';if(!FM||!FM.busy)FM=null;if(OP)MSG=MSG&&MSG.i===i?MSG:null}
  else if(a==='go'){if(R.S.some(function(x){return x.i===i&&x.g===3}))OFF=true;OP=i;FM=null;MSG=null;show();return to(i)}
  else if(a==='add'){open_('add');show();var f=$('oz-add');if(f)f.scrollIntoView({block:'nearest',behavior:'smooth'});return}
  else if(a==='paid'||a==='edit')open_(a,x);else if(a==='no')FM=null;else if(a==='save')return save();
  else if(a==='del'){var n=x.n;return send({a:'del',i:i},function(r){OP='';MSG={u:i,k:r.did,h:'Удалила «'+esc(n)+'».',t:''}})}
  else if(a==='undo'){FM=null;return send({a:'undo',i:i,k:b.dataset.k},function(){MSG=by(i)?{i:i,h:'Отменила.',t:'Всё как было.'}:{h:'Отменила.',t:'Всё как было.'}})}
  show()}
function bellsend(b){MSG={uv:'',wait:1};show();return api(QS,{body:Object.assign({q:rid()},b),ms:60000}).then(function(r){if(r.ok&&r.S){take(r);MSG=null}else MSG={uv:r.net?'Нет связи, попробуй ещё раз.':r.message||'Не получилось.',bad:1};show()})}
/* рабочая подписка этого телефона. Ждём не вечно: без фоновой части обещание не выполняется никогда */
var late=function(p,ms){return Promise.race([p,new Promise(function(_,n){setTimeout(function(){n(new Error('late'))},ms)})])};
var reg_=function(){return late(navigator.serviceWorker.ready,8000)};
var able=function(){return'serviceWorker'in navigator&&!!window.PushManager&&!!window.Notification&&!!window.caches};
/* включить прямо отсюда: то же, что общая кнопка «Сводки». Вопрос телефона задаём сразу по нажатию, иначе айфон его не покажет */
function subs(){if(MSG&&MSG.wait)return;var p;try{p=Notification.requestPermission()}catch(e){p='default'}MSG={uv:'',wait:1};show();
  var no=function(t){MSG=t?{uv:t,bad:1}:null;show()};
  Promise.resolve(p).then(function(p){if(p==='denied'){PH='no';return no('')}if(p!=='granted')return no('Телефон спросил разрешение, но ответа не было. Нажми ещё раз и выбери «Разрешить».'.replace('Телефон',DEV==='телефон'?'Телефон':'Браузер'));
    return reg_().then(function(g){return g.pushManager.getSubscription().then(function(q){return q||g.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k8(VAPID)})})}).then(function(q){
      return caches.open(KS_).then(function(c){return c.put('note',new Response('1'))}).then(function(){return api('sub',{body:{sub:q.toJSON()},ms:45000})}).then(function(r){
        if(!r.ok)return no(r.net?'Нет связи, уведомления не включились. Нажми ещё раз.':r.message||'Не получилось включить. Нажми ещё раз.');
        LS.s(KS_+'-push',D.u||'1');D.push=1;return phone().then(function(){if(PH!=='on')return no('Уведомления включены, но сервер не записал '+DEV+' для напоминаний. Нажми ещё раз.');MSG=null;show();try{bell()}catch(e){}})})})
  }).catch(function(){no('Не получилось включить. Закрой «Сводку», открой её снова и нажми ещё раз.')})}
/* этот телефон: отдаём серверу отпечаток подписки (не сам адрес), чтобы напоминания шли только подпискам с /svodkaart; фоновой части страницы кладём пропуск за текстом. Уведомления «Сводки» уже включены: записывается сам, второй раз включать не надо */
function phone(){if(RO||!R||!R.uv)return Promise.resolve();var u=R.uv,set=function(x){if(PH!==x){PH=x;show()}};
  if(window.caches)Promise.resolve().then(function(){return caches.open(KS_)}).then(function(c){return c.put('/svodka/oz',new Response(JSON.stringify({d:u.dev,h:HOSTS})))}).catch(function(){});
  if(IOS&&!APP)return Promise.resolve(set('saf'));if(!able())return Promise.resolve(set('nil'));
  if(Notification.permission==='denied')return Promise.resolve(set('no'));if(Notification.permission!=='granted')return Promise.resolve(set('off'));
  return reg_().then(function(g){if(!/\/svodkaart\/$/.test(g.scope))return null;if(!phone.u){phone.u=1;try{g.update().catch(function(){})}catch(e){}}return g.pushManager.getSubscription()}).then(function(s){if(!s||!s.endpoint)return set('off');
    return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s.endpoint.slice(0,800))).then(function(h){ME=Array.from(new Uint8Array(h),function(x){return('0'+x.toString(16)).slice(-2)}).join('');
      if(R.uv.T.indexOf(ME.slice(0,16))>=0)return set('on');return api(QS,{body:{q:rid(),a:'tel',h:ME},ms:25000}).then(function(r){if(r.ok&&r.S)take(r);set(R.uv.T.indexOf(ME.slice(0,16))>=0?'on':'off')})})}).catch(function(){set('off')})}
/* включил общей кнопкой «Сводки», разрешил в настройках или вернулся в приложение: смотрим заново */
if(!RO)document.addEventListener('visibilitychange',function(){if(!document.hidden&&R&&!(MSG&&MSG.wait))phone()});
/* пока пишут в поле, его не трогаем: иначе айфон прячет клавиатуру */
function show(){var b=document.querySelector('#d-oz .oz'),t=document.querySelector('#t-oz b');
  if(t){var A=R?R.S.filter(function(x){return!x.off&&x.nx.d}):[],need=function(x){return!self(x)||x.nx.st==='chk'},N=A.filter(function(x){return need(x)&&x.nx.dd<=30})[0]||A.filter(function(x){return!x.est})[0]||A[0];t.className=N?'':'o';t.textContent=N?N.nx.dd<0?'проверь':N.nx.dd===0?'сегодня':N.nx.dd===1?'завтра':(N.nx.qd?'≈'+NB:'')+tile(N.nx.d):R?'дат нет':WHY==='off'?'скоро':WHY?'нет данных':'смотрю…';
    var i=$('t-oz').querySelector('i'),n=R?R.S.filter(function(x){return!x.off&&x.nx.st&&need(x)}).length:0;if(i)i.remove();if(n)$('t-oz').insertAdjacentHTML('beforeend','<i style="background:#a3480a" aria-label="скоро платить: '+n+'">'+n+'</i>')}
  if(!b)return;var a=document.activeElement;if(a&&b.contains(a)&&/^(INPUT|SELECT)$/.test(a.tagName)&&FM&&!FM.busy&&!FM.er)return;
  b.innerHTML=view()}
var tile=function(d){var x=day(d),m=MON[x.getMonth()];return x.getDate()+NB+(m.length>6?m.slice(0,3):m)};

/* ---- встроиться в страницу: плитка третьей, чтобы была видна без прокрутки ---- */
function put(){var d=$('dirs');if(!d||!hasd('oz')||$('t-oz'))return;
  var a=$('t-more')||$('t-shop')||$('t-bas'),z=$('d-more')||$('d-bas'),x=document.createElement('div');if(!a||!z)return;
  a.insertAdjacentHTML(a.id==='t-more'?'beforebegin':'afterend',dt('oz','Оплаты за сервисы',['смотрю…',0],0));
  $('t-oz').onclick=function(){papka('');dir(OPD==='oz'?'':'oz')};
  x.className='dr';x.id='d-oz';x.hidden=OPD!=='oz';x.innerHTML='<h2>Оплаты за сервисы</h2><div class="oz"></div>';z.parentNode.insertBefore(x,z);
  x.addEventListener('click',tap);
  var ch=function(e){var n=e.target.name;if(FM&&n&&n in FM.v){FM.v[n]=e.target.value;FM.er=''}};x.addEventListener('input',ch);x.addEventListener('change',ch);
  show();if(!LB&&(!R||Date.now()-LT>600000))load1();if(GO)go()}
/* нажал на напоминание: открыть раздел на ближайших платежах */
function go(){var x=$('spx');if(!$('t-oz'))return;GO=false;if(x&&$('sp')&&!$('sp').hidden&&!$('sp').querySelector('.rc'))x.click();
  if(OPD!=='oz'){papka('');dir('oz')}if(!LB)load1();var n=0,e=function(){var b=$('oz-near')||$('d-oz');if(b)b.scrollIntoView({block:'start'});if(++n<8&&(LB||n<3))setTimeout(e,250)};e()}
if(!RO&&location.hash==='#k=oz'){GO=true;try{history.replaceState(null,'',location.pathname)}catch(e){}}
if(!RO&&'serviceWorker'in navigator&&navigator.serviceWorker.addEventListener)navigator.serviceWorker.addEventListener('message',function(e){if(e.data&&e.data.k==='oz'&&CODE){GO=true;go()}});
var draw0=draw,dir0=dir,bell0=typeof bell==='function'?bell:null;
if(!RO&&bell0)bell=function(){var x=bell0.apply(this,arguments);if(R&&PH!=='on'&&!(MSG&&MSG.wait))phone();return x};   /* включил общей кнопкой «Сводки»: здесь видно сразу */
draw=function(){draw0.apply(this,arguments);try{put()}catch(e){}};
dir=function(id){dir0(id);if(id==='oz'&&!LB){if(Date.now()-LT>(WHY?3000:600000))load1();else if(R&&PH!=='on')phone()}};
window.OZSV={v:2};
if(D)try{put()}catch(e){}
})();
