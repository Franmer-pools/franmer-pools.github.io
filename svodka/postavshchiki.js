/* «Поставщики» внутри «Ликвида» и «Неликвида» в «Сводке» (29.12, 15:29: «показывать всех действующих поставщиков… нажимал галочкой… маленькими циферками сколько единиц товара…
   выгрузить этот список и отправить поставщику для возврата… или с ценами, или без цен… выстроить товар или по наименованию, или по цене»).
   На /svodkaart у Артёма и на /gendir у Ксении. Страница /svodka/ общая, но на старом адресе файл ничего не показывает и не спрашивает.
   Какие товары в «Ликвиде», какие в «Неликвиде», говорит likvid-sv.js (LKSV.list); у кого куплено и почём — сервер по коду (svod=pv). Здесь ни поставщиков, ни цен нет.
   Файл «Товар из наличия» собирает сервер, каждому поставщику свой. Программа никому ничего не отправляет: кнопка открывает меню телефона «Поделиться».
   30.12: «Поставщики» — маленькая папка рядом с остальными (вид в plitki.js), список открывается внутри неё. Сами поставщики остались строками с галочкой: это список для отбора.
   Убрать: стереть строку этого файла в index.html, остальное работает. */
(function(){'use strict';
if(window.PVSV||typeof ART==='undefined'||typeof GD==='undefined'||!(ART||GD)||typeof draw!=='function'||typeof api!=='function')return;
var Q='pv&p='+(GD?'gd':'art'),L=null,WHY='',LB=false,LT=0,T=0,NB='\u00a0',SH=false,V={},SRT={by:'p',up:false},F={},SEQ=0,OTH={lk:'nl',nl:'lk'},NM={lk:'«Ликвид»',nl:'«Неликвид»'},IN={lk:'«Ликвиде»',nl:'«Неликвиде»'};
['lk','nl'].forEach(function(k){V[k]={o:false,on:true,sel:{},op:'',all:{}}});
var PHONE=IOS||/Android/i.test(UA);
var num=function(n){var a=String(Math.round(n*1000)/1000).split('.');return a[0].replace(/\B(?=(\d{3})+$)/g,NB)+(a[1]?','+a[1]:'')};
var cnt=function(n,a,b,c){return num(n)+NB+pl(n,a,b,c)},tov=function(n){return cnt(n,'товар','товара','товаров')},pst=function(n){return cnt(n,'поставщик','поставщика','поставщиков')};
var ed=function(u){return esc(u)+(u==='шт'?'.':'')};   /* «шт.», а «м» без точки */
var qt=function(I){var U={},K=[];I.forEach(function(x){if(!(x.u in U)){U[x.u]=0;K.push(x.u)}U[x.u]+=x.q});return K.map(function(u){return num(U[u])+NB+ed(u)}).join(' и ')};
var CH='<svg class="cv" width="8" height="13" viewBox="0 0 9 15" fill="none" stroke="#93a2b8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m1.5 1.5 6 6-6 6"/></svg>';
var OK='<svg width="13" height="11" viewBox="0 0 13 11" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m1.500 5.700 3.300 3.300 6.700-7.500"/></svg>';
var UP='<svg width="17" height="19" viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12.500V1.500M5 5l4-3.700L13 5M5.500 8H3.200C2.300 8 1.500 8.700 1.500 9.600v7.200c0 .9.800 1.700 1.700 1.700h11.600c.9 0 1.700-.8 1.700-1.700V9.600c0-.9-.8-1.600-1.700-1.600h-2.300"/></svg>';
/* цвета и кнопки магазина (stil-franmer-shop.md), плашки те же, что рядом в «Сводке» */
var s=document.createElement('style');s.textContent='.pv .c{margin-top:0}.pv [data-rs]{scroll-margin-top:62px}.pv .c+.c{margin-top:9px}.pv .top{display:flex;padding:0;align-items:center;gap:10px;width:100%;text-align:left}.pv .top span{flex:1;min-width:0;font-weight:650;font-size:15px;line-height:1.3}.pv small{display:block;margin-top:1px;font-weight:400;font-size:13px;line-height:1.35;color:var(--mut)}.pv .cv{flex:none;transition:transform .18s}.pv [aria-expanded=true]>.cv{transform:rotate(90deg)}.pv .top[aria-expanded=true]>.cv{transform:rotate(-90deg)}.pv .top[aria-expanded=false]>.cv{transform:rotate(90deg)}'+
'.pv .hint{font-size:13px;line-height:1.35;color:var(--mut);margin:9px 0 4px}'+
'.pv .pr{display:flex;align-items:stretch;box-shadow:0 -1px 0 #edf1f8}.pv .tk{flex:none;display:flex;align-items:center;padding:0 11px 0 0}.pv .tk i{display:flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:7px;background:#cfddf1}.pv .tk svg{visibility:hidden}.pv .tk[aria-checked=true] i{background:var(--fs-ok,#2f9e4f)}.pv .tk[aria-checked=true] svg{visibility:visible}'+
'.pv .nm{flex:1;min-width:0;display:flex;align-items:center;gap:10px;min-height:44px;padding:8px 0;text-align:left}.pv .nm>span{flex:1;min-width:0;font-weight:600;font-size:15px;line-height:1.3;overflow-wrap:anywhere}.pv .nm>small{flex:none;margin:0;white-space:nowrap}'+
'.pv .in{padding:1px 0 13px}.pv .sm{font-size:14px;line-height:1.45}.pv .sm b{font-weight:650}.pv h3{font-size:16px;font-weight:700;line-height:1.3;overflow-wrap:anywhere}'+
'.pv .so{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:9px 0 5px;font-size:13px;color:var(--mut)}.pv .so button,.pv .tx{padding:7px 13px;border-radius:100px;background:var(--fs-soft,#eaf1fd);color:var(--blue);font-weight:600;font-size:13px;line-height:1.3}.pv .so button[aria-pressed=true]{background:#d3e4fb;font-weight:700}'+
'.pv .ir{display:flex;gap:10px;align-items:center;padding:8px 0}.pv .ir+.ir{box-shadow:0 -1px 0 #edf1f8}.pv .ir img,.pv .ir .ph{flex:none;width:36px;height:36px;object-fit:contain;border-radius:8px}.pv .ir>span:not(.ph){flex:1;min-width:0;font-size:14px;line-height:1.35;overflow-wrap:anywhere}.pv .ir>b{flex:none;font-weight:650;font-size:14px;white-space:nowrap;text-align:right}'+
'.pv .mr{margin:7px 0 3px}.pv .fl{margin-top:11px;padding:11px 13px 12px;border-radius:15px;background:#f3f7fd}.pv .fl>b{display:block;font-weight:650;font-size:14px}.pv .fl .sw{margin-top:3px;padding:0}.pv .fl .sw span{font-size:14px}.pv .gf,.pv .go{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;margin-top:10px;min-height:44px;padding:8px 14px;border-radius:100px;font-size:15px;line-height:1.2}.pv .gf{margin-top:11px;background:var(--fs-soft,#eaf1fd);color:var(--blue);font-weight:700}.pv .go{background:var(--fs-go,linear-gradient(100deg,#1852aa,#2670d6));color:#fff;font-weight:700}'+
'.pv .st{margin-top:8px;font-size:13px;line-height:1.4;color:var(--mut)}.pv .st.ok{color:var(--fs-gain,#1f7a30);font-weight:600}.pv .st.no{color:var(--fs-err,#c8161f);font-weight:600}'+
'.pv .bt{position:sticky;bottom:calc(env(safe-area-inset-bottom) + 8px);z-index:2;display:flex;align-items:center;gap:8px;margin:9px -6px -3px;padding:9px 9px 9px 13px;border-radius:15px;background:#fff;box-shadow:0 3px 14px rgba(17,41,146,.13)}.pv .bt span,.pv .hd span{flex:1;min-width:0;font-weight:650;font-size:14px;line-height:1.3}.pv .bt .d{background:var(--blue);color:#fff}.pv .hd{display:flex;align-items:flex-start;gap:10px}'+
'.pv .bar{height:6px;border-radius:3px;background:#e6edf7;margin-top:8px;overflow:hidden}.pv .bar i{display:block;height:100%;border-radius:3px;background:#1f63c4;transition:width .4s}.pv .rw{display:flex;justify-content:space-between;gap:10px;font-weight:600;font-size:14px}.pv .tm{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:9px;font-size:13px;color:var(--mut)}.pv .wr{margin-top:9px;padding:10px 12px;border-radius:13px;background:var(--fs-warnbg,#fff3d6);color:var(--fs-warn,#4a3300);font-size:13px;line-height:1.4}.pv .wr .tx{display:block;margin-top:8px}@media(prefers-reduced-motion:reduce){.pv .cv{transition:none}}';
document.head.appendChild(s);

/* ---- сервер: метка p=art с /svodkaart, p=gd с /gendir ---- */
function load1(go){if(LB)return;LB=true;clearTimeout(T);if(go&&L)L.busy=1;show();
  api(Q+(go?'&go=1':''),{ms:20000}).then(function(r){LB=false;
    if(r.ok&&'T'in r){if(L&&L.T&&r.T&&L.at+L.atd!==r.at+r.atd)drop();L=r;WHY='';LT=Date.now();if(r.busy)T=setTimeout(function(){load1()},1800)}
    else{WHY=r.http===404?'off':r.message||'Сервер ответил непонятно.';if(L&&L.T)L.busy=0;if(r.net&&L&&L.busy)T=setTimeout(function(){load1()},5000)}
    show()})}
/* остатки или порядок сменились: готовые файлы уже не те, что на экране */
function drop(){for(var i in F)if(!F[i].sh)delete F[i]}

/* ---- кто что привёз: товары этой плитки с экрана + поставщики с сервера ---- */
function calc(k){var A=window.LKSV&&LKSV.list?LKSV.list(k):null;if(!A||!L||!L.T)return null;var G={},O=[],r={O:O,x:0,un:0,G:G};
  A.forEach(function(x){if(x.x){r.x++;return}var P=L.T[x.id];if(!P){r.un++;return}
    P.forEach(function(p){var g=G['s'+p[0]];if(!g){g=G['s'+p[0]]={i:p[0],n:p[0]?L.C[p[0]]||'Без названия':'Поставщик не найден',I:[],s:0,nop:0};O.push(g)}
      var q=P.length===1?x.q:p[1],c=p[0]?p[3]:x.p||null;g.I.push({id:x.id,n:x.n,img:x.img,q:q,u:p[2],p:c});if(c==null)g.nop++;else g.s+=Math.round(c*q*100)/100})});
  O.sort(function(a,b){return(a.i?0:1)-(b.i?0:1)||b.s-a.s||(a.n<b.n?-1:1)});return r}
var lw=function(s){return s.toLowerCase().replace(/ё/g,'е')};
function sorted(I){var d=SRT.up?1:-1;return I.slice().sort(function(a,b){if(SRT.by==='n')return d*lw(a.n).localeCompare(lw(b.n),'ru')||(a.id<b.id?-1:1);
  return(a.p==null?1:0)-(b.p==null?1:0)||d*(a.p-b.p)||(lw(a.n)<lw(b.n)?-1:1)})}

/* ---- файл поставщику ---- */
var key=function(k,i){return k+'|'+i};
function make(k,i,z){var C=calc(k),g=C&&C.G['s'+i],f=F[key(k,i)]={z:z,n:++SEQ,busy:1};show();if(!g){f.busy=0;f.er='Этих товаров на складе уже нет.';return show()}
  api(Q,{ms:30000,body:{i:i,z:z,ids:sorted(g.I).map(function(x){return x.id})}}).then(function(r){if(F[key(k,i)]!==f)return;f.busy=0;
    if(r.ok&&r.pdf&&r.i===i&&r.z===z){try{var b=atob(r.pdf),a=new Uint8Array(b.length);for(var j=0;j<b.length;j++)a[j]=b.charCodeAt(j);f.f=new File([a],r.file,{type:'application/pdf'});f.pg=r.pages;f.c=r.n;f.t=r.tot}catch(e){f.er='Телефон не смог собрать файл.'}}
    else{f.er=r.message||'Сервер ответил непонятно.';if(r.gone)load1()}show()})}
function save(o){var u=URL.createObjectURL(o),a=document.createElement('a');a.href=u;a.download=o.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},60000)}
function share(k,i){var f=F[key(k,i)];if(!f||!f.f||SH)return;f.bad=0;var can=false;try{can=PHONE&&!!navigator.share&&!!navigator.canShare&&navigator.canShare({files:[f.f]})}catch(e){}
  if(!can){save(f.f);f.ok=1;f.ms=PHONE?'Меню «Поделиться» этот браузер не открывает, поэтому файл скачан.':'Файл скачан, он в папке «Загрузки».';return show()}
  SH=true;f.sh=1;f.ok=0;f.ms='Выбери в меню, кому отправить.';show();
  navigator.share({files:[f.f]}).then(function(){SH=false;f.sh=0;f.ok=1;f.ms='Готово. Файл передан туда, куда ты выбрал.';show()},function(e){SH=false;f.sh=0;
    if(e&&e.name==='AbortError')f.ms='Меню закрыто, никуда ничего не ушло.';else{f.bad=1;f.ms='Меню «Поделиться» не открылось, ничего не ушло. Нажми ещё раз.'}show()})}

