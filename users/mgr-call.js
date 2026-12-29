/* FRANMER 22.12, пакет 101: «Создать КП» по звонку.
   Артём 22.12 (звонок): «через 3 минуты… у тебя начинает пульсировать зелененькая плашка, создать КП, ты нажимаешь туда, предлагается к заполнению…
   Николай Владимирович… ты можешь кнопкой нажать, и оно попадает в ячейку… под всеми кнопками внизу должно накидаться тезисно, что предлагается посчитать»,
   «если согласен, нажмешь Создать. Если не согласен, подкорректируешь», «внизу под списком оборудования… ячейку для комментариев… оно само напишется».
   Само ничего не открывает и ничего не пишет: в поле и в 1С всё попадает только по нажатию. Предложения готовит сервер (/rectr?zv=…), запись прежняя (/rectr?mk=new). */
(function(){
'use strict';
if(!window.frOffice||window.frOv||document.getElementById('zvS'))return;
const by=id=>document.getElementById(id),root=by('frQuote');
if(!root||typeof anFetch!=='function'||typeof anSession!=='function'||(typeof anTest!=='undefined'&&anTest))return;
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;if(t==='button')e.type='button';return e};
const nf=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}),rub=v=>nf.format(Math.round(v*100)/100)+' ₽';
const num=x=>{const s=String(x??'').trim().replace(/\s/g,'').replace(',','.');return /^\d+(\.\d+)?$/.test(s)?+s:0};
const norm=x=>String(x??'').toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim();
const plural=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;
const uid=()=>{try{return crypto.randomUUID()}catch{const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20)}};
const SK='fr-zv-seen';let seen;try{seen=new Set(JSON.parse(localStorage.getItem(SK)||'[]'))}catch{seen=new Set()}
const st=el('style');st.id='zvS';st.textContent=`
html.wp15 body .frDesk #frManagerLaunch>button[data-tab=quote].zvOn{position:relative;isolation:isolate}
html.wp15 body .frDesk #frManagerLaunch>button[data-tab=quote].zvNew::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:linear-gradient(100deg,#7fdcaa,#86d3f2,#7fdcaa) 0 0/300% 100%;opacity:0;pointer-events:none;animation:zvGlow 2.6s ease-in-out infinite,zvFlow 9s linear infinite}
html.wp15 body .frDesk #frManagerLaunch>button[data-tab=quote].zvOn::after{content:"";position:absolute;top:9px;right:12px;width:11px;height:11px;border-radius:50%;background:#22a861;box-shadow:0 0 0 4px #22a8612e;pointer-events:none}
@keyframes zvGlow{0%,100%{opacity:.12}50%{opacity:.85}}@keyframes zvFlow{from{background-position:0 0}to{background-position:150% 0}}
@media(prefers-reduced-motion:reduce){html.wp15 body .frDesk #frManagerLaunch>button[data-tab=quote].zvNew::before{animation:none;opacity:.6}}
/* №114. Артём: «я обводки не люблю». Поле, в которое пишут, выделено заливкой, а не синей рамкой общего стиля. Кнопки с клавиатуры рамку сохраняют */
.frDesk #frQuote :is(input,select,textarea):focus,.frDesk #frQuote :is(input,select,textarea):focus-visible{outline:none}
.frDesk #frQuote .zv :is(input,select,textarea):focus{background:#dcebff;box-shadow:0 2px 12px #2f6fd62e}.frDesk #frQuote .zv .zFw.on .zF:focus{background:#cdebda;box-shadow:0 2px 12px #14603a26}
#frQuote.zvIn>.wpComposer,#frQuote.zvIn>.wpAction,#frQuote.zvIn>.mkHelp,#frQuote.zvIn>.mk,#frQuote.zvIn>.fr80-label{display:none!important}
.zv{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;margin:2px 0 14px;font-size:15px;line-height:20px;color:#142c4d}.zv[hidden],.zv [hidden]{display:none!important}.zv *{box-sizing:border-box}
.zv p{margin:0}.zv button{border:0;font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.zv button:disabled{opacity:.55;cursor:default}
.zv button:focus-visible,.zv input:focus-visible,.zv select:focus-visible,.zv textarea:focus-visible{outline:2px solid #6aa5e8;outline-offset:2px}
.zv .zT{display:flex;align-items:center;gap:12px;font-size:14px;font-weight:500;color:#56667f;padding-left:5px}.zv .zT i{width:11px;height:11px;border-radius:50%;background:#22a861;box-shadow:0 0 0 4px #22a86126;flex:none}
.zv .zCalls{display:flex;gap:8px;overflow-x:auto;padding:3px 3px 7px;margin:-3px;scrollbar-width:none}.zv .zCalls::-webkit-scrollbar{display:none}.zv .zCalls.m{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 44px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 44px),transparent);padding-right:44px}
.zv .zCalls button{flex:none;min-height:44px;border-radius:14px;background:#ffffffb8;padding:6px 14px;font-size:14px;font-weight:500;color:#56667f;box-shadow:0 1px 6px #123b700d;white-space:nowrap}.zv .zCalls button[aria-pressed=true]{background:#bfe8d1;color:#0f5230;font-weight:700;box-shadow:0 1px 8px #14603a1f}
/* №112. Общий стиль кабинета на :hover красит кнопку белым, а айфон держит :hover после касания: выбранный звонок становился белым */
.frDesk #frQuote .zv .zCalls button:hover{background:#ffffffb8;box-shadow:0 1px 6px #123b700d}.frDesk #frQuote .zv .zCalls button[aria-pressed=true]:hover{background:#bfe8d1;box-shadow:0 1px 8px #14603a1f}
.frDesk #frQuote .zv .zS:hover{background:#e3f6ec}.frDesk #frQuote .zv .zGo:hover{background:linear-gradient(145deg,#d9ecff,#bcdcff)}.frDesk #frQuote .zv .zDn:hover,.frDesk #frQuote .zv .zTx:hover{background:none;box-shadow:none}.frDesk #frQuote .zv .zB:hover{background:#eef3fa}.frDesk #frQuote .zv :is(.zR.q,.zAsk) .zB:hover{background:#ffe7bd}.frDesk #frQuote .zv .zAsk .y:hover{background:#22a861}
.zv .zWt{display:grid;gap:9px;background:#eefaf3;border-radius:14px;padding:13px 14px;box-shadow:0 1px 8px #123b7012}.zv .zWt .t{display:flex;align-items:center;gap:12px}.zv .zWt b{display:block;font-size:16px;line-height:21px;font-weight:700;color:#0f5230}.zv .zWt small{display:block;font-size:13.5px;line-height:18px;color:#3f6b54;font-variant-numeric:tabular-nums}
.zv .zClk{flex:none;width:34px;height:34px;color:#22a861}.zv .zClk .h{transform-origin:12px 12px;animation:zvHand 2s linear infinite}.zv .zClk .m{transform-origin:12px 12px;animation:zvHand 12s linear infinite}@keyframes zvHand{to{transform:rotate(360deg)}}
.zv .zRun{height:4px;border-radius:4px;background:#22a86126;overflow:hidden}.zv .zRun i{display:block;width:38%;height:100%;border-radius:4px;background:#22a861;animation:zvRun 1.5s ease-in-out infinite}@keyframes zvRun{0%{transform:translateX(-105%)}100%{transform:translateX(268%)}}
.zv .zGhost{display:grid;gap:8px}.zv .zGhost i{display:block;height:50px;border-radius:14px;background:#e9eff6;animation:zvPale 1.5s ease-in-out infinite}.zv .zGhost i+i{animation-delay:.25s}@keyframes zvPale{50%{opacity:.42}}
.zv .zBad{display:grid;gap:11px;justify-items:start;background:#fdeceb;border-radius:14px;padding:13px 14px;box-shadow:0 1px 8px #123b7012}.zv .zBad b{font-size:16px;line-height:21px;font-weight:700;color:#8f1d1d}.zv .zBad p{font-size:14.5px;line-height:20px;color:#5b3131}.frDesk #frQuote .zv .zBad .zB,.frDesk #frQuote .zv .zBad .zB:hover{background:#fff;color:#8f1d1d;font-weight:700}
@media(prefers-reduced-motion:reduce){.zv .zClk *,.zv .zRun i,.zv .zGhost i{animation:none}}
.zv .zC{font-size:14px;font-weight:500;color:#56667f;margin:8px 0 -2px 2px}
.zv input,.zv select,.zv textarea{width:100%;min-height:48px;border:0;border-radius:14px;background:#fff;box-shadow:0 1px 8px #123b7012;padding:0 14px;font:inherit;font-size:16px;color:inherit;margin:0}
.zv .zF{font-size:17px;font-weight:700}.zv input::placeholder,.zv textarea::placeholder{font-weight:400;color:#8a97a8}
.zv .zFw{position:relative}.zv .zFw .zF{padding-right:54px;text-overflow:ellipsis;transition:background-color .35s,color .35s}.zv .zFw.on .zF{background:#dff3e8;color:#14603a}
.zv .zGh{position:absolute;left:0;right:0;top:0;z-index:3;min-height:48px;border-radius:14px;box-shadow:0 1px 8px #123b7012;color:#14603a;font-weight:700;font-size:17px;pointer-events:none;overflow:hidden;white-space:nowrap}.zv .zGh span{position:absolute;top:0;line-height:48px}.zv .zFw.go .zF{background:#fff!important;color:transparent!important;transition:none}.zv .zFw.go .zDn{opacity:0}
.zv .zDn{position:absolute;right:2px;top:2px;width:44px;height:44px;padding:0;background:none;color:#14603a;display:grid;place-items:center}.zv .zDn svg{width:20px;height:20px}.zv .zNt{margin-top:6px}.zv .zNt p{font-size:13.5px;line-height:18px;color:#2b7a4f;padding-left:14px}
.zv .zSl{position:relative;z-index:1;margin-top:10px}.zv .zS{display:block;width:100%;min-height:50px;border-radius:14px;background:#e3f6ec;color:#14603a;font-weight:700;font-size:17px;line-height:22px;box-shadow:0 1px 8px #123b7012;padding:8px 14px;overflow-wrap:anywhere}.zv small{display:block;font-weight:400;font-size:13.5px;line-height:18px;color:#56667f}
.zv .zAsk .y{background:#22a861;color:#fff;border-radius:12px;min-height:44px;padding:0 16px;font-size:15px;font-weight:700;white-space:nowrap}
.zv .zOk{font-size:13.5px;line-height:18px;color:#2b7a4f;margin:-3px 0 0 3px}.zv .zOk.w{color:#9a5b00}
.zv .zLd{background:#eaf3ff;border-radius:14px;padding:11px 14px;font-weight:700;font-size:15px;overflow-wrap:anywhere}.zv .zLd small{margin-top:2px;color:#41587a}.zv .zLn{font-size:13.5px;line-height:18px;color:#56667f;padding-left:5px;margin-top:-4px}
.zv .zR{background:#fff;border-radius:14px;box-shadow:0 1px 8px #123b7010;overflow:hidden}.zv .zR.q{background:#fff5e2}
.zv .zR>button,.zv .zR>button:hover,.zv .zR>button:active,.zv .zR>button:focus{background:none!important;box-shadow:none!important;border:0!important}.zv .zR>button{display:flex;align-items:center;gap:10px;width:100%;border-radius:14px;text-align:left;padding:11px 14px;min-height:56px}.zv .zR>button p{flex:1;min-width:0;font-weight:700;font-size:15.5px;overflow-wrap:anywhere}.zv .zR.q>button small{color:#8a5200;font-weight:500}
.zv .zR>button svg{width:18px;height:18px;flex:none;color:#7b8aa0;transition:transform .15s}.zv .zR>button[aria-expanded=true] svg{transform:rotate(180deg)}
.zv .zE{display:grid;gap:9px;padding:0 12px 12px}.zv .zE input,.zv .zE select{background:#f3f6fa;box-shadow:none}.zv .zR.q .zE input,.zv .zR.q .zE select{background:#fff}.zv .zL{display:flex;align-items:center;gap:10px}.zv .zL>input{min-width:0;flex:1}.zv .zL>input.n{flex:0 0 92px}.zv .zL>span{flex:1;font-size:14px;color:#334454}
.zv .zB{min-height:44px;border-radius:14px;background:#eef3fa;padding:0 15px;font-size:15px;font-weight:600;color:#23436d;white-space:nowrap}.zv .zR.q .zB{background:#ffe7bd;color:#6b4200}
.zv .zTx{background:none;min-height:44px;padding:0 6px;font-size:15px;font-weight:600;color:#3a5a86}
.zv .zSum{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:18px;font-weight:800;padding:2px 4px}.zv .zSum small{font-size:13.5px}
/* №123. Ячейка решает, что искать: в «чаше» только чаши и купели, в «Бордюрном камне» только камень и плитка. Найденное видно списком */
.zv .zPk{display:grid;gap:7px}.zv .zPk>p{font-weight:700;font-size:15.5px}.zv .zPk>p small{margin-top:1px}.zv .zPk>p.h{font-size:14px;font-weight:500;color:#56667f;margin-top:3px}
.zv .zPk button{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;border-radius:12px;background:#f3f6fa;padding:7px 13px;text-align:left;font-size:15px;line-height:19px;font-weight:600;overflow-wrap:anywhere}.zv .zR.q .zPk button{background:#fff}
.zv .zPk button>span{flex:1;min-width:0}.zv .zPk button>b{flex:none;font-weight:700}.zv .zPk button>b.zNo{font-weight:400;font-size:13.5px;color:#56667f}
.zv .zPk button[aria-pressed=true],.zv .zR.q .zPk button[aria-pressed=true]{background:#bfe8d1;color:#0f5230;font-weight:700}.zv .zPk button[aria-pressed=true] small{color:#2b6a48}.zv .zPk button.m,.zv .zR.q .zPk button.m{min-height:44px;justify-content:center;background:none;color:#3a5a86}
.frDesk #frQuote .zv .zPk button:hover{background:#f3f6fa;box-shadow:none}.frDesk #frQuote .zv .zR.q .zPk button:hover{background:#fff}.frDesk #frQuote .zv .zR .zPk button[aria-pressed=true]:hover{background:#bfe8d1}.frDesk #frQuote .zv .zR .zPk button.m:hover{background:none}
.zv textarea{display:block;min-height:96px;padding:12px 14px;line-height:22px;resize:none;overflow:hidden}
.zv .zGo{min-height:54px;border-radius:16px;background:linear-gradient(145deg,#d9ecff,#bcdcff);color:#123f78;font-size:18px;font-weight:800;margin-top:4px;box-shadow:0 2px 10px #123b7014}
.zv .zAsk{display:grid;gap:10px;background:#fff5e2;border-radius:14px;padding:13px 14px;font-weight:600}.zv .zAsk>div{display:flex;flex-wrap:wrap;gap:8px}.zv .zAsk .zB{background:#ffe7bd;color:#6b4200}
.zv .zM{font-size:14.5px;color:#334454;padding:0 3px}.zv .zM.bad{color:#a3213f;font-weight:600}.zv .zM:empty{display:none}
.zv .zFoot{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
.zv .zDone{background:#e6f6ee;border-radius:16px;padding:15px 16px;display:grid;gap:5px}.zv .zDone b{font-size:19px;line-height:24px;font-weight:800;color:#14603a}.zv .zDone p{color:#334454}.zv .zBack{justify-self:start}`;
document.head.append(st);
const CH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const box=el('section',null,'zv');box.hidden=true;box.setAttribute('aria-label','КП по звонку');
const back=el('button','КП по звонку','zB zBack');back.hidden=true;const wrap=el('div',null,'zv');wrap.hidden=true;wrap.append(back);
root.querySelector(':scope>summary').after(box,wrap);
let calls=[],cur=null,own=false,busy=false,done=null,run=0;
const tile=()=>document.querySelector('#frManagerLaunch>button[data-tab=quote]');
async function api(q,body,ms){
 if(!anSession())return {ok:false,message:'Войдите заново.'};
 /* №120: /officeR и /officeSh показывают владельцу только звонки своего офиса */const of=/^zv=(?:list|one)$/.test(q)&&(window.frOffice===1||window.frOffice===2)?'&office='+window.frOffice:'';
 const r=await anFetch('/rectr?'+q+of,ms,new AbortController().signal,{...(body?{method:'POST',body:JSON.stringify(body)}:{}),headers:{'X-Code':anActor.c,...(body?{'Content-Type':'application/json'}:{})}});
 return r?.denied?{ok:false,denied:1,message:'Для этого входа создание КП закрыто.'}:r
}
const isOpen=()=>root.open&&!root.closest('[hidden]')&&root.offsetParent!==null;
/* Артём 23.12: один звонок за день — дата и время, несколько — только время. Дата у первого из них, иначе не видно, какой это день */
const today=()=>new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'2-digit',month:'2-digit'}).format(new Date()),mark=(c,i)=>{const d=x=>x.day||today();return (i&&d(calls[i-1])===d(c)?'':d(c)+' ')+c.at};
const old8=c=>{const [d,m,y]=(c.day||'').split('.').map(Number);if(!d)return 0;const n=new Date(),x=new Date(y||n.getFullYear(),m-1,d);if(!y&&x>n)x.setFullYear(x.getFullYear()-1);return n-x>8.5*864e5};
const when=c=>(c.day?c.day+' в ':'')+c.at;
function paintTile(){
 const b=tile();if(!b)return;
 const fresh=calls.filter(c=>!seen.has(c.id)&&!(c.src==='max'&&old8(c)));
 b.classList.toggle('zvOn',!!calls.length);b.classList.toggle('zvNew',!!fresh.length);
 const s=b.querySelector('.ofSub');if(s){const t=calls.length?((fresh[0]||calls[0]).src==='max'?'по переписке ':'по звонку ')+((fresh[0]||calls[0]).day||(fresh[0]||calls[0]).at):'по заданию';if(s.textContent!==t)s.textContent=t}
}
function look(){ /* раздел открыт: звонки увидены, плашка больше не пульсирует, точка остаётся */
 if(!isOpen()||document.hidden)return;
 let n=0;for(const c of calls)if(!seen.has(c.id)){seen.add(c.id);n++}
 if(n){try{localStorage.setItem(SK,JSON.stringify([...seen].slice(-200)))}catch{}}
 paintTile();
 if(!own&&!done&&!cur&&calls.length)load(calls[0].id)
}
function mode(){const on=!own&&(!!done||!!calls.length);root.classList.toggle('zvIn',on);box.hidden=!on;wrap.hidden=back.hidden=!(own&&calls.length)}
/* №114. Артём 23.12: «Да, добавь звук», когда плашка начинает пульсировать. Один удар колокольчика, один раз на новый звонок и один раз на все вкладки.
   Браузер пускает звук после первого нажатия на странице; не пустил — молчим и потом не догоняем. Беззвучный режим телефона уважаем */
