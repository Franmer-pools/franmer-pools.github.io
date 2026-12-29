
/* FRANMER 08.12 (v2165): карточка «Отправить клиенту в MAX?» через Wazzup — только по нажатию; ключ Wazzup у владельца (кнопка MAX).
   FRANMER 08.12 (v2164): ответ не теряется. Вопрос целиком уходит в Google с номером; Google сам читает 1С и дописывает ответ, даже если Safari закрыл или перезагрузил страницу или пропала связь. При возврате в окно — часики, пока ответ в работе, потом ответ на своём месте; второго ответа и второго расхода нет. Недописанный вопрос в поле хранится на телефоне и возвращается. Новый путь включается только когда Google отвечает run */
/* FRANMER 08.12 (v2163): память правил у владельца: «Запомни: …» / «Забудь: …», вопрос окна «Запомнить как правило?» (Правило / Разово), под ответом тусклое «Такие подсказки вам нужны дальше?» Да · Нет, внизу «Правила». Включается только когда Google отвечает aim */
/* FRANMER 08.12 (v2162): в строке ожидания «Думаю… / Читаю 1С…» вместо счёта шагов маленькие песочные часы, переворачиваются */
/* FRANMER 08.12 (v2161): вопрос без ответа после перезагрузки страницы — окно пишет «Ответ не дошёл» и даёт «Спросить ещё раз»; запрос к серверу не ждёт дольше 200 с */
/* FRANMER 08.12 (v2160): лента окна сразу внизу (при открытии из карточки и после ответа), без рывка; на телефоне поле не берёт фокус само — клавиатура не выскакивает и не дёргает экран */
/* FRANMER 08.12 (v2158): микрофон без ограничений (ни тишина, ни время не останавливают запись — только ■ и ↑); ответы окна развёрнутые: до 24 шагов, таблицы и списки.
   FRANMER 08.12 (v2156): вместо точек полоски, прыгают под громкость голоса (как в Claude Duet); у владельца текст набивается в поле на лету (поток OpenAI gpt-live-transcribe, ключ на минуту выдаёт Google); если поток не подключился — распознаём запись, как раньше.
   FRANMER 08.12 (v2154): голос на iPhone заканчивается сам после паузы (детектор тишины работает и когда звук приостановлен, порог под шум), страховка 30 с, ■ и ↑ останавливают всегда, распознавание ждём до 45 с, точки живут от голоса.
   FRANMER 08.12 (v2153): поле ввода как в Claude Duet (образец Артёма): справа маленький чёрный кружок со стрелкой вместо кнопки «Спросить»; при записи голоса слева крестик (отмена), посередине бегущие точки, справа квадрат (стоп) и кружок-стрелка (стоп и сразу спросить).
   FRANMER 08.12 (v2152): голос записывается в окне и распознаётся OpenAI через Google (на iPhone встроенное распознавание Safari включало микрофон и не давало текста); поле ввода сразу на 3 строки.
   FRANMER 08.12: окно «Спросить 1С». ChatGPT (ключ OpenAI владельца, хранится только в Google Apps Script) читает 1С через сервер сайта
   (/oq, только чтение). Видят владелец, генеральный директор, операторы и менеджеры (Артём 08.12 «Да, во все»); прибыль, себестоимость,
   закупки и маржу сервер отдаёт только владельцу и генеральному. Плашка 1А (Figma 463-2) под приветствием, в mgr.html над строкой состояния. */
(function(){
if(window.__frAi)return;window.__frAi=1;
const M=window.__PM;if(!M||!M.GAS||!window.__FRF)return;
const $=id=>document.getElementById(id),GAS=M.GAS,MAXR=24;   // v2158: до 24 шагов модели на вопрос (развёрнутые ответы)
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* v2158: ответы большие — таблицы «| … |» рисуются таблицей (тонкие серые линии), строки «- » — списком */
const fmt0=t=>t.replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/^#{1,4} +(.+)$/,'<b class="hd">$1</b>');
const fmt=t=>{const L=esc(t).split('\n'),o=[];let tb=null,ul=null;
  const ft=()=>{if(tb){o.push('<div class="tw"><table>'+tb.map((r,i)=>'<tr>'+r.map(c=>i?'<td>'+fmt0(c)+'</td>':'<th>'+fmt0(c)+'</th>').join('')+'</tr>').join('')+'</table></div>');tb=null}};
  const fu=()=>{if(ul){o.push('<ul>'+ul.map(x=>'<li>'+fmt0(x)+'</li>').join('')+'</ul>');ul=null}};
  for(const l of L){const x=l.trim();
    if(/^\|.*\|$/.test(x)){fu();if(/^\|[\s:|-]+\|$/.test(x))continue;(tb=tb||[]).push(x.slice(1,-1).split('|').map(c=>c.trim()));continue}
    ft();const m=x.match(/^[-•*] +(.+)$/);if(m){(ul=ul||[]).push(m[1]);continue}
    fu();o.push(x?fmt0(x)+'<br>':'<br>')}
  ft();fu();return o.join('').replace(/(<br>){3,}/g,'<br><br>')};
const db=()=>{try{return localStorage.getItem('fr_db')==='t'}catch(e){return false}};
/* 29.12 Артём: «имитация менеджера, чтобы не стояла прибыль, остатки на счетах, вот такие параметры». В /officeR и /officeSh окно спрашивает как менеджер этого офиса: права понижают Google-скрипт и сервер */
const IM=window.frIsoOffice===1||window.frIsoOffice===2?window.frIsoOffice:0;
// Bind local history, unsent questions and delayed replies to this personal session.
function asUser(){
  const u=M.PU;
  if($('frInbox')&&(u?.r!=='m'||u.o||!u.s))return null;
  if(window.__PMview||u?.vw||!u?.c||u.cl||u.c!==AIUser?.c||u.h!==AIUser.h||
     u.r!==AIUser.r||u.e!==AIUser.e||!!u.o!==!!AIUser.o||db()!==aiDB)return null;
  // On the owner page M.PU can outlive the session in another tab.
  try{
    const live=JSON.parse(localStorage.getItem('franmer-partner'));
    if(live?.c===u.c&&live.h===u.h&&live.r===u.r&&live.e===u.e&&!!live.o===!!u.o&&!live.cl&&!live.vw)return u
  }catch(e){}
  return null
}
const AIUser=M.PU,aiDB=db();
const aiScope=asUser()&&/^[0-9a-f]{64}$/i.test(AIUser.h||'')?
  ':'+AIUser.h+':'+(Number.isSafeInteger(AIUser.e)?AIUser.e:'')+':'+(AIUser.r||'')+':'+(AIUser.o?'o':'u')+':'+(aiDB?'t':'p')+(IM?':im'+IM:''):'';
const yesAI=value=>value===true||value===1;
const readyAI=state=>yesAI(state?.ok)&&yesAI(state?.has);
let GD=null;   /* v2273 09.12 Артём «Да, делай»: что ответил наш сервер на проверку страны — для точной причины отказа */
const ai=(b,ms)=>{
  if(b.a!=='inb'&&!asUser())return Promise.resolve({ok:false,ro:1});
  const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||200000);   // 08.12: не ждать вечно — через 200 с показать ошибку
  return fetch(GAS,{method:'POST',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({kind:'ai',k:(M.PU&&M.PU.c)||''},IM?{im:IM}:{},b))})
  .then(r=>b.a==='state'&&!r.ok?{ok:false,http:r.status}:r.json()).then(r=>{
    if(b.a!=='inb'&&!asUser())return {ok:false,ro:1};
    if(b.a==='state'&&!yesAI(r?.ok))return {ok:false,message:'Доступ к вопросам не подтверждён.',http:r?.http};
    if(r&&r.ok===false&&r.geo&&r.message==='Окно доступно только из поддерживаемых стран.')r.message=gwhy();return r})
  .catch(e=>({ok:false,net:1,message:c.signal.aborted?'Сервер не ответил за 3 минуты. Спроси ещё раз.':'Нет связи. Проверьте интернет.'})).finally(()=>clearTimeout(t))};
/* 20.12 Артём (Figma 538-75 кадр 5): вопрос по звонкам клиента — ответ только из расшифровок, тот же путь и та же проверка страны, без 1С-инструментов (fin:1) */
window.frAskCalls=async text=>{const r=await ai({a:'ask',m:[{role:'user',content:text}],db:db()?'t':'',fin:1,g:await geo()},120000);if(!r||!r.ok)return {ok:false,message:r?.message||'Не получилось.'};return {ok:true,text:String(r.msg?.content||'').trim()}};
const stt=async b=>{const g=await geo();return fetch(GAS,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({kind:'stt',k:(M.PU&&M.PU.c)||'',g},b))}).then(r=>r.json()).catch(()=>({ok:false,message:'Нет связи. Проверьте интернет.'}))};   /* v2168 08.12 21:40Z «Включи ей голос»: голос и генеральному директору, с меткой страны */
const oq=p=>{const c=new AbortController();setTimeout(()=>c.abort(),90000);
  return window.__FRF('/oq?'+new URLSearchParams(db()?{p,db:'t'}:{p}),{headers:{'X-Code':((M.PU&&M.PU.c)||'')+(IM?'~im'+IM:'')},cache:'no-store',signal:c.signal})
  .then(r=>r.json().catch(()=>({ok:false,message:'Сервер ответил ошибкой '+r.status}))).catch(()=>({ok:false,message:'Нет связи с сервером 1С.'}))};