/* ---- экран ---- */
var when=function(){return(L.atd===D.today?'в ':dm(L.atd)+' в ')+L.at};
function prog(){return'<div role="status"><div class="rw"><span>'+esc(L&&L.st||'Читаю 1С')+'…</span><b>'+((L&&L.p)||0)+'%</b></div><div class="bar"><i style="width:'+Math.max(3,(L&&L.p)||0)+'%"></i></div></div>'}
var ERR=function(){return/^1С/.test(L&&L.er||'')?'1С сейчас не ответила.':'Не получилось: '+(L&&L.er)+'.'};
function sort(k){var b=function(by,t){var on=SRT.by===by;return'<button type="button" data-so="'+by+'" aria-pressed="'+on+'">'+t+(on?NB+(SRT.up?'↑':'↓'):'')+'</button>'};
  return'<div class="so" role="group" aria-label="Порядок товаров">'+b('n','По названию')+b('p','По цене')+'<span>'+(SRT.by==='n'?SRT.up?'от А до Я':'от Я до А':SRT.up?'сначала дешёвые':'сначала дорогие')+'</span></div>'}
function sums(g){return'<p class="sm">'+tov(g.I.length)+', '+qt(g.I)+', '+(g.i?'по закупке ':'по цене сайта ')+(g.nop<g.I.length?'<b>'+rub(g.s)+'</b>':'<b>цены нет</b>')+(g.i&&g.nop&&g.nop<g.I.length?' без '+cnt(g.nop,'товара','товаров','товаров')+', где закупка не указана':'')+'</p>'}
function goods(k,g,so){var K=key(k,g.i),A=sorted(g.I),ph=A.some(function(x){return x.img})?'<span class="ph"></span>':'',n=V[k].all[K]||A.length<=12?A.length:10,o=calc(OTH[k]),z=o&&g.i&&o.G['s'+g.i];
  return sums(g)+(z?'<p class="hint" style="margin:2px 0 0">Ещё '+tov(z.I.length)+' этого поставщика в'+NB+IN[OTH[k]]+', здесь их нет.</p>':'')+(so?sort(k):'')+
    A.slice(0,n).map(function(x){return'<div class="ir">'+(x.img?'<img loading="lazy" alt="" src="/'+esc(x.img)+'">':ph)+'<span>'+esc(x.n.replace(/[,\s]*\([^)]*$/,''))+'<small>'+num(x.q)+NB+ed(x.u)+(x.p==null?g.i?', закупка не указана':', цены на сайте нет':' на сумму '+rub(x.p*x.q))+'</small></span><b>'+(x.p==null?'':rub(x.p)+'<small>за '+ed(x.u)+'</small>')+'</b></div>'}).join('')+
    (n<A.length?'<button class="tx mr" type="button" data-al="'+esc(g.i)+'">Показать ещё '+(A.length-n)+'</button>':'')+file(k,g)}