const RK='fr-zv-rung';let known=null,au=null,hid=0;const born=Date.now(); /* первые 40 секунд сервер ещё сверяет старые звонки с 1С: они появляются не сразу, но это не новые */
let bell=null;
function chime(c,t){ /* Артём 23.12: «просто как звоночек. Пим, колокольчик», «Подходит». Один удар */
 if(!bell||bell.sampleRate!==c.sampleRate){
  const R=c.sampleRate,n=Math.round(R*2.7),x=new Float32Array(n);let pk=0;
  for(const [m,g,d] of [[1,1,2.6],[1.003,.5,2.4],[2,.45,4],[2.76,.5,5.5],[5.4,.28,10],[8.93,.12,18]]){const w=2*Math.PI*1568*m/R;for(let i=0;i<n;i++)x[i]+=g*Math.exp(-d*i/R)*Math.sin(w*i)}
  for(let i=0;i<n;i++){x[i]*=Math.min(1,i/R/.0015);pk=Math.max(pk,Math.abs(x[i]))}
  for(let i=0;i<n;i++)x[i]=Math.tanh(1.5*x[i]/pk)/Math.tanh(1.5)*.93*Math.min(1,(n-i)/R/.05);
  bell=c.createBuffer(1,n,R);bell.getChannelData(0).set(x)
 }
 const o=c.createBufferSource();o.buffer=bell;o.connect(c.destination);o.start(t)
}
function wake(){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;au=au||new A();if(au.state!=='running')au.resume()?.catch?.(()=>{})}catch{}}
for(const e of ['pointerdown','pointerup','touchend','click','keydown'])document.addEventListener(e,wake,{capture:true,passive:true});
const rung=()=>{try{return JSON.parse(localStorage.getItem(RK)||'[]')}catch{return []}};
async function ring(ids){
 if(ids.every(i=>rung().includes(i)))return;
 wake();if(!au)return;if(au.state!=='running')await new Promise(k=>setTimeout(k,600));
 const r=rung();if(au.state!=='running'||ids.every(i=>r.includes(i)))return;
 try{localStorage.setItem(RK,JSON.stringify([...r,...ids].slice(-200)))}catch{}
 try{chime(au,au.currentTime+.03);api_.rang++}catch{}
}
async function poll(){
 if(busy||(document.hidden&&++hid%2))return; /* вкладка в фоне: спрашиваем вдвое реже, но спрашиваем, иначе звука там не будет */
 const r=await api('zv=list',null,15000);if(!r?.ok||!Array.isArray(r.calls))return;
 const old=calls.map(c=>c.id).join();calls=r.calls;srv={z2:r.z2||0,usual:r.usual||0};mxp=r.mx||null;got=1;
 if(cur&&!calls.some(c=>c.id===cur.id)&&!cur.touched)cur=null;
 const nw=known?calls.map(c=>c.id).filter(i=>!known.has(i)&&!seen.has(i)&&calls.find(c=>c.id===i)?.src!=='max'):[];known=new Set([...(known||[]),...calls.map(c=>c.id)]);if(nw.length&&Date.now()-born>4e4)ring(nw);
 paintTile();mode();if(old!==calls.map(c=>c.id).join()&&!done)draw();look()
}
const drafts=new Map();
/* №112. Артём 23.12: «непонятно, сколько это будет длиться… зависла сессия или нет». Сервер №112 отвечает не дольше двух секунд: готово или «ещё идёт» и что делается.
   Обрыв связи подбор не теряет: спрашиваем снова. 40 секунд без ответа — говорим причину и даём «Повторить». Со старым сервером один запрос, как раньше */