const SK='fr_ai_v2'+aiScope;let MSG=[],SHOW=[],busy=false,ST=null,NQ=[];   // v2274: NQ — вопросы, заданные, пока окно думает (уходят следом)
if(aiScope)try{const s=JSON.parse(sessionStorage.getItem(SK)||'null');if(s){MSG=s.m||[];SHOW=s.s||[]}}catch(e){}
const keep=()=>{if(!aiScope||!asUser())return;try{sessionStorage.setItem(SK,JSON.stringify({m:MSG,s:SHOW}))}catch(e){}};
const DK='fr_aiqd_v2'+aiScope;let WEL=null;   // v2164: недописанный вопрос (a — поле окна, b — поле плашки) хранится на телефоне
const drs=()=>{if(!aiScope||!asUser())return;try{const o=JSON.parse(localStorage.getItem(DK)||'{}'),a=document.getElementById('aiq'),b=document.getElementById('pmaiq');if(a)o.a=a.value;if(b)o.b=b.value;localStorage.setItem(DK,JSON.stringify(o))}catch(e){}};
const drg=k=>{if(!aiScope||!asUser())return '';try{return String(JSON.parse(localStorage.getItem(DK)||'{}')[k]||'')}catch(e){return ''}};
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
document.head.insertAdjacentHTML('beforeend','<style>'+
'#aidlg{border:0;padding:0;width:min(720px,100vw);height:min(92vh,900px);max-height:none;border-radius:14px;background:#eef3f8;color:#0f1e2e;font:400 15px/1.45 "Exo 2",Arial,sans-serif;box-shadow:0 8px 40px rgba(15,31,46,.18)}'+
'#aidlg::backdrop{background:rgba(15,31,46,.35)}#aidlg[open]{display:flex;flex-direction:column}'+
'#aidlg .ah{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 10px 6px 14px}'+
'#aidlg .ah b{display:block;font-weight:600;font-size:17px;line-height:1.25;color:#0f1e2e}#aidlg .ah small{display:block;font-size:11px;color:#5b6b7c;font-weight:400}'+
'#aidlg .ah button{border:0;background:none;color:#8a96a3;padding:6px;cursor:pointer;font:inherit}#aidlg .ah .nw{font-size:13px;color:#5b6b7c}'+
'#aidlg .ab{flex:1;overflow:auto;padding:4px 10px 12px;display:flex;flex-direction:column;gap:8px;scroll-behavior:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;outline:0}'+
'#aidlg .p{background:#fff;border-radius:14px;padding:10px 12px;box-shadow:0 0 3px rgba(0,0,0,.03),0 2px 10px rgba(15,31,46,.06);max-width:92%;font-size:14px}'+
'#aidlg .p.q{align-self:flex-end;background:#0f1e2e;color:#fff;font-weight:500}#aidlg .p.a{align-self:flex-start;color:#0f1e2e}#aidlg .p.a b{font-weight:600}#aidlg .p.a b.hd{display:block;margin:8px 0 2px}#aidlg .p.a ul{margin:4px 0 6px;padding-left:18px}#aidlg .p.a li{margin:2px 0}'+
'#aidlg .p.a .tw{overflow-x:auto;margin:6px 0}#aidlg .p.a table{border-collapse:collapse;font-size:13px}#aidlg .p.a th,#aidlg .p.a td{border:1px solid #d8dde3;padding:4px 6px;text-align:left;vertical-align:top}#aidlg .p.a th{font-weight:600}'+
'#aidlg .p.e{align-self:flex-start;color:#b42318}#aidlg .p.w{align-self:flex-start;color:#5b6b7c;font-size:13px}'+
'#aidlg .p.h{align-self:stretch;max-width:none;display:flex;flex-direction:column;align-items:center;gap:8px;padding:18px 12px 12px;text-align:center}'+
'#aidlg .ic{width:48px;height:48px;border-radius:50%;background:#fdeee4;display:flex;align-items:center;justify-content:center}'+
'#aidlg .h1{font-size:16px;font-weight:600;color:#0f1e2e}#aidlg .h2{font-size:12px;line-height:17px;color:#5b6b7c}#aidlg .h3{font-size:11px;line-height:15px;color:#8a96a3}'+
'#aidlg .af{padding:0 10px calc(10px + env(safe-area-inset-bottom,0px))}'+
'#aidlg .ls{display:none;align-items:center;gap:6px;padding:0 4px 6px;font-size:12px;font-weight:500;color:#5b6b7c}#aidlg .ls i{width:8px;height:8px;border-radius:50%;background:#e5484d}#aidlg .af.on .ls{display:flex}'+
'#aidlg .ar{display:flex;gap:6px;align-items:flex-end;background:#fff;border-radius:14px;padding:6px 6px 6px 12px;box-shadow:0 0 3px rgba(0,0,0,.03),0 2px 10px rgba(15,31,46,.06)}'+
'#aidlg textarea{flex:1;min-height:66px;max-height:200px;resize:none;border:0;background:none;padding:5px 0;font:400 16px/20px "Exo 2",Arial,sans-serif;color:#0f1e2e;caret-color:#f5873e}'+
'#aidlg textarea::placeholder{color:#8a96a3}#aidlg textarea:focus,#aidlg textarea:focus-visible{outline:0!important;box-shadow:none!important}#aidlg .rb:focus-visible{outline:0}'+
'#aidlg .rb{position:relative;flex:none;width:30px;height:30px;border:0;border-radius:50%;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center}'+
'#aidlg .mc{background:#eef3f8;color:#5b6b7c}#aidlg .af.on .mc{background:#f5873e;color:#fff}'+
'#aidlg .af.on .mc::before{content:"";position:absolute;inset:-35%;border-radius:50%;background:rgba(245,135,62,.25);animation:aipl 1.2s ease-out infinite;z-index:-1}'+
'@keyframes aipl{0%{transform:scale(.6);opacity:1}100%{transform:scale(1.1);opacity:0}}#aidlg .mc{z-index:0}'+
'#aidlg .go{background:#f5873e;color:#fff}#aidlg .go:disabled{opacity:.45}'+
'#aidlg .gk{min-height:40px;padding:0 16px;border:0;border-radius:12px;background:#f5873e;color:#fff;font:600 15px "Exo 2",Arial,sans-serif;cursor:pointer}#aidlg .gk:disabled{opacity:.5}'+
'#aidlg .ak{display:flex;gap:8px;margin-top:8px}#aidlg .ak input{flex:1;min-width:0;border:0;border-radius:12px;background:#fff;box-shadow:0 0 3px rgba(0,0,0,.03),0 2px 10px rgba(15,31,46,.06);padding:10px 12px;font:inherit}'+
'#aidlg .am{font-size:11px;color:#8a96a3;margin:6px 4px 0;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}#aidlg .am button{border:0;background:none;color:#8a96a3;text-decoration:underline;font:inherit;padding:0;cursor:pointer}#aidlg .aby{font-size:11px;color:#8a96a3;margin:4px 4px 0;line-height:1.5}#aidlg .aby b{display:block;font-weight:600;margin-top:4px}'+
'#aidlg .mm{font-size:12px;color:#b42318;margin:6px 4px 0}#aidlg .mm:empty{display:none}#aidlg .aq{font-size:12px;color:#5b6b7c;margin:6px 4px 0}#aidlg .aq:empty{display:none}'+
'#aidlg .p.w{display:flex;align-items:center;gap:6px}#aidlg .hg{flex:none;animation:aihg 2s ease-in-out infinite}@keyframes aihg{0%,35%{transform:rotate(0)}50%,85%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}'+
'#aidlg .tb{color:#b42318;font-weight:600}#aidlg .p.e .rq{display:block;margin-top:6px;border:0;background:none;padding:0;color:#0f1e2e;text-decoration:underline;font:inherit;cursor:pointer}'+
'#aidlg .fb{margin:8px 0 0;font-size:11px;color:#9aa5b1}#aidlg .fb button,#aidlg .rl button{border:0;background:none;padding:0;color:#7b8794;text-decoration:underline;font:inherit;cursor:pointer}'+
'#aidlg .p.m{color:#5b6b7c;font-size:13px}#aidlg .rk{display:flex;gap:8px;margin-top:8px}#aidlg .rk button{border:0;border-radius:10px;background:#eef3f8;color:#0f1e2e;padding:6px 14px;font:inherit;cursor:pointer}#aidlg .rk button:disabled{opacity:.5}#aidlg .xt{background:#f4f7fa;border-radius:10px;padding:8px 10px;margin:6px 0;color:#0f1e2e}#aidlg .wzf input{width:100%;box-sizing:border-box;margin:6px 0}'+
'#aidlg .tgd{display:flex;align-items:center;gap:6px;margin:6px 4px 0;font-size:12px;color:#5b6b7c;cursor:pointer}#aidlg .tgd[hidden]{display:none}#aidlg .tgd input{width:16px;height:16px;margin:0;accent-color:#f5873e}'+
'#aidlg .rl{margin-top:6px;display:flex;flex-direction:column;gap:4px;font-size:12px}#aidlg .rl div{display:flex;gap:8px;justify-content:space-between}'+
'</style>');
document.head.insertAdjacentHTML('beforeend','<style>'+
'.aicb{display:flex;flex-direction:column;gap:6px;background:#fff;border-radius:16px;padding:10px 8px 8px 12px;box-shadow:0 0 3px rgba(0,0,0,.03),0 2px 10px rgba(15,31,46,.06)}'+
'#pmaiw .aicb{background:#eef3f8;box-shadow:none}'+
'.aicb textarea{display:block;width:100%;box-sizing:border-box;height:66px;min-height:66px;max-height:200px;resize:none;border:0;background:none;padding:2px 4px 0 0;margin:0;font:400 16px/20px "Exo 2",Arial,sans-serif;color:#0f1e2e;caret-color:#f5873e;box-shadow:none}'+
'.aicb textarea::placeholder{color:#8a96a3}.aicb textarea:focus,.aicb textarea:focus-visible{outline:0!important;box-shadow:none!important}'+
'.aicr{display:flex;align-items:center;gap:8px;min-height:36px}.aicr .sp{flex:1}'+
'.aicr button{flex:none;width:36px;height:36px;border:0;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer;background:#eef3f8;color:#0f1e2e}'+
'#pmaiw .aicr button{background:#fff}.aicr button:focus-visible{outline:0}'+
'.aicr .g,#pmaiw .aicr .g{background:#0f1e2e;color:#fff}.aicr .g:disabled{opacity:.35}'+
'.aicr .x,.aicr .s,.aicr .d{display:none}.aicb.on .x,.aicb.on .s,.aicb.wt .x{display:flex}.aicb.on .d,.aicb.wt .d{display:flex}.aicb.on .m,.aicb.wt .m,.aicb.on .sp,.aicb.wt .sp{display:none}'+
'.aicr .d{flex:1;min-width:0;height:22px;overflow:hidden;align-items:center;justify-content:flex-end;gap:2px}'+
'.aicr .d b{flex:none;width:3px;height:3px;border-radius:2px;background:#8a96a3;transition:height .06s linear}'+
'.aicr .d:not(.lv) b{animation:aidt 1.2s ease-in-out infinite}.aicb.wt .d{opacity:.45}@keyframes aidt{0%,100%{height:3px}50%{height:9px}}'+
'.aiwd{display:flex;gap:6px;margin:0 0 6px}.aiwd:empty{display:none}'+
'.aiwd>div{flex:1 1 0;min-width:0;border-radius:10px;padding:2px 7px 3px;background:var(--wb);box-shadow:0 1px 3px rgba(15,31,46,.05)}'+
'.aiwd .h{font:400 10px/1.15 "Exo 2",Arial,sans-serif;color:#5b6b7c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.aiwd svg{display:none}'+
'.aiwd .v{margin-top:0;font:600 11px/1.2 "Exo 2",Arial,sans-serif;color:var(--wc);white-space:nowrap;font-variant-numeric:tabular-nums}.aiwd .v s{text-decoration:none;font-weight:400;font-size:10px;color:#8a96a3}'+
'.aiwd .s{display:none}'+
'.aiwd .b{margin-top:3px;height:2px;border-radius:2px;background:rgba(15,31,46,.08);overflow:hidden}.aiwd .b i{display:block;height:100%;border-radius:2px;background:var(--wc)}'+
'</style>');
const BARS=Array.from({length:40},(x,i)=>'<b style="animation-delay:-'+((40-i)*.06).toFixed(2)+'s"></b>').join('');
const BOX=(id,ph)=>'<div class="aicb" id="'+id.b+'"><textarea id="'+id.q+'" rows="3" enterkeyhint="send" autocomplete="off" placeholder="'+ph+'"></textarea><div class="aicr">'+
  '<button class="x" id="'+id.x+'" type="button" aria-label="Отменить запись"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>'+
  '<i class="d">'+BARS+'</i><span class="sp"></span>'+
  '<button class="m" id="'+id.m+'" type="button" aria-label="Сказать голосом"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></button>'+
  '<button class="s" id="'+id.s+'" type="button" aria-label="Закончить запись"><svg width="12" height="12" viewBox="0 0 12 12"><rect width="12" height="12" rx="2" fill="currentColor"/></svg></button>'+
  '<button class="g" id="'+id.g+'" type="button" aria-label="Спросить"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></div></div>';