function file(k,g){if(!g.i)return'<p class="hint">Накладной поставщика в 1С нет, поэтому файл для возврата не сделать.</p>';
  var f=F[key(k,g.i)],a=' data-i="'+esc(g.i)+'"';if(!f)return'<button class="gf" type="button" data-mk'+a+'>Файл для возврата</button>';
  return'<div class="fl"><b>Файл «Товар из наличия»</b><button class="sw" type="button" role="switch" data-z'+a+' aria-checked="'+(f.z?'true':'false')+'"'+(f.sh?' disabled':'')+'><span>С ценами<small>'+(f.z?'В файле закупочные цены и сумма':'Сейчас в файле цен нет')+'</small></span><i aria-hidden="true"></i></button>'+
    (f.er?'<p class="st no" role="alert">'+esc(f.er)+'</p><button class="gf" type="button" data-mk'+a+'>Попробовать ещё раз</button>':
    '<button class="go" type="button" data-sh'+a+(f.f&&!f.sh?'':' disabled')+'>'+(f.busy?'Готовлю файл…':UP+(PHONE?'Поделиться':'Скачать файл'))+'</button><p class="st'+(f.bad?' no':f.ok?' ok':'')+'" role="status">'+(f.ms?esc(f.ms):f.busy?'Пара секунд…':'PDF, '+tov(f.c)+(f.t[1]?', '+esc(f.t[1]).replace(/шт$/,'шт.'):'')+', '+(f.z?'с ценами':'без цен')+'. '+(PHONE?'Кому отправить, выберешь в меню.':''))+'</p>')+'</div>'}