let srv={z2:0,usual:0},mxp=null,got=0;const LIM=40000,nap=ms=>new Promise(r=>setTimeout(r,ms));
async function offer(id,my){
 if(!srv.z2)return await api('zv=one',{id},LIM)||{bad:navigator.onLine===false?'net':'none'};
 const w=uid();let t0=Date.now(),was=t0,miss=0,seen=0;
 for(;;){
  const gap=Date.now()-was;if(gap>12000){t0+=gap;cur.t0+=gap}was=Date.now(); /* телефон усыпил страницу: это время не считаем */
  const r=await api('zv=one',{id,w},9000);if(my!==run)return null;
  if(r&&!r.wait)return r;
  if(r){miss=0;seen=1;cur.say=r.say}else{miss++;cur.say=navigator.onLine===false?'Нет интернета, жду связь':'Связь прервалась, пробую ещё раз'}
  tick();if(Date.now()-t0>LIM)return {bad:miss?'net':seen?'slow':'none'};
  await nap(r?250:1200);if(my!==run)return null
 }
}
const BAD={net:['Нет связи с сервером','Проверьте интернет и нажмите «Повторить».'],slow:['1С отвечает слишком долго','Прошло 40 секунд, список не готов. Нажмите «Повторить», подбор продолжится.'],none:['Сервер не ответил','Прошло 40 секунд. Нажмите «Повторить».']};
function tick(){ /* часы идут по телефону, а не по ответам сервера: стоят только если встала сама страница */
 const e=box.querySelector('.zWt');if(!e||!cur?.wait)return;const s=Math.floor((Date.now()-cur.t0)/1000),u=srv.usual,b=e.querySelector('b'),m=e.querySelector('small');
 const a=cur.say||'Подбираю товары и цены в 1С',n=!s?u?'обычно до '+u+' '+plural(u,'секунды','секунд','секунд'):'сейчас покажу':s+' '+plural(s,'секунда','секунды','секунд')+(u&&s<=u?', обычно до '+u:s>Math.max(u,8)?', дольше обычного, жду ещё':'');
 if(b.textContent!==a)b.textContent=a;if(m.textContent!==n)m.textContent=n
}
setInterval(tick,250);
function waitBox(){
 const w=el('div',null,'zWt'),t=el('div',null,'t'),d=el('div'),l=el('div',null,'zRun'),g=el('div',null,'zGhost');
 t.innerHTML='<svg class="zClk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5" opacity=".35"/><path class="m" d="M12 12V7.6"/><path class="h" d="M12 12V5.2"/></svg>';
 d.append(el('b'),el('small'));t.append(d);l.append(el('i'));w.append(t,l);w.setAttribute('role','status');g.setAttribute('aria-hidden','true');g.append(el('i'),el('i'));box.append(w,g);tick()
}
function badBox(){
 const w=el('div',null,'zBad'),b=el('button','Повторить','zB');b.onclick=()=>load(cur.id);w.setAttribute('role','alert');w.append(el('b',cur.err[0]));if(cur.err[1])w.append(el('p',cur.err[1]));w.append(b);box.append(w)
}
async function load(id){
 const c=calls.find(x=>x.id===id);if(!c)return;
 if(cur?.touched&&!cur.wait&&!cur.err)drafts.set(cur.id,cur); /* правки менеджера не теряются, пока он смотрит другой звонок */
 const my=++run;done=null;const d=drafts.get(id);if(d){drafts.delete(id);cur=d;cur.c=c;mode();draw();find();return}
 cur={id,c,wait:1,t0:Date.now()};mode();draw();
 const r=await offer(id,my);if(my!==run)return;
 if(!r?.ok){cur={id,c,err:BAD[r?.bad]||[r?.message||'1С не ответила','Нажмите «Повторить».']};draw();return}
 cur={id,c,rid:uid(),offer:r.name||'',name:r.name||'',by1c:!!r.name&&r.name===r.c1,ck:'',clients:r.clients||[],asked:norm(r.name),other:r.other||0,away:r.away||0,test:r.test||0,fix:r.fix||null,note:r.note||'',phr:r.phr||null,lev:r.lev||null,bez:r.bez||null,zero:0,make:0,ld:r.ld||null,
  rows:(r.rows||[]).map(x=>({...x,i:0,own:0,open:0,ok:x.sure&&!x.noq?1:0}))};
 match();draw()
}
const pos=(r)=>r.alt[r.i],price=r=>r.alt.length?(pos(r).p||r.own||0):0;
const total=()=>cur.rows.filter(r=>r.alt.length).reduce((s,r)=>s+Math.round(price(r)*(r.q>0?r.q:0)*100),0)/100;
/* ---------- вид ---------- */
function msg(t,bad){const m=box.querySelector('.zM');if(m){m.textContent=t||'';m.classList.toggle('bad',!!bad);if(t)m.scrollIntoView({block:'nearest'})}}
function lock(on){busy=on;box.querySelectorAll('button,input,select,textarea').forEach(b=>b.disabled=on||b.dataset.off==='1')}
function strip(){
 if(calls.length<2)return;
 const s=el('div',null,'zCalls');s.setAttribute('role','group');s.setAttribute('aria-label','Звонки');
 for(const [i,c] of calls.entries()){const b=el('button',mark(c,i)+(c.name?' · '+c.name.split(' ')[0]:''));b.setAttribute('aria-pressed',String(c.id===cur?.id));b.onclick=()=>{if(!busy&&c.id!==cur?.id)load(c.id)};s.append(b)}
 box.append(s);const a=s.querySelector('[aria-pressed=true]');s.classList.toggle('m',s.scrollWidth>s.clientWidth+2);if(a)s.scrollLeft=Math.max(0,a.offsetLeft-s.offsetLeft-20)
}
function foot(){
 const f=el('div',null,'zFoot'),mine=el('button','Надиктовать самому','zTx'),off=el('button','Убрать звонок','zTx');
 mine.onclick=()=>{own=true;mode()};
 off.onclick=async()=>{const id=cur?.id;if(!id||busy)return;lock(true);const r=await api('zv=drop',{id},20000);lock(false);if(!r?.ok){msg(r?.message||'Не получилось. Повторите.',1);return}gone(id)};
 f.append(mine,off);box.append(f)
}
function gone(id){drafts.delete(id);calls=calls.filter(c=>c.id!==id);cur=null;run++;paintTile();mode();if(calls.length)load(calls[0].id);else draw()}
/* №112. Пока список короче прежнего, высоту держим: иначе страница прыгает и звонок уезжает из-под пальца */
function draw(){
 box.style.minHeight=box.offsetHeight+'px';box.style.alignContent='start';drawIn();
 if(!cur||done||!(cur.wait||cur.err))box.style.minHeight=''
}
function drawIn(){
 const y=box.contains(document.activeElement)?null:0;box.replaceChildren();
 if(done){drawDone();return}
 if(!cur)return;
 strip();
 const c=cur.c,t=el('div',null,'zT');t.append(el('i'),el('span','По звонку '+(c.day?c.day+' ':'')+'в '+c.at+', '+c.min+' '+plural(c.min,'минута','минуты','минут')));box.append(t);
 if(cur.wait){waitBox();foot();return}
 if(cur.err){badBox();foot();return}
 drawLead();drawClient();
 box.append(el('p','Предлагаю посчитать','zC'));
 if(!cur.rows.length)box.append(el('p','Товаров в разговоре не назвали. Добавьте их сами.','zM'));
 const sum=el('div',null,'zSum');cur.sumEl=sum;
 window.frNabor?.ensure(cur);stone();cur.rows.forEach(r=>{if(!r.nb&&!r.cov)box.append(drawRow(r))});
 box.append(drawAdd(),sum);paintSum();
 box.append(el('p','Комментарий','zC'));
 const n=el('textarea');n.maxLength=900;n.value=cur.note;n.placeholder='Что важно в этом КП';n.setAttribute('aria-label','Комментарий');
 const fit=()=>{n.style.height='auto';n.style.height=Math.max(96,n.scrollHeight)+'px'};n.oninput=()=>{cur.note=n.value;touch();fit()};box.append(n);
 if(cur.fix)box.append(el('p',cur.fix.bad||'Проба: нового КП не будет, запишу в КП № '+cur.fix.num+' на «Тест Claude». Прежние строки заменятся.','zOk w'));
 const ask=el('div',null,'zAsk');ask.hidden=true;
 const go=el('button','Создать КП в 1С','zGo');go.onclick=()=>write();if(cur.fix?.bad||(cur.test&&!cur.clients.length)){go.dataset.off='1';go.disabled=true}
 const m=el('p','','zM');m.setAttribute('role','status');box.append(ask,go,m);foot();fit()
}
const touch=()=>{if(cur){cur.touched=1;cur.zero=0;cur.sure=0;cur.lost=0;cur.rid=cur.sent?uid():cur.rid;cur.sent=0;const a=box.querySelector('.zAsk');if(a)a.hidden=true}};
function drawLead(){ /* №105: заявка с сайта по номеру звонка: когда, откуда пришёл, что просил */
 const l=cur.ld;if(!l?.say)return;
 if(l.st!=='ok'){box.append(el('p',l.say,'zLn'));return}
 const p=el('p',l.say,'zLd');if(l.ask)p.append(el('small',l.ask));box.append(p)
}
/* №106. Артём 23.12 выбрал вид 1А: «оно уже попало, если что, убираешь». Имя из разговора сразу в поле; крестик, и оно вываливается вниз кнопкой «Вернуть: …». */
const XX='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||!Element.prototype.animate;
function slide(e,open){ /* место под полем плавно открывается и закрывается */
 if(!e||e._o===open)return;const first=e._o===undefined;e._o=open;e._a?.cancel();e.style.overflow='';
 if(first||calm()){e.hidden=!open;return}
 e.hidden=false;const z={height:'0px',marginTop:'0px',opacity:0},f={height:e.offsetHeight+'px',marginTop:getComputedStyle(e).marginTop,opacity:1};e.style.overflow='hidden';
 const a=e._a=e.animate(open?[z,f]:[f,z],{duration:420,easing:'cubic-bezier(.4,0,.2,1)',fill:'both'});a.onfinish=()=>{if(e._a!==a)return;e.hidden=!open;e.style.overflow='';a.cancel()}
}
function drawClient(){
 const h=el('div');h.style.cssText='display:grid;grid-template-columns:minmax(0,1fr)';box.append(el('p','Клиент','zC'),h);cur.paint=()=>{
  h.replaceChildren();
  const fw=el('div',null,'zFw'),f=el('input',null,'zF'),x=el('button',null,'zDn');f.type='text';f.maxLength=98;f.autocomplete='off';f.placeholder='Имя клиента';f.setAttribute('aria-label','Имя клиента');f.value=cur.name;
  x.innerHTML=XX;x.setAttribute('aria-label','Стереть имя');x.onclick=()=>drop();cur.fEl=f;cur.dnEl=x;cur.gone?.();cur.gone=null;
  f.oninput=()=>{cur.name=f.value;cur.ck='';cur.make=0;touch();hint()};f.onchange=()=>find();
  fw.append(f,x);h.append(fw);cur.sug=cur.cap=null;
  if(cur.offer){const sl=el('div',null,'zSl'),s=el('button','Вернуть: ','zS'),c=el('div',null,'zNt');s.append(el('span',cur.offer));s.onclick=()=>lift();sl.append(s);
   c.append(el('p',cur.by1c?'Имя из 1С по номеру телефона':'Имя из разговора'));h.append(sl,c);cur.sug=sl;cur.cap=c} /* в разговоре не представился: имя нашлось по номеру, так и пишем */
  const w=el('div');w.style.cssText='display:grid;gap:8px;margin-top:10px';w.hidden=true;h.append(w);cur.hintEl=w;hint()
 };cur.paint()
}
function fly(up){ /* имя само летит с кнопки в поле и вываливается обратно; к концу полёта на экране уже настоящие поле и кнопка */
 const c=cur,f=c.fEl,w=f.parentElement,sl=c.sug,b=sl.firstChild;c.gone?.();if(calm())return;
 const W=w.getBoundingClientRect(),hid=sl.hidden;sl.hidden=false;const B=b.getBoundingClientRect(),N=b.lastChild.getBoundingClientRect();sl.hidden=hid;
 const g=el('div',null,'zGh'),n=el('span',c.offer),t=el('span','Вернуть:'),o={duration:420,easing:'cubic-bezier(.4,0,.2,1)',fill:'both'},K=(x,y)=>up?[x,y]:[y,x];
 n.style.left='14px';t.style.right=(B.right-N.left+4)+'px';g.append(t,n);g.style.height=f.offsetHeight+'px';w.append(g);w.classList.add('go');b.style.visibility='hidden';
 const A=[g.animate(K({transform:'translateY('+(f.offsetHeight+10)+'px)',backgroundColor:'#e3f6ec'},{transform:'none',backgroundColor:'#dff3e8'}),o),
  n.animate(K({transform:'translateX('+Math.max(0,N.left-W.left-14)+'px)'},{transform:'none'}),o),t.animate(K({opacity:1},{opacity:0}),{...o,duration:180,delay:up?0:240})];
 c.gone=()=>{c.gone=null;A.forEach(x=>{x.onfinish=null;x.cancel()});g.remove();w.classList.remove('go');b.style.visibility=''};A[0].onfinish=()=>c.gone?.()
}
function lift(){
 if(busy||!cur?.offer)return;fly(1);cur.name=cur.offer;cur.ck='';cur.make=0;cur.fEl.value=cur.name;touch();if(norm(cur.name)===cur.asked)match();hint();find()
}
function drop(){ /* своё, вписанное имя просто стирается, вываливается только имя из разговора */
 if(busy)return;if(cur.sug&&norm(cur.name)===norm(cur.offer))fly(0);cur.name='';cur.ck='';cur.make=0;cur.fEl.value='';touch();hint();if(!cur.sug)cur.fEl.focus({preventScroll:true})
}
function match(){ /* №108: одно имя без фамилии («Николай») само к клиенту 1С не привязывается, его выбирают в списке. Имя по номеру телефона или полное — привязывается */
 const one=!norm(cur.name).includes(' ')&&!(cur.by1c&&norm(cur.name)===norm(cur.offer)),x=one?[]:cur.clients.filter(c=>norm(c.n)===norm(cur.name));cur.ck=!cur.test&&x.length===1?x[0].k:''}