const HG='<svg class="hg" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 1.5h6M3 10.5h6M3.5 1.5c0 2.6 2.5 3 2.5 4.5S3.5 7.9 3.5 10.5M8.5 1.5c0 2.6-2.5 3-2.5 4.5s2.5 1.9 2.5 4.5"/><path d="M4.4 10.1 6 8.6l1.6 1.5z" fill="currentColor" stroke="none"/></svg>';   // 08.12: песочные часы вместо счёта шагов
const ST8=b=>v=>{b.classList.toggle('on',v===true);b.classList.toggle('wt',v==='wt')};
const WAND='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f5873e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20 15 9"/><path d="m13.5 7.5 3 3"/><path d="M17 2.5v3M15.5 4h3M20.5 8v2.4M19.3 9.2h2.4M9.5 3v2M8.5 4h2"/></svg>';
const MIC='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>';
const UP='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
document.body.insertAdjacentHTML('beforeend','<dialog id="aidlg"><div class="ah"><div><b>Спросить 1С</b><small id="aisub"></small></div><div><button class="nw" id="ainew">Новый разговор</button><button id="aix" aria-label="Закрыть"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div></div><div class="ab" id="aib" tabindex="-1" autofocus></div><div class="af" id="aif"></div></dialog>');
const own=()=>{const P=asUser();return !!(P&&P.o&&!P.cl&&!IM)},gd=()=>{const P=asUser();return !!(P&&P.c&&(!P.o||IM)&&!P.cl)};let GOK=false,GT=null,GW=null;const may=()=>own()||(gd()&&GOK);   /* v2166 08.12 21:08Z, слово Артёма «Нет, за границей»: окно и генеральному директору (Ксения), после проверки страны сервером; v2167: кого пускать, решает Google (state), не флаг на телефоне */
const geo=async()=>{if(IM||own()||!gd()){GD={s:'skip'};return ''}if(GT&&GT.e>Date.now()+60000)return GT.t;const c=new AbortController();setTimeout(()=>c.abort(),20000);let hs=0;const r=window.__FRF?await window.__FRF('/geo',{headers:{'X-Code':(M.PU&&M.PU.c)||''},cache:'no-store',signal:c.signal}).then(r=>{hs=r.status;return r.json().catch(()=>null)}).catch(()=>null):null;GD=!r?{s:'net',hs}:!r.ok?{s:'bad',hs,m:String(r.message||'')}:{s:'ok',cc:String(r.cc||''),allow:!!r.allow,db:r.db,t:!!r.t};if(r&&r.ok&&r.t){GT={t:r.t,e:+String(r.t).split('.')[1]*1000||0};return r.t}return ''};
const gwhy=()=>{const d=GD||{};if(d.s==='net')return 'Наш сервер не ответил на проверку страны'+(d.hs?' (ошибка '+d.hs+')':'')+'.';if(d.s==='bad')return 'Наш сервер не подтвердил проверку страны'+(d.m?': '+d.m:d.hs?' (ошибка '+d.hs+')':'')+'.';if(d.s==='ok'&&!d.cc)return 'Наш сервер не определил страну по адресу'+(d.db===false?' (база стран не загружена)':'')+'.';if(d.s==='ok'&&!d.allow)return 'Сервер определил страну: '+d.cc+' (не разрешена).';if(d.s==='ok')return 'Сервер определил страну: '+d.cc+', но Google метку не принял.';if(d.s==='skip')return 'Проверка страны для этого кода не запускалась.';return 'Проверка страны ещё не запускалась.'};   /* v2273: одна понятная строка вместо «Окно доступно только из поддерживаемых стран.» */
const gchk=()=>{if(GW||!gd())return;GW=1;try{sessionStorage.removeItem('fr_aig')}catch(e){}/* v2270.4 09.12, Артём «не запоминай отказ»: проверка Google + /geo заново при каждом открытии */ai({a:'state'},30000).then(async s=>{if(!asUser())return;
    GOK=yesAI(s?.ok);const retry=$('frAiRetry');retry?.remove();
    if(!GOK&&$('frInbox')){
      const temporary=s?.net||s?.http===429||s?.http>=500;
      const message=document.createElement(temporary?'button':'p');message.id='frAiRetry';
      if(temporary){
        message.type='button';message.textContent='«Спросить 1С» не загрузилось. Повторить';
        message.onclick=()=>{if(gd()){message.disabled=true;GW=null;gchk()}}
      }else{message.setAttribute('role','status');message.textContent='Доступ к «Спросить 1С» не подтверждён.'}
      $('frInbox').prepend(message)
    }
    if(GOK){ST=s;wdu();if(s.tg)geo().then(g=>{if(g)ai({a:'tg',b:'geo',g},30000)})}/* v2272 09.12 Артём «Да, делай»: плашку решает только Google, страна проверяется при вопросе */const w=$('pmaiw');if(w)w.classList.toggle('ok',may())})};   /* 08.12 17:20Z, слово Артёма «Выключи»: окно только у владельца, пока нет проверки страны */   /* 08.12: владелец, генеральный, операторы, менеджеры; прибыль режет сервер */
function low(){const b=$('aib');if(!b)return;b.scrollTop=b.scrollHeight;requestAnimationFrame(()=>{b.scrollTop=b.scrollHeight})}   // 08.12: лента сразу внизу, без анимации
function add(cls,html){const d=document.createElement('div');d.className='p '+cls;d.innerHTML=html;$('aib').appendChild(d);low();return d}
function draw(){const b=$('aib');b.innerHTML='';
  if(!SHOW.length)add('h','<div class="ic">'+WAND+'</div><div class="h1">Что спросить у 1С?</div><div class="h2">Пиши или скажи простыми словами. Например: «Сколько продали в ноябре?», «Сколько должен Попов?», «Сколько свободно Taifun Duo?»</div><div class="h3">1С только читаю, ничего в ней не меняю.'+(db()?'<br><span class="tb">Сейчас включена тестовая 1С.</span>':'')+'</div>');
  SHOW.forEach(x=>put(x));
  if(busy&&WEL){b.appendChild(WEL);low()}
  const L=[...SHOW].reverse().find(x=>x.c!=='r'&&x.c!=='x');
  if(!busy&&L&&L.c==='q'&&L.id&&!L.x&&!L.d)add('w',HG+'<span>Жду ответ…</span>');   // v2164: ответ ещё в Google — часики, не ошибка
  else if(!busy&&L&&L.c==='q'){   // 08.12: вопрос остался без ответа (страница перезагрузилась или телефон её выгрузил) — не молчать
    const e=add('e','Ответ не дошёл: страница перезагрузилась или пропала связь. <button type="button" class="rq">Спросить ещё раз</button>');
    e.querySelector('.rq').onclick=()=>{if(busy)return;SHOW.length=SHOW.lastIndexOf(L);let i=MSG.length-1;while(i>=0&&!(MSG[i].role==='user'&&MSG[i].content===L.t))i--;if(i>=0)MSG.length=i;keep();draw();const q=$('aiq');if(q){q.value=L.t;ask()}}}}
function hk(a,q){const m=/^\s*\**Подсказка:\**\s*([^\n]{1,60})/i.exec(a||'');return m?m[1].replace(/[*_]/g,'').trim():'Ответ: '+String(q||'').replace(/\s+/g,' ').trim().slice(0,48)}   // v2163: вид подсказки для «нужны дальше?»
function rlh(L,pk){const ix=(pk&&pk.length?pk:(L||[]).map((x,i)=>i));return ix.length?'<div class="rl">'+ix.map(i=>'<div><span>'+esc((L||[])[i]||'')+'</span><button type="button" data-i="'+i+'">удалить</button></div>').join('')+'</div>':'<div class="rl"><div>Правил пока нет.</div></div>'}
function rlw(el,after){el.querySelectorAll('.rl button').forEach(b=>b.onclick=async()=>{b.disabled=true;const r=await ai({a:'aim',b:'del',i:+b.dataset.i});after(r)})}
function put(x){
  if(x.c==='a'){const d=add('a',fmt(x.t)+(x.h&&!/^\s*Такие данные здесь не показываются/.test(x.t)?'<p class="fb">'+(x.f?esc(x.f):'Такие подсказки вам нужны дальше? <button type="button" data-y="1">Да</button> · <button type="button" data-y="0">Нет</button>')+'</p>':''));
    if(x.h&&!x.f&&d.querySelector('.fb'))d.querySelectorAll('.fb button').forEach(b=>b.onclick=async()=>{const f=d.querySelector('.fb');f.textContent='…';const r=await ai({a:'aim',b:'fb',h:x.h,y:+b.dataset.y});x.f=r.ok?(r.said||'Учту.'):(r.message||'Не получилось.');keep();f.textContent=x.f});return d}
  if(x.c==='r'&&!x.s){const d=add('r','Запомнить как правило: «'+esc(x.t)+'»?<span class="rk"><button type="button" data-k="1">Правило</button><button type="button" data-k="0">Разово</button></span>');
    d.querySelectorAll('.rk button').forEach(b=>b.onclick=async()=>{d.querySelectorAll('.rk button').forEach(z=>z.disabled=true);let r={ok:true,said:'Хорошо, только в этот раз.'};if(b.dataset.k==='1')r=await ai({a:'aim',b:'keep',t:x.t});x.s=r.ok?(r.said||'Запомнил.'):(r.message||'Не получилось.');keep();d.className='p m';d.textContent=x.s});return d}
  if(x.c==='r')return add('m',esc(x.s));
  if(x.c==='x'&&!x.s){const d=add('r','<b>Отправить клиенту в MAX?</b><br>'+esc(x.nm)+' · +'+esc(x.ph)+'<div class="xt">'+esc(x.t).replace(/\n/g,'<br>')+'</div><span class="rk"><button type="button" data-k="1">Отправить в MAX</button><button type="button" data-k="0">Не отправлять</button></span>');   // v2165: КП в MAX через Wazzup — только по нажатию
    d.querySelectorAll('.rk button').forEach(b=>b.onclick=async()=>{d.querySelectorAll('.rk button').forEach(z=>z.disabled=true);let r={ok:true,said:'Не отправлял.'};
      if(b.dataset.k==='1'){d.querySelector('.rk').insertAdjacentHTML('beforeend','<span> Отправляю…</span>');r=await ai({a:'wz',b:'send',ph:x.ph,t:x.t},60000)}
      x.s=r.ok?(r.said||'Отправлено.')+' '+x.nm:r.net?'Нет связи с Google: не знаю, ушло ли сообщение. Проверь чат клиента в MAX, прежде чем отправлять снова.':'Не отправлено: '+(r.message||'ошибка.');keep();d.className='p m';d.textContent=x.s});return d}
  if(x.c==='x')return add('m',esc(x.s));
  if(x.c==='m'){const d=add('m',esc(x.t)+(x.rl?rlh(x.rl,x.pk):''));if(x.rl)rlw(d,r=>{x.t=r.ok?(r.said||'Удалил.'):(r.message||'Не получилось.');delete x.rl;delete x.pk;keep();d.innerHTML=esc(x.t)});return d}
  return add(x.c,x.c==='q'?esc(x.t):esc(x.t))}
