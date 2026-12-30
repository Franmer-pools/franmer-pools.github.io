/* Свой набор плашек на главной «Сводки» (30.12, Артём: «настройку добавления плашек вот этих квадратных на главную страницу… чтобы я сам вытягивал и кинул туда то, что мы хотим видеть, как мониторинг»;
   «удерживаешь что-то… начинают как на айфоне вибрировать, и ты вытягиваешь на главную. Или… нажать на особое место, и у тебя спросят переместить на главную страницу, ты скажешь „да“. И оно станет цветным и продублируется на главную»).
   Своих цифр здесь нет: копия каждый раз берётся оттуда же, откуда плашка в папке (папки страницы — из разметки; «Ликвид», «Поставщики», «Доля прибыли» — LKSV.pin, PVSV.pin, MZSV.pin теми же функциями, что рисуют папку).
   Хранит набор сервер, svod=svpl, у каждого входа свой; в телефоне лежит копия, чтобы показать сразу и пережить обрыв связи. Сервер ещё без этого раздела — набор живёт в телефоне.
   На /svodkaart включено. На /gendir и /svodka/ включается, только когда сервер отдаёт gl (clgl.sh kseniya on); чего ей не положено, того на странице нет, поэтому нет и плашки.
   Соседям: чтобы маленькую папку можно было вытянуть, дай её кнопке атрибут data-gl="раздел/имя" и держи её в разметке, пусть и скрытой. Большие папки ряда подхватываются сами.
   Подключён одной строкой в конце index.html. Убрать: стереть эту строку. */
