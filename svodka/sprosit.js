/* «Спросить 1С» внутри «Сводки» (24.12). Тот же помощник, что в кабинете: тот же Google-скрипт, код владельца, счётчик вопросов и цена.
   Вопрос целиком ведёт Google (a:'run'), ответ хранится там 6 часов под номером: закрыл приложение — ответ не потерялся.
   Голос: запись на телефоне → Google (kind 'stt') → текст → вопрос. На айфоне со значка разрешение на микрофон спрашивается заново
   при каждом запуске (WebKit 327237), поэтому, пока окно открыто, микрофон держим, но между записями он выключен. Адрес страницы не меняем: смена # сбрасывает разрешение. */
(function(){'use strict';
if(window.SP1C)return;
var GAS='https://script.google.com/macros/s/AKfycbwkwFJGMzx2fakoDG8mlBKtMT6h0z2dU0w5IsoudFFoMh-F-V0a2IB55ne48pYEebbtZQ/exec';
var SK='franmer-1c',PK='franmer-1c-q',O={code:function(){return''}},ST=null,STP=null,MSG=[],SHOW=[],NQ=[],busy=false,opened=false,L=null,WAIT=null,READY='',ASKED='';
var $=function(i){return document.getElementById(i)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var mmss=function(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
var nap=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
try{var o0=JSON.parse(sessionStorage.getItem(SK)||'null');if(o0){MSG=o0.m||[];SHOW=o0.s||[]}}catch(e){}
function keep(){while(MSG.length>60||(MSG.length>1&&JSON.stringify(MSG).length>700000))MSG.shift();while(MSG.length&&MSG[0].role!=='user')MSG.shift();
  try{sessionStorage.setItem(SK,JSON.stringify({m:MSG,s:SHOW}))}catch(e){}}
function pget(){try{var q=JSON.parse(localStorage.getItem(PK)||'null');return q&&Date.now()-q.at<21600000?q:null}catch(e){return null}}
function pset(q){try{q?localStorage.setItem(PK,JSON.stringify({id:q.id,t:q.t,at:q.at})):localStorage.removeItem(PK)}catch(e){}}

function post(b,ms){var c=new AbortController(),t=setTimeout(function(){c.abort()},ms||30000);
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
    o.push('<p>'+inl(x)+'</p>')});
  ft();fu();return o.join('')}

var MIC='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>';
var CSS='.spe{display:flex;align-items:center;gap:12px;margin-top:9px;padding:10px 10px 10px 15px;background:#fff;border-radius:16px;box-shadow:var(--sh)}.spe .t{flex:1;min-width:0;text-align:left;padding:2px 0}.spe .t b{display:block;font-weight:650;font-size:16px;line-height:1.3}.spe .t span{display:block;color:var(--mut);font-size:13px;line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'.spm{flex:none;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:#e3edfb;color:var(--blue)}'+
'#sp{position:fixed;left:0;right:0;top:0;height:100%;z-index:50;background:var(--bg);display:flex;flex-direction:column;font-size:16px;line-height:1.42}'+
'#sp .hd{display:flex;align-items:center;gap:6px;max-width:480px;width:100%;margin:0 auto;padding:calc(env(safe-area-inset-top) + 12px) 8px 8px 18px}#sp .hd div{flex:1;min-width:0}#sp .hd h2{margin:0;font-size:19px;font-weight:750}#sp .hd span{color:var(--mut);font-size:13px}#sp .hd button{flex:none;padding:11px 9px;color:var(--blue);font-weight:600;font-size:15px}'+
'#sp .bd{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}#sp .in{max-width:480px;margin:0 auto;padding:4px 16px 14px;display:flex;flex-direction:column;gap:10px}'+
'#sp .q{align-self:flex-end;max-width:88%;background:#dbe8fb;border-radius:16px 16px 5px 16px;padding:9px 13px;font-weight:500;overflow-wrap:anywhere;white-space:pre-wrap}#sp .a{background:#fff;border-radius:16px;box-shadow:var(--sh);padding:12px 15px;overflow-wrap:anywhere}'+
'#sp .a p+p,#sp .a ul+p,#sp .a .tw+p{margin-top:8px}#sp .a h4{font-size:16px;font-weight:750;line-height:1.3;margin:14px 0 5px}#sp .a h4:first-child{margin-top:0}#sp .a b{font-weight:700}#sp .a ul{margin:5px 0;padding-left:19px}#sp .a li+li{margin-top:3px}#sp .a .hv{color:var(--mut);font-size:13px;margin:2px 0 8px}#sp .a .qt{background:#f2f6fc;border-radius:10px;padding:7px 11px}'+
'#sp .tw{overflow-x:auto;margin:6px -15px;padding:0 15px;-webkit-overflow-scrolling:touch}#sp table{border-collapse:collapse;font-size:14px;line-height:1.35}#sp th{font-weight:400;color:var(--mut);font-size:13px;text-align:left;padding:4px 14px 5px 0;vertical-align:bottom}#sp td{padding:7px 14px 7px 0;vertical-align:top;box-shadow:0 -1px 0 #edf1f8}#sp td:first-child{min-width:118px}#sp td:not(:first-child){white-space:nowrap}'+
'#sp .w{color:var(--mut);font-size:15px;padding:2px 2px}#sp .w b{display:block;color:var(--ink);font-weight:650;font-size:16px}#sp .er{background:#fff6e6;border-radius:16px;padding:11px 15px;font-size:15px}#sp .er b{display:block;font-weight:650;font-size:16px}#sp .lk{display:block}'+
'#sp .ex{display:flex;flex-direction:column;align-items:flex-start;gap:8px;margin-top:6px}#sp .ex button{background:#fff;border-radius:13px;box-shadow:var(--sh);padding:9px 14px;font-size:15px;text-align:left}'+
'#sp .ft{max-width:480px;width:100%;margin:0 auto;padding:6px 12px calc(env(safe-area-inset-bottom) + 10px)}#sp .bx{background:#fff;border-radius:18px;box-shadow:var(--sh);padding:8px 8px 8px 15px;display:flex;align-items:flex-end;gap:7px}'+
'#sp textarea{flex:1;min-width:0;height:44px;max-height:150px;resize:none;border:0;outline:0;background:none;color:var(--ink);font:400 16px/22px Onest,-apple-system,Arial,sans-serif;padding:11px 0}#sp textarea::placeholder{color:#6a778d}'+
'#sp .gx{flex:none;height:44px;padding:0 16px;border-radius:14px;background:var(--blue);color:#fff;font-weight:650;font-size:15px}#sp .gx:disabled{opacity:.45}#sp .no{flex:none;height:44px;padding:0 14px;border-radius:14px;background:#eef3fb;color:var(--ink);font-weight:600;font-size:15px}'+
'#sp .rc{display:block;padding:12px 14px}#sp .rl{display:flex;align-items:center;gap:9px;font-weight:650;font-size:16px}#sp .rl i{width:11px;height:11px;border-radius:50%;background:#d8372b;animation:spd 1.2s ease-in-out infinite}#sp .rl u{text-decoration:none;margin-left:auto;font-size:19px;font-weight:750}@keyframes spd{50%{opacity:.25}}'+
'#sp .bars{display:flex;align-items:center;gap:3px;height:30px;margin:7px 0 9px;overflow:hidden}#sp .bars b{flex:1;height:4px;border-radius:2px;background:#8fb2e6}#sp .rb{display:flex;gap:8px}#sp .rb .gx{flex:1}#sp .rh{color:var(--mut);font-size:14px;margin:4px 0 10px}'+
'#sp .cn{color:var(--mut);font-size:13px;margin:7px 4px 0;text-align:center}#sp .cn b{color:var(--ink);font-weight:650}#sp .sy{background:#fff6e6;border-radius:14px;padding:10px 14px;margin-bottom:8px;font-size:14px;line-height:1.4}#sp .sy b{display:block;font-weight:650;font-size:15px}#sp .sy ol{padding-left:19px;margin-top:3px}#sp .sy .lk{padding:7px 0 1px}'+
'@media(prefers-reduced-motion:reduce){#sp .rl i{animation:none}}';

/* --- карточка на странице сводки --- */
function mount(el,o){if(!el)return;Object.assign(O,o||{});if(!$('spcss')){var s=document.createElement('style');s.id='spcss';s.textContent=CSS;document.head.appendChild(s)}
  var p=pget();el.className='spe';el.innerHTML='<button class="t" type="button"><b>Спросить 1С</b><span>'+(READY?'Ответ готов: '+esc(READY):p?'Ищу ответ: '+esc(p.t):'Клиенты, деньги, остатки, звонки')+'</span></button><button class="spm" type="button" aria-label="Спросить голосом">'+MIC+'</button>';
  el.firstChild.onclick=function(){open()};el.lastChild.onclick=function(){open();recStart()};
  if(p&&!READY&&!busy&&ASKED!==p.id){ASKED=p.id;ai({a:'got',qid:p.id}).then(function(g){if(g.ok&&g.st==='done'&&!opened&&!busy){READY=p.t;mount($('sp1c'))}})}}   // приложение закрывали: ответ уже ждёт
function build(){L=document.createElement('section');L.id='sp';L.setAttribute('role','dialog');L.setAttribute('aria-modal','true');L.setAttribute('aria-label','Спросить 1С');
  L.innerHTML='<div class="hd"><div><h2>Спросить 1С</h2><span>Только чтение</span></div><button type="button" id="spn">Новый разговор</button><button type="button" id="spx">Закрыть</button></div><div class="bd" id="spb"><div class="in" id="spi" aria-live="polite"></div></div><div class="ft"><div id="spy"></div><div id="spf"></div><p class="cn" id="spc"></p></div>';
  document.body.appendChild(L);$('spx').onclick=close;$('spn').onclick=function(){if(busy)return;MSG=[];SHOW=[];keep();draw()}}
function fit(){var v=window.visualViewport;if(!L||!opened||!v)return;L.style.height=v.height+'px';L.style.transform=v.offsetTop?'translateY('+v.offsetTop+'px)':''}
if(window.visualViewport){visualViewport.addEventListener('resize',fit);visualViewport.addEventListener('scroll',fit)}
var OV='';
function open(){if(opened)return;if(!L)build();L.hidden=false;opened=true;READY='';OV=document.body.style.overflow;document.body.style.overflow='hidden';fit();
  var p=pget();if(p&&!SHOW.some(function(x){return x.id===p.id})){SHOW.push({c:'q',t:p.t,id:p.id,at:p.at});MSG.push({role:'user',content:p.t});keep()}
  draw();form();count();state().then(function(s){if(!s.ok&&!busy)say('<b>Помощник не отвечает</b>'+esc(s.message||'')+again,function(){say('');state().then(function(z){if(!z.ok)say('<b>Помощник не отвечает</b>'+esc(z.message||''))})});else if(s.ok&&!s.has)say('<b>У помощника нет ключа</b>Открой «Спросить 1С» в кабинете владельца, там видно, чего не хватает.')});resume()}
function close(){if(REC)REC.cancel();mute(true);opened=false;L.hidden=true;document.body.style.overflow=OV;say('');var e=$('sp1c');if(e)mount(e)}
var again='<button class="lk" type="button">Ещё раз</button>';
function say(h,f){var y=$('spy');if(!y)return;y.innerHTML=h?'<div class="sy" role="alert">'+h+'</div>':'';var b=y.querySelector('.lk');if(b&&f)b.onclick=f;low()}
function low(){var b=$('spb');if(b){b.scrollTop=b.scrollHeight}}
function top1(e){var b=$('spb');if(b&&e)b.scrollTop=Math.max(0,e.offsetTop-b.offsetTop-6)}   // длинный ответ читаем с начала, а не с конца
function count(){var e=$('spc');if(!e)return;if(!ST){e.textContent='';return}var u=function(v){return(+v||0).toFixed(2).replace('.',',')};
  e.innerHTML='Сегодня вопросов: <b>'+(+ST.myq||0)+'</b>'+(ST.qmax?' из '+(+ST.qmax):'')+', потрачено <b>'+u(ST.my)+'\u00a0$</b>'+(ST.maxusd?' из '+(+ST.maxusd)+'\u00a0$':'')}
function add(c,h){var d=document.createElement('div');d.className=c;d.innerHTML=h;$('spi').appendChild(d);return d}
function put(x){if(x.c==='q')return add('q',esc(x.t));if(x.c==='a'){var A=add('a',fmt(x.t));A.querySelectorAll('.tw').forEach(function(t){if(t.scrollWidth>t.clientWidth+4)t.insertAdjacentHTML('afterend','<p class="hv">Таблица листается вбок</p>')});return A}
  if(x.c==='e'){var d=add('er','<b>Ответа нет</b>'+esc(x.t)+(x.q?'<button class="lk" type="button">Спросить ещё раз</button>':''));if(x.q)d.querySelector('.lk').onclick=function(){if(!busy)ask(x.q)};return d}
  if(x.c==='r'){var r=add('a','<p>Запомнить как правило: «'+esc(x.t)+'»?</p><button class="lk" type="button">Запомнить</button>');r.querySelector('.lk').onclick=function(){var b=this;b.disabled=true;ai({a:'aim',b:'keep',t:x.t}).then(function(z){x.c='m';x.t=z.ok?(z.said||'Запомнил.'):(z.message||'Не получилось.');keep();r.innerHTML='<p>'+esc(x.t)+'</p>'})};return r}
  if(x.c==='x')return add('a','<p>Готово сообщение клиенту. Отправить его можно в кабинете: «Спросить 1С», карточка «Отправить в MAX».</p><p class="qt">'+esc(x.t).replace(/\n/g,'<br>')+'</p>');
  return add('a','<p>'+esc(x.t).replace(/\n/g,'<br>')+'</p>')}
function draw(){var i=$('spi');if(!i)return;i.innerHTML='';$('spn').hidden=!SHOW.length;
  if(!SHOW.length){var d=add('w','<b>Что узнать?</b>Нажми микрофон и скажи или напиши.<div class="ex">'+['Выручка вчера','Кому сегодня звонить?','Сколько свободно Taifun Duo?'].map(function(t){return'<button type="button">'+t+'</button>'}).join('')+'</div>');
    d.querySelectorAll('button').forEach(function(b){b.onclick=function(){fill(b.textContent)}})}
  SHOW.forEach(put);if(WAIT)i.appendChild(WAIT);low()}

/* --- поле --- */
var TXT='';
function form(){var f=$('spf');if(!f||REC)return;
  f.innerHTML='<div class="bx"><textarea id="spq" rows="1" placeholder="Вопрос по 1С" aria-label="Вопрос по 1С"></textarea><button class="spm" id="spr" type="button" aria-label="Сказать голосом">'+MIC+'</button><button class="gx" id="spg" type="button">Спросить</button></div>';
  var q=$('spq'),g=$('spg');q.value=TXT;var sz=function(){TXT=q.value;g.disabled=!TXT.trim();q.style.height='44px';q.style.height=Math.min(150,Math.max(44,q.scrollHeight))+'px'};q.oninput=sz;sz();
  q.onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey&&!('ontouchstart'in window)){e.preventDefault();g.click()}};
  g.onclick=function(){var t=q.value.trim();if(!t)return;if(navigator.onLine===false)return say('<b>Нет интернета</b>Вопрос остался в поле. Появится связь, нажми «Спросить».');TXT='';q.value='';sz();q.blur();ask(t)};$('spr').onclick=recStart}
function fill(t){TXT=t;form();var q=$('spq');if(q)q.focus({preventScroll:true})}

/* --- вопрос --- */
async function ask(t){say('');t=String(t||'').trim();if(!t)return;
  if(busy){NQ.push(t);return say('<b>Спрошу следом</b>'+esc(NQ.join('; ')))}
  busy=true;var Q={c:'q',t:t,id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),at:Date.now()};
  SHOW.push(Q);MSG.push({role:'user',content:t});keep();draw();
  if(/^\s*(запомни|забудь)/i.test(t)){var r=await ai({a:'aim',b:'say',t:t});if(r.ok&&r.memo!==false){Q.d=1;MSG.pop();var R=r.rules||[],P=r.memo==='many'?(r.pick||[]).map(function(i){return R[i]}):r.memo==='none'?R:[];
    SHOW.push({c:'m',t:(r.memo==='many'?'Подходит несколько правил, скажи точнее:':r.memo==='none'?'Такого правила нет.'+(R.length?' Есть такие:':''):r.said||'Готово.')+P.map(function(x){return'\n• '+x}).join('')});return done()}}
  pset(Q);await run(Q,true)}