async function rules(){const d=$('airl');if(!d)return;d.hidden=!d.hidden;if(d.hidden)return;d.innerHTML='…';const r=await ai({a:'aim',b:'get'});const fill=r=>{d.innerHTML=r.ok?'<b>Твои правила для окна</b>'+rlh(r.rules||[]):esc(r.message||'Не получилось.');rlw(d,r2=>fill(r2.ok?r2:r))};fill(r)}
function foot(){wdu();const f=$('aif');if(rec&&$('aicbx')&&ST&&ST.ok&&ST.has){const e=$('aiu');if(e){e.innerHTML=use();byw()}nqs();return}   // v2274: пока идёт запись голоса, поле не пересобираем — иначе запись теряется
  
  if(!ST){f.innerHTML='<p class="am">Проверяю ключ…</p>';return}
  if(!ST.ok){f.innerHTML='<p class="am">'+esc(ST.message||'Не получилось.')+'</p>';return}
  if(!ST.has){f.innerHTML=own()?'<div class="p h" style="margin:0 0 8px"><b>Нужен ключ OpenAI.</b> Он хранится только в твоём Google и обратно не показывается, видны только 4 последних знака.</div><div class="ak"><input id="aikey" type="password" autocomplete="off" placeholder="sk-…"><button class="gk" id="aiks">Сохранить</button></div><p class="am" id="aikm"></p><p class="am"><button id="aibr">Мозг: ChatGPT или Claude</button></p><div class="aby" id="aibp" hidden></div>':'<p class="am">Готовность помощника к ответу не подтверждена.</p>';
    const s=$('aiks');if(s)s.onclick=saveKey;const b0=$('aibr');if(b0)b0.onclick=brp;return}
  f.className='af';f.innerHTML='<div class="aiwd">'+wd()+'</div>'+BOX({b:'aicbx',q:'aiq',x:'aicx',m:'aimic',s:'aics',g:'aigo'},'Вопрос по 1С')+'<p class="mm" id="aimm"></p><p class="aq" id="ainq"></p><p class="am"><span id="aiu">'+use()+'</span>'+(own()&&ST.aim?'<button id="airb">Правила</button>':'')+(own()?'<button id="aich">Сменить ключ</button>':'')+(own()&&ST.br?'<button id="aibr">Мозг</button>':'')+(own()&&ST.wzk?'<button id="aiwb">MAX</button>':'')+(ST.tg?'<button id="aitgb">Telegram</button>':'')+(own()&&ST.gem?'<button id="aigmb">Голос</button>':'')+'</p><label class="tgd" id="aitgd"'+(ST.tgme?'':' hidden')+'><input type="checkbox" id="aitgc"'+(ST.tgdup?' checked':'')+'>Дублировать в Telegram</label><div class="aby" id="aibp" hidden></div><div class="aby" id="aiby" hidden></div><div class="aby" id="airl" hidden></div><div class="aby wzf" id="aiwz" hidden></div><div class="aby wzf" id="aitg" hidden></div><div class="aby wzf" id="aigm" hidden></div>';
  const q=$('aiq');q.oninput=()=>{q.style.height='auto';q.style.height=Math.min(200,Math.max(66,q.scrollHeight))+'px';drs()};if(!q.value){q.value=drg('a');if(q.value)q.oninput()}
  q.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!('ontouchstart' in window)){e.preventDefault();ask()}};
  $('aigo').onclick=()=>{if(rec&&rec.send){rec.send();return}ask()};$('aimic').onclick=mic;$('aics').onclick=()=>{if(rec)rec.stop()};$('aicx').onclick=()=>{if(rec)rec.abort()};byw();const rb=$('airb');if(rb)rb.onclick=rules;const ch=$('aich');if(ch)ch.onclick=()=>{ST.has=false;foot()};const wb=$('aiwb');if(wb)wb.onclick=wzp;const tb=$('aitgb');if(tb)tb.onclick=tgp;const gb=$('aigmb');if(gb)gb.onclick=gmp;const tc=$('aitgc');if(tc)tc.onchange=tgdup;const bb=$('aibr');if(bb)bb.onclick=brp;nqs()}   // v2274: ↑ не выключается, пока окно думает
let rec=null;
function hear(q,on,say,fire){say('');
  if(rec){try{rec.stop()}catch(e){}return}
  if(window.MediaRecorder&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){rec0(q,on,say,fire);return}
  const S=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!S){say('Здесь голосовой ввод не работает. Нажми микрофон на клавиатуре.');return}
  const base=q.value.trim()?q.value.trim()+' ':'';
  try{rec=new S()}catch(e){rec=null;say('Голосовой ввод не запустился. Нажми микрофон на клавиатуре.');return}
  rec.lang='ru-RU';rec.interimResults=true;rec.continuous=true;   // v2158: не обрывать на паузе
  rec.maxAlternatives=1;
  rec.onresult=e=>{let t='';for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;q.value=base+t;if(q.oninput)q.oninput()};
  rec.onerror=e=>{const c=e&&e.error;
    say(c==='not-allowed'||c==='service-not-allowed'?'Нет доступа к микрофону. Разреши микрофон для Safari и включи Диктовку в настройках iPhone.':c==='no-speech'?'Ничего не услышала. Нажми микрофон и скажи ещё раз.':c==='aborted'?'':'Голосовой ввод не сработал. Нажми микрофон на клавиатуре.')};
  let snd=0;rec.send=()=>{snd=1;try{rec.stop()}catch(e){}};
  rec.onend=()=>{rec=null;on(false);if(snd&&fire)fire();else if(!('ontouchstart' in window))q.focus({preventScroll:true})};
  try{rec.start();on(true)}catch(e){rec=null;on(false);say('Голосовой ввод не запустился. Нажми микрофон на клавиатуре.')}}
/* v2158 (Артём 08.12: «нажать и говорить, сколько он хочет. И молчать, сколько он хочет»): запись НЕ останавливается ни по тишине, ни по времени —
   только кнопками ■ и ↑. Запись режется на куски по 5 минут (каждый распознаётся отдельно, тексты склеиваются), поток текста на лету
   переподключается сам, если OpenAI его закроет. Было: сама заканчивалась после паузы ~2 с, кнопками ■ и ↑, не дольше 30 с. 08.12 v2155: полоски прыгают под громкость голоса;
   у владельца текст набивается на лету (поток OpenAI gpt-live-transcribe, ключ на минуту выдаёт Google, ключ OpenAI в браузер не попадает).
   Параллельно идёт обычная запись: если поток не подключился или не дал итог за 7 с, текст распознаётся из записи, как в v2154. */
function rec0(q,on,say,fire){const org=q.value,base=q.value.trim()?q.value.trim()+' ':'',ph=q.placeholder,MR=window.MediaRecorder,box=q.closest('.aicb'),dl=box&&box.querySelector('.d'),bars=dl?Array.prototype.slice.call(dl.children):[],hist=bars.map(()=>0);
  let st=null,mr=null,ch=[],ac=null,tm=0,iv=0,wd=0,dead=false,snd=false,fin=false,ty='',lv=null,segs=[],roll=false,pre='';
  const flat=()=>{if(dl)dl.classList.remove('lv');bars.forEach(b=>{b.style.height=''})};
  const lclose=()=>{if(!lv)return;const L=lv;L.gone=1;try{L.dc&&L.dc.close()}catch(e){}try{L.pc&&L.pc.close()}catch(e){}};
  const end=()=>{clearInterval(tm);clearTimeout(wd);clearInterval(iv);lclose();try{ac&&ac.close()}catch(e){}ac=null;if(st)st.getTracks().forEach(t=>t.stop());st=null;flat()};
  const back=()=>{q.placeholder=ph};
  const put=t=>{q.value=t;if(q.oninput)q.oninput()};
  const quit=m=>{end();rec=null;on(false);back();if(m)say(m)};
  const cur=L=>L?(L.fin!=null&&L.fin!==''?L.fin:L.ord.map(i=>L.txt[i]).join('').trim()):'';
  const show=()=>{if(dead||!lv||lv.gone)return;const t=(pre+' '+lv.ord.map(i=>lv.txt[i]).join('')).trim();if(t)put(base+t)};
  const lfin=()=>new Promise(res=>{const L=lv;let k=0;const f=v=>{if(k)return;k=1;clearTimeout(z);L.wait=null;res(v)};L.wait=f;
    const z=setTimeout(()=>f(L.fin),7000);if(L.fin!=null&&L.cm){f(L.fin);return}
    setTimeout(()=>{if(k)return;try{L.cm=1;L.dc.send(JSON.stringify({type:'input_audio_buffer.commit'}))}catch(e){f(null)}},350)});
  const lstart=async s=>{const P=window.RTCPeerConnection;if(!P||!(own()||gd())||!s.getAudioTracks||!s.getAudioTracks().length)return;
    const L=lv={ok:false,txt:{},ord:[],fin:null,wait:null,cm:0,gone:0};
    try{const k=await Promise.race([stt({a:'rt'}),new Promise(z=>setTimeout(()=>z({}),6000))]);
      if(fin||dead||L.gone||!k||!k.ok||!k.value)return;
      const pc=L.pc=new P(),dc=L.dc=pc.createDataChannel('oai-events');pc.addTrack(s.getAudioTracks()[0],s);
      dc.onopen=()=>{L.ok=true};
      dc.onclose=()=>{L.ok=false;if(L.wait){L.wait(L.fin);return}
        if(!fin&&!dead&&!L.gone&&st){const t=cur(L);if(t)pre=(pre+' '+t).trim();L.gone=1;lstart(st)}};   // OpenAI закрыл поток посреди речи — подключаемся заново, текст сохраняется
      dc.onmessage=e=>{let v;try{v=JSON.parse(e.data)}catch(x){return}const T=v&&v.type||'';
        if(T==='conversation.item.input_audio_transcription.delta'){const i=v.item_id||'_';if(!(i in L.txt)){L.txt[i]='';L.ord.push(i)}L.txt[i]+=v.delta||'';show()}
        else if(T==='conversation.item.input_audio_transcription.completed'){const t=String(v.transcript||'').trim();L.fin=L.fin?(t?L.fin+' '+t:L.fin):t;if(L.wait&&L.cm)L.wait(L.fin)}
        else if(T==='conversation.item.input_audio_transcription.failed'||(T==='error'&&L.cm)){if(L.wait)L.wait(null)}};
      const of=await pc.createOffer();await pc.setLocalDescription(of);
      const r=await Promise.race([fetch('https://api.openai.com/v1/realtime/calls',{method:'POST',body:of.sdp,headers:{Authorization:'Bearer '+k.value,'Content-Type':'application/sdp'}}),new Promise((z,n)=>setTimeout(()=>n(new Error('t')),8000))]);
      if(!r.ok)throw new Error('sdp '+r.status);const sd=await r.text();if(L.gone)return;
      await pc.setRemoteDescription({type:'answer',sdp:sd})}
    catch(e){L.ok=false;try{L.pc&&L.pc.close()}catch(x){}}};
  const done=async()=>{if(fin)return;fin=true;clearInterval(tm);clearTimeout(wd);clearInterval(iv);flat();if(dead){end();rec=null;on(false);back();return}
    q.placeholder=snd?'Распознаю голос… Спрошу сразу, как распознаю':'Распознаю голос…';on('wt');
    const lt=(pre+' '+cur(lv)).trim();let t='',kick=null;const kp=new Promise(z=>{kick=z}),T0=Date.now(),CAP=60000;   // v2274: распознавание не дольше 60 с
    rec={stop(){},abort(){dead=true;rec=null;on(false);back();put(org);if(lv&&lv.wait)lv.wait(null);kick({k:1})},send(){if(snd&&lt){kick({k:1});return}snd=true;q.placeholder='Распознаю голос… Спрошу сразу, как распознаю'}};   // v2274: ↑ во время распознавания видно срабатывает; второе нажатие — сразу отправить то, что уже распознано на лету
    // v2274: поток на лету подключается через 1–3 с и не слышит начало фразы («какая выручка за сегодня» → «Подскажи сегодня»). Итог — из полной записи; поток — подсказка на экране и запасной текст
    end();if(dead)return;

    {const tp=((mr&&mr.mimeType)||ty||'audio/mp4').split(';')[0];if(ch.length)segs.push(new Blob(ch,{type:tp}));ch=[];
      const bs=segs.filter(b=>b.size>=2000);
      if(!bs.length&&!lt){rec=null;on(false);back();put(org);say('Ничего не услышала. Нажми микрофон и скажи ещё раз.');return}
      const parts=[];let bad='';
      for(let n=0;n<bs.length;n++){const bl=bs[n];if(bs.length>1)q.placeholder='Распознаю голос… '+(n+1)+' из '+bs.length;
        const au=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(String(f.result).split(',')[1]||'');f.onerror=()=>r('');f.readAsDataURL(bl)});
        const r=!au?{ok:false,message:'Запись не получилась. Скажи ещё раз.'}:await Promise.race([stt({au,mt:bl.type}),kp,new Promise(z=>setTimeout(()=>z({ok:false,to:1,message:'Голос не распознался за минуту. Скажи ещё раз или напиши.'}),Math.max(1000,CAP-(Date.now()-T0))))]);
        if(dead)return;if(r.k||r.to){if(r.k||lt){parts.length=0;if(lt)parts.push(lt);bad=''}else bad=r.message;break}
        if(r.ok&&String(r.text||'').trim())parts.push(String(r.text).trim());else if(!r.ok)bad=r.message||'Голос не распознался.'}
      t=parts.join(' ').trim();if(!t&&lt){t=lt;bad=''}
      if(!t){rec=null;on(false);back();put(org);say(bad||'Ничего не услышала. Нажми микрофон и скажи ещё раз.');return}
      if(bad)say('Часть записи не распозналась: '+bad)}
    rec=null;back();on(false);put(base+t);if(snd&&fire)fire();else if(!('ontouchstart' in window))q.focus({preventScroll:true})};
  const stop=()=>{if(fin)return;roll=false;if(!mr){dead=true;return}try{if(mr.state!=='inactive'){try{mr.requestData()}catch(e){}mr.stop()}}catch(e){}clearTimeout(wd);wd=setTimeout(done,2000)};
  rec={stop,abort(){dead=true;if(!mr){quit('');put(org);return}put(org);stop()},send(){snd=true;stop()}};
  const AC=window.AudioContext||window.webkitAudioContext;
  try{if(AC){ac=new AC();if(ac.resume)ac.resume().catch(()=>{})}}catch(e){ac=null}   // создаётся в самом нажатии, иначе iPhone его не запустит
  q.placeholder='Говорите… Закончили — нажмите ↑';on(true);
  navigator.mediaDevices.getUserMedia({audio:true}).then(async s=>{st=s;if(dead){quit('');return}
    ty=['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus'].find(t=>MR.isTypeSupported&&MR.isTypeSupported(t))||'';
    const mk=()=>{let m;try{m=ty?new MR(s,{mimeType:ty}):new MR(s)}catch(e){m=new MR(s)}
      m.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
      m.onstop=()=>{if(roll&&!fin&&!dead&&st){roll=false;segs.push(new Blob(ch,{type:(m.mimeType||ty||'audio/mp4').split(';')[0]}));ch=[];mr=mk();mr.start(250);return}
        clearTimeout(wd);done()};
      return m};
    mr=mk();mr.start(250);
    tm=setInterval(()=>{if(fin||dead||!mr||mr.state==='inactive')return;roll=true;try{mr.requestData()}catch(e){}try{mr.stop()}catch(e){roll=false}},300000);   // кусок 5 минут: распознаётся отдельно
    lstart(s);   // текст на лету (только владелец); не мешает записи
    try{ // детектор тишины и полоски: звук могли «приостановить», будим его и после разрешения микрофона
      if(ac&&ac.state!=='running'){try{await Promise.race([ac.resume(),new Promise(z=>setTimeout(z,600))])}catch(e){}}
      if(AC&&(!ac||ac.state!=='running')){try{ac&&ac.close()}catch(e){}try{ac=new AC();await Promise.race([ac.resume(),new Promise(z=>setTimeout(z,600))])}catch(e){}}
      if(fin||!st||!ac)return;
      const an=ac.createAnalyser();an.fftSize=1024;ac.createMediaStreamSource(s).connect(an);const d=new Float32Array(an.fftSize),db=new Uint8Array(an.fftSize);
      let fl=.008;
      iv=setInterval(()=>{if(fin)return;if(ac.state!=='running'){try{ac.resume()}catch(e){}return}
        let x=0;if(an.getFloatTimeDomainData){an.getFloatTimeDomainData(d);for(let i=0;i<d.length;i++)x+=d[i]*d[i];x=Math.sqrt(x/d.length)}
        else{an.getByteTimeDomainData(db);for(let i=0;i<db.length;i++){const v=(db[i]-128)/128;x+=v*v}x=Math.sqrt(x/db.length)}
        fl=x<fl?x:Math.min(.05,fl+(x-fl)*.001);   // уровень шума: быстро вниз, очень медленно вверх (речь его не поднимает)
                if(bars.length){if(!dl.classList.contains('lv'))dl.classList.add('lv');   // полоски: новая справа, старые бегут влево
          const v=Math.max(0,Math.min(1,20*Math.log10(Math.max(x,1e-5)/(Math.max(fl,.002)*1.6))/24));hist.shift();hist.push(v);
          for(let i=0;i<bars.length;i++)bars[i].style.height=(3+Math.round(hist[i]*17))+'px'}},50)}catch(e){}   // v2158: тишина запись не останавливает
  }).catch(e=>{const n=e&&e.name;
    quit(n==='NotAllowedError'||n==='SecurityError'?'Нет доступа к микрофону. Разреши микрофон для этого сайта: Настройки iPhone → Safari → Микрофон.':'Микрофон не включился. Нажми микрофон на клавиатуре.')})}