(function(){'use strict';
if(window.GLSV||typeof draw!=='function'||typeof dir!=='function'||typeof papka!=='function'||typeof api!=='function'||!window.PLIT)return;
var S={L:null,n:0,d:0},SRV=false,SEEN=null,PU=0,FROM=null,ED=false,H=null,DR=null,SUP=0,NT=0,BT=0,LK='svodka-gl'+(SVK.s||''),MAX=40,NB='\u00a0';
try{var z=JSON.parse(LS.g(LK)||'null');if(z&&(z.L===null||Array.isArray(z.L)))S=z}catch(e){}
var DEF=['t/hd','fd/op','fd/iv','fd/zv','fd/kl','fd/vs','fd/pm'];
/* цвет плашки говорит, из какой она папки: фон, две половины значка */
var COL={bas:['#dce9fd','#72a7ee','#aaccf8'],shop:['#fdf0cd','#e7b542','#f5d88c'],oz:['#fde5d3','#ec9a5c','#f8c7a1'],mz:['#fbdfe7','#ea7d99','#f6b4c5'],lk:['#cfeeec','#3fb0a5','#8ed6cf'],nl:['#e8e2fb','#9884e4','#c4b8f4'],sb:['#f8dbd1','#e07b5d','#f2b09c'],more:['#e3e8f1','#93a4bd','#c2cddd'],hd:['#e8f0c9','#9dbb45','#cbde90'],'':['#e3e8f1','#93a4bd','#c2cddd']};
var svg=function(p){return'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">'+p+'</svg>')+'")'};
var HOME='M3.200 9.300 9 4.100a1.500 1.500 0 0 1 2 0l5.800 5.200M4.900 8.300v6.400c0 .7.600 1.300 1.300 1.300h7.600c.7 0 1.300-.6 1.300-1.300V8.300';
var I0=svg('<path d="'+HOME+'" fill="none" stroke="#9db0ca" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/>'),I1=svg('<path d="'+HOME+'" fill="#1852aa" stroke="#1852aa" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/>'),
  P1=svg('<circle cx="10" cy="10" r="10" fill="#1852aa"/><path d="M10 5.500v9M5.500 10h9" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'),OK1=svg('<circle cx="10" cy="10" r="10" fill="#0f8a4b"/><path d="m5.800 10.300 2.900 2.900 5.500-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
  M1=svg('<circle cx="10" cy="10" r="10" fill="#5a6880"/><path d="M5.500 10h9" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>');
var css='.glk{position:relative}.glk,.gld,.glp{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}'+
/* домик в углу: место, на которое нажимают; скидка и кружок «новое» сдвинуты левее */
'.glk:not(.plb)::after{content:"";position:absolute;top:0;right:0;width:32px;height:32px;background:'+I0+' no-repeat 7px 7px;background-size:18px 18px}.glk.glon:not(.plb)::after{background-image:'+I1+'}.plt.glk .pd,.plt.glk em[data-nw]{right:29px}'+
/* цвет: и у копии на главной, и у самой плашки в папке */
'.plt.glon,.dt.glon:not(.on),.mz .st.glon:not(.on),.glp,.glfly{background:var(--g0)!important}:is(.glon:not(.on),.glp,.glfly)>svg:first-child path:first-child{fill:var(--g1)}:is(.glon:not(.on),.glp,.glfly)>svg:first-child path:last-child{fill:var(--g2)}'+
'#gl{margin:2px 0 14px}#gl .glh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 2px 8px}#gl h2{margin:0}#gl .glb,#glbar .glb,.gltoast .glb{flex:none;padding:7px 13px;border-radius:11px;background:#e3edfb;color:var(--blue);font-weight:600;font-size:14px;line-height:1.3}#gl>p{margin:9px 2px 0;font-size:13px;line-height:1.4;color:var(--mut)}#gl .glp>span>small.glw{margin-top:2px}#gl .glp.no>b{font-weight:400;font-size:12.5px;letter-spacing:0;color:var(--mut);white-space:normal}'+
/* режим «дрожат» */
'@keyframes glj{0%{transform:rotate(-.9deg)}50%{transform:rotate(1deg)}100%{transform:rotate(-.9deg)}}.gled :is(.glk:not(.plb),.gld,.glp:not(.glgh)){animation:glj .27s linear infinite}.gled :is(.glk:not(.plb),.gld,.glp):nth-child(2n){animation-duration:.31s;animation-delay:-.13s}.gled :is(.glk:not(.plb),.gld,.glp):nth-child(3n){animation-duration:.29s;animation-delay:-.2s}'+
'.gled .glk:not(.plb)::after,.gled .gld::after{content:"";position:absolute;top:-3px;right:-3px;width:27px;height:27px;background:'+P1+' no-repeat center;background-size:22px 22px}.gled .glk.glon:not(.plb)::after,.gled .gld.glon::after{background-image:'+OK1+'}.gled .dt.gld i,.gled .plt.glk :is(.pd,em[data-nw]){visibility:hidden}.gled .dirs{padding-top:8px;margin-top:5px}'+
'.gled .glp::before{content:"";position:absolute;top:-5px;left:-5px;width:26px;height:26px;background:'+M1+' no-repeat center;background-size:21px 21px;z-index:1}.glp.glgh{opacity:.32}'+
'#glbar{position:fixed;z-index:60;top:0;left:0;right:0;padding:calc(env(safe-area-inset-top) + 9px) 16px 10px;background:var(--bg);box-shadow:0 3px 14px rgba(17,41,146,.13)}#glbar>div{display:flex;align-items:center;gap:11px;max-width:480px;margin:0 auto;min-height:54px;padding:7px 8px 7px 12px;border-radius:15px;background:#dce9fd;transition:background .15s}#glbar>div::before{content:"";flex:none;width:24px;height:24px;background:'+I1+' no-repeat center;background-size:24px 24px}#glbar span{flex:1;min-width:0;font-weight:650;font-size:14.5px;line-height:1.3}#glbar.ov>div{background:#c4ecd3}#glbar .glb{background:var(--blue);color:#fff}'+
'.glfly{position:fixed!important;z-index:70;margin:0!important;pointer-events:none;box-shadow:0 9px 24px rgba(17,41,146,.24)!important;animation:none!important}.glfly::before{display:none}.glfly.bk{transition:transform .2s,opacity .2s;opacity:0}'+
'.glov{position:fixed;z-index:80;inset:0;display:flex;align-items:flex-end;justify-content:center;padding:16px 16px calc(env(safe-area-inset-bottom) + 18px);background:rgba(21,36,60,.36)}.glov>div{width:100%;max-width:448px;padding:17px 17px 16px;border-radius:19px;background:#fff}.glov b{display:block;font-weight:750;font-size:18px;line-height:1.3}.glov p{margin-top:5px;font-size:14.5px;line-height:1.4;color:var(--mut)}.glov div div{display:flex;gap:9px;margin-top:15px}.glov button{flex:1;min-height:46px;padding:8px 14px;border-radius:13px;background:#e3edfb;color:var(--blue);font-weight:650;font-size:16px;line-height:1.2}.glov button.y{background:var(--blue);color:#fff}'+
'.gltoast{position:fixed;z-index:65;left:16px;right:16px;bottom:calc(env(safe-area-inset-bottom) + 14px);display:flex;align-items:center;gap:11px;max-width:448px;margin:0 auto;padding:10px 10px 10px 15px;border-radius:15px;background:#15243c;color:#fff;font-weight:600;font-size:14.5px;line-height:1.35}.gltoast span{flex:1;min-width:0}.gltoast .glb{background:#fff}'+
'@media(prefers-reduced-motion:reduce){.gled :is(.glk,.gld,.glp){animation:none!important}.glfly.bk{transition:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var qs=function(s,r){return(r||document).querySelector(s)},all=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))},enc=encodeURIComponent,dec=function(x){try{return decodeURIComponent(x)}catch(e){return x}};
var on=function(){return ART||SRV},seg=function(k){return k.split('/').slice(1).map(dec)};
var bn=function(b){var e=qs('#t-'+b+'>span');return e?e.textContent:RN[b]||''};
var quo=function(n){return'«'+n+'»'};

/* ---- чья это плашка: ключ не зависит от цифр. t/ большая папка, fd/ папка страницы, lk/ путь внутри «Ликвида» и «Неликвида», pv/ «Поставщики», mz/ «Доля прибыли», остальное data-gl ---- */
function keyOf(e){var d=e.dataset,b,p,o;if(d.gl)return d.gl;if(e.classList.contains('plb'))return'';
  if(e.classList.contains('dt'))return't/'+e.id.slice(2);if(e.classList.contains('fh'))return'fd/'+e.parentNode.id;
  if(b=e.closest('.pv'))return'in'in d&&window.PVSV&&PVSV.pin?'pv/'+b.dataset.k:'';
  if(b=e.closest('.lkb')){p=window.LKSV&&LKSV.pin;o=p&&p.on()&&p.own(d);return o?'lk/'+[b.dataset.k].concat(p.at(b.dataset.k),o).map(enc).join('/'):''}
  if(e.closest('#d-mz')&&(d.g||d.f)){p=window.MZSV&&MZSV.pin;return p&&p.on()?'mz/'+(d.g?['g='+d.g]:p.at().slice(0,1).concat('f='+d.f)).map(enc).join('/'):''}
  return''}
function big(k,e){var a=seg(k);return k.indexOf('t/')===0||k.indexOf('pv/')===0||k.indexOf('lk/')===0?a[0]:k.indexOf('fd/')===0?DIR[a[0]]||'':k.indexOf('mz/')===0?'mz':e&&e.closest('.dr')?e.closest('.dr').id.slice(2):k.split('/')[0]}
function nameOf(e){var s=qs('span',e),c=s?s.cloneNode(true):null;if(!c)return'';all('.nl,small,em',c).forEach(function(x){x.remove()});return c.textContent.replace(/\u00ad/g,'').trim()}
function rec(k,e){var o=e?null:get({k:k}),b=big(k,e);return{k:k,n:(e?nameOf(e):o&&o.n)||'',b:b}}
var TL='#pg .plt,#pg .dt,#d-mz .st[data-g],#d-mz .st[data-f],#pg [data-gl]';

/* ---- что на плашке сейчас: {h: разметка, w: откуда} или слово, почему цифры нет ---- */
function get(r){var k=r.k,a=seg(k),e,o;
  if(k.indexOf('t/')===0){e=$('t-'+a[0]);if(!e)return'none';var v=qs('b',e),i=qs('i',e);return{n:nameOf(e),h:qs('svg',e).outerHTML+'<span>'+PLIT.nm(nameOf(e))+'</span><b'+(v&&/\bo\b/.test(v.className)?' class="o"':'')+'>'+(v?v.innerHTML:'')+'</b>'+(i?'<em data-nw="'+esc(i.textContent)+'">новое: '+esc(i.textContent)+'</em>':''),w:''}}
  if(k.indexOf('fd/')===0){e=$(a[0]);e=e&&e.classList.contains('fd')&&e.firstElementChild;return e?{n:nameOf(e),h:e.innerHTML,w:bn(DIR[a[0]]),c:e.classList.contains('lz')?' lz':''}:'none'}
  if(k.indexOf('lk/')===0)o=window.LKSV&&LKSV.pin?LKSV.pin.get(a[0],a.slice(1)):'err';
  else if(k.indexOf('pv/')===0){if(window.PVSV&&PVSV.pin){if(Date.now()-NT>60000){NT=Date.now();PVSV.pin.need()}o=PVSV.pin.get(a[0])}else o='err';if(o.n)o.w=bn(a[0])}
  else if(k.indexOf('mz/')===0){o=!ART?'none':window.MZSV&&MZSV.pin?MZSV.pin.get(a):'err';if(o.n&&!o.w)o.w=bn('mz')}
  else{e=all('#pg [data-gl]').filter(function(x){return x.dataset.gl===k})[0];return e?{n:nameOf(e),h:e.innerHTML,w:bn(big(k,e))}:'none'}
  if(typeof o==='string')return o;var t=document.createElement('div');t.innerHTML=PLIT.tile(o);return{n:o.n,h:t.firstChild.innerHTML,w:o.w||''}}
var WHY={wait:'смотрю…',err:'не собралось',none:'сейчас пусто'};
/* раздела нет вовсе (его убрали или этому входу он не положен): Ксении не показываем ничего, Артёму говорим, что пусто, и оставляем: убирает только он сам */
function html(r){var o=get(r),c=COL[r.b]||COL[''],s=typeof o==='string',n=s?r.n:o.n,w=s?r.b&&r.k.indexOf('t/')?bn(r.b):'':o.w;if(s&&o==='none'&&!ART)return'';
  var t=document.createElement('div');t.innerHTML='<button class="plt glp'+(s?' no':o.c||'')+'" type="button" style="--g0:'+c[0]+';--g1:'+c[1]+';--g2:'+c[2]+'" data-pin="'+esc(r.k)+'">'+(s?PLIT.ico+'<span>'+PLIT.nm(n||'Плашка')+'</span><b>'+WHY[o]+'</b>':o.h)+'</button>';
  if(w){var p=qs('span',t),m=document.createElement('small'),l=qs('.nl',p);m.className='glw';m.textContent=w;l?p.insertBefore(m,l):p.appendChild(m)}
  all('[id]',t).forEach(function(x){x.removeAttribute('id')});all('[data-n]',t).forEach(function(x){x.removeAttribute('data-n')});return t.innerHTML}

/* ---- набор: свой или, пока не трогал, стартовый ---- */
function list(){return S.L||DEF.map(function(k){return rec(k)}).filter(function(r){return r.n}).slice(0,6)}
var has1=function(k){return list().some(function(r){return r.k===k})};
function keep(){LS.s(LK,JSON.stringify(S))}
function put1(L){S.L=L.map(function(r){return{k:r.k,n:r.n,b:r.b}});S.d=1;keep();sync();push()}
function push(){if(PU||!SRV||!CODE||!S.d||!S.L)return;PU=1;var L=S.L;api('svpl',{body:{L:L},ms:20000}).then(function(r){PU=0;
  if(r&&r.ok){S.n=r.n;if(S.L===L){S.d=0;keep()}else push()}else if(r&&r.http===404){SRV=false;sync()}else if(r&&r.http===400){S.d=0;keep()}},function(){PU=0})}   /* нет связи: d остаётся, уйдёт со следующим ответом сервера, раз в минуту */
function take(g){if(!g||typeof g.n!=='number'){SRV=false;return}SRV=true;
  if(S.d||S.L&&!g.L)  /* в телефоне новее: не дошло при обрыве или сервер раньше не умел */{S.d=1;return push()}
  if(g.n<S.n)return;   /* ответ вышел раньше нашей записи */
  S.n=g.n;S.L=Array.isArray(g.L)?g.L:null;keep()}
function add(k,e){if(has1(k))return;var L=list();if(L.length>=MAX)return toast('На главной уже '+MAX+' плашек. Сначала убери лишние.');var r=rec(k,e);put1(L.concat(r));
  toast(quo(r.n)+' теперь на главной',OPD?'Посмотреть':'',function(){edit(false);home(0)})}
function del(k){var L=list(),r=L.filter(function(x){return x.k===k})[0];if(!r)return;put1(L.filter(function(x){return x.k!==k}));toast(quo(r.n)+' убрана с главной','Вернуть',function(){put1(L)})}

/* ---- рисуем: место сразу под рядом больших папок, видно, пока ни одна не открыта ---- */
function put(){var d=$('dirs'),g=$('gl');if(!d||!on()){if(g)g.remove();return null}
  if(!g){g=document.createElement('section');g.id='gl';g.innerHTML='<div class="glh"><h2>Мои плашки</h2><button class="glb" type="button" data-gled>Изменить</button></div><div class="pls"></div><p></p>'}
  if(d.nextElementSibling!==g)d.parentNode.insertBefore(g,d.nextSibling);g.hidden=!!OPD;return g}
var TX=function(e,t){if(e.textContent!==t)e.textContent=t};
function paint(g){if(DR&&DR.home)return;var L=list(),box=qs('.pls',g),old={},n=0;all('.glp',box).forEach(function(e){old[e.dataset.pin]=e});
  L.forEach(function(r){var h=html(r),e=old[r.k];if(!h)return;if(!e||e._h!==h){var t=document.createElement('div');t.innerHTML=h;t=t.firstChild;t._h=h;if(e)e.replaceWith(t);e=t}delete old[r.k];if(box.children[n]!==e)box.insertBefore(e,box.children[n]||null);n++});
  Object.keys(old).forEach(function(k){old[k].remove()});qs('[data-gled]',g).hidden=!n||ED;
  TX(g.lastElementChild,!n?'Здесь пусто. Открой любую папку и нажми на домик в углу плашки, она встанет сюда.':S.L?'':'Это для начала, набор твой. Чтобы добавить плашку, открой любую папку и нажми на домик в её углу.');g.lastElementChild.hidden=!!(n&&S.L)}
/* домик, цвет и «можно тащить» на плашках в папках */
function mark(){var ok=on(),P={};if(ok)list().forEach(function(r){P[r.k]=1});all(TL).forEach(function(e){if(e.closest('#gl'))return;var k=ok?keyOf(e):'',big_=e.classList.contains('dt'),p=!!(k&&P[k]),c=p&&(COL[big(k,e)]||COL['']);
  e.classList.toggle('glk',!!k&&!big_);e.classList.toggle('gld',!!k&&big_);if(e.classList.contains('glon')!==p){e.classList.toggle('glon',p);['--g0','--g1','--g2'].forEach(function(v,i){p?e.style.setProperty(v,c[i]):e.style.removeProperty(v)})}else if(p&&!e.style.getPropertyValue('--g0'))['--g0','--g1','--g2'].forEach(function(v,i){e.style.setProperty(v,c[i])})})}
var busy=0;
function sync(){if(busy)return;busy=1;try{if(D&&D!==SEEN){SEEN=D;take(D.svpl)}if(FROM&&OPD!==FROM.b)FROM=null;var g=put();if(g&&!g.hidden)paint(g);mark();backs();barT()}catch(e){window.GLSV.er=String(e&&e.stack||e)}finally{busy=0}}

/* ---- с главной внутрь и обратно ---- */
function go(r){var a=seg(r.k),b=r.b,y=window.scrollY,p;if(!$('t-'+b))return toast('Раздела '+quo(r.n)+' сейчас нет');
  papka('');PLIT.shut(b);
  if(r.k.indexOf('fd/')===0){if(!$(a[0]))return toast('Раздела '+quo(r.n)+' сейчас нет');papka(a[0])}
  else{if(r.k.indexOf('lk/')===0){if(window.LKSV&&LKSV.pin)LKSV.pin.go(a[0],a.slice(1))}else if(r.k.indexOf('pv/')===0){if(window.PVSV&&PVSV.pin)PVSV.pin.go(a[0])}else if(r.k.indexOf('mz/')===0){if(window.MZSV&&MZSV.pin)MZSV.pin.go(a)}
    if(OPD!==b)dir(b);if(r.k.indexOf('t/')&&!/^(lk|pv|mz)\//.test(r.k)){p=all('#d-'+b+' [data-gl]').filter(function(x){return x.dataset.gl===r.k})[0];if(p)p.click()}}
  FROM={k:r.k,b:b,y:y,a:a};sync();window.scrollTo(0,0);p=qs('#d-'+b+' :is(.plb,.bk)')||$('d-'+b);if(p)PLIT.at(p,1)}
function home(y){var b=OPD;FROM=null;papka('');if(b){PLIT.shut(b);if(b==='mz'&&window.MZSV&&MZSV.pin)MZSV.pin.go([])}if(OPD)dir('');sync();window.scrollTo(0,y||0)}
/* шапка, с которой «Назад» ведёт на главную: открытое с главной и всё, что не глубже */
function isBack(e){if(!FROM)return false;if(e.matches('[data-glbk]'))return true;var k=FROM.k,d=e.closest('.dr');if(!d||d.id!=='d-'+FROM.b||k.indexOf('t/')===0)return false;
  if(e.closest('.lkb'))return k.indexOf('lk/')===0&&!LKSV.pin.busy()&&LKSV.pin.at(FROM.b).length<=FROM.a.length-1;return true}
function backs(){var g=FROM&&FROM.k.indexOf('t/')===0&&$('d-'+FROM.b),o=qs('[data-glbk]');if(o&&(!g||!g.contains(o)))o.remove();
  if(g&&!qs('[data-glbk]',g)){var t=document.createElement('div');t.innerHTML=PLIT.bar({p:'Главная',n:bn(FROM.b),a:'data-glbk="1"'});g.insertBefore(t.firstChild,g.firstChild)}
  if(g){o=qs('[data-glbk]',g);var in_=!!qs('.plb:not([data-glbk]),.mz .bk',g);if(o.hidden!==in_)o.hidden=in_}
  all('#pg .plb:not([data-glbk])>span[data-p],#pg .mz .bk>span>small').forEach(function(s){var h=isBack(s.closest('button')),a=s.tagName==='SPAN',v=a?s.dataset.p:s.textContent;if(h&&s._p==null){s._p=v;a?s.dataset.p='Главная':s.textContent='Главная'}else if(!h&&s._p!=null){a?s.dataset.p=s._p:s.textContent=s._p;s._p=null}});
  all('#pg .fh.plt>span[data-p]').forEach(function(s){if(s._p!=null){s.dataset.p=s._p;s._p=null}})}

/* ---- вопрос, ответ внизу, полоса сверху ---- */
var OV='';
function shutq(){var o=qs('.glov');if(!o)return;o.remove();document.body.style.overflow=OV}
function ask(k,e){var h=has1(k),n=nameOf(e),b=bn(big(k,e)),o=document.createElement('div');shutq();o.className='glov';
  o.innerHTML='<div role="dialog" aria-modal="true" aria-label="'+(h?'Убрать с главной?':'Переместить на главную?')+'"><b>'+(h?'Убрать с главной?':'Переместить на главную?')+'</b><p>'+esc(quo(n))+(h?' останется в своей папке.':' встанет на главную, а в папке '+esc(quo(b))+' тоже останется.')+'</p><div><button type="button">'+(h?'Оставить':'Нет')+'</button><button class="y" type="button">'+(h?'Убрать':'Да')+'</button></div></div>';
  OV=document.body.style.overflow;document.body.appendChild(o);document.body.style.overflow='hidden';
  o.addEventListener('click',function(x){var b=x.target.closest('button');if(!b&&x.target!==o)return;shutq();if(b&&b.className==='y')h?del(k):add(k,e)});qs('.y',o).focus({preventScroll:true})}
function toast(t,b,f){var o=qs('.gltoast');if(o)o.remove();clearTimeout(BT);o=document.createElement('div');o.className='gltoast';o.setAttribute('role','status');o.innerHTML='<span>'+esc(t)+'</span>'+(b?'<button class="glb" type="button">'+b+'</button>':'');document.body.appendChild(o);if(b)qs('button',o).onclick=function(){o.remove();f()};BT=setTimeout(function(){o.remove()},b?6000:3500)}
function edit(x){ED=x;document.documentElement.classList.toggle('gled',x);var o=$('glbar');if(!x){if(o)o.remove()}else if(!o){o=document.createElement('div');o.id='glbar';o.innerHTML='<div><span role="status"></span><button class="glb" type="button">Готово</button></div>';document.body.appendChild(o);qs('button',o).onclick=function(){edit(false)}}sync()}
function barT(){var s=qs('#glbar span');if(s)TX(s,DR&&!DR.home?DR.ov?'Отпускай, встанет на главную':'Тащи сюда, на главную':!OPD?DR?'Поставь, куда нужно':'Тащи плашку, чтобы переставить. Минус убирает':'Тащи плашку сюда или просто нажми на неё')}

/* ---- палец. Удержал и не сдвинул: дрожат, плашка под пальцем. Сдвинул раньше: это прокрутка, не мешаем ---- */
var tileAt=function(t){var e=t&&t.closest&&t.closest('.glp,.glk,.gld');return e&&!e.classList.contains('plb')?e:null};
function lift(){var h=H;H=null;if(!h||!h.e.isConnected)return;var o=qs('.gltoast');if(o)o.remove();if(!ED)edit(true);if(!h.e.isConnected)return;var e=h.e,r=e.getBoundingClientRect(),c=e.cloneNode(true),hm_=e.classList.contains('glp'),k=hm_?e.dataset.pin:keyOf(e),q=COL[big(k,e)]||COL[''];
  if(hm_)q=COL[(list().filter(function(x){return x.k===k})[0]||{}).b]||COL[''];
  DR={k:k,e:e,c:c,home:hm_,x:h.x,y:h.y,l:r.left,t:r.top,ov:false,of:document.body.style.overflow,mv:0};try{PS=null}catch(x){}document.body.style.overflow='hidden';
  c.removeAttribute('id');c.classList.remove('glk','gld','glon','on');c.classList.add('glfly');['--g0','--g1','--g2'].forEach(function(v,i){c.style.setProperty(v,q[i])});c.style.cssText+=';left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;transform:scale(1.06)';document.body.appendChild(c);
  if(hm_)e.classList.add('glgh');barT();if(navigator.vibrate)try{navigator.vibrate(12)}catch(x){}}
function move(x,y){var d=DR;if(!d)return;d.cx=x;d.cy=y;if(Math.abs(x-d.x)+Math.abs(y-d.y)>6)d.mv=1;d.c.style.transform='translate('+(x-d.x)+'px,'+(y-d.y)+'px) scale(1.06)';
  if(!d.home){var b=$('glbar'),o=!!b&&y<b.getBoundingClientRect().bottom+14;if(o!==d.ov){d.ov=o;b.classList.toggle('ov',o);barT()}return}
  slot();edge()}
/* на главной: встаёт на место плашки, на которую наехал */
function slot(){var d=DR,B=all('#gl .glp'),i=B.indexOf(d.e),j=-1;B.forEach(function(e,n){var r=e.getBoundingClientRect();if(e!==d.e&&d.cx>r.left+8&&d.cx<r.right-8&&d.cy>r.top+8&&d.cy<r.bottom-8)j=n});if(j<0||i<0)return;
  var F=B.map(function(e){return e.getBoundingClientRect()});B[j].parentNode.insertBefore(d.e,j>i?B[j].nextSibling:B[j]);d.mvd=1;
  if(!window.matchMedia||!matchMedia('(prefers-reduced-motion:reduce)').matches)B.forEach(function(e,n){if(e===d.e||!e.animate)return;var r=e.getBoundingClientRect(),x=F[n].left-r.left,y=F[n].top-r.top;if(x||y)e.animate([{transform:'translate('+x+'px,'+y+'px)'},{transform:'none'}],{duration:170,easing:'ease-out'})})}
var ER=0;
function edge(){if(ER)return;var f=function(){ER=0;if(!DR||!DR.home)return;var v=DR.cy<110?-7:DR.cy>window.innerHeight-70?7:0;if(!v)return;var s=window.scrollY;window.scrollBy(0,v);if(window.scrollY!==s){slot();ER=requestAnimationFrame(f)}};ER=requestAnimationFrame(f)}
function drop(ok){var d=DR;if(!d)return;DR=null;SUP=Date.now()+450;document.body.style.overflow=d.of;var b=$('glbar');if(b)b.classList.remove('ov');d.e.classList.remove('glgh');
  if(d.home){if(ok&&d.mvd){var L=list(),K=all('#gl .glp').map(function(e){return e.dataset.pin}),hid=L.filter(function(r){return K.indexOf(r.k)<0});put1(K.map(function(k){return L.filter(function(r){return r.k===k})[0]}).filter(Boolean).concat(hid))}d.c.remove();return sync()}
  if(ok&&d.ov){d.c.remove();has1(d.k)?toast(quo(nameOf(d.c))+' уже на главной'):add(d.k,d.e.isConnected?d.e:d.c)}else{d.c.classList.add('bk');d.c.style.transform='none';setTimeout(function(){d.c.remove()},210)}sync()}
function down(t,x,y,ms){clearTimeout(H&&H.t);H=null;if(!on()||DR||qs('.glov'))return;var e=tileAt(t);if(!e)return;var h=H={e:e,x:x,y:y,d:performance.now()+ms};
  h.t=setTimeout(function f(){var n=performance.now();if(n-h.d>50){h.d=n+90;h.t=setTimeout(f,90);return}lift()},ms)}   /* страница подвисла: палец, может, уже убрали, просто мы ещё не знаем */
var stop=function(e){if(e.cancelable)e.preventDefault();e.stopImmediatePropagation()};
document.addEventListener('touchstart',function(e){if(e.touches.length>1){if(H){clearTimeout(H.t);H=null}if(DR)drop(false);return}var t=e.touches[0];down(e.target,t.clientX,t.clientY,ED?170:420)},{capture:true,passive:true});
document.addEventListener('touchmove',function(e){var t=e.touches[0];if(DR){stop(e);return move(t.clientX,t.clientY)}if(H&&(Math.abs(t.clientX-H.x)>8||Math.abs(t.clientY-H.y)>8)){clearTimeout(H.t);H=null}},{capture:true,passive:false});
document.addEventListener('touchend',function(e){if(H){clearTimeout(H.t);H=null}if(DR){stop(e);drop(true)}},{capture:true,passive:false});
document.addEventListener('touchcancel',function(){if(H){clearTimeout(H.t);H=null}if(DR)drop(false)},true);
document.addEventListener('contextmenu',function(e){if(on()&&tileAt(e.target)&&(H||DR||ED||Date.now()<SUP))e.preventDefault()},true);
/* мышь на компьютере */
var MD=0;document.addEventListener('mousedown',function(e){if(e.button||Date.now()<SUP)return;MD=1;down(e.target,e.clientX,e.clientY,ED?170:420)},true);
document.addEventListener('mousemove',function(e){if(DR&&MD){e.preventDefault();return move(e.clientX,e.clientY)}if(H&&MD&&(Math.abs(e.clientX-H.x)>5||Math.abs(e.clientY-H.y)>5)){clearTimeout(H.t);H=null}},true);
document.addEventListener('mouseup',function(e){MD=0;if(H){clearTimeout(H.t);H=null}if(DR){e.preventDefault();drop(true)}},true);
document.addEventListener('dragstart',function(e){if(on()&&tileAt(e.target))e.preventDefault()},true);
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;if(qs('.glov'))shutq();else if(ED)edit(false)});
/* нажатия: раньше обработчиков самих папок */
document.addEventListener('click',function(e){var t=e.target,b,r,k;if(!t.closest)return;if(DR||Date.now()<SUP){if(tileAt(t)||t.closest('#pg'))stop(e);return}if(!on()||!t.closest('#pg'))return;
  if(t.closest('[data-gled]')){stop(e);return edit(!ED)}
  b=t.closest('.plb,.mz .bk');if(b&&isBack(b)){stop(e);return home(FROM.y)}
  b=tileAt(t);if(!b){return}
  r=b.getBoundingClientRect();
  if(b.classList.contains('glp')){stop(e);k=b.dataset.pin;if(ED){if(e.detail&&(e.clientX>r.left+38||e.clientY>r.top+38))return;return del(k)}var z=list().filter(function(x){return x.k===k})[0];return z&&go(z)}
  k=keyOf(b);if(!k)return;if(ED){stop(e);return has1(k)?del(k):add(k,b)}
  if(b.classList.contains('dt')){FROM=null;return}
  if(e.detail&&e.clientX>r.right-36&&e.clientY<r.top+34){stop(e);ask(k,b)}},true);

/* ---- встроиться ---- */
var draw0=draw,dir0=dir,papka0=papka,api0=api;
api=function(q,o){var p=api0(q,o);if(q==='get')p=p.then(function(r){if(r&&r.ok){SEEN=r;take(r.svpl)}return r});return p};
draw=function(){draw0.apply(this,arguments);sync()};
dir=function(id){dir0(id);sync()};
papka=function(id){papka0(id);sync()};
window.GLSV={v:2,sync:sync,list:list,go:function(k){var r=list().filter(function(x){return x.k===k})[0]||rec(k);go(r)}};
new MutationObserver(function(){sync()}).observe($('pg'),{childList:true,subtree:true});
window.addEventListener('online',function(){push()});
sync();
})();