function hint(){ /* что будет с именем: клиент есть в 1С, похожие на выбор или новый */
 const w=cur.hintEl;if(!w)return;w.replaceChildren();w.hidden=true;const has=!!cur.name.trim();slide(cur.sug,!has);slide(cur.cap,has&&norm(cur.name)===norm(cur.offer));cur.dnEl.hidden=!has;cur.fEl.parentElement.classList.toggle('on',has); /* имя в поле: вид как у выбранного звонка */
 if(!cur.name.trim()||cur.test)return;w.hidden=false;
 if(cur.away)w.append(el('p','По номеру телефона это клиент другого офиса. Уточните у руководителя.','zOk w')); /* №108 */
 if(norm(cur.name)!==cur.asked){w.hidden=!cur.away;return}
 if(cur.ck){const c=cur.clients.find(x=>x.k===cur.ck);w.append(el('p','Есть в 1С'+(c?.s?', последнее КП № '+c.s:''),'zOk'));if(cur.clients.length<2)return}
 if(cur.clients.length){
  const s=el('select');s.setAttribute('aria-label','Клиент в 1С');const o=el('option','Похожие в 1С: выберите');o.value='';s.append(o);
  for(const c of cur.clients){const o=el('option',c.n+(c.s?' · КП № '+c.s:''));o.value=c.k;s.append(o)}
  const n=el('option','Это новый клиент');n.value='new';s.append(n);s.value=cur.make?'new':cur.ck;
  s.onchange=()=>{cur.make=s.value==='new'?1:0;cur.ck=cur.make?'':s.value;const c=cur.clients.find(x=>x.k===cur.ck);if(c){cur.name=c.n;cur.asked=norm(c.n)}touch();cur.paint()};w.append(s);return
 }
 w.append(el('p',cur.other?'Похожего клиента ведёт другой офис. Уточните имя.':'В 1С его ещё нет. Заведу, если подтвердите при создании.','zOk w'))
}
async function find(){ /* имя поправили руками: ищем его в 1С */
 const p=cur,w=p?.name?.trim();if(!p||p.test||!w||norm(w)===p.asked)return true;
 const r=await api('mk=plan',{who:w},45000);if(p!==cur||norm(p.name)!==norm(w))return false;
 if(!r?.ok){msg(r?.message||'1С не ответила. Повторите.',1);return false}
 p.clients=r.clients||[];p.other=r.other||0;p.asked=norm(w);match();hint();return true
}
const short=n=>String(n).replace(/[\s,]*\((?:[А-ЯЁ][а-яё-]+(?:\s[А-ЯЁа-яё-]+)?)?\)?\s*$/,''); /* страна в скобках и обрезанный хвост названия на плашке не нужны */
const up=t=>t[0].toUpperCase()+t.slice(1);
const kind=r=>{ /* №123: чаша, камень или обычный товар. Выбранный товар важнее слов из разговора */
 const t=norm(r.alt.length?pos(r).n:r.what).replace(/^(?:композитн|бетонн|готов|нов)\S*\s+/,'');
 return r.st||/^(?:бордюр|плитк\S*\s+бордю)/.test(t)?'stone':/^(?:чаш|бассейн|купел)/.test(t)?'bowl':''};