function mic(){hear($('aiq'),ST8($('aicbx')),s=>{const m=$('aimm');if(m)m.textContent=s},()=>ask())}
function usd(v){return String((+v||0).toFixed(2)).replace('.',',')}
/* v2290 10.12 Артём «нарисовать наверху над полем ввода… пиктограммки цветные… сколько за сегодня сколько осталось… и сколько вопросов можно задавать в день»: цветные плашки над полем, в плашке и в большом окне */
const WI={q:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
 d:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M14.8 9.3c-.5-.9-1.6-1.4-2.8-1.4-1.6 0-2.8.8-2.8 2.1 0 2.9 5.8 1.5 5.8 4.3 0 1.3-1.3 2.1-3 2.1-1.3 0-2.5-.6-3-1.6M12 6v1.9M12 16.4v1.6"/></svg>',
 m:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'};
const WT={n:['#2b6cb0','#eaf1fa'],g:['#2e9e5b','#e9f6ee'],a:['#c97a12','#fdf3e2'],r:['#d64545','#fdecec']};
function wtn(left,max){if(!(max>0))return 'n';const f=left/max;return f>.4?'g':f>.15?'a':'r'}
function wch(ic,h,v,s,t,pc){const c=WT[t]||WT.n;return '<div style="--wc:'+c[0]+';--wb:'+c[1]+'"><div class="h">'+(WI[ic]||'')+h+'</div><div class="v">'+v+'</div><div class="s">'+s+'</div>'+(pc!=null?'<div class="b"><i style="width:'+Math.max(0,Math.min(100,pc))+'%"></i></div>':'')+'</div>'}
function n0(v){return String(Math.round(+v||0))}
function n1(v){return String(Math.round((+v||0)*10)/10).replace('.',',')}   // 23.12 Артём: чертёж = 0,3 вопроса
function wd(){if(!ST||!ST.ok||!ST.has)return '';const allq=+ST.allq||0,myq=+ST.myq||0,qm=+ST.qmax||0,du=+(ST.all!=null?ST.all:(ST.today||{}).usd)||0,dm=+ST.maxusd||0;   /* 10.12 Артём: общий лимит на всех; у каждого — сколько задал сам и сколько осталось на всех; мелко, как «Ваш доход» */
    const ql=Math.max(0,qm-allq),dl=Math.max(0,dm-du);
    if(ST.br){const mu=+ST.my||0;return wch('','Списано сегодня',n1(myq)+(qm?' <s>из '+n0(qm)+'</s>':''),'',qm?wtn(qm-myq,qm):'n',qm?100*myq/qm:null)+(dm?wch('','Ты потратил',usd(mu)+' $ <s>из '+n0(dm)+' $ в день</s>','',wtn(dm-mu,dm),100*mu/dm):'')}   /* 21.12 Артём: «напиши… какое общее количество вопросов на день выделяется и сколько вопросов я потратил… Сотрудников… убирай. Меня контролируй» — у владельца только его счёт против нормы, без блокировки */
    return wch('','Списано сегодня',n1(myq),'','n')+(qm?wch('','Вопросов осталось',n1(ql)+' <s>из '+n0(qm)+'</s>','',wtn(ql,qm),100*allq/qm):'')+(dm?wch('','Денег осталось',usd(dl)+' $ <s>из '+n0(dm)+' $ в день</s>','',wtn(dl,dm),100*du/dm):'')}
  function wdu(){const h=wd();document.querySelectorAll('.aiwd').forEach(e=>{e.innerHTML=h})}
function use(){if(!ST||IM)return '';const u=ST.today||{},all=ST.all!=null?ST.all:u.usd;return (own()?(ST.cl?esc(ST.brain||'Claude'):'Ключ …'+esc(ST.tail||''))+' · ':'')+'Сегодня: ты '+usd(ST.my)+' $'+(ST.br?(ST.maxusd?' из '+ST.maxusd+' $':''):' · всего '+usd(all)+(ST.maxusd?' из '+ST.maxusd:'')+' $')+(own()&&(ST.byd||ST.bym)?' <button id="aibyb">по людям</button>':'')}
function byl(){if(!ST||!own())return '';const r=L=>(L||[]).length?(L||[]).map(x=>'<div>'+esc(x.n)+' — '+usd(x.usd)+' $</div>').join(''):'<div>пока ничего</div>';return '<b>За сегодня</b>'+r(ST.byd)+'<b>За месяц'+(ST.mon!=null?' (всего '+usd(ST.mon)+' $)':'')+'</b>'+r(ST.bym)}
function byw(){const b=$('aibyb');if(b)b.onclick=()=>{const d=$('aiby');if(!d)return;d.hidden=!d.hidden;if(!d.hidden)d.innerHTML=byl()}}
function cnt(r){if(!ST||!r)return;['my','all','byd','bym','mon','myq','allq','qmax','monmax'].forEach(k=>{if(r[k]!==undefined)ST[k]=r[k]});wdu();const e=$('aiu');if(e){e.innerHTML=use();byw()}const b=$('aiby');if(b&&!b.hidden)b.innerHTML=byl()}
async function brp(){const d=$('aibp');if(!d)return;d.hidden=!d.hidden;if(d.hidden)return;d.innerHTML='Проверяю…';   // v93 09.12: кто отвечает в окне — ChatGPT или Claude; ключ Anthropic только у владельца, хранится в Google
  const r=await ai({a:'brain',b:'st'},30000);if(!r.ok){d.innerHTML=esc(r.message||'Не получилось.');return}
  const opt=(p,t)=>'<button class="'+(r.prov===p?'gk':'')+'" data-p="'+p+'"'+(r.prov===p?' disabled':'')+'>'+t+'</button> ';
  d.innerHTML='<b>Мозг окна</b><br>Сейчас отвечает: '+esc(r.n||'')+'<br>'+opt('oai','ChatGPT')+opt('opus','Claude Opus')+opt('sonnet','Claude Sonnet (быстрее)')+
   '<br>Ключ Anthropic: '+(r.ant?'…'+esc(r.tail||'')+(r.at?' · '+esc(r.at):''):'не введён')+
   '<input id="ank" type="password" autocomplete="off" placeholder="sk-ant-…"><button class="gk" id="ans">Сохранить ключ</button>'+(r.ant?' <button id="and">Удалить ключ</button>':'')+'<p class="am" id="anm"></p>';
  const go=async(x,w)=>{const m=$('anm');m.textContent=w;const y=await ai(x,30000);m.textContent=y.ok?(y.said||'Готово.'):(y.message||'Не получилось.');if(y.ok){ST=await ai({a:'state'});foot();const d2=$('aibp');if(d2){d2.hidden=true;brp()}}};
  d.querySelectorAll('button[data-p]').forEach(b=>b.onclick=()=>go({a:'brain',b:'set',p:b.dataset.p},'Переключаю…'));
  $('ans').onclick=()=>{const i=$('ank'),v=i.value.trim();i.value='';if(!v){$('anm').textContent='Вставь ключ.';return}go({a:'brain',b:'key',v},'Проверяю ключ в Anthropic…')};
  const dl=$('and');if(dl)dl.onclick=()=>go({a:'brain',b:'key',v:''},'Удаляю…')}
async function wzp(){const d=$('aiwz');if(!d)return;d.hidden=!d.hidden;if(d.hidden)return;d.innerHTML='Проверяю Wazzup…';   // v2165: ключ Wazzup — только владелец, хранится в Google
  const r=await ai({a:'wz',b:'st'},30000);const ch=(r.ch||[]).map(c=>'Номер MAX'+(c.num?' +'+esc(c.num):'')+': '+esc(c.st)).join('<br>');
  d.innerHTML='<b>Отправка КП в MAX через Wazzup</b><br>'+(r.on?(r.ok?(ch||'В Wazzup не подключён ни один номер MAX.')+(r.tail?'<br>Ключ …'+esc(r.tail):''):esc(r.message||'Не получилось.')):'Выключена: ключа Wazzup нет.')+
   '<input id="wzk" type="password" autocomplete="off" placeholder="Ключ API из Wazzup"><button class="gk" id="wzs">Сохранить ключ</button>'+(r.on?' <button id="wzd">Удалить ключ</button>':'')+'<p class="am" id="wzm"></p>';
  const sv=async v=>{const m=$('wzm');m.textContent='Проверяю ключ в Wazzup…';const x=await ai({a:'wz',b:'key',v},30000);m.textContent=x.ok?(x.said||'Готово.'):(x.message||'Не получилось.');if(x.ok){if(ST)ST.wz=x.on?1:0;d.hidden=true;setTimeout(wzp,300)}};
  $('wzs').onclick=()=>{const v=$('wzk').value.trim();if(!v){$('wzm').textContent='Вставь ключ.';return}sv(v)};const dl=$('wzd');if(dl)dl.onclick=()=>sv('')}
/* v2270.2 09.12, Артём: «чтобы сам пользователь назначал… будет дублирование или нет, а назначал он это на сайте» — галочка у того, чей Telegram привязан к боту: его вопросы и ответы с сайта копией приходят в Telegram */
function tgme(on,dup){if(!ST)return;ST.tgme=on?1:0;if(dup!==undefined)ST.tgdup=dup?1:0;const l=$('aitgd'),c=$('aitgc');if(l)l.hidden=!ST.tgme;if(c)c.checked=!!ST.tgdup}
async function tgdup(){const c=$('aitgc'),m=$('aimm');if(!c)return;const v=c.checked;c.disabled=true;if(m)m.textContent='';const r=await ai({a:'tg',b:'dup',v:v?1:0},30000);c.disabled=false; if(r.ok){ST.tgdup=r.dup?1:0;c.checked=!!r.dup}else{c.checked=!v;if(m)m.textContent=r.message||'Не получилось.'}}
async function tgp(){const d=$('aitg');if(!d)return;d.hidden=!d.hidden;if(d.hidden)return;d.innerHTML='Проверяю бота…';   // v2270.1 09.12: Telegram-бот окна — токен только у владельца, хранится в Google
  const r=await ai({a:'tg',b:'state'},30000);if(!r.ok){d.innerHTML=esc(r.message||'Не получилось.');return}tgme(r.on&&r.mine,r.dup);
  let h='<b>Telegram-бот «Спросить 1С»</b>';
  if(!r.on&&!own())h+='Бот пока не подключён.';   // 09.12: сотрудник — только своя привязка, без токена
  else if(r.on&&!r.own){h+='Бот @'+esc(r.bot)+'. В нём те же права, что у тебя в окне на сайте.';
    if(r.mine)h+='<br>Твой Telegram привязан. Пиши боту вопросы по 1С. <button id="tgu">Отвязать</button>';
    else{const l=await ai({a:'tg',b:'link',g:await geo()},30000);h+=l.ok&&l.url?'<br><a class="gk" id="tgl" href="'+esc(l.url)+'" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;text-decoration:none;margin-top:6px">Привязать мой Telegram</a><br>Откроется Telegram, нажми там «Запустить». Ссылка действует 15 минут.':'<br>'+esc(l.message||'Ссылка не получилась.')}}
  else if(!r.on)h+='Бот выключен. Вставь токен, который дал BotFather. Он хранится только в твоём Google, обратно не показывается.<input id="tgk" type="password" autocomplete="off" placeholder="Токен от BotFather"><button class="gk" id="tgs">Сохранить токен</button>';
  else{h+='Бот @'+esc(r.bot)+' подключён · токен …'+esc(r.tail)+'<br>'+(r.hook?'<span style="color:#d0453a">'+esc(r.hook)+'</span>':'Связь Telegram → Google в порядке.');
    if(r.mine)h+='<br>Твой Telegram привязан. Пиши боту вопросы по 1С. <button id="tgu">Отвязать</button>';
    else{const l=await ai({a:'tg',b:'link'},30000);h+=l.ok&&l.url?'<br><a class="gk" id="tgl" href="'+esc(l.url)+'" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;text-decoration:none;margin-top:6px">Привязать мой Telegram</a><br>Откроется Telegram, нажми там «Запустить». Ссылка действует 15 минут.':'<br>'+esc(l.message||'Ссылка не получилась.')}
    h+='<br><button id="tgd">Удалить токен</button><div id="mtkx"></div>'}
  d.innerHTML=h+'<p class="am" id="tgm"></p>';
  const sv=async v=>{const m=$('tgm');m.textContent=v?'Проверяю токен в Telegram…':'Удаляю…';const x=await ai(v?{a:'tg',b:'key',v}:{a:'tg',b:'del'},30000);const i=$('tgk');if(i)i.value='';m.textContent=x.ok?(x.said||'Готово.'):(x.message||'Не получилось.');if(x.ok){d.hidden=true;setTimeout(tgp,1200)}};
  const s=$('tgs');if(s)s.onclick=()=>{const v=$('tgk').value.trim();if(!v){$('tgm').textContent='Вставь токен.';return}sv(v)};
  const dl=$('tgd');if(dl)dl.onclick=()=>{if(confirm('Удалить токен? Бот перестанет отвечать.'))sv('')};
  const u=$('tgu');if(u)u.onclick=async()=>{const x=await ai({a:'tg',b:'unlink'},30000);$('tgm').textContent=x.ok?(x.said||'Готово.'):(x.message||'Не получилось.');d.hidden=true;setTimeout(tgp,800)}
  mtkp()}
/* v2319 21.12, Артём: «сводку делал… по вечерам… когда кто-то зашел, не по прямой ссылке», «по каким запросам приходили и что делали на сайте» — ключ Яндекса (Метрика + Вебмастер) только у владельца, хранится в Google (Mtk.gs), сводка приходит в этот бот */
async function mtkp(){const x=$('mtkx');if(!x)return;const T='<b>Вечерняя сводка по сайту</b>';x.innerHTML=T+'Проверяю…';const r=await ai({a:'mtk',b:'state'},30000);
  if(!r.ok){x.innerHTML=T+esc(r.message||'Не получилось.');return}
  let h=T;
  if(!r.has)h+='Сводка из Яндекс Метрики приходит в этот бот. Вставь ключ со страницы Яндекса (можно весь адрес страницы). Он хранится только в твоём Google, обратно не показывается.<input id="mtkk" type="password" autocomplete="off" placeholder="Ключ Яндекса"><button class="gk" id="mtks">Сохранить ключ</button>';
  else h+='Ключ …'+esc(r.tail)+(r.saved?' · сохранён '+esc(r.saved):'')+(r.exp?' · действует до '+esc(r.exp):'')+'<label class="tgd"><input type="checkbox" id="mtkon"'+(r.on?' checked':'')+'>Присылать каждый вечер около 21:00</label><button id="mtkn">Прислать сейчас</button> <button id="mtkd">Удалить ключ</button>'+(r.last?'<br>Последняя: '+esc(r.last):'');
  x.innerHTML=h+'<p class="am" id="mtkm"></p>';
  const m=$('mtkm'),go=async(b,w)=>{m.textContent=w;const y=await ai(Object.assign({a:'mtk'},b),120000);m.textContent=y.ok?(y.said||'Готово.'):(y.message||'Не получилось.');return y};
  const s=$('mtks');if(s)s.onclick=async()=>{const v=$('mtkk').value.trim();if(!v){m.textContent='Вставь ключ.';return}s.disabled=true;const y=await go({b:'key',v},'Проверяю ключ в Метрике и собираю пробную сводку…');const i=$('mtkk');if(i)i.value='';s.disabled=false;if(y.ok){const t=m.textContent;await mtkp();const mm=$('mtkm');if(mm)mm.textContent=t}};
  const c=$('mtkon');if(c)c.onchange=async()=>{c.disabled=true;const y=await go({b:'on',v:c.checked?1:0},'Сохраняю…');if(!y.ok)c.checked=!c.checked;c.disabled=false};
  const n=$('mtkn');if(n)n.onclick=async()=>{n.disabled=true;await go({b:'now'},'Собираю сводку…');n.disabled=false};
  const dl=$('mtkd');if(dl)dl.onclick=async()=>{if(!confirm('Удалить ключ Метрики? Сводка перестанет приходить.'))return;const y=await go({b:'del'},'Удаляю…');if(y.ok){const t=m.textContent;await mtkp();const mm=$('mtkm');if(mm)mm.textContent=t}}}
/* v2291 10.12, Артём «Да, Gemini»: голос распознаёт Gemini — ключ из AI Studio вводит только владелец, хранится только в Google */
async function gmp(){const d=$('aigm');if(!d)return;d.hidden=!d.hidden;if(d.hidden)return;d.innerHTML='Проверяю…';
  const r=await ai({a:'gem',b:'state'},30000);if(!r.ok){d.innerHTML=esc(r.message||'Не получилось.');return}
  let h='<b>Голос через Gemini</b><br>';
  if(!r.on)h+='Вставь ключ из Google AI Studio. Он хранится только в твоём Google, обратно не показывается.<input id="gmk" type="password" autocomplete="off" placeholder="Ключ Gemini"><button class="gk" id="gms">Сохранить ключ</button>';
  else h+='Голос распознаёт Gemini · ключ …'+esc(r.tail)+'<br><button id="gmd">Удалить ключ</button>';
  d.innerHTML=h+'<p class="am" id="gmm"></p>';
  const sv=async v=>{const m=$('gmm');m.textContent=v?'Проверяю ключ в Google…':'Удаляю…';const x=await ai(v?{a:'gem',b:'key',v}:{a:'gem',b:'del'},30000);const i=$('gmk');if(i)i.value='';m.textContent=x.ok?(x.said||'Готово.'):(x.message||'Не получилось.');if(x.ok){d.hidden=true;setTimeout(gmp,1200)}};
  const s=$('gms');if(s)s.onclick=()=>{const v=$('gmk').value.trim();if(!v){$('gmm').textContent='Вставь ключ.';return}sv(v)};
  const dl=$('gmd');if(dl)dl.onclick=()=>{if(confirm('Удалить ключ Gemini? Голос снова пойдёт через OpenAI.'))sv('')}}
async function saveKey(){const i=$('aikey'),m=$('aikm'),v=i.value.trim();if(!v){m.textContent='Вставь ключ.';return}
  this.disabled=true;m.textContent='Проверяю ключ в OpenAI…';const r=await ai({a:'key',v});i.value='';
  if(!r.ok){m.textContent=r.message||'Не получилось.';this.disabled=false;return}
  ST=await ai({a:'state'});foot()}
function nqs(){const e=$('ainq');if(e)e.textContent=NQ.length?'Спрошу следом: '+NQ.map(x=>'«'+x+'»').join(', '):''}
function nqx(){if(busy||!NQ.length)return;const n=NQ.shift();nqs();setTimeout(()=>ask(n),0)}   // v2274: ответ пришёл — следующий вопрос уходит сам
async function ask(tx){if(!may()||!readyAI(ST))return;if(tx==null&&rec){try{rec.abort()}catch(e){}}{const m=$('aimm');if(m)m.textContent=''}const q=$('aiq'),t=String(tx!=null?tx:((q&&q.value)||'')).trim();if(!t)return;
  if(tx==null&&q){q.blur();q.value='';q.style.height='';drs();[0,300,900].forEach(ms=>setTimeout(()=>{const z=$('aiq');if(z&&z.value.trim()===t){z.value='';z.style.height='';drs()}},ms))}   // v2288 10.12 Артём «слово тест в поле так и осталось»: поле чистится при отправке; на iPhone клавиатура может вернуть слово после очистки — чистим ещё раз
  if(busy){NQ.push(t);nqs();return}   // v2274 (Артём 09.12): пока окно думает, вопрос можно задать — встаёт в очередь, текущий ответ не теряется
  busy=true;
  if(!SHOW.length)$('aib').innerHTML='';
  const Q={c:'q',t};if(ST&&ST.run){Q.id=nid();Q.at=Date.now()}   // v2164: номер вопроса — по нему Google хранит ответ
  SHOW.push(Q);add('q',esc(t));MSG.push({role:'user',content:t});keep();
  if(ST&&ST.aim&&/^\s*(запомни|забудь)/i.test(t)){const r=await ai({a:'aim',b:'say',t});   // v2163: «Запомни/Забудь» — сразу в память, модели не нужно
    if(r.ok&&r.memo!==false){Q.d=1;MSG.pop();const x={c:'m',t:r.said||'Готово.'};if(r.memo==='none'||r.memo==='many'){x.rl=r.rules||[];if(r.pick)x.pk=r.pick}SHOW.push(x);put(x);keep();busy=false;foot();low();nqx();return}}
  if(Q.id){const z=await runQ(Q,true);end();if(z==='x')draw();return}
  const w=add('w',HG+'<span>Думаю…</span>');WEL=w;let done=false;
  for(let i=0;i<MAXR&&!done;i++){
    const r=await ai({a:'ask',m:MSG,db:db()?'t':'',fin:i===MAXR-1?1:0,g:await geo()});
    if(!r.ok){w.remove();SHOW.push({c:'e',t:r.message||'Не получилось.'});add('e',esc(r.message||'Не получилось.'));if(r.nokey){ST.has=false}break}
    if(r.today&&ST)ST.today=r.today;cnt(r);MSG.push(r.msg);
    const tc=r.msg.tool_calls||[];
    if(!tc.length){w.remove();const a=r.msg.content||'Модель не ответила. Спроси ещё раз.',x={c:'a',t:a};if(ST&&ST.aim)x.h=hk(a,t);SHOW.push(x);put(x);done=true;break}
    w.querySelector('span').textContent='Читаю 1С…';
    const res=await Promise.all(tc.map(c=>{if(c.function&&c.function.name==='propose_rule'){let rt='';try{rt=String(JSON.parse(c.function.arguments||'{}').text||'').trim()}catch(e){}if(rt){const x={c:'r',t:rt.slice(0,300)};SHOW.push(x);put(x);$('aib').appendChild(w);keep()}return Promise.resolve({ok:true,shown:'Показал вопрос «Запомнить как правило?» с кнопками «Правило» и «Разово». Решит сам. В ответе этот вопрос не повторяй.'})}let p='';try{p=JSON.parse(c.function.arguments||'{}').path||''}catch(e){}return p?oq(p):Promise.resolve({ok:false,message:'Пустой путь.'})}));
    tc.forEach((c,j)=>MSG.push({role:'tool',tool_call_id:c.id,content:JSON.stringify(res[j]).slice(0,60000)}));
  }
  if(!done&&w.isConnected){w.remove()}
  end()}
function end(){WEL=null;while(MSG.length>60)MSG.shift();while(MSG.length&&MSG[0].role!=='user')MSG.shift();
  keep();busy=false;foot();low();const q2=$('aiq');if(q2&&!rec&&!('ontouchstart' in window))q2.focus({preventScroll:true});nqx()}
/* v2164: вопрос целиком в Google. send — отправить; без send — только забрать ответ (после перезагрузки, возврата в Safari) */
function nap(ms){return new Promise(r=>{let t;const v=()=>{if(!document.hidden){clearTimeout(t);document.removeEventListener('visibilitychange',v);r()}};t=setTimeout(()=>{document.removeEventListener('visibilitychange',v);r()},ms);document.addEventListener('visibilitychange',v)})}
async function runQ(Q,send){
  const w=add('w',HG+'<span>'+(send?'Думаю…':'Жду ответ…')+'</span>');WEL=w;const sp=w.querySelector('span');let fin=null,live=false;const t0=Date.now();
  const take=r=>{if(fin||!r)return;if(r.ok&&r.st==='done'){fin=r;return}if(r.ok&&r.st==='run'&&r.s)sp.textContent='Читаю 1С…';
    if(!r.ok&&!r.net&&!r.st)fin={ok:true,st:'done',res:'e',message:r.message,nokey:r.nokey}};   // отказ Google (ключ, лимит, страна) — сразу
  if(send){live=true;const g=await geo();ai({a:'run',qid:Q.id,m:MSG,db:db()?'t':'',g},420000).then(r=>{live=false;take(r)})}
  while(!fin){
    await nap(5000);if(fin)break;if(document.hidden)continue;
    const g=await ai({a:'got',qid:Q.id},30000);if(fin)break;
    if(g.ok&&g.st==='none'){if(!live&&Date.now()-(Q.at||0)>30000)fin={ok:true,st:'done',res:'x'}}   // Google вопроса не получал
    else take(g);
    if(!fin&&Date.now()-t0>480000)fin={ok:true,st:'done',res:'x'}}
  w.remove();WEL=null;
  if(fin.res==='x'){Q.x=1;keep();return 'x'}
  Q.d=1;if(fin.today&&ST)ST.today=fin.today;cnt(fin);ai({a:'state'},30000).then(s=>{if(s&&s.ok&&ST){if(s.today)ST.today=s.today;cnt(s)}});   /* 21.12 Артём «вопросики… не меняются»: ответ через run приходит без счётчиков — после ответа счётчики перечитываются (без модели, бесплатно) */
  const it=[];
  if(fin.res==='a'){(fin.show||[]).forEach(x=>it.push(x));const x={c:'a',t:fin.a||'Модель не ответила. Спроси ещё раз.'};if(ST&&ST.aim)x.h=hk(x.t,Q.t);it.push(x);
    if(fin.add&&fin.add.length)fin.add.forEach(m=>MSG.push(m));else MSG.push({role:'assistant',content:x.t})}
  else{it.push({c:'e',t:fin.message||'Не получилось.'});if(fin.nokey&&ST)ST.has=false}
  const i=SHOW.indexOf(Q),last=i===SHOW.length-1;SHOW.splice(i+1,0,...it);keep();   // ответ — на своём месте, сразу под вопросом
  if(last)it.forEach(x=>put(x));else draw();
  ai({a:'ack',qid:Q.id},30000)}
async function resume(){if(busy||!may()||!readyAI(ST)||!ST.run)return;
  const Q=SHOW.find(x=>x.c==='q'&&x.id&&!x.d&&!x.x);if(!Q)return;
  busy=true;foot();if($('aidlg').open)draw();const z=await runQ(Q,false);end();if(z==='x')draw();resume()}
function pend(L){(L||[]).forEach(p=>{if(!p||!p.qid||SHOW.some(x=>x.id===p.qid))return;   // ответ, который Google хранит, а телефон потерял (закрыли вкладку)
  SHOW.push({c:'q',t:p.q||'Вопрос',id:p.qid,at:0});MSG.push({role:'user',content:p.q||'Вопрос'})});keep()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)drs();else resume()});