var sel=function(k,C){return C.O.filter(function(g){return V[k].sel['s'+g.i]})};
var all=function(G){return G.reduce(function(a,g){return a.concat(g.I)},[])};
function row(k,g){var v=V[k],on=!!v.sel['s'+g.i],op=!on&&v.op==='s'+g.i,a=' data-i="'+esc(g.i)+'"';
  return'<div class="pr"><button class="tk" type="button" role="checkbox" aria-checked="'+on+'" aria-label="'+esc('Отметить: '+g.n)+'" data-t'+a+'><i>'+OK+'</i></button><button class="nm" type="button" data-n'+a+' aria-expanded="'+op+'"><span>'+esc(g.n)+'</span><small>'+qt(g.I)+'</small>'+CH+'</button></div>'+(op?'<div class="in">'+goods(k,g,1)+'</div>':'')}
function body(k){var v=V[k],C=calc(k),S=C?sel(k,C):[],h,sub;
  if(!v.o){var n=C?C.O.filter(function(g){return g.i}).length:0,e=WHY||L&&!L.busy&&L.er;return PLIT.tile({n:'Поставщики',v:C?S.length?'отмечено '+S.length:num(n):e?WHY==='off'?'скоро':'не открылись':'смотрю…',z:!C,s:C&&!S.length?'у кого куплено':'',a:'data-in="1"'})}
  var lst=v.on||!S.length;
  if(WHY==='off')return'<div class="c"><b style="font-weight:600">Поставщики ещё не подключены на сервере</b><p class="f">Как подключат, появятся здесь сами.</p></div>';
  sub=C?S.length?'Отмечено '+pst(S.length)+': '+S.map(function(g){return esc(g.n)}).join(', '):pst(C.O.filter(function(g){return g.i}).length)+' с'+NB+'товаром в'+NB+IN[k]:WHY||L&&!L.busy&&L.er?'Не открылись, нажми':'Смотрю, у кого куплено…';
  h='<div class="c">'+(S.length?'<button class="top" type="button" data-top aria-expanded="'+lst+'"><span>'+(lst?'Список поставщиков':'Выбрать других')+'<small>'+sub+'</small></span>'+CH+'</button>':'<p class="sm"><b>'+sub+'</b></p>');
  if(lst){
    if(!C)h+=WHY||L&&!L.busy&&L.er?'<div class="wr">'+esc(WHY||ERR())+' Остальная сводка работает.<button class="tx" type="button" data-pg>Попробовать ещё раз</button></div>':L&&L.busy&&!L.T?'<div style="margin-top:11px">'+prog()+'<p class="hint">Первый раз это около минуты, список появится сам.</p></div>':'<p class="hint">Открываю…</p>';
    else{h+='<p class="hint">Отметь галочкой, чьи товары оставить на экране. Нажми на название, чтобы посмотреть товары и сделать файл.</p>'+C.O.map(function(g){return row(k,g)}).join('')+
        (L.busy?'<div style="margin-top:11px">'+prog()+'</div>':WHY||L.er?'<div class="wr"><b>Обновить не получилось.</b> '+(WHY?esc(WHY):ERR())+' Показываю то, что было '+when()+'.<button class="tx" type="button" data-pg>Попробовать ещё раз</button></div>':'<div class="tm"><span>Закупки из 1С '+when()+' по Москве</span><button class="tx" type="button" data-pg>Обновить</button></div>')+
        '<p class="hint">Поставщик и закупочная цена взяты из последней накладной.'+(C.x?' '+cnt(C.x,'возвращённый товар','возвращённых товара','возвращённых товаров')+' не '+pl(C.x,'продаётся','продаются','продаются')+' на Franmer Shop, поэтому здесь '+pl(C.x,'его','их','их')+' нет.':'')+(C.un?' Ещё '+tov(C.un)+' пока не '+pl(C.un,'прочитан','прочитаны','прочитаны')+' из 1С, нажми «Обновить».':'')+'</p>'+
        (S.length?'<div class="bt"><span>Отмечено '+S.length+'<small>'+qt(all(S))+'</small></span><button class="tx" type="button" data-un>Снять все</button><button class="tx d" type="button" data-go>Показать</button></div>':'')}}
  h+='</div>';
  if(!S.length)return h;
  var B=S.filter(function(g){return g.i}),bs=B.reduce(function(a,g){return a+g.s},0);
  h+='<div class="c" data-rs><div class="hd"><span>'+(S.length>1?'Товары отмеченных поставщиков':'Товары отмеченного поставщика')+'<small>'+tov(all(S).length)+', '+qt(all(S))+(B.length?', по закупке '+rub(bs):'')+'</small></span><button class="tx" type="button" data-un>Снять все</button></div>'+sort(k)+'</div>';
  return h+S.map(function(g){return'<div class="c"><h3>'+esc(g.n)+'</h3>'+goods(k,g,0)+'</div>'}).join('')}