function done(){busy=false;keep();draw();state();var n=NQ.shift();if(n)ask(n);else say('')}
function wait(Q){WAIT=document.createElement('div');WAIT.className='w';WAIT.setAttribute('role','status');var T=Q.at,h='Думаю';WAIT.innerHTML='<b></b>Можно закрыть приложение: ответ сохранится и появится здесь.';
  var p=function(){if(WAIT)WAIT.firstChild.textContent=h+'… '+mmss((Date.now()-T)/1000)},z=setInterval(p,1000);p();if($('spi')){$('spi').appendChild(WAIT);low()}
  return{read:function(){h='Читаю 1С';p()},end:function(){clearInterval(z);if(WAIT)WAIT.remove();WAIT=null}}}
async function run(Q,send){busy=true;var w=wait(Q),fin=null,live=send,t0=Date.now(),off=0;
  var take=function(r){if(fin||!r)return;if(r.ok&&r.st==='done')fin=r;else if(r.ok&&r.st==='run'){if(r.s)w.read()}else if(!r.ok&&!r.net&&!r.st)fin={res:'e',message:r.message}};
  if(send)ai({a:'run',qid:Q.id,m:MSG,db:'',g:''},420000).then(function(r){live=false;take(r)});
  while(!fin){for(var i=0;i<10&&!fin;i++)await nap(500);if(fin||document.hidden)continue;
    var g=await ai({a:'got',qid:Q.id});if(fin)break;if(g.net)off++;else off=0;
    if(g.ok&&g.st==='none'){if(!live&&Date.now()-Q.at>30000)fin={res:'x'}}else take(g);
    if(!fin&&off>5&&!live)fin={res:'n'};if(!fin&&Date.now()-t0>480000)fin={res:'x'}}
  w.end();var at=SHOW.indexOf(Q)+1,it=[];
  if(fin.res==='n'){busy=false;say('<b>Нет связи</b>Вопрос уже у помощника. Появится интернет, нажми «Ещё раз», и ответ загрузится.'+again,function(){say('');if(!busy)run(Q,false)});return}   // номер не забываем
  if(fin.res==='a'){(fin.show||[]).forEach(function(x){it.push({c:x.c==='x'?'x':'r',t:x.t})});it.push({c:'a',t:fin.a||'Ответ пустой. Спроси ещё раз.'});if(fin.add&&fin.add.length)MSG=MSG.concat(fin.add);else MSG.push({role:'assistant',content:fin.a||''})}
  else{it.push({c:'e',t:fin.res==='x'?'Вопрос не дошёл до помощника.':fin.message||'Не получилось.',q:Q.t});for(var j=MSG.length-1;j>=0;j--)if(MSG[j].role==='user'&&MSG[j].content===Q.t){MSG.length=j;break}}
  Q.d=1;SHOW.splice.apply(SHOW,[at,0].concat(it));pset(null);ai({a:'ack',qid:Q.id});var last=!NQ.length;done();if(!opened){READY=Q.t;mount($('sp1c'))}else if(last&&$('spi')){var A=$('spi').querySelectorAll('.q');top1(A[A.length-1])}}
function resume(){if(busy)return;var Q=SHOW.find(function(x){return x.c==='q'&&x.id&&!x.d});if(Q)run(Q,false)}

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
document.addEventListener('visibilitychange',function(){if(document.hidden){if(!REC)mute(true)}else if(opened&&!busy)resume()});
window.SP1C={mount:mount,open:open};
})();