window.addEventListener('pagehide',drs);
async function open(q){if(!may())return;if(rec){try{rec.abort()}catch(e){}}if(!$('aidlg').open)$('aidlg').showModal();draw();low();
  $('aisub').textContent=(db()?'Тестовая 1С':'Рабочая 1С')+' · только чтение';foot();ST=await ai({a:'state'});
  if(!asUser()){clearAssistant();return}
  if(!readyAI(ST)){
    if(q&&$('pmaiq')&&!$('pmaiq').value){$('pmaiq').value=q;drs()}
    foot();return
  }
  if(ST.run){const n=SHOW.length;pend(ST.pend);if(SHOW.length!==n)draw()}foot();resume();if(q)ask(q)}   // v2288: вопрос из плашки сразу в ленту (или в очередь, если окно думает), в поле не остаётся
$('aix').onclick=()=>{if(rec){try{rec.abort()}catch(e){}}$('aidlg').close()};
$('ainew').onclick=()=>{if(busy)return;MSG=[];SHOW=[];keep();draw()};
/* плашка 1А: карточка «Спросить 1С» с полем, микрофоном и кнопкой */
document.head.insertAdjacentHTML('beforeend','<style>'+
'#pmaiw{display:none}#pmaiw.ok.mg,.pm-cab:not(.pm-lock).pm-home #pmaiw.ok{display:block}#pmaiw .wrap{padding-block:14px 2px}#pmaiw.mg{margin:0 0 12px}'+
'#pmaiw .aipl{background:#fff;border-radius:16px;padding:14px;box-shadow:0 0 3px rgba(0,0,0,.03),0 2px 10px rgba(15,31,46,.06);font-family:"Exo 2",Arial,sans-serif}'+
'#pmaiw .ait{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 12px;padding:0;border:0;background:none;text-align:left;cursor:pointer;font:inherit}'+
'#pmaiw .aic{flex:0 0 32px;width:32px;height:32px;border-radius:50%;background:#fdeee4;display:flex;align-items:center;justify-content:center}'+
'#pmaiw .ait b{display:block;font:600 17px/1.25 "Exo 2",Arial,sans-serif;color:#0f1e2e}#pmaiw .ait small{display:block;margin-top:2px;font:400 12px/1.3 "Exo 2",Arial,sans-serif;color:#5b6b7c}'+
'#pmaiw .air{display:flex;gap:8px;align-items:flex-end}'+
'#pmaiw .aii{flex:1;min-width:0;height:74px;max-height:160px;resize:none;display:block;border:0;border-radius:12px;background:#eef3f8;padding:10px 12px;font:400 16px/20px "Exo 2",Arial,sans-serif;color:#0f1e2e;caret-color:#f5873e;box-shadow:none}'+
'#pmaiw .aii::placeholder{color:#8a96a3}#pmaiw .aii:focus,#pmaiw .aii:focus-visible{outline:0!important;box-shadow:none!important}'+
'#pmaiw .aim{position:relative;z-index:0;flex:0 0 44px;width:44px;height:44px;border:0;border-radius:50%;background:#eef3f8;color:#5b6b7c;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer}'+
'#pmaiw.on .aim{background:#f5873e;color:#fff}#pmaiw.on .aim::before{content:"";position:absolute;inset:-35%;border-radius:50%;background:rgba(245,135,62,.25);animation:aipl 1.2s ease-out infinite;z-index:-1}'+
'#pmaiw .aig{flex:0 0 auto;height:44px;padding:0 18px;border:0;border-radius:12px;background:#f5873e;color:#fff;font:600 15px "Exo 2",Arial,sans-serif;cursor:pointer}'+
'#pmaiw .ait{margin:0;transition:margin .3s ease}#pmaiw.opn .ait{margin:0 0 12px}#pmaiw .aiv{margin-left:auto;flex:none;width:9px;height:9px;border-right:1.5px solid #9aa5b1;border-bottom:1.5px solid #9aa5b1;transform:rotate(45deg) translateY(-3px);transition:transform .3s ease}#pmaiw.opn .aiv{transform:rotate(-135deg) translateY(-2px)}'+
'#pmaiw .aib{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .35s ease,opacity .3s ease;visibility:hidden}#pmaiw.opn .aib{grid-template-rows:1fr;opacity:1;visibility:visible}#pmaiw .aib>div{overflow:hidden;min-height:0}#pmaiw .aib:not(.x){transition:grid-template-rows .35s ease,opacity .3s ease,visibility 0s linear .35s}#pmaiw.opn .aib{transition:grid-template-rows .35s ease,opacity .3s ease,visibility 0s}'+
'#pmaiw .aie{margin:8px 2px 0;font:400 12px/1.3 "Exo 2",Arial,sans-serif;color:#b42318}#pmaiw .aie:empty{display:none}'+
'</style>');
function plate(){
  if(!$('pmaiw')){const h=$('pmhi'),s=$('status');if(!h&&!s)return;
    const MIC2=MIC.replace(/width="16" height="16"/,'width="20" height="20"');
    const x='<div id="pmaiw"'+(h?'':' class="mg"')+'><div class="wrap"><div class="aipl"><button class="ait" id="pmaio" type="button"><span class="aic">'+WAND.replace(/width="28" height="28"/,'width="19" height="19"')+'</span><span><b>Спросить 1С</b><small>Спроси что угодно по 1С простыми словами</small></span><i class="aiv" aria-hidden="true"></i></button>'+
      '<div class="aib" id="pmaib"><div><div class="aiwd"></div>'+BOX({b:'pmaicb',q:'pmaiq',x:'pmaix',m:'pmaim',s:'pmais',g:'pmaig'},'Вопрос по 1С')+'<p class="aie" id="pmaie"></p></div></div></div></div></div>';
    const ad=$('pmadmai');/* v2188: у владельца плашка живёт только в разделе «Админ» (Артём 09.12 «Тока в разделе админ») */if(ad)ad.insertAdjacentHTML('beforeend',x);else if(h)h.insertAdjacentHTML('afterend',x);else{s.insertAdjacentHTML('beforebegin',x);$('pmaiw').firstChild.className=''}
    const q=$('pmaiq'),say=t=>{$('pmaie').textContent=t},go=()=>{const v=q.value.trim();if(rec){try{rec.abort()}catch(e){}}say('');q.value='';q.style.height='';drs();q.blur();open(v)};
    /* v2181: плашка складывается — по умолчанию свёрнута, нажатие на заголовок плавно выдвигает и задвигает (Артём 09.12 «Она не всегда нужна»). Без фокуса в поле — экран не прыгает */const W=$('pmaiw'),tg=on=>{W.classList.toggle('opn',on);$('pmaio').setAttribute('aria-expanded',on)};$('pmaio').onclick=()=>tg(!W.classList.contains('opn'));tg(false);$('pmaig').onclick=()=>{if(rec&&rec.send){rec.send();return}go()};$('pmais').onclick=()=>{if(rec)rec.stop()};$('pmaix').onclick=()=>{if(rec)rec.abort()};q.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!('ontouchstart' in window)){e.preventDefault();go()}};q.oninput=()=>{q.style.height='auto';q.style.height=Math.min(200,Math.max(66,q.scrollHeight))+'px';drs()};q.value=drg('b');if(q.value){q.oninput();tg(true)}
    $('pmaim').onclick=()=>hear(q,ST8($('pmaicb')),say,go);wdu()}
  $('pmaiw').classList.toggle('ok',may());gchk();if(own()&&!ST&&!OW){OW=1;ai({a:'state'},30000).then(s=>{if(asUser()&&yesAI(s?.ok)&&!ST){ST=s;wdu()}})}}/* виджет расходов: владельцу цифры на плашке в «Админ» (чтение состояния, без вопроса) */