/* закрыта: папка в общем ряду. Открыта: шапка с «Назад» и список, соседние папки прячет PLIT.sync(). Отмеченные поставщики при выходе не снимаются */
function show(){['lk','nl'].forEach(function(k){var b=document.querySelector('.pv[data-k='+k+']');if(!b)return;
  var ready=window.LKSV&&LKSV.list&&LKSV.list(k),o=V[k].o;b.hidden=!ready||!ready.length;b.classList.toggle('opn',o);if(!b.hidden)b.innerHTML=(o?PLIT.bar({p:RN[k],n:'Поставщики',a:'data-back="1"'}):'')+body(k)});PLIT.sync()}
function to(k,s){var e=document.querySelector('.pv[data-k='+k+'] '+s);if(e)e.scrollIntoView({block:'start'})}
function tap(e){var b=e.target.closest('button');if(!b)return;var g=b.dataset,k=b.closest('.pv').dataset.k,v=V[k],s='s'+(g.i||'');
  if('in'in g||'back'in g){v.o='in'in g;v.op='';if(v.o){v.on=!Object.keys(v.sel).length;if(!LB&&(!L||WHY||Date.now()-LT>600000))load1()}show();PLIT.at(b.isConnected?b:document.querySelector('.pv[data-k='+k+']'),v.o)}
  else if('top'in g){v.on=v.on===false;v.op='';if(!LB&&(!L||WHY||Date.now()-LT>600000))load1();show()}
  else if('t'in g){if(v.sel[s])delete v.sel[s];else{v.sel[s]=1;if(v.op===s)v.op=''}var f=document.activeElement===b;show();if(f){var n=document.querySelector('.pv[data-k='+k+'] .tk[data-i="'+g.i+'"]');if(n)n.focus({preventScroll:true})}}
  else if('n'in g){if(v.sel[s]){v.on=false;show();return to(k,'[data-rs]')}v.op=v.op===s?'':s;show()}
  else if('un'in g){v.sel={};v.all={};v.on=true;show();to(k,'.plb')}
  else if('go'in g){v.on=false;show();to(k,'[data-rs]')}
  else if('so'in g){if(SRT.by===g.so)SRT.up=!SRT.up;else SRT={by:g.so,up:g.so==='n'};again()}
  else if('al'in g){v.all[key(k,g.al)]=1;show()}
  else if('pg'in g)load1(1);
  else if('mk'in g)make(k,g.i,(F[key(k,g.i)]||{}).z||0);
  else if('z'in g)make(k,g.i,F[key(k,g.i)].z?0:1);
  else if('sh'in g)share(k,g.i)}