function stone(){ /* камень предлагаем, когда в КП есть чаша. Пустая ячейка в КП не попадает и создать не мешает */
 if(cur.stOff||cur.rows.some(r=>kind(r)==='stone'))return;
 let i=-1;cur.rows.forEach((r,k)=>{if(!r.nb&&kind(r)==='bowl')i=k});
 if(i>=0)cur.rows.splice(i+1,0,{what:'Бордюрный камень',st:1,say:'',ask:'',q:1,noq:0,sure:1,alt:[],i:0,own:0,open:0,ok:1})
}
const cut=n=>{ /* «Плитка бордюрная для "Корсика", Гранит Белла …»: крупно камень, мелко для какой чаши */
 const m=short(n).match(/^Плитка бордю\S+\s*(.*?)\s*((?:для|на)\s+(?:модел\S+\s+|чаш\S+\s+)?["«][^"»]+["»])\s*[:,]?\s*(.*)$/);if(!m)return [short(n),''];
 const a=[m[1].replace(/^"(.*)"$/,'$1'),m[3].replace(/^материал\s*-?\s*/,'').replace(/цвет\s*-\s*"?([^",]+)"?/,'цвет «$1»')].map(x=>x.replace(/^"([^"]*)"/,'$1').replace(/^\(([^()]*)\)$/,'$1').trim()).filter(Boolean).join(', ');return a?[up(a),'Плитка бордюрная '+m[2]]:[short(n),'']};
function picks(r,done,more){ /* что нашли, по чему и что выбрать */
 const w=el('div',null,'zPk'),g=r.got;if(!g&&!r.models&&!r.list)return null;const K=kind(r);
 if(g?.t){const p=el('p',g.t);if(g.by)p.append(el('small',g.by));w.append(p)}
 if(r.models){w.append(el('p',K==='stone'?'Выберите, для какой чаши камень':'Выберите чашу','h'));const nm=r.allm||r.models.length<11?r.models.length:8;for(const m of r.models.slice(0,nm)){const b=el('button'),s=el('span',m.n);s.append(el('small',m.s));b.append(s);b.onclick=()=>done(m);w.append(b)}if(nm<r.models.length){const b=el('button','Показать все '+r.models.length,'m');b.onclick=()=>{r.allm=1;done()};w.append(b)}return w}
 if(!r.list)return w;
 w.append(el('p',K==='stone'?'Выберите камень':K==='bowl'?'Выберите покрытие':'Выберите товар','h'));
 const put=a=>{const on=r.alt.length&&pos(r).k===a.k,b=el('button'),c=K==='stone'?cut(a.n):[short(a.n),''],s=el('span',c[0]);if(c[1])s.append(el('small',c[1]));b.setAttribute('aria-pressed',String(!!on));b.append(s,el('b',a.p?rub(a.p):'цены нет',a.p?'':'zNo'));
  b.onclick=()=>{if(on)return;r.alt=[a];r.i=0;r.own=0;r.ok=1;r.mark='';touch();done()};w.append(b)};
 if(r.alt.length&&!r.list.some(a=>a.k===pos(r).k))put(pos(r));
 const A=r.list.filter(a=>!a.z),Z=r.list.filter(a=>a.z),n=r.all?A.length:A.length>8?6:A.length,hid=(a,i)=>r.alt.length&&pos(r).k===a.k;
 A.forEach((a,i)=>{if(i<n||hid(a))put(a)});
 const N=Math.max(r.total||0,A.length),far=!K&&(r.total?r.total>r.list.length:r.list.length>4&&!r.total); /* больше на экране ничего молча не прячется */
 if(A.length>n||far){const b=el('button',far&&!r.total?'Показать все похожие':'Показать все '+N,'m');b.onclick=()=>far?more():(r.all=1,done());w.append(b)}
 if(Z.length){if(r.allz||!A.length){w.append(el('p','Делали под заказ, с особыми размерами','h'));Z.forEach(put)}else{const b=el('button','Ещё '+Z.length+': делали под заказ','m');b.onclick=()=>{r.allz=1;done()};w.append(b)}}
 return w
}
const sub=r=>{
 if(r.st&&!r.alt.length)return 'Не выбран. Нажмите, чтобы подобрать'; /* №123 */
 const k=r.mark&&!r.ok?up(r.mark)+'. ':''; /* №105: чего в разговоре не было, помечено «из заявки» */
 if(!r.alt.length)return k+'Уточните: '+(r.ask||'марку или модель'); /* уверенного совпадения нет: чужой товар не предлагаем */
 const v=price(r),a=nf.format(r.q||0)+' шт'+(v?' × '+rub(v):', цены в 1С нет');
 return r.ok?a+(r.mark?', '+r.mark:''):k+'Похоже: '+short(pos(r).n)+', '+a+(r.ask?'. Уточните: '+r.ask:r.noq?'. Количество не назвали':'. Проверьте товар')
};
function paintSum(){
 const s=cur.sumEl,L=cur.rows.filter(r=>r.alt.length);if(!s)return;s.replaceChildren(el('span','Итого'),el('span',rub(total())));s.hidden=!L.length;
 const n=L.filter(r=>!price(r)).length;if(n)s.firstChild.append(el('small',n+' '+plural(n,'позиция','позиции','позиций')+' без цены'))
}
function drawRow(r){
 if(window.frNabor?.is(r))return window.frNabor.row(r,{el,api,rub,nf,num,price,plural,short,CH,draw,paintSum,touch,cur}); /* №115 */
 const w=el('div',null,'zR'),b=el('button'),p=el('p'),e=el('div',null,'zE');
 const paint=()=>{w.classList.toggle('q',!r.ok||(r.alt.length>0&&!price(r)));p.replaceChildren(document.createTextNode(r.ok&&r.alt.length?short(pos(r).n):r.what),el('small',sub(r)));b.setAttribute('aria-expanded',String(!!r.open));e.hidden=!r.open;paintSum()};
 b.append(p);b.insertAdjacentHTML('beforeend',CH);b.onclick=()=>{r.open=r.open?0:1;if(r.open&&(!e.firstChild||kind(r)==='stone'))edit();paint()};
 const K=kind(r),b1=()=>cur.rows.slice(0,Math.max(0,cur.rows.indexOf(r))).filter(z=>!z.nb&&z.alt.length&&kind(z)==='bowl').pop(),take=(g,a)=>{r.got=a.got||null;r.models=a.models||null;r.all=r.allz=r.allm=0;r.total=g?.total||0;r.list=g&&(K||g.alt.length>1)?g.alt:null;if(g&&(K!=='stone'||g.alt.length===1)){r.alt=[g.alt[0]];r.i=0;r.own=0;r.ok=1;r.mark=''}edit();paint()},
  more=async()=>{if(busy)return;lock(true);const p=cur,a=await api('zv=seek',{q:r.asked||r.src||r.what,all:1},75000);lock(false);if(p!==cur)return;const g=a?.ok&&(a.rows||[]).find(x=>x.alt?.length);if(!g){msg(a?.message||'1С не ответила. Повторите.',1);return}msg('');r.list=g.alt;r.total=g.alt.length;r.all=1;edit();paint()};
 const edit=()=>{
  e.replaceChildren();
  if(r.say)e.append(el('small','В разговоре: «'+r.say+'»'));
  if(r.lead)e.append(el('small','В заявке: '+r.lead));
  const bw=K==='stone'&&!r.alt.length&&!r.asked?b1():0; /* чаша уже выбрана: сразу камень под неё. Сменили чашу — список обновится */
  if(bw&&r.for!==pos(bw).k){const key=r.for=pos(bw).k;r.got=r.list=r.models=null;r.find=1;api('zv=seek',{q:'',cell:'stone',bowl:key},75000).then(a=>{if(r.for!==key)return;r.find=0;if(!r.alt.length&&!r.asked&&a?.ok&&a.got&&a.rows?.[0]?.alt?.length)take(a.rows[0],a);else if(r.open){edit();paint()}})}
  if(r.find)e.append(el('p','Ищу камень для этой чаши…','zM'));
  if(!r.list&&r.alt.length>1)r.list=r.alt; /* вместо выпадающего списка: в нём длинные названия обрезаны */
  const pk=picks(r,m=>{if(m)seek(i,take,K,m.k);else{edit();paint()}},more);if(pk)e.append(pk);
  if(0){const s=el('select');s.setAttribute('aria-label','Товар: '+r.what);r.alt.forEach((a,i)=>{const o=el('option',a.n+(a.p?' · '+rub(a.p):''));o.value=i;s.append(o)});s.value=r.i;s.onchange=()=>{r.i=+s.value;r.own=0;r.ok=1;touch();edit();paint()};e.append(s)}
  if(r.alt.length){
   const l=el('div',null,'zL'),q=el('input',null,'n'),x=el('span');q.type='text';q.inputMode='decimal';q.value=String(r.q).replace('.',',');q.setAttribute('aria-label','Количество');
   const say=()=>{const v=price(r);x.textContent=v?'× '+rub(v)+' = '+rub(v*(r.q||0))+(pos(r).pk==='k'?', цена из последнего КП':''):'цены в 1С нет'};say();
   q.oninput=()=>{r.q=num(q.value);r.ok=r.q>0?1:0;touch();say();paint()};l.append(q,x);e.append(l);
   if(!pos(r).p){const o=el('input');o.type='text';o.inputMode='decimal';o.placeholder='Впишите цену, ₽';o.setAttribute('aria-label','Цена, ₽: '+r.what);if(r.own)o.value=String(r.own).replace('.',',');o.oninput=()=>{r.own=num(o.value);touch();say();paint()};e.append(o)}
  }
  const l=el('div',null,'zL'),i=el('input'),f=el('button','Найти','zB');i.type='text';i.maxLength=120;i.placeholder=K==='bowl'?'Чаша или часть имени':K==='stone'?'Чаша или камень':r.alt.length?'Другой товар':'Товар, марка, размер';i.setAttribute('aria-label',(r.st?'Найти: ':'Найти товар вместо: ')+r.what);if(r.asked)i.value=r.asked;else if(!r.alt.length&&!r.st)i.value=r.what;
  f.onclick=()=>{r.asked=i.value.trim();r.find=0;if(K){r.got=r.models=null;r.list=null}seek(i,take,K)};i.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();f.click()}};l.append(i,f);
  const bar=el('div',null,'zL'),ok=el('button','Верно','zB'),off=el('button','Убрать','zB');ok.hidden=!r.alt.length;ok.onclick=()=>{if(!(r.q>0)){msg('Впишите количество.',1);return}r.ok=1;r.open=0;touch();paint()};off.onclick=()=>{if(K==='stone')cur.stOff=1;cur.rows=cur.rows.filter(z=>z!==r);touch();draw()};bar.append(ok,off);
  if(pk)pk.before(l);else e.append(l);e.append(bar)
 };
 if(r.open)edit();w.append(b,e);
 paint();return w
}
async function seek(i,use,cell,m){ /* №123: cell — в какой ячейке ищут, m — выбранная из списка чаша */
 const t=i.value.trim();if(!t&&!m||busy){i.focus();return}
 lock(true);const p=cur,r=await api('zv=seek',{q:t,...(cell?{cell}:{}),...(m?{m}:{})},75000);lock(false);if(p!==cur)return;
 const old=cell==='stone'&&r?.ok&&!r.got&&!r.say,g=!old&&r?.ok&&(r.rows||[]).find(x=>x.alt?.length); /* прежний сервер ячеек не знает: чужое в камень не кладём */
 i.parentElement.parentElement.querySelector('.zN')?.remove();
 if(!g&&!r?.models?.length){if(cell)i.closest('.zE')?.querySelectorAll('.zPk').forEach(x=>x.remove());const e=el('p',old?'Подбор камня ещё не включён.':r?.ok?r.say||'В 1С не нашла: '+t+'. Напишите иначе.':r?.message||'1С не ответила. Повторите.','zM bad zN');e.setAttribute('role','status');i.parentElement.after(e);i.focus();i.select();return} /* ответ рядом с полем, а не внизу у «Создать» */
 msg('');touch();use(g,r)
}
function drawAdd(){
 const w=el('div'),b=el('button','+ Добавить товар','zTx'),l=el('div',null,'zL'),i=el('input'),f=el('button','Найти','zB');w.append(b,l);l.hidden=true;
 i.type='text';i.maxLength=120;i.placeholder='Насос Magic 6, 1 шт';i.setAttribute('aria-label','Добавить товар');l.append(i,f);
 b.onclick=()=>{b.hidden=true;l.hidden=false;i.focus()};i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();f.click()}};
 f.onclick=()=>seek(i,g=>{cur.rows.push({what:g.src||i.value.trim(),say:'',ask:'',q:g.q||1,noq:0,sure:1,alt:[g.alt[0]],list:g.alt.length>1?g.alt:null,total:g.total||0,asked:i.value.trim(),i:0,own:0,open:g.sure?0:1,ok:g.sure?1:0});draw()});return w
}
function question(t,sm,btns){
 const a=box.querySelector('.zAsk');a.replaceChildren(el('p',t));if(sm)a.append(el('small',sm));const d=el('div');
 for(const [n,f,y] of btns){const b=el('button',n,y?'y':'zB');b.onclick=()=>{a.hidden=true;f()};d.append(b)}
 a.append(d);a.hidden=false;a.scrollIntoView({block:'center'})
}
/* ---------- запись: только по кнопке ---------- */
async function write(){
 const p=cur;if(!p||busy||p.wait||p.err)return;msg('');
 if(!p.name.trim()){msg('Впишите имя клиента.',1);box.querySelector('.zF')?.focus();return} /* стёртое крестиком само не возвращается */
 const L=p.rows.filter(r=>r.alt.length),lost=p.rows.filter(r=>!r.alt.length&&!r.set&&!r.cov&&!r.st);
 if(!L.length){msg('В КП нет ни одного товара. Добавьте хотя бы один.',1);return}
 if(L.some(r=>!(r.q>0))){msg('Проверьте количество.',1);return}
 if(!p.test&&!p.ck){
  lock(true);const f=await find();lock(false);if(!f||p!==cur)return;
  if(!p.ck&&p.clients.length&&!p.make){msg('Выберите клиента из похожих или отметьте, что он новый.',1);return}
  if(!p.ck&&p.make!==2){question('Завести в 1С нового клиента «'+p.name.trim()+'»?',p.other?'Похожего клиента уже ведёт другой офис.':'',[['Завести и создать КП',()=>{p.make=2;write()},1],['Нет, исправлю имя',()=>box.querySelector('.zF')?.focus()]]);return}
 }
 if(lost.length&&!p.lost){question('В КП не войдут: '+lost.map(r=>r.what).join('; '),'Для них не выбран товар из 1С.',[['Создать без них',()=>{p.lost=1;write()},1],['Найду сам',()=>{lost[0].open=1;draw()}]]);return}
 const doubt=L.filter(r=>!r.ok);
 if(doubt.length&&!p.sure){question('Не уточнено: '+doubt.map(r=>r.what).join('; '),'В КП встанет похожий товар, который показан на жёлтой плашке.',[['Уточню',()=>{doubt[0].open=1;draw();box.querySelector('.zR.q')?.scrollIntoView({block:'center'})},1],['Создать как есть',()=>{p.sure=1;write()}]]);return}
 const free=L.filter(r=>!price(r));
 if(free.length&&!p.zero){question('Без цены: '+free.map(r=>pos(r).n).join('; '),'В КП эти строки встанут по 0 ₽.',[['Создать с нулевой ценой',()=>{p.zero=1;write()},1],['Впишу цену',()=>{free[0].open=1;draw();box.querySelector('.zE:not([hidden]) input[aria-label^="Цена"]')?.focus()}]]);return}
 const go=box.querySelector('.zGo');lock(true);go.textContent='Записываю в 1С…';p.sent=1;
 const r=await api('mk=new',{rid:p.rid,office:window.frOffice||0,text:'',zv:p.id,note:p.note.trim(),client:p.test?{k:p.clients[0].k}:p.ck?{k:p.ck}:{new:p.name.trim(),make:1},zero:p.zero?1:0,...(p.fix?{ver:p.fix.ver}:{}),rows:L.map(x=>({k:pos(x).k,q:x.q,...(pos(x).p||!x.own?{}:{p:x.own})}))},150000);
 lock(false);go.textContent='Создать КП в 1С';if(p!==cur)return;
 if(!r){msg('Ответ от 1С не пришёл. Нажмите «Создать КП в 1С» ещё раз, второе КП не появится.',1);return}
 if(!r.ok){
  if(r.stage==='changed'){const n=await api('zv=one',{id:p.id},75000);if(p===cur&&n?.ok){p.fix=n.fix||null;p.rid=uid()}}
  msg(r.message||'КП не создано.',1);return}
 done={r,name:p.name.trim(),note:p.note.trim(),test:p.test};
 calls=calls.filter(c=>c.id!==p.id);cur=null;run++;paintTile();mode();draw();box.scrollIntoView({block:'nearest'});
 api('zv=drop',{id:p.id},20000)
}
function drawDone(){
 const {r,name,note,test}=done,d=el('div',null,'zDone');
 d.append(el('b','КП № '+r.num+(r.fixed?' исправлено':' создано')+' в 1С'),el('p',(test?'Тест Claude':r.client||name)+' · '+r.n+' '+plural(r.n,'позиция','позиции','позиций')+' · '+rub(Number(r.sum)||0)));
 if(test&&name)d.append(el('p','Клиент по разговору: '+name));
 if(note)d.append(el('p',r.note?'Комментарий записан':'Комментарий в 1С не прочитался. Проверьте его в КП.'));
 if(r.src!=null)d.append(el('p',r.src?'Источник из заявки записан':'Источник из заявки в 1С не записался. Укажите его в КП.'));
 if(r.newclient)d.append(el('p','Клиент добавлен в 1С. Телефон и адрес впишите в его карточку.'));
 if(r.noprice)d.append(el('p','Без цены: '+r.noprice+'. Поставьте цену в 1С.'));
 if(r.noresp)d.append(el('p','Ответственный не заполнен. Укажите менеджера в 1С.'));
 if(r.fixed)d.append(el('p','Если КП открыто в 1С, закройте его и откройте заново.'));
 if(!r.checked)d.append(el('p','Проверьте состав и сумму в 1С: прочитать КП обратно не удалось.'));
 const b=el('button',calls.length?'Следующий звонок':'Готово','zB zBack');b.onclick=()=>{done=null;mode();if(calls.length)load(calls[0].id);else draw()};box.append(d,b)
}
back.onclick=()=>{own=false;mode();if(!cur&&!done&&calls.length)load(calls[0].id)};
root.addEventListener('toggle',()=>setTimeout(look,30));
document.addEventListener('click',e=>{if(e.target.closest?.('#frManagerLaunch>button'))setTimeout(look,60)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)poll()});
const start=()=>{if(!tile()){setTimeout(start,400);return}poll();
 /* обычный таймер в фоновой вкладке браузер растягивает до минуты, в отдельном потоке — нет */
 const plain=()=>setInterval(poll,15000);try{const w=new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),15000)'],{type:'text/javascript'})));w.onmessage=()=>poll();w.onerror=()=>{w.terminate();plain()}}catch{plain()}};
const api_=window.frZv={poll,saw(){let n=0;for(const c of calls)if(!seen.has(c.id)){seen.add(c.id);n++}if(n){try{localStorage.setItem(SK,JSON.stringify([...seen].slice(-200)))}catch{}}paintTile()},state:()=>({calls,cur,done,mx:mxp,got}),chime,rang:0};
start();
})();