var OW=0;
function clearAssistant(){
  GOK=false;ST=null;MSG=[];SHOW=[];NQ=[];
  if(rec)try{rec.abort()}catch{}
  $('frAiRetry')?.remove();$('pmaiw')?.classList.remove('ok','opn');
  if($('aidlg')?.open)$('aidlg').close();
  for(const id of ['aib','aif','pmaie'])$(id)?.replaceChildren();
  if($('pmaiq'))$('pmaiq').value='';
}
window.addEventListener('storage',e=>{if((e.key===null||e.key==='franmer-partner'||e.key==='fr_db')&&!asUser())clearAssistant()});
window.addEventListener('fr-db-change',clearAssistant);
window.addEventListener('pageshow',()=>{if(!asUser())clearAssistant()});
/* v2277 09.12 Артём «Да, начинай»: «Сообщения помощника» — под плашкой 1А. Помощник раз в час читает рабочую 1С (только чтение)
   и копит сообщения по каждому клиенту: просроченные напоминания с подсказкой, оплата пришла при открытом «оплатил?», одинаковые напоминания у двух людей.
   Владельцу — утренняя сводка и сообщения любого сотрудника (только просмотр). Модель не зовёт, никому ничего не отправляет. */
document.head.insertAdjacentHTML('beforeend','<style>'+
'#pmasw{display:none}#pmasw.ok.mg,.pm-cab:not(.pm-lock).pm-home #pmasw.ok,#pmadmai #pmasw.ok{display:block}#pmasw .wrap{padding-block:10px 2px}#pmasw.mg{margin:0 0 12px}'+
'#pmasw .aipl{background:#fff;border-radius:16px;padding:14px;box-shadow:0 0 3px rgba(0,0,0,.03),0 2px 10px rgba(15,31,46,.06);font-family:"Exo 2",Arial,sans-serif}'+
'#pmasw .ast{display:flex;align-items:center;gap:10px;width:100%;padding:0;border:0;background:none;text-align:left;cursor:pointer;font:inherit}'+
'#pmasw .ast b{display:block;font:600 17px/1.25 "Exo 2",Arial,sans-serif;color:#0f1e2e}#pmasw .ast small{display:block;margin-top:2px;font:400 12px/1.3 "Exo 2",Arial,sans-serif;color:#5b6b7c}'+
'#pmasw .asn{flex:0 0 auto;min-width:22px;height:22px;padding:0 7px;border-radius:11px;background:#f5873e;color:#fff;font:600 12px/22px "Exo 2",Arial,sans-serif;text-align:center}#pmasw .asn:empty{display:none}'+
'#pmasw .asv{margin-left:auto;flex:none;width:9px;height:9px;border-right:1.5px solid #9aa5b1;border-bottom:1.5px solid #9aa5b1;transform:rotate(45deg) translateY(-3px);transition:transform .3s ease}#pmasw.opn .asv{transform:rotate(-135deg) translateY(-2px)}'+
'#pmasw .asb{display:none;margin-top:12px}#pmasw.opn .asb{display:block}'+
'#pmasw .asi{padding:10px 0;border-top:1px solid #eef1f4;font:400 14px/1.4 "Exo 2",Arial,sans-serif;color:#0f1e2e}#pmasw .asi:first-child{border-top:0}#pmasw .asi.nw{font-weight:500}'+
'#pmasw .asi i{display:block;font-style:normal;font-size:12px;color:#8a96a3;margin-top:3px}#pmasw .asi pre{margin:0;white-space:pre-wrap;font:inherit}'+
'#pmasw .asa{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}#pmasw select,#pmasw .asr{height:34px;border:0;border-radius:10px;background:#eef3f8;color:#0f1e2e;font:400 13px "Exo 2",Arial,sans-serif;padding:0 10px}#pmasw .asr{cursor:pointer}'+
'#pmadmai #pmasw .wrap{max-width:none;padding:0 0 12px!important}'+
'#pmasw .ase{font:400 13px/1.4 "Exo 2",Arial,sans-serif;color:#5b6b7c;padding:6px 0}'+
'</style>');
let ASP='',ASL=null,ASA=0,ASG=0;
const asDraw=r=>{const W=$('pmasw');if(!W)return;
  const sm=W.querySelector('.ast small');if(!r||!r.ok){if(ASL)return;W.classList.add('ok','er');if(sm)sm.textContent='Не загрузилось — нажми, чтобы обновить';return}W.classList.add('ok');W.classList.remove('er');if(sm)sm.textContent='Что заметил в 1С по твоим клиентам';ASL=r;ASA=Date.now();
  $('pmasn').textContent=r.unread?String(r.unread):'';
  /* 20.12 Артём: «Почему менеджер видит сообщения вообще всех?» — в офисе только менеджеры этого офиса (по 1С: Р = Экспострой, Ш = Б) */
  const OFM={1:['Ивашкин Роман','Еркебаев Руслан'],2:['Полосков Александр']}[window.frOffice]||null;
  if(OFM){const ok=x=>OFM.some(n=>String(x.n||'').startsWith(n));const op=(r.people||[]).filter(ok);
   if(!ASP||!op.some(x=>x.p===ASP)){if(op.length){ASP=op[0].p;asLoad();return}if(sm)sm.textContent='Сообщения менеджеров офиса';$('pmasn').textContent='';$('pmasb').innerHTML='<p class="ase">Для менеджеров этого офиса сообщений пока нет.</p>';return}
   r=Object.assign({},r,{people:op,unread:op.reduce((a,x)=>a+(+x.u||0),0)});$('pmasn').textContent=r.unread?String(r.unread):'';if(sm)sm.textContent='Сообщения менеджеров офиса'}
  const pp=r.people||null,sel=pp?'<select id="pmasp">'+(OFM?'':'<option value="">Мои сообщения и сводка</option>')+pp.map(x=>'<option value="'+esc(x.p)+'"'+(x.p===ASP?' selected':'')+'>'+esc(x.n)+' · '+x.c+(x.u?' (новых '+x.u+')':'')+'</option>').join('')+'</select>':'';
  const mine=!ASP,act=(sel||(mine&&r.unread))?'<div class="asa">'+sel+(mine&&r.unread?'<button class="asr" id="pmasr" type="button">Прочитано</button>':'')+'</div>':'';
  const L=r.list||[];
  $('pmasb').innerHTML=act+(L.length?L.slice(0,60).map(x=>'<div class="asi'+(x.r?'':' nw')+'"><pre>'+esc(x.d)+'</pre><i>'+new Date(x.t).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+'</i></div>').join(''):'<p class="ase">Пока сообщений нет. Помощник смотрит 1С раз в час с 8 до 21 по Москве.</p>');
  const sp=$('pmasp');if(sp)sp.onchange=()=>{ASP=sp.value;asLoad()};
  const rb=$('pmasr');if(rb)rb.onclick=()=>asLoad('all')};