/* другой порядок: открытые файлы пересобираем в нём же */
function again(){var R=[];for(var x in F)if(!F[x].sh)R.push([x.slice(0,2),x.slice(3),F[x].z]);show();R.forEach(function(r){make(r[0],r[1],r[2])})}

/* ---- встроиться: над папками «Ликвида» и «Неликвида» ---- */
function put(){['lk','nl'].forEach(function(k){var z=document.querySelector('.lkb[data-k='+k+']');if(!z||document.querySelector('.pv[data-k='+k+']'))return;
  var x=document.createElement('div');x.className='pv';x.dataset.k=k;x.hidden=true;z.parentNode.insertBefore(x,z);x.addEventListener('click',tap)});show()}
var need=function(){if((OPD==='lk'||OPD==='nl')&&!LB&&(!L||Date.now()-LT>(WHY?3000:600000)))load1()};
var draw0=draw,dir0=dir;
draw=function(){draw0.apply(this,arguments);try{put();need()}catch(e){}};
dir=function(id){dir0(id);try{need()}catch(e){}};
document.addEventListener('lksv',function(){try{show()}catch(e){}});      /* «Ликвид» перерисовался: остатки могли смениться */
['lk','nl'].forEach(function(k){PLIT.reg(k,function(){if(!V[k].o)return false;V[k].o=false;V[k].op='';show();return true})});
window.PVSV={v:3};
/* плашка на главной (glavnaya.js): та же, что в папке */
PVSV.pin={need:function(){if(!LB&&(!L||WHY||Date.now()-LT>600000))load1()},
  get:function(k){var A=window.LKSV&&LKSV.list?LKSV.list(k):null,T=PLIT.tile,o=null,w=V[k].o;if(!A)return'wait';if(!A.length)return'none';V[k].o=false;PLIT.tile=function(x){o=x;return''};try{body(k)}finally{PLIT.tile=T;V[k].o=w}return o?Object.assign({},o,{a:''}):'none'},
  go:function(k){V[k].o=true;V[k].op='';V[k].on=!Object.keys(V[k].sel).length;show()}};
if(D)try{put();need()}catch(e){}
})();
