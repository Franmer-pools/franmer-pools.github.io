/* «Спросить 1С» внутри «Сводки» (24.12). Тот же помощник, что в кабинете: тот же Google-скрипт, код владельца, счётчик вопросов и цена.
   Вопрос целиком ведёт Google (a:'run'), ответ хранится там 6 часов под номером: закрыл приложение — ответ не потерялся.
   Голос: запись на телефоне → Google (kind 'stt') → текст → вопрос. На айфоне со значка разрешение на микрофон спрашивается заново
   при каждом запуске (WebKit 327237), поэтому, пока окно открыто, микрофон держим, но между записями он выключен. Адрес страницы не меняем: смена # сбрасывает разрешение.
   25.12, Артём: «Я спросил, что происходит по ликвиду, и она затормозила и ничего не отвечает мне». Теперь: вопрос о том, что уже есть в «Сводке»,
   отвечает наш сервер сразу (O.ans), без модели; остальные ищутся одновременно, до трёх; видно, что читается; вопрос можно отменить; есть предел. */
(function(){'use strict';
if(window.SP1C)return;
var GAS='https://script.google.com/macros/s/AKfycbwkwFJGMzx2fakoDG8mlBKtMT6h0z2dU0w5IsoudFFoMh-F-V0a2IB55ne48pYEebbtZQ/exec';
var SFX=(window.SVK||{}).s||'',SK='franmer-1c'+SFX,PK='franmer-1c-q'+SFX,O={code:function(){return''}},ST=null,STP=null,MSG=[],SHOW=[],NQ=[],RUN={},opened=false,L=null,READY='',ASKED={};
var MAXP=3,SLOW=20,LIM=150,GIVE=480;   // сколько вопросов искать сразу; с какой секунды объяснять ожидание; когда предложить «Повторить»; когда сдаться
var $=function(i){return document.getElementById(i)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var mmss=function(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
var nap=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
try{var o0=JSON.parse(sessionStorage.getItem(SK)||'null');if(o0){MSG=o0.m||[];SHOW=o0.s||[]}}catch(e){}
var cnt=function(){return Object.keys(RUN).length};
while(MSG.length&&MSG[MSG.length-1].role==='user')MSG.pop();   // незаконченный вопрос прежней версии: в разговоре храним только пары
function keep(){while(MSG.length>60||(MSG.length>1&&JSON.stringify(MSG).length>700000))MSG.shift();while(MSG.length&&MSG[0].role!=='user')MSG.shift();
  try{sessionStorage.setItem(SK,JSON.stringify({m:MSG,s:SHOW}))}catch(e){}}
function pall(){try{var q=JSON.parse(localStorage.getItem(PK)||'null');return(Array.isArray(q)?q:q&&q.id?[q]:[]).filter(function(x){return x&&x.id&&Date.now()-x.at<21600000})}catch(e){return[]}}
function pput(L){try{L.length?localStorage.setItem(PK,JSON.stringify(L)):localStorage.removeItem(PK)}catch(e){}}
function padd(Q){pput(pall().filter(function(x){return x.id!==Q.id}).concat([{id:Q.id,t:Q.t,at:Q.at}]).slice(-6))}
function pdel(id){pput(pall().filter(function(x){return x.id!==id}))}

function post(b,ms){if(O.via)return O.via(b);   // /gendir: кода у страницы нет, вопрос несёт наш сервер
  var c=new AbortController(),t=setTimeout(function(){c.abort()},ms||30000);
  return fetch(GAS,{method:'POST',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({k:O.code()||''},b))})
    .then(function(r){return r.json()}).catch(function(){return{ok:false,net:1,message:c.signal.aborted?'Google не ответил вовремя. Попробуй ещё раз.':'Нет связи. Проверь интернет и попробуй ещё раз.'}}).finally(function(){clearTimeout(t)})}
var ai=function(b,ms){return post(Object.assign({kind:'ai'},b),ms)};
function state(){if(STP)return STP;STP=ai({a:'state'}).then(function(s){STP=null;if(s&&s.ok)ST=s;count();return s});return STP}

/* --- вид ответа: жирное, заголовки, списки, таблицы --- */
function inl(t){return t.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0').replace(/(\d) (?=[₽$%])/g,'$1\u00a0').replace(/\\\*/g,'\u2217').replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/`([^`\n]+)`/g,'$1').replace(/\u2217/g,'*')}
function fmt(t){var o=[],tb=null,ul=null,A=esc(t).split('\n');
  function ft(){if(tb){o.push('<div class="tw"><table>'+tb.map(function(r,i){return'<tr>'+r.map(function(c){return i?'<td>'+inl(c)+'</td>':'<th>'+inl(c)+'</th>'}).join('')+'</tr>'}).join('')+'</table></div>');tb=null}}
  function fu(){if(ul){o.push('<ul>'+ul.map(function(x){return'<li>'+inl(x)+'</li>'}).join('')+'</ul>');ul=null}}
  A.forEach(function(l){var x=l.trim(),m;
    if(/^\|.*\|$/.test(x)){fu();if(/^\|[\s:|-]+\|$/.test(x))return;(tb=tb||[]).push(x.slice(1,-1).split('|').map(function(c){return c.trim()}));return}
    ft();if(m=/^[-•*] +(.+)$/.exec(x)){(ul=ul||[]).push(m[1]);return}
    fu();if(!x||/^-{3,}$/.test(x))return;
    if(m=/^#{1,4} +(.+)$/.exec(x))return o.push('<h4>'+inl(m[1])+'</h4>');
    if(m=/^&gt; ?(.*)$/.exec(x))return o.push('<p class="qt">'+inl(m[1])+'</p>');
    if(/^Данные на [^.]+\./.test(x))return o.push('<p class="hv">'+inl(x)+'</p>');
    o.push('<p>'+inl(x)+'</p>')});
  ft();fu();return o.join('')}

var MIC='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>';
var CSS='.spe{display:flex;align-items:center;gap:12px;margin-top:9px;padding:10px 10px 10px 15px;background:#fff;border-radius:16px;box-shadow:var(--sh)}.spe .t{flex:1;min-width:0;text-align:left;padding:2px 0}.spe .t b{display:block;font-weight:650;font-size:16px;line-height:1.3}.spe .t span{display:block;color:var(--mut);font-size:13px;line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'.spm{flex:none;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:#e3edfb;color:var(--blue)}'+
'#sp{position:fixed;left:0;right:0;top:0;height:100%;z-index:50;background:var(--bg);display:flex;flex-direction:column;font-size:16px;line-height:1.42}'+
'#sp .hd{display:flex;align-items:center;gap:6px;max-width:480px;width:100%;margin:0 auto;padding:calc(env(safe-area-inset-top) + 12px) 8px 8px 18px}#sp .hd div{flex:1;min-width:0}#sp .hd h2{margin:0;font-size:19px;font-weight:750}#sp .hd span{color:var(--mut);font-size:13px}#sp .hd button{flex:none;padding:9px 11px;border-radius:11px;background:#e3edfb;color:var(--blue);font-weight:600;font-size:14px}'+
'#sp .bd{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}#sp .in{max-width:480px;margin:0 auto;padding:4px 16px 14px;display:flex;flex-direction:column;gap:10px}'+
'#sp .q{align-self:flex-end;max-width:88%;background:#dbe8fb;border-radius:16px 16px 5px 16px;padding:9px 13px;font-weight:500;overflow-wrap:anywhere;white-space:pre-wrap}#sp .a{background:#fff;border-radius:16px;box-shadow:var(--sh);padding:12px 15px;overflow-wrap:anywhere}'+
'#sp .a p+p,#sp .a ul+p,#sp .a .tw+p{margin-top:8px}#sp .a h4{font-size:16px;font-weight:750;line-height:1.3;margin:14px 0 5px}#sp .a h4:first-child{margin-top:0}#sp .a b{font-weight:700}#sp .a ul{margin:5px 0;padding-left:19px}#sp .a li+li{margin-top:3px}#sp .a .hv{color:var(--mut);font-size:13px;margin:2px 0 8px}#sp .a .qt{background:#f2f6fc;border-radius:10px;padding:7px 11px}'+
'#sp .tw{overflow-x:auto;margin:6px -15px;padding:0 15px;-webkit-overflow-scrolling:touch}#sp table{border-collapse:collapse;font-size:14px;line-height:1.35}#sp th{font-weight:400;color:var(--mut);font-size:13px;text-align:left;padding:4px 14px 5px 0;vertical-align:bottom}#sp td{padding:7px 14px 7px 0;vertical-align:top;box-shadow:0 -1px 0 #edf1f8}#sp td:first-child{min-width:118px}#sp td:not(:first-child){white-space:nowrap}'+
'#sp .w{color:var(--mut);font-size:15px;padding:2px 2px}#sp .w b{display:block;color:var(--ink);font-weight:650;font-size:16px}#sp .er{background:#fff6e6;border-radius:16px;padding:11px 15px;font-size:15px}#sp .er b{display:block;font-weight:650;font-size:16px}#sp .lk{display:inline-block;background:#e3edfb;color:var(--blue);border-radius:11px;font-weight:600;font-size:14px;line-height:1.3;padding:9px 14px;margin:9px 8px 0 0}#sp .er .lk,#sp .sy .lk{background:#fff}#sp .wt{background:#fff;border-radius:16px;box-shadow:var(--sh);padding:12px 15px;color:var(--mut);font-size:14px}#sp .wt b{color:var(--ink);font-weight:650;font-size:16px;display:flex;gap:9px;align-items:center;font-variant-numeric:tabular-nums}#sp .wt b svg{flex:none}#sp .wt .hh{transform-origin:12px 12px;animation:spr 12s linear infinite}#sp .wt .mh{transform-origin:12px 12px;animation:spr 1s linear infinite}@keyframes spr{to{transform:rotate(360deg)}}#sp .wt p{margin-top:3px}#sp .wt.bad{background:#fff6e6}'+
'#sp .ex{display:flex;flex-direction:column;align-items:flex-start;gap:8px;margin-top:6px}#sp .ex button{background:#fff;border-radius:13px;box-shadow:var(--sh);padding:9px 14px;font-size:15px;text-align:left}'+
'#sp .ft{max-width:480px;width:100%;margin:0 auto;padding:6px 12px calc(env(safe-area-inset-bottom) + 10px)}#sp .bx{background:#fff;border-radius:18px;box-shadow:var(--sh);padding:8px 8px 8px 15px;display:flex;align-items:flex-end;gap:7px}'+
'#sp textarea{flex:1;min-width:0;height:44px;max-height:150px;resize:none;border:0;outline:0;background:none;color:var(--ink);font:400 16px/22px Onest,-apple-system,Arial,sans-serif;padding:11px 0}#sp textarea::placeholder{color:#6a778d}'+
'#sp .gx{flex:none;height:44px;padding:0 16px;border-radius:14px;background:var(--blue);color:#fff;font-weight:650;font-size:15px}#sp .gx:disabled{opacity:.45}#sp .no{flex:none;height:44px;padding:0 14px;border-radius:14px;background:#eef3fb;color:var(--ink);font-weight:600;font-size:15px}'+
'#sp .rc{display:block;padding:12px 14px}#sp .rl{display:flex;align-items:center;gap:9px;font-weight:650;font-size:16px}#sp .rl i{width:11px;height:11px;border-radius:50%;background:#d8372b;animation:spd 1.2s ease-in-out infinite}#sp .rl u{text-decoration:none;margin-left:auto;font-size:19px;font-weight:750}@keyframes spd{50%{opacity:.25}}'+
'#sp .bars{display:flex;align-items:center;gap:3px;height:30px;margin:7px 0 9px;overflow:hidden}#sp .bars b{flex:1;height:4px;border-radius:2px;background:#8fb2e6}#sp .rb{display:flex;gap:8px}#sp .rb .gx{flex:1}#sp .rh{color:var(--mut);font-size:14px;margin:4px 0 10px}'+
'#sp .cn{color:var(--mut);font-size:13px;margin:7px 4px 0;text-align:center}#sp .cn b{color:var(--ink);font-weight:650}#sp .sy{background:#fff6e6;border-radius:14px;padding:10px 14px;margin-bottom:8px;font-size:14px;line-height:1.4}#sp .sy b{display:block;font-weight:650;font-size:15px}#sp .sy ol{padding-left:19px;margin-top:3px}'+
'@media(prefers-reduced-motion:reduce){#sp .rl i,#sp .wt .hh,#sp .wt .mh{animation:none}}';

/* --- карточка на странице сводки --- */
function mount(el,o){if(!el)return;Object.assign(O,o||{});if(!$('spcss')){var s=document.createElement('style');s.id='spcss';s.textContent=CSS;document.head.appendChild(s)}
  var P=pall(),p=P[0];el.className='spe';el.innerHTML='<button class="t" type="button"><b>Спросить 1С</b><span>'+(READY?'Ответ готов: '+esc(READY):p?(P.length>1?'Ищу ответы, вопросов '+P.length+': ':'Ищу ответ: ')+esc(p.t):'Клиенты, деньги, остатки, звонки')+'</span></button><button class="spm" type="button" aria-label="Спросить голосом">'+MIC+'</button>';
  el.firstChild.onclick=function(){open()};el.lastChild.onclick=function(){open();recStart()};
  P.forEach(function(p){if(READY||RUN[p.id]||ASKED[p.id])return;ASKED[p.id]=1;ai({a:'got',qid:p.id}).then(function(g){if(g.ok&&g.st==='done'&&!opened&&!RUN[p.id]){READY=p.t;mount($('sp1c'))}})})}   // приложение закрывали: ответ уже ждёт
function build(){L=document.createElement('section');L.id='sp';L.setAttribute('role','dialog');L.setAttribute('aria-modal','true');L.setAttribute('aria-label','Спросить 1С');
  L.innerHTML='<div class="hd"><div><h2>Спросить 1С</h2><span>Только чтение</span></div><button type="button" id="spn">Новый разговор</button><button type="button" id="spx">Закрыть</button></div><div class="bd" id="spb"><div class="in" id="spi" aria-live="polite"></div></div><div class="ft"><div id="spy"></div><div id="spf"></div><p class="cn" id="spc"></p></div>';
  document.body.appendChild(L);$('spx').onclick=close;$('spn').onclick=function(){if(cnt()||NQ.length)return;MSG=[];SHOW=[];keep();draw()}}
function fit(){var v=window.visualViewport;if(!L||!opened||!v)return;L.style.height=v.height+'px';L.style.transform=v.offsetTop?'translateY('+v.offsetTop+'px)':''}
if(window.visualViewport){visualViewport.addEventListener('resize',fit);visualViewport.addEventListener('scroll',fit)}
var OV='';
function open(){if(opened)return;if(!L)build();L.hidden=false;opened=true;READY='';OV=document.body.style.overflow;document.body.style.overflow='hidden';fit();
  pall().forEach(function(p){if(!SHOW.some(function(x){return x.id===p.id}))SHOW.push({c:'q',t:p.t,id:p.id,at:p.at})});keep();
  draw();form();count();state().then(function(s){if(!s.ok&&!cnt())say('<b>Помощник не отвечает</b>'+esc(s.message||'')+again,function(){say('');state().then(function(z){if(!z.ok)say('<b>Помощник не отвечает</b>'+esc(z.message||''))})});else if(s.ok&&!s.has)say('<b>У помощника нет ключа</b>Открой «Спросить 1С» в кабинете владельца, там видно, чего не хватает.')});resume()}
function close(){if(REC)REC.cancel();mute(true);opened=false;L.hidden=true;document.body.style.overflow=OV;say('');var e=$('sp1c');if(e)mount(e)}
var again='<button class="lk" type="button">Ещё раз</button>';
function say(h,f){var y=$('spy');if(!y)return;y.innerHTML=h?'<div class="sy" role="alert">'+h+'</div>':'';var b=y.querySelector('.lk');if(b&&f)b.onclick=f;low()}
function low(){var b=$('spb');if(b){b.scrollTop=b.scrollHeight}}
function top1(e){var b=$('spb');if(b&&e)b.scrollTop=Math.max(0,e.offsetTop-b.offsetTop-6)}   // длинный ответ читаем с начала, а не с конца
function count(){var e=$('spc');if(!e)return;if(!ST){e.textContent='';return}var u=function(v){return(+v||0).toFixed(2).replace('.',',')};
  e.innerHTML='Сегодня вопросов: <b>'+(+ST.myq||0)+'</b>'+(ST.qmax?' из '+(+ST.qmax):'')+', потрачено <b>'+u(ST.my)+'\u00a0$</b>'+(ST.maxusd?' из '+(+ST.maxusd)+'\u00a0$':'')}
function add(c,h){var d=document.createElement('div');d.className=c;d.innerHTML=h;$('spi').appendChild(d);return d}
function put(x){if(x.c==='q')return add('q',esc(x.t));if(x.c==='a'){var A=add('a',fmt(x.t)+(x.sv?'<button class="lk" type="button">Подробнее из 1С</button>':x.late?'<button class="lk" type="button">Дочитать</button>':''));
    if(x.sv||x.late){var B=A.querySelector('.lk');B.onclick=function(){ask(x.sv?'Подробнее из 1С: '+x.sv:'Дочитай то, чего не хватило, и ответь полностью: '+x.late,1)}}
    A.querySelectorAll('.tw').forEach(function(t){if(t.scrollWidth>t.clientWidth+4)t.insertAdjacentHTML('afterend','<p class="hv">Таблица листается вбок</p>')});return A}
  if(x.c==='e'){var d=add('er','<b>Ответа нет</b>'+esc(x.t)+(x.q?'<button class="lk" type="button">Повторить</button>':''));if(x.q)d.querySelector('.lk').onclick=function(){ask(x.q,x.deep)};return d}
  if(x.c==='r'){var r=add('a','<p>Запомнить как правило: «'+esc(x.t)+'»?</p><button class="lk" type="button">Запомнить</button>');r.querySelector('.lk').onclick=function(){var b=this;b.disabled=true;ai({a:'aim',b:'keep',t:x.t}).then(function(z){x.c='m';x.t=z.ok?(z.said||'Запомнил.'):(z.message||'Не получилось.');keep();r.innerHTML='<p>'+esc(x.t)+'</p>'})};return r}
  if(x.c==='x')return add('a','<p>Готово сообщение клиенту. Отправить его можно в кабинете: «Спросить 1С», карточка «Отправить в MAX».</p><p class="qt">'+esc(x.t).replace(/\n/g,'<br>')+'</p>');
  return add('a','<p>'+esc(x.t).replace(/\n/g,'<br>')+'</p>')}
function draw(stay){var i=$('spi');if(!i)return;var b=$('spb'),bot=b.scrollHeight-b.scrollTop;i.innerHTML='';$('spn').hidden=!SHOW.length||cnt()>0||NQ.length>0;
  if(!SHOW.length){var d=add('w','<b>Что узнать?</b>Нажми микрофон и скажи или напиши.<div class="ex">'+['Выручка вчера','Кому сегодня звонить?','Сколько свободно Taifun Duo?'].map(function(t){return'<button type="button">'+t+'</button>'}).join('')+'</div>');
    d.querySelectorAll('button').forEach(function(b){b.onclick=function(){fill(b.textContent)}})}
  SHOW.forEach(function(x){put(x);var w=x.id&&RUN[x.id];if(w)i.appendChild(w.el);else if(x.w&&!x.d)queued(x)});if(stay)b.scrollTop=b.scrollHeight-bot;else low()}

/* --- поле --- */
var TXT='';
function form(){var f=$('spf');if(!f||REC)return;
  f.innerHTML='<div class="bx"><textarea id="spq" rows="1" placeholder="Вопрос по 1С" aria-label="Вопрос по 1С"></textarea><button class="spm" id="spr" type="button" aria-label="Сказать голосом">'+MIC+'</button><button class="gx" id="spg" type="button">Спросить</button></div>';
  var q=$('spq'),g=$('spg');q.value=TXT;var sz=function(){TXT=q.value;g.disabled=!TXT.trim();q.style.height='44px';q.style.height=Math.min(150,Math.max(44,q.scrollHeight))+'px'};q.oninput=sz;sz();
  q.onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey&&!('ontouchstart'in window)){e.preventDefault();g.click()}};
  g.onclick=function(){var t=q.value.trim();if(!t)return;if(navigator.onLine===false)return say('<b>Нет интернета</b>Вопрос остался в поле. Появится связь, нажми «Спросить».');TXT='';q.value='';sz();q.blur();ask(t)};$('spr').onclick=recStart}
function fill(t){TXT=t;form();var q=$('spq');if(q)q.focus({preventScroll:true})}

/* --- вопрос --- */
var CLK='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path class="hh" d="M12 12V7.5"/><path class="mh" d="M12 12V5"/></svg>';
var btn=function(h,f,e){var b=document.createElement('button');b.type='button';b.className='lk';b.textContent=h;b.onclick=f;e.appendChild(b)};
var mid=function(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)};
async function ask(t,deep){say('');t=String(t||'').trim();if(!t)return;
  var Q={c:'q',t:t,id:mid(),at:Date.now()};if(deep)Q.deep=1;SHOW.push(Q);
  if(/^\s*(запомни|забудь)/i.test(t)){Q.d=1;keep();draw();var r=await ai({a:'aim',b:'say',t:t});if(r.ok&&r.memo!==false){var R=r.rules||[],P=r.memo==='many'?(r.pick||[]).map(function(i){return R[i]}):r.memo==='none'?R:[];
    ins(Q,[{c:'m',t:(r.memo==='many'?'Подходит несколько правил, скажи точнее:':r.memo==='none'?'Такого правила нет.'+(R.length?' Есть такие:':''):r.said||'Готово.')+P.map(function(x){return'\n• '+x}).join('')}]);return done()}delete Q.d}
  if(cnt()>=MAXP){Q.w=1;NQ.push(Q);keep();return draw()}
  begin(Q)}
function begin(Q){delete Q.w;Q.at=Date.now();padd(Q);run(Q,true)}
function ins(Q,L){SHOW.splice.apply(SHOW,[SHOW.indexOf(Q)+1,0].concat(L))}
function done(stay){keep();draw(stay);state();while(NQ.length&&cnt()<MAXP)begin(NQ.shift())}
function cancel(Q){var w=RUN[Q.id];Q.d=1;delete Q.w;NQ=NQ.filter(function(x){return x!==Q});if(w){w.end();ai({a:'stop',qid:Q.id})}pdel(Q.id);ins(Q,[{c:'m',t:'Вопрос отменён.'}]);done(1)}
function queued(Q){var e=document.createElement('div');e.className='wt';e.setAttribute('role','status');var F=SHOW.find(function(x){return RUN[x.id]});
  e.innerHTML='<b>В очереди</b><p>Уже ищу ответы на '+cnt()+' вопроса, больше сразу не беру. Начну, как только один закончится.</p>';
  if(F)btn('Отменить первый и спросить сейчас',function(){NQ=[Q].concat(NQ.filter(function(x){return x!==Q}));cancel(F)},e);btn('Отменить',function(){cancel(Q)},e);$('spi').appendChild(e)}
/* что видно, пока ищу */
function wait(Q){var e=document.createElement('div'),W={el:e,g:null,net:0,off:0};e.setAttribute('role','status');var last='',tm=0;
  function upd(){if(W.off)return;var s=Math.floor((Date.now()-Q.at)/1000),g=W.g||{},L=(g.f?g.all:g.w)||[],rd=(g.all||[]).join(', '),bad=s>=LIM,h,p;
    if(bad){h='Ответа всё ещё нет';p=(rd?'Успела прочитать: '+rd+'. ':'')+(W.net?'Связи нет. ':'')+'Можно подождать ещё или спросить заново.'}
    else if(W.net){h='Нет связи, жду';p='Вопрос не потерян. Появится интернет, ответ загрузится сам.'}
    else if(!g.st&&s<4){h='Ищу ответ';p='Сначала смотрю в «Сводке».'}
    else if(g.s&&!g.f){h='Читаю 1С';p=L.length?'Сейчас: '+L.join(', ')+'.':'Ищу нужные записи.'}
    else if(g.f){h='Думаю над ответом';p=rd?'Прочитала: '+rd+'.':'1С прочитана.'}
    else{h='Думаю';p=Q.deep?'Решаю, что прочитать в 1С.':'В готовых данных «Сводки» ответа сразу нет, разбираюсь, где искать.'}
    if(!bad&&!W.net&&s>=SLOW)p+=s<75?' Дольше '+mmss(75)+' читать не стану: отвечу тем, что нашла.':' Больше не читаю, дописываю ответ.';
    var k=h+'|'+p+'|'+bad;if(k!==last){last=k;e.className='wt'+(bad?' bad':'');e.innerHTML='<b>'+(bad?'':CLK)+'<span></span></b><p></p>';e.querySelector('p').textContent=p;
      if(bad)btn('Повторить',function(){var t=Q.t,d=Q.deep;cancel(Q);ask(t,d)},e);btn('Отменить',function(){cancel(Q)},e)}
    e.querySelector('span').textContent=h+(bad?', ':'… ')+mmss(s)}
  W.upd=upd;W.end=function(){W.off=1;clearInterval(tm);e.remove();delete RUN[Q.id]};tm=setInterval(upd,1000);RUN[Q.id]=W;upd();return W}
async function run(Q,send){var W=wait(Q),fin=null,live=false,nets=0,t0=Date.now();draw();
  var take=function(r){if(fin||!r)return;if(r.net){nets++;W.net=nets>1;return}nets=0;W.net=0;if(r.ok&&r.st==='done')fin=r;else if(r.ok&&r.st==='run')W.g=r;else if(!r.ok&&!r.st)fin={res:'e',message:r.message}};
  if(send){if(!Q.deep&&O.ans){var z=null;try{z=await O.ans(Q.t)}catch(e){}if(W.off)return;if(z&&z.ok&&z.a)fin={res:'a',a:z.a,sv:1}}
    if(!fin){live=true;ai({a:'run',qid:Q.id,m:MSG.concat([{role:'user',content:Q.t}]),db:'',g:'',sv:1},420000).then(function(r){live=false;take(r);if(r.net){nets=2;W.net=1}W.upd()})}}
  while(!fin&&!W.off){for(var i=0;i<6&&!fin&&!W.off;i++)await nap(500);if(fin||W.off||document.hidden)continue;
    var g=await ai({a:'got',qid:Q.id});if(fin||W.off)break;
    if(g.ok&&g.st==='none'){nets=0;W.net=0;if(!live&&Date.now()-Q.at>30000)fin={res:'e',message:'Вопрос не дошёл до помощника.'}}else take(g);W.upd();
    if(!fin&&Date.now()-t0>GIVE*1000)fin={res:'e',message:'Помощник так и не ответил.'}}
  if(W.off)return;W.end();var it=[];
  if(fin.res==='a'){(fin.show||[]).forEach(function(x){it.push({c:x.c==='x'?'x':'r',t:x.t})});var A={c:'a',t:fin.a||'Ответ пустой. Спроси ещё раз.'};if(fin.sv)A.sv=Q.t;else if(fin.late)A.late=Q.t;it.push(A);
    MSG=MSG.concat([{role:'user',content:Q.t}],fin.add&&fin.add.length?fin.add:[{role:'assistant',content:fin.a||''}])}
  else if(fin.res==='s')it.push({c:'m',t:'Вопрос отменён.'});else it.push({c:'e',t:fin.message||'Не получилось.',q:Q.t,deep:Q.deep});
  Q.d=1;ins(Q,it);pdel(Q.id);if(!fin.sv)ai({a:'ack',qid:Q.id});
  var q=SHOW.filter(function(x){return x.c==='q'}),lastQ=q[q.length-1]===Q;done(!lastQ);if(!opened){READY=Q.t;return mount($('sp1c'))}
  var e=$('spi').querySelectorAll('.q')[q.indexOf(Q)];if(lastQ)top1(e);else if(fin.res==='a')say('<b>Готов ответ выше</b>'+esc(Q.t)+'<br><button class="lk" type="button">Показать</button>',function(){var E=$('spi').querySelectorAll('.q')[SHOW.filter(function(x){return x.c==='q'}).indexOf(Q)];say('');top1(E)})}
function resume(){SHOW.forEach(function(x){if(x.c!=='q'||!x.id||x.d||RUN[x.id]||NQ.indexOf(x)>=0)return;if(x.w)NQ.push(x);else run(x,false)});while(NQ.length&&cnt()<MAXP)begin(NQ.shift())}

/* --- голос --- */
var REC=null,STR=null,SAVED=null;
function mute(stop){if(!STR)return;STR.getTracks().forEach(function(t){if(stop)t.stop();else t.enabled=false});if(stop)STR=null}
var alive=function(){return STR&&STR.getAudioTracks().some(function(t){return t.readyState==='live'})};
var KB='Или напиши вопрос. На клавиатуре айфона есть свой микрофон, он тоже работает.';
function micBad(n){
  if(n==='NotAllowedError'||n==='SecurityError')return say('<b>Микрофон запрещён</b><ol><li>Закрой «Сводку» совсем и открой заново.</li><li>Нажми микрофон и выбери «Разрешить».</li><li>Айфон не спросил: Настройки, Приложения, Safari, Микрофон, выбери «Спрашивать».</li></ol>'+KB);
  if(n==='silent')return say('<b>Микрофон не записывает</b>Закрой «Сводку» совсем и открой заново. '+KB);
  say('<b>Микрофон не включился</b>Возможно, его занял звонок или другое приложение. '+KB+again,recStart)}
async function recStart(){if(REC)return;say('');if(O.pause)O.pause();
  if(!window.MediaRecorder||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return say('<b>Здесь запись голоса не работает</b>'+KB);
  var AC=window.AudioContext||window.webkitAudioContext,ac=null;try{if(AC){ac=new AC();ac.resume&&ac.resume().catch(function(){})}}catch(e){}   // только внутри нажатия, иначе айфон не включит
  var f=$('spf'),q=$('spq');if(q)TXT=q.value;var mr=null,ch=[],seg=[],got=0,t0=0,tm=0,rl=0,wd=0,over=false,send=false,note='',ty='';
  var R=REC={cancel:function(){send=null;stop()}};
  f.innerHTML='<div class="bx rc"><div class="rl"><span>Включаю микрофон…</span></div><p class="rh">Айфон может спросить разрешение: нажми «Разрешить».</p><div class="rb"><button class="no" type="button">Отменить</button></div></div>';f.querySelector('.no').onclick=R.cancel;
  function clean(){clearInterval(tm);clearInterval(rl);clearTimeout(wd);try{ac&&ac.close()}catch(e){}ac=null;document.removeEventListener('visibilitychange',hid)}
  function hid(){if(document.hidden&&mr){note='Запись прервалась, когда приложение закрылось. Проверь текст и нажми «Спросить».';send=false;stop()}}
  function flush(){if(ch.length)seg.push(new Blob(ch,{type:(mr&&mr.mimeType||ty||'audio/mp4').split(';')[0]}));ch=[]}
  function stop(){if(over)return;over=true;var sec=t0?(Date.now()-t0)/1000:0;clean();
    var fin=function(){if(!R)return;var z=R;R=null;if(REC===z)REC=null;flush();mute(!opened||document.hidden);form();if(send===null||!seg.length)return;recog({b:seg,sec:sec,send:send,note:note})};
    if(mr&&mr.state!=='inactive'){mr.onstop=fin;try{mr.stop()}catch(e){}setTimeout(fin,1500)}else fin()}
  try{if(!alive()){STR=null;var s=await navigator.mediaDevices.getUserMedia({audio:true});STR=s}}catch(e){if(!over){over=true;clean();REC=null;form();micBad(e&&e.name)}return}
  if(over||!opened){mute(!opened);return}
  STR.getAudioTracks().forEach(function(t){t.enabled=true;t.onended=function(){if(REC===R&&R){note='Запись прервалась: микрофон занял звонок или другое приложение. Проверь текст.';send=false;stop()}}});
  ty=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(function(t){return MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t)})||'';
  function mk(){var o={audioBitsPerSecond:64000};if(ty)o.mimeType=ty;try{mr=new MediaRecorder(STR,o)}catch(e){mr=new MediaRecorder(STR)}mr.ondataavailable=function(e){if(e.data&&e.data.size){ch.push(e.data);got+=e.data.size}};mr.start(250)}
  try{mk()}catch(e){over=true;clean();REC=null;mute(true);form();return micBad('silent')}
  t0=Date.now();document.addEventListener('visibilitychange',hid);
  f.innerHTML='<div class="bx rc"><div class="rl" role="status"><i></i><span>Идёт запись, говори</span><u id="spt">0:00</u></div><div class="bars">'+Array(36).fill('<b></b>').join('')+'</div><div class="rb"><button class="no" type="button">Отменить</button><button class="gx" type="button">Готово, спросить</button></div></div>';
  f.querySelector('.no').onclick=R.cancel;f.querySelector('.gx').onclick=function(){send=true;stop()};
  wd=setTimeout(function(){if(!over&&!got){over=true;clean();try{mr.stop()}catch(e){}REC=null;mute(true);form();micBad('silent')}},4000);   // после перезапуска айфон иногда молчит
  rl=setInterval(function(){if(over||!mr||mr.state==='inactive')return;var m=mr;m.onstop=function(){if(over)return;flush();try{mk()}catch(e){}};try{m.stop()}catch(e){}},300000);   // куски по 5 минут, говорить можно сколько угодно
  var an=null,d=null,B=[].slice.call(f.querySelectorAll('.bars b')),H=B.map(function(){return 0});try{if(ac){an=ac.createAnalyser();an.fftSize=512;ac.createMediaStreamSource(STR).connect(an);d=new Uint8Array(an.fftSize)}}catch(e){an=null}
  tm=setInterval(function(){var e=$('spt');if(e)e.textContent=mmss((Date.now()-t0)/1000);if(!an)return;an.getByteTimeDomainData(d);for(var x=0,i=0;i<d.length;i++)x+=Math.pow((d[i]-128)/128,2);H.shift();H.push(Math.min(1,Math.sqrt(x/d.length)*6));B.forEach(function(b,i){b.style.height=(4+Math.round(H[i]*24))+'px'})},100)}
function b64(b){return new Promise(function(r){var f=new FileReader();f.onload=function(){r(String(f.result).split(',')[1]||'')};f.onerror=function(){r('')};f.readAsDataURL(b)})}
async function recog(V){SAVED=V;var gone=false,f=$('spf'),T0=Date.now();REC={cancel:function(){gone=true;SAVED=null;REC=null;form()}};
  f.innerHTML='<div class="bx rc"><div class="rl" role="status"><span>Перевожу голос в текст…</span><u id="spt">0:00</u></div><p class="rh">Запись '+mmss(V.sec)+'</p><div class="rb"><button class="no" type="button">Отменить</button></div></div>';f.querySelector('.no').onclick=REC.cancel;
  var tm=setInterval(function(){var e=$('spt');if(e&&!gone)e.textContent=mmss((Date.now()-T0)/1000)},500),parts=[],bad=null;
  for(var i=0;i<V.b.length&&!bad&&!gone;i++){var au=await b64(V.b[i]);if(!au)continue;var r=await post({kind:'stt',g:'',au:au,mt:V.b[i].type},90000);if(!r.ok)bad=r;else if(String(r.text||'').trim())parts.push(String(r.text).trim())}
  clearInterval(tm);if(gone)return;REC=null;
  if(bad){form();return say('<b>'+(bad.net?'Нет связи, запись сохранена':'Голос не распознался')+'</b>'+esc(bad.net?'Длина '+mmss(V.sec)+'. Появится интернет, нажми «Ещё раз».':bad.message||'')+again,function(){say('');recog(V)})}
  SAVED=null;var t=parts.join(' ').trim();if(!t){form();return say('<b>Ничего не услышала</b>Нажми микрофон и скажи ещё раз, чуть громче.')}
  var full=(TXT.trim()?TXT.trim()+' ':'')+t;
  if(V.send){TXT='';form();ask(full)}else{TXT=full;form();say('<b>Проверь вопрос</b>'+esc(V.note||''))}}
document.addEventListener('visibilitychange',function(){if(document.hidden){if(!REC)mute(true)}else if(opened)resume()});
window.SP1C={mount:mount,open:open};
})();