const asLoad=(rd,n,au)=>{if(!(M.PU&&M.PU.c))return;n=n||0;if(!n){if(au&&ASG)return;ASG=1}const b={a:'inb'};if(ASP)b.p=ASP;if(rd)b.read=rd;ai(b,45000).then(r=>{if((!r||!r.ok)&&n<2)return setTimeout(()=>asLoad(rd,n+1,au),3000*(n+1));ASG=0;asDraw(r)})};document.addEventListener('visibilitychange',()=>{const W=$('pmasw');if(!document.hidden&&W&&(!ASL||Date.now()-ASA>300000))asLoad(0,0,1)});
function asPlate(){const w=$('pmaiw');if(!w||$('pmasw'))return;
  w.insertAdjacentHTML('afterend','<div id="pmasw"'+(w.classList.contains('mg')?' class="mg"':'')+'><div class="wrap"><div class="aipl"><button class="ast" id="pmaso" type="button"><span><b>Сообщения помощника</b><small>Что заметил в 1С по твоим клиентам</small></span><span class="asn" id="pmasn"></span><i class="asv" aria-hidden="true"></i></button><div class="asb" id="pmasb"></div></div></div></div>');
  if(!w.classList.contains('mg')){const x=$('pmasw').firstChild;if(w.firstChild&&!w.firstChild.className)x.className=''}
  $('pmaso').onclick=()=>{const W=$('pmasw');if(W.classList.contains('er')){const sm=W.querySelector('.ast small');if(sm)sm.textContent='Загружаю…';asLoad();return}const on=!W.classList.contains('opn');W.classList.toggle('opn',on);if(on&&ASL)asDraw(ASL)};
  asLoad(0,0,1)}
const R=window.__PMroles;window.__PMroles=function(){const x=R&&R.apply(this,arguments);plate();asPlate();if($('pmasw')&&!ASL)asLoad(0,0,1);return x};
plate();asPlate();
})();
