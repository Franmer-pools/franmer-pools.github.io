/* Кнопка «Поговорить» (Артём 24.12): покупатель говорит с помощницей прямо на сайте, никуда не звоня. Слова и экраны рассчитаны на человека 60 лет.
   Звук идёт через наш сервер, ключа здесь нет. Сервер не ответил или голос выключен: кнопки нет. Свой файл, app.js и корзину не меняет. */
(()=>{
if(window.__gs)return;window.__gs=1;
const H='vm2612045462.vds.ru',ROOT=new URL(/^\/tovar\//.test(location.pathname)?'../':'./',location.href).href;
let HOST=null;try{if(parent!==window&&parent.__gsHost)HOST=parent.__gsHost}catch(e){}   // эта страница открыта под плашкой идущего разговора
const AC=window.AudioContext||window.webkitAudioContext,UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),AND=/Android/.test(UA),APP=/FBAN|FBAV|Instagram|Telegram|VKAndroid|VKClient|OKApp|; wv\)/.test(UA);
let X='',R=null,D=null,S=null,VV='';
try{X=new URLSearchParams(location.search).get('golos')||sessionStorage.getItem('gs-x')||'';if(X)sessionStorage.setItem('gs-x',X)}catch(e){}
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const rub=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽';
const old8=()=>{try{return Date.now()-(+sessionStorage.getItem('fr-b8')||0)<6e5}catch(e){return false}};
const get=p=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),9000),o={cache:'no-store',signal:c.signal};return(window.__FRF?window.__FRF(p,o):fetch('https://'+H+p,o).then(r=>{if(!r.ok)throw 0;return r}).catch(()=>fetch('https://'+H+':8443'+p,o))).then(r=>r.json()).finally(()=>clearTimeout(t))};
const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.8" width="6" height="11.4" rx="3" fill="currentColor" stroke="none"/><path d="M5.4 11.2a6.6 6.6 0 0 0 13.2 0M12 17.8v3.4M8.6 21.2h6.8"/></svg>';
const CSS=`
.gsb{display:flex;align-items:center;gap:11px;width:100%;max-width:350px;margin:13px 0 0;padding:9px 15px 9px 10px;border:0;border-radius:16px;background:#fff;color:#15243c;font:inherit;text-align:left;cursor:pointer;box-shadow:0 0 12px rgba(17,41,146,.07);-webkit-tap-highlight-color:transparent}
.gsb i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:linear-gradient(140deg,#2f78dd,#1852aa);color:#fff}.gsb svg{width:21px;height:21px}
.gsb b{display:block;font-size:16px;font-weight:750;line-height:1.25}.gsb span{display:block;margin-top:1px;font-size:13px;font-weight:500;line-height:1.3;color:#4a5872}
.pcard .gsb{margin:0 0 10px;max-width:none;background:#eaf2fd}@media(min-width:760px){.pcard .buy+.gsb{margin-top:10px}}
.gs{box-sizing:border-box;width:min(390px,100vw);max-width:none;max-height:min(600px,100dvh);height:fit-content;margin:auto;padding:0;border:0;border-radius:26px;background:#f2f6fc;color:#15243c;font-family:inherit;box-shadow:0 0 40px rgba(17,41,146,.12);overflow:hidden}
.gs::backdrop{background:rgba(21,36,60,.45)}
.gs *{box-sizing:border-box}.gs .gw{display:flex;flex-direction:column;max-height:inherit;padding:calc(10px + env(safe-area-inset-top,0px)) 16px calc(14px + env(safe-area-inset-bottom,0px))}
@media(max-width:560px){.gs{width:100vw;max-height:min(600px,84dvh);margin:auto 0 0;border-radius:22px 22px 0 0}.gs .gw{padding-top:10px}}
.gs .gh{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px;flex:none}.gs .gh b{font-size:16px;font-weight:750}
.gs .gx{flex:none;border:0;border-radius:100px;background:#fff;color:#15243c;font:inherit;font-size:15px;font-weight:650;min-height:44px;padding:0 15px;cursor:pointer;box-shadow:0 0 10px rgba(17,41,146,.06)}
.gs .gm{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:11px;padding:8px 2px 12px}
.gs h3{margin:4px 0 0;font-size:22px;font-weight:800;line-height:1.2;letter-spacing:-.02em}
.gs p{margin:0;font-size:16px;font-weight:500;line-height:1.45}.gs .sm{font-size:14px;color:#4a5872;line-height:1.45}.gs .sm a{color:inherit}
.gs ol{list-style:none;margin:0;padding:0;display:grid;gap:10px;counter-reset:n}.gs li{counter-increment:n;display:flex;gap:11px;align-items:center;background:#fff;border-radius:15px;padding:11px 13px;font-size:16px;font-weight:500;line-height:1.35;box-shadow:0 0 12px rgba(17,41,146,.05)}
.gs li::before{content:counter(n);flex:none;display:grid;place-items:center;width:29px;height:29px;border-radius:50%;background:#dfeafb;color:#1852aa;font-size:16px;font-weight:800}.gs li b{font-weight:750}
.gs .go,.gs .gend,.gs .g2{display:grid;place-items:center;width:100%;flex:none;min-height:50px;padding:6px 16px;border:0;border-radius:16px;font:inherit;font-size:17px;font-weight:750;text-align:center;text-decoration:none;cursor:pointer}
.gs .go{background:linear-gradient(100deg,#1852aa,#2670d6);color:#fff}.gs .gend{background:#c62834;color:#fff}.gs .g2{min-height:46px;background:#fff;color:#15243c;font-size:16px;font-weight:650;box-shadow:0 0 12px rgba(17,41,146,.05)}
.gs .gf{flex:none;display:grid;gap:10px}
.gs .mi,.gsm .mi{display:flex;align-items:center;justify-content:center;gap:9px}.gs .mi svg{flex:none;width:21px;height:21px;color:#1852aa}.gs .mi:disabled{opacity:.5}
.gs .mi.on,.gsm .mi.on{background:#1852aa;color:#fff}.gs .mi.on svg{color:#fff}.gs .mi.on path[stroke="#fff"],.gsm .mi.on path[stroke="#fff"]{stroke:#1852aa}
.gs .wv{flex:none;display:block;width:100%;height:136px;margin:6px 0 0}.gs .st{margin-top:0}.gs .gm.has .wv{height:80px;margin:0}.gs .gl{display:grid;gap:6px;margin-bottom:8px}
.gs .wn{text-align:center;font-size:13px}.gs .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.gs .it a{color:inherit;text-decoration:none;display:contents;cursor:pointer}
.gs-lock,.gs-lock body{overflow:hidden!important}
.gs-fr{position:fixed;inset:0;width:100%;height:100%;border:0;background:#fff;z-index:2147483000;opacity:0;pointer-events:none}.gs-fr.on{opacity:1;pointer-events:auto}
.gsm{position:fixed;z-index:2147483001;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));width:min(361px,calc(100vw - 32px));transform:translateX(-50%);font-family:inherit;color:#15243c;-webkit-tap-highlight-color:transparent}
.gsm::before,.gsm::after{content:"";position:absolute;inset:-6px;border-radius:27px;filter:blur(9px);will-change:opacity;pointer-events:none}
.gsm::before{background:linear-gradient(100deg,#2fbf78,#a5ecc4 45%,#35c98a 70%,#7fe3b0);animation:gsa 4.6s ease-in-out infinite}
.gsm::after{background:linear-gradient(280deg,#22a866,#9df0c6 40%,#4fd79a 65%,#c9f7dd);animation:gsa 4.6s ease-in-out -2.3s infinite}
@keyframes gsa{0%,100%{opacity:.12}50%{opacity:.92}}
.gsm.off::before,.gsm.off::after{display:none}
.gsm>div{position:relative;z-index:1;display:flex;align-items:center;gap:8px;padding:7px 7px 7px 9px;border-radius:21px;background:#fff;box-shadow:0 0 16px rgba(17,41,146,.09)}
.gsm button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;padding:0}
.gsm .mo{flex:1;min-width:0;display:flex;align-items:center;gap:9px;text-align:left;min-height:44px}
.gsm .mw{flex:none;display:block;width:42px;height:38px;margin-left:2px}
.gsm b{display:block;font-size:15px;font-weight:750;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gsm span{display:flex;align-items:center;gap:4px;margin-top:1px;font-size:13px;font-weight:600;line-height:1.25;color:#1852aa}.gsm span svg{flex:none;width:14px;height:14px}
.gsm .mt{min-width:0}.gsm .me{flex:none;min-height:44px;padding:0 14px;border-radius:15px;background:#c62834;color:#fff;font-size:15px;font-weight:700}
.gsm .mi{flex:none;gap:6px;min-width:44px;min-height:44px;border-radius:15px;background:#eaf1fb;color:#1852aa;font-size:15px;font-weight:700}.gsm .mi.on{padding:0 11px 0 9px}.gsm .mi u{text-decoration:none}.gsm .mi svg{flex:none;width:21px;height:21px}.gsm .mi path[stroke="#fff"]{stroke:#eaf1fb}
.gsm .mi+.me{padding:0 12px}.gsm.mu .mw{display:none}.gsm.mu .mo{padding-left:5px}
.gsm .me.b{background:#1852aa}.gsm .mx{flex:none;width:44px;height:44px;font-size:26px;line-height:1;color:#4a5872}
@media(max-width:374px){.gsm .mi+.me{padding:0 10px}.gsm .mo{gap:6px}.gsm .mw{width:32px}.gsm .mi.on{padding:0}.gsm .mi.on u{display:none}}@media(max-width:350px){.gsm .mw{display:none}}
@media(prefers-reduced-motion:reduce){.gsm::before{animation:none;opacity:.5}.gsm::after{animation:none;opacity:.25}}
.gs .st{text-align:center;font-size:21px;font-weight:800;line-height:1.2}.gs .ss{text-align:center;font-size:15px;color:#4a5872}

.gs .warn{background:#fff3d6;border-radius:16px;padding:12px 15px;font-size:17px}
.gs .it{display:flex;gap:12px;align-items:center;background:#fff;border-radius:16px;padding:8px 10px;box-shadow:0 0 12px rgba(17,41,146,.05)}.gs .it img{flex:none;width:60px;height:60px;object-fit:contain;border-radius:12px;background:#fff}.gs .it div{flex:1;min-width:0;display:grid;gap:5px}
.gs .it span{font-size:15px;font-weight:500;line-height:1.3;overflow-wrap:anywhere}.gs .it em{font-style:normal;font-size:17px;font-weight:800;white-space:nowrap}.gs .it p{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 10px}
.gs .it button{border:0;border-radius:100px;background:#1852aa;color:#fff;font:inherit;font-size:15px;font-weight:700;min-height:44px;padding:0 15px;cursor:pointer}.gs .it button.in{background:#dff2e6;color:#1d6b40}
.gs .vv{display:grid;gap:8px;background:#fff;border-radius:18px;padding:12px 14px}.gs .vv button{border:0;border-radius:14px;background:#eef3fa;color:#15243c;font:inherit;font-size:16px;font-weight:600;min-height:46px;padding:6px 12px;cursor:pointer}.gs .vv button.on{background:#1852aa;color:#fff}
.gsb:focus-visible,.gs :is(button,a):focus-visible{outline:2px solid #2f78dd;outline-offset:2px}.gs:focus{outline:none}`;

/* ---------- корзина сайта */
const key='franmer-cart',read=()=>{try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch(e){return{}}};
const cart=()=>Object.entries(read()).filter(e=>e[1]>0).slice(0,30);
function put(id,n){const w=view();if(typeof w.setQ==='function'){try{w.setQ(id,n)}catch(e){}}
 const c=read();if((c[id]||0)!==n){if(n>0)c[id]=n;else delete c[id];try{localStorage.setItem(key,JSON.stringify(c))}catch(e){}}}
function openCart(){shut();const b=view().document.getElementById('cartb');if(b)return b.click();try{sessionStorage.setItem('gs-cart','1')}catch(e){}location.href=ROOT}

/* ---------- окно */
const F={};
function dlg(){if(D)return;D=el('dialog','gs ym-hide-content');D.setAttribute('aria-label','Разговор с помощницей');D.tabIndex=-1;/* фокус держим на окне, иначе айфон сам обводит «Закрыть» */D.innerHTML='<div class="gw"><div class="gh"><b>Помощница магазина</b><button class="gx" type="button">Закрыть</button></div><div class="gm"></div><div class="gf"></div></div>';
 document.body.append(D);F.m=D.querySelector('.gm');F.f=D.querySelector('.gf');F.x=D.querySelector('.gx');F.x.onclick=away;D.addEventListener('cancel',e=>{e.preventDefault();away()});D.addEventListener('click',e=>{if(e.target===D&&!S)shut()})}
function shut(){hang();if(D&&D.open)D.close()}
const away=()=>S&&S.go?mini():shut(),head=()=>{if(F.x){F.x.textContent=S&&S.go?'Свернуть':'Закрыть';F.x.disabled=false}};
const MOFF=MIC.replace('</svg>','<path d="M4 3.6l16 17" stroke="#fff" stroke-width="5"/><path d="M4 3.6l16 17"/></svg>');
const btn=(c,t,f)=>{const b=el('button',c,t);b.type='button';b.onclick=f;return b};
/* телефона в окне нет: он только в шапке сайта (Артём 26.12: «Я не хочу, чтобы нам звонили»). Запасной путь один: чат, он живёт в корзине */
const txt=()=>cart().length?btn('g2','Написать вопрос',ask):null,
 bez=t=>{let x=String(t||'').replace(/[\s,]*(?:или\s+)?позвони(?:те|ть)(?:\s+нам)?:\s*\+7.*$/i,'').replace(/\s*(?:А пока )?напишите вопрос в чат/i,'').trim();return x&&!/[.!?]$/.test(x)?x+'.':x},
 chat=()=>el('p','',cart().length?'А пока напишите вопрос в чат, он в корзине.':'А пока положите товар в корзину: там есть чат, где можно спросить текстом.');
const show=(m,f)=>{F.m.replaceChildren(...m.filter(Boolean));F.f.replaceChildren(...f.filter(Boolean));F.m.classList.remove('has');F.m.scrollTop=0;head();opn()},opn=()=>{if(D.open)return;D.showModal();D.focus({preventScroll:true})};
const steps=L=>{const o=el('ol');L.forEach(h=>{const l=el('li'),s=el('span');s.innerHTML=h;l.append(s);o.append(l)});return o};
const pol=t=>'<a href="'+ROOT+'politika-konfidencialnosti.html" target="_blank" rel="noopener">'+(t||'Политика')+'</a>',warn=()=>{const n=el('p','sm wn');/* про срок хранения на экране не пишем, он в политике (Артём 26.12: «люди будут бояться»), но о записи предупреждаем */n.innerHTML='Отвечает ИИ, может ошибиться. '+(R.keep?pol('Разговор записывается')+' для качества обслуживания':pol());return n};
/* нажал «Поговорить» — сразу микрофон и разговор (Артём 24.12: «Нажал интуитивно, подключил микрофон и погнали»). Микрофон и звук включаются прямо в этом нажатии, иначе айфон не даст */
function hello(){hang();dlg();if(R.v)return choose();start()}
/* окно открылось само, без нажатия (вернулись после включения микрофона, проверочная ссылка): нужна одна кнопка */
function choose(){let v=null;if(R.v){VV=VV||R.now;v=el('div','vv');v.append(el('p','sm','Проба, покупатели этого не видят. Каким голосом говорить:'));R.v.forEach(([k,t])=>{const b=btn(k===VV?'on':'',t,()=>{VV=k;v.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});v.append(b)})}
 show([el('h3','','Поговорите с помощницей'),v],[btn('go','Начать разговор',start),warn()])}
function fail(t,L,f){hang();show([el('h3','',t)].concat(L),f)}
const again=(t)=>btn('go',t||'Попробовать ещё раз',start);
function noMic(e){const n=e&&e.name;
 if(APP&&!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)||n==='gsapp')return fail('Здесь микрофон не работает',[el('p','','Сайт открыт внутри другого приложения, оно не даёт микрофон. Откройте franmer-shop.ru в '+(IOS?'Safari':'Chrome')+' и нажмите «Поговорить» ещё раз.')],[txt()]);
 if(n==='NotFoundError'||n==='OverconstrainedError')return fail('Микрофон не найден',[el('p','','Подключите микрофон или наушники с микрофоном и попробуйте ещё раз. Или откройте сайт на телефоне.')],[again(),txt()]);
 if(n==='NotReadableError'||n==='AbortError')return fail('Микрофон занят',[el('p','','Его сейчас держит звонок или другая программа. Закончите звонок и попробуйте ещё раз.')],[again(),txt()]);
 const L=IOS?['Нажмите ниже <b>«Попробовать ещё раз»</b>, страница обновится','На вопрос про микрофон ответьте <b>«Разрешить»</b>','Вопроса нет? Откройте <b>Настройки</b> телефона, найдите <b>Safari</b>, затем <b>Микрофон</b>, выберите <b>«Разрешить»</b>']
  :AND?['Нажмите на значок <b>слева от адреса сайта</b>, вверху экрана','Откройте <b>«Разрешения»</b> и включите <b>«Микрофон»</b>','Вернитесь сюда и нажмите <b>«Попробовать ещё раз»</b>']
  :['Нажмите на значок <b>слева от адреса сайта</b>, вверху окна','Включите <b>«Микрофон»</b>','Нажмите <b>«Попробовать ещё раз»</b>'];
 fail('Микрофон выключен',[el('p','','Включить просто:'),steps(L)],[btn('go','Попробовать ещё раз',()=>{try{sessionStorage.setItem('gs-open','1')}catch(e){}location.reload()}),txt()])}

/* ---------- экран разговора */
function live(){const w=el('canvas','wv'),l=el('div','gl');w.setAttribute('aria-hidden','true');F.wv=w;F.st=el('p','st');F.ss=el('p','ss');F.w=el('p','warn');F.w.hidden=true;F.you=el('p','sr');F.say=el('p','sr');F.g=el('div');F.g.style.cssText='display:grid;gap:10px';l.append(F.st,F.ss,F.w,F.say,F.you);
 F.st.setAttribute('role','status');show([w,l,F.g],[F.mi=btn('g2 mi','',mute),btn('gend','Закончить разговор',()=>bye('user')),warn()]);F.mi.disabled=true;lab();wave()}
/* «Выключить микрофон» (Артём 29.12: «она сойдет с ума, если кто-то подойдет к звонящему и начнет что-то у него спрашивать»). Звук с микрофона остаётся в телефоне,
   на сервер уходит тишина, как и пока говорит она. Её речь идёт дальше. Новый разговор всегда начинается с включённым микрофоном */
function mute(){const s=S;if(!s||!s.go)return;s.mut=!s.mut;s.pre=[];s.open=s.loud=s.hits=s.lv=0;s.lastSnd=s.kt=Date.now();tell({t:'mic',on:s.mut?0:1});note('');lab();pill()}
function lab(){const s=S;if(!s)return;const T={mic:['Нажмите «Разрешить»',IOS||AND?'Телефон спрашивает про микрофон':'Браузер спрашивает про микрофон'],net:['Соединяю…','Это несколько секунд'],hear:['Слушаю вас','Говорите, как по телефону'],think:['Думаю…',''],say:['Отвечаю','Можно перебить: просто говорите']}[s.k]||['',''];
 if(s.mut){if(s.k==='hear'){T[0]='Микрофон выключен';T[1]='Помощница вас не слышит'}else T[1]='Микрофон выключен, вас не слышно'}
 F.st.textContent=T[0];F.ss.textContent=T[1];F.mi.classList.toggle('on',!!s.mut);F.mi.innerHTML=(s.mut?MOFF:MIC)+'<span>'+(s.mut?'Включить':'Выключить')+' микрофон</span>'}
/* волна вместо текста (Артём 24.12: «голос, которая громкость, вот это синусоида. Текст не нужен»). Громкость берём из самого звука, лишних узлов в звук не добавляем.
   Синяя — человек, зелёная — помощница, тихо — почти ровная линия. Слова остаются только для программ чтения с экрана */
let wvOn=0;const WC=[[24,82,170],[70,140,235]],WG=[[29,130,78],[72,200,132]],WW=[[120,140,170],[170,186,210]];
function wave(){if(wvOn)return;wvOn=1;let v=0,g=0,q=1,ph=0,t0=0;const slow=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const paint=(c,a)=>{if(!c||!c.isConnected)return;const W=c.clientWidth,H=c.clientHeight;if(!W||!H)return;const k=Math.min(devicePixelRatio||1,2),X=c.getContext('2d');if(c.width!==Math.round(W*k)){c.width=Math.round(W*k);c.height=Math.round(H*k)}X.setTransform(k,0,0,k,0,0);X.clearRect(0,0,W,H);X.lineCap=X.lineJoin='round';
  const big=W>120,mix=i=>[0,1,2].map(n=>{const x=WC[i][n]+(WG[i][n]-WC[i][n])*g;return Math.round(x+(WW[i][n]-x)*q)}).join(),A=mix(0),B=mix(1),n=big?2.6:1.7,L=[[.45,1.35,.28,1.9],[.7,-.9,.45,.8],[1,1,1,0]];
  for(const[h,sp,al,of]of L){const G=X.createLinearGradient(0,0,W,0);G.addColorStop(0,'rgba('+B+',0)');G.addColorStop(.16,'rgba('+B+','+al+')');G.addColorStop(.5,'rgba('+A+','+al+')');G.addColorStop(.84,'rgba('+B+','+al+')');G.addColorStop(1,'rgba('+B+',0)');X.strokeStyle=G;X.lineWidth=(big?5:3)*(al===1?1:.75);X.beginPath();
   for(let x=0;x<=W;x+=big?3:2){const u=x/W,e=Math.sin(Math.PI*u)**1.6,y=H/2+Math.sin(u*Math.PI*2*n+ph*sp+of)*e*h*(big?2.2+a*(H/2-8):1.2+a*(H/2-4));x?X.lineTo(x,y):X.moveTo(x,y)}X.stroke()}};
 const go=t=>{const s=S;if(!s){wvOn=0;return}requestAnimationFrame(go);if(t-t0<30)return;const d=Math.min(t-t0,90)/16.7;t0=t;const say=s.k==='say',on=say||s.k==='hear'&&!s.mut;let x=0;
  if(say&&s.ctx){const T=s.ctx.currentTime;while(s.env.length>1&&s.env[1][0]<=T)s.env.shift();const e=s.env[0];if(e&&e[0]<=T)x=e[1]}else if(on)x=s.lv*1.6;
  x=Math.min(1,Math.pow(Math.max(0,x-.006)*5.5,.75));v+=(x-v)*Math.min(1,(x>v?.34:.13)*d);g+=((say?1:0)-g)*Math.min(1,.16*d);q+=((on?0:1)-q)*Math.min(1,.14*d);ph+=(slow?.02:.085)*d;s.amp=v;
  if(s.min)paint(M&&M.w,v);else paint(F.wv,v)};requestAnimationFrame(go)}
function st(k){if(!S||S.k===k)return;S.k=k;S.kt=Date.now();lab();note('');pill()}
function note(t){if(F.w.textContent===t)return;F.w.textContent=t;F.w.hidden=!t}
function card(x){const d=el('div','it'),i=el('img'),b=el('div'),p=el('p');i.alt='';i.src=ROOT+'img-fit/'+x.id+'.jpg';i.onerror=()=>{if(i.dataset.t)i.remove();else{i.dataset.t=1;i.src=ROOT+'img/'+x.id+'.jpg'}};
 const u=btn('','',()=>{const n=read()[x.id]||0;if(n)return;put(x.id,1);dr()}),dr=()=>{const n=read()[x.id]||0;u.className=n?'in':'';u.textContent=n?(n>1?'В корзине: '+n:'В корзине'):'В корзину'};dr();d.dr=dr;
 p.append(el('em','',rub(x.p)),u);const nm=el('span','',(x.b?'Б/у: ':'')+x.n);if(/^tovar\/[\w.-]+$/.test(x.u||'')){const ln=c=>{const a=el('a');a.href=ROOT+x.u;a.append(c);a.onclick=e=>{if(!S||!S.go)return;e.preventDefault();mini(a.href)};return a};b.append(ln(nm),p);d.append(ln(i),b)}else{b.append(nm,p);d.append(i,b)}return d}
function goods(L){if(S.min){S.nw=1;pill()}L.forEach(x=>{if(!/^[0-9a-z]{4,40}$/.test(x.id))return;S.goods.delete(x.id);S.goods.set(x.id,x)});draw()}
function draw(){const L=[...S.goods.values()].reverse().slice(0,3);F.g.replaceChildren(...L.map(card));F.m.classList.toggle('has',!!L.length)}

/* ---------- звук */
const WK='class P extends AudioWorkletProcessor{constructor(o){super();const r=o.processorOptions.r;this.k=sampleRate/r;this.t=this.a=this.n=this.v=this.j=0;this.b=new Int16Array(Math.round(r/25))}process(I){const x=I[0]&&I[0][0];if(x)for(let i=0;i<x.length;i++){this.a+=x[i];this.n++;this.t++;while(this.t>=this.k){this.t-=this.k;if(this.n){this.v=this.a/this.n;this.a=this.n=0}this.b[this.j++]=Math.max(-1,Math.min(1,this.v))*32767;if(this.j===this.b.length){this.port.postMessage(this.b.slice(0));this.j=0}}}return true}}registerProcessor("gsm",P)';
async function ear(s,rate){const c=s.ctx,src=c.createMediaStreamSource(s.mic),z=c.createGain();z.gain.value=0;z.connect(c.destination);
 if(c.audioWorklet&&window.AudioWorkletNode){const u=URL.createObjectURL(new Blob([WK],{type:'text/javascript'}));try{await c.audioWorklet.addModule(u)}finally{URL.revokeObjectURL(u)}if(S!==s)return;
  const n=new AudioWorkletNode(c,'gsm',{numberOfInputs:1,numberOfOutputs:1,channelCount:1,channelCountMode:'explicit',processorOptions:{r:rate}});n.port.onmessage=e=>heard(s,e.data);src.connect(n);n.connect(z);s.node=n}
 else{const n=c.createScriptProcessor(4096,1,1),k=c.sampleRate/rate;let t=0;n.onaudioprocess=e=>{const x=e.inputBuffer.getChannelData(0),o=[];for(;t<x.length;t+=k)o.push(Math.max(-1,Math.min(1,x[t|0]))*32767);t-=x.length;heard(s,Int16Array.from(o))};src.connect(n);n.connect(z);s.node=n}
 s.src=src}
/* пока говорит она, в микрофон возвращается её же голос, на айфоне сильнее всего в первые секунды, пока телефон учится его убирать.
   Раньше хватало 0,16 с громкого звука, и она обрывала сама себя (Артём 29.12). Теперь сравниваем с тем, что звучит из динамика:
   s.eg это доля её голоса, которая вернулась. Перебивает только звук почти вдвое громче этой доли и не короче 0,4 с за последние 0,64 с */
function barge(s,v,ct){let r=0;while(s.ref.length&&s.ref[0][0]<ct-.5)s.ref.shift();for(const[t,x]of s.ref){if(t>ct+.05)break;if(x>r)r=x}
 const hit=v>.04&&v>1.8*s.eg*r;s.vm.push(v);if(s.vm.length>12)s.vm.shift();if(r>.008){const k=Math.max(...s.vm)/r;s.eg=k>s.eg?s.eg+(Math.min(k,1.5)-s.eg)*.006:Math.max(k,s.eg*.96)}
 s.hits=((s.hits||0)<<1|(hit?1:0))&65535;let n=0;for(let i=s.hits;i;i&=i-1)n++;s.loud=n;return n>=10}
function heard(s,b){if(S!==s||!s.go||s.ws.readyState!==1)return;let q=0,m=0;for(let i=0;i<b.length;i++){q+=b[i]*b[i];const a=Math.abs(b[i]);if(a>m)m=a}const v=Math.sqrt(q/b.length)/32768,now=Date.now(),ct=s.ctx.currentTime;if(m>12)s.lastSnd=now;
 const talk=ct<s.next+.4;
 if(s.mut){if(talk)barge(s,v,ct);s.pre=[];s.open=s.loud=s.hits=s.lv=0;return s.ws.send(new Int16Array(b.length).buffer)}
 if(talk&&now>=s.open){s.pre.push(b);if(s.pre.length>18)s.pre.shift();if(barge(s,v,ct)){s.open=now+900;tell({t:'br',a:[Math.round(s.eg*100),Math.round(v*1000),Math.round(s.ctx.currentTime*10)]});s.pre.forEach(x=>s.ws.send(x.buffer));s.pre=[];s.loud=s.hits=0}else s.ws.send(new Int16Array(b.length).buffer)}
 else{if(!talk&&s.loud>2)s.pre.forEach(x=>s.ws.send(x.buffer));s.ws.send(b.buffer);if(talk&&(barge(s,v,ct),s.hits&1))s.open=now+900;/* держим открытой только на голосе громче эха */s.pre=[];s.loud=s.hits=0}
 s.lv=talk?0:Math.max(v,s.lv*.72)}
function play(s,ab){const d=new Int16Array(ab),n=d.length;if(!n)return;const b=s.ctx.createBuffer(1,n,s.out),f=b.getChannelData(0);for(let i=0;i<n;i++)f[i]=d[i]/32768;const q=s.ctx.createBufferSource();q.buffer=b;q.connect(s.ctx.destination);const t=Math.max(s.ctx.currentTime+.05,s.next),w=Math.round(s.out*.04);for(let i=0;i<n;i+=w){let e=0,m=Math.min(n,i+w);for(let k=i;k<m;k+=2)e+=f[k]*f[k];const p=[t+i/s.out,Math.sqrt(e*2/(m-i))];s.env.push(p);s.ref.push(p)}q.start(t);s.next=t+b.duration;s.q.add(q);q.onended=()=>s.q.delete(q);st('say')}
function hushNow(s){s.q.forEach(q=>{try{q.onended=null;q.stop()}catch(e){}});s.q.clear();s.next=0;s.env=[];if(s.ref&&s.ctx){const T=s.ctx.currentTime;s.ref=s.ref.filter(x=>x[0]<=T)}}

/* ---------- дорога до сервера. Прямая (WebSocket) быстрее, но открыта не во всех сетях; запасная идёт обычными запросами через обычный порт 443 */
const sock=(u,ms)=>new Promise(r=>{let w;try{w=new WebSocket(u)}catch(e){return r(null)}w.binaryType='arraybuffer';const t=setTimeout(()=>{w.onopen=w.onerror=null;w.close();r(null)},ms);w.onopen=()=>{clearTimeout(t);r(w)};w.onerror=()=>{clearTimeout(t);r(null)}});
let way=null;   // пока человек читает подсказку, проверяем прямую дорогу, чтобы потом он не ждал
function scout(){if(!R.http||R.p443)return way;return way=way||sock('wss://'+H+':8443/stock?golos=probe',3500).then(w=>w&&new Promise(r=>{const t=setTimeout(()=>{w.close();r(false)},2500);w.onmessage=()=>{clearTimeout(t);w.close();r(true)};w.onclose=()=>{clearTimeout(t);r(false)};w.send(new Uint8Array([1,2,3]))})).then(y=>{if(!y)setTimeout(()=>way=null,6e4);return!!y})}
const nap=ms=>new Promise(r=>setTimeout(r,ms)),TXT={'Content-Type':'text/plain'};
/* ведёт себя как WebSocket: send, close, onmessage, onclose. Ответ сервера не кончается, голос уходит короткими посылками по порядку */
function tube(base,hi){return new Promise(done=>{const c=new AbortController(),Q=[],E=new TextEncoder(),t={tube:1,readyState:0,onmessage:null,onclose:null};let sid='',seq=0,busy=0,last=0;
 const kill=()=>{if(t.readyState===3)return;t.readyState=3;clearInterval(tm);clearTimeout(dl);c.abort();done(null);if(t.onclose)t.onclose()},dl=setTimeout(kill,9000);
 const pack=L=>{let n=36;L.forEach(x=>n+=5+x.length);const b=new Uint8Array(n),v=new DataView(b.buffer);b.set(E.encode(sid));v.setUint32(32,++seq);let a=36;L.forEach(x=>{b[a]=x.op;v.setUint32(a+1,x.length);b.set(x,a+5);a+=5+x.length});return b};
 const up=async()=>{busy=1;last=Date.now();const b=pack(Q.splice(0));for(let i=0;t.readyState===1;i++){try{const r=await fetch(base+'/stock?golos=up',{method:'POST',headers:TXT,body:b,cache:'no-store',signal:c.signal});if(r.ok)break;if(r.status===410||i>2)return kill()}catch(e){if(i>2)return kill()}await nap(300)}busy=0};
 const tm=setInterval(()=>{if(t.readyState===1&&!busy&&(Q.length?Date.now()-last>=110:Date.now()-last>4000))up()},30);
 t.send=x=>{if(t.readyState!==1)return;const s=typeof x==='string',b=s?E.encode(x):new Uint8Array(x);b.op=s?1:2;Q.push(b);if(Q.length>250)Q.shift()};
 t.close=()=>{if(t.readyState===1&&!busy&&Q.length)fetch(base+'/stock?golos=up',{method:'POST',headers:TXT,body:pack(Q.splice(0).slice(-20)),keepalive:true}).catch(()=>{});kill()};
 fetch(base+'/stock?golos=open',{method:'POST',headers:TXT,body:hi,cache:'no-store',signal:c.signal}).then(async r=>{if(!r.ok||!r.body)throw 0;const rd=r.body.getReader(),D=new TextDecoder();let b=new Uint8Array(0);
  for(;;){const{done:z,value:v}=await rd.read();if(z)break;const m=new Uint8Array(b.length+v.length);m.set(b);m.set(v,b.length);b=m;
   while(b.length>=5){const n=new DataView(b.buffer,b.byteOffset).getUint32(1);if(b.length<5+n)break;const op=b[0],x=b.slice(5,5+n);b=b.slice(5+n);
    if(!sid){sid=JSON.parse(D.decode(x)).sid;t.readyState=1;last=Date.now();clearTimeout(dl);done(t);while(!t.onmessage&&t.readyState===1)await nap(10);continue}
    if(t.onmessage&&op<3)t.onmessage({data:op===1?D.decode(x):x.buffer})}}
  kill()}).catch(kill)})}

/* ---------- разговор */
async function start(){if(S)return;const s=S={k:'',goods:new Map(),q:new Set(),next:0,open:0,loud:0,pre:[],env:[],ref:[],vm:[],eg:1,lv:0,lastSnd:Date.now(),text:'',max:600,put:0};
 live();st('mic');const sc=scout();   // дорогу ищем, пока человек отвечает про микрофон
 try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!AC)throw{name:'gsapp'};
  try{if(navigator.audioSession)navigator.audioSession.type='play-and-record'}catch(e){}
  s.ctx=new AC();s.ctx.resume().catch(()=>{});
  s.mic=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1}})}
 catch(e){if(S!==s)return;return noMic(e)}
 if(S!==s){s.mic.getTracks().forEach(t=>t.stop());return}
 s.mic.getAudioTracks()[0].onended=()=>{if(S===s)fail('Микрофон отключился',[el('p','','Так бывает, если пришёл звонок. Нажмите кнопку, и продолжим.')],[again(),txt()])};
 st('net');if(s.ctx.state!=='running')s.ctx.resume().catch(()=>{});
 wake(s);s.tick=setInterval(()=>tick(s),500);s.t0=Date.now();
 const h={t:'hi',c:cart()},pg=document.getElementById('live');if(pg&&pg.dataset.id)h.p=pg.dataset.id;if(X){h.x=X;if(VV)h.v=VV}
 const J=JSON.stringify(h),W=(R.p443&&!old8()?['wss://'+H]:[]).concat('wss://'+H+':8443').map(u=>()=>sock(u+'/stock?golos=ws',R.http?5000:9000)),T=R.http?[()=>tube('https://'+H,J)]:[];
 const direct=!T.length||R.p443||await Promise.race([sc,nap(1800)]);
 for(const go of direct?W.concat(T):T.concat(W)){if(S!==s)return;const w=await go();if(w){if(S!==s)return w.close();s.ws=w;break}}
 if(S!==s)return;if(!s.ws)return noway();
 const w=s.ws;
 w.onclose=()=>{if(S===s&&!s.over)lost()};w.onerror=null;
 w.onmessage=e=>{if(S!==s)return;if(typeof e.data!=='string')return play(s,e.data);let j;try{j=JSON.parse(e.data)}catch(x){return}on(s,j)};
 if(!w.tube)w.send(J)}
function noway(){if(navigator.onLine===false)return fail('Нет интернета',[el('p','','Телефон или компьютер сейчас не в сети. Включите интернет и попробуйте ещё раз.')],[again(),call()]);
 way=null;fail('Не получилось соединиться',[el('p','','Похоже, ваша сеть не пропускает разговор. Попробуйте так:'),steps([...(IOS||AND?['Выключите <b>Wi‑Fi</b>, пусть работает мобильный интернет']:['Откройте этот сайт <b>на телефоне</b> с мобильным интернетом']),'Включён <b>VPN</b>? Выключите его','Нажмите <b>«Попробовать ещё раз»</b>'])],[again(),txt()])}
/* письменный вопрос живёт в корзине, блок «Есть вопросы?» */
function ask(){openCart();let n=0;const t=setInterval(()=>{const b=view().document.getElementById('cask');if(b||++n>20)clearInterval(t);if(b)b.scrollIntoView({block:'start'})},150)}
const lost=()=>S&&S.hid?fail('Разговор прервался',[el('p','','Так бывает, если погас экран или открыта другая вкладка. Нажмите кнопку, и продолжим.')],[again('Продолжить разговор'),txt()]):fail('Нет связи',[el('p','','Проверьте интернет и попробуйте ещё раз.')],[again(),txt()]);
function on(s,j){switch(j.t){
 case'go':s.go=1;F.mi.disabled=false;head();hold(1);s.out=j.out;s.max=j.max||600;s.lastSnd=Date.now();ear(s,j.in).catch(()=>{if(S===s)noMic({name:'NotReadableError'})});break;
 case'hear':hushNow(s);st('hear');if(!s.mut)F.ss.textContent='Слышу вас…';break;
 case'think':st('think');break;
 case'you':F.you.textContent='Вы сказали: '+j.s;break;
 case'work':st('think');F.ss.textContent=j.s;break;
 case'new':s.fresh=1;break;
 case'say':if(s.fresh){s.fresh=0;s.text=''}s.text+=j.s;F.say.textContent=s.text.replace(/[*_#`]/g,'');break;
 case'goods':if(Array.isArray(j.L))goods(j.L);break;
 case'cart':(j.L||[]).forEach(([i,n])=>{if(/^[0-9a-z]{4,40}$/.test(i)){put(i,n);s.put+=n>0?1:0}});draw();break;
 case'sent':s.sent=j;break;
 case'left':s.lf=1;pill();note('Осталась одна минута. Потом можно начать новый разговор.');s.left=1;break;
 case'no':s.over=1;fail(j.h||{many:'Нужен небольшой перерыв',full:'Помощница занята',off:'Помощница выключена'}[j.why]||'Не получилось соединить',[el('p','',bez(j.a)),chat()],[j.why==='net'||j.why==='full'?again():null,txt()]);break;
 case'bye':s.over=1;s.last=j;const wait=Math.max(0,s.next-s.ctx.currentTime)*1000;setTimeout(()=>{if(S===s)bye(j.why)},Math.min(wait+300,20000))}}
function tick(s){if(S!==s)return;const now=Date.now();if(s.go){const c=JSON.stringify(cart());if(s.ct!==undefined&&c!==s.ct)tell({t:'cart',c:cart()});s.ct=c}if(s.ctx.state!=='running'&&!document.hidden)s.ctx.resume().catch(()=>{});
 if(!s.go){if(now-s.t0>40000)return lost();if(s.k==='net'&&now-s.t0>2500)F.ss.textContent=s.ws?'Помощница сейчас ответит':'Ищу, как соединиться в вашей сети. Подождите ещё несколько секунд';return}
 if(s.k==='say'&&s.ctx.currentTime>=s.next)st('hear');
 
 if(s.left)return;
 if(!s.mut&&now-s.lastSnd>5000)note('Не слышу звука с микрофона. Проверьте, не закрыт ли он пальцем или чехлом и не идёт ли звонок.');
 else if(s.ctx.state!=='running')note('Телефон остановил звук. Коснитесь экрана.');
 else if(!s.mut&&s.k==='hear'&&now-s.kt>14000)note('Спросите, например: «Какой насос нужен на бассейн тридцать кубов?» Плохо слышно? Прибавьте громкость кнопкой сбоку телефона.');
 else if(F.w.textContent)note('')}
function bye(why){const s=S;if(!s)return;const small=s.min;hang();const L=[...s.goods.values()].reverse().slice(0,6).map(card),n=cart().length;
 const T=why==='end'||why==='user'?'Разговор закончен':why==='quiet'?'Стало тихо':why==='long'?'Время вышло':'Разговор закончен',a=bez(s.last&&s.last.a);
 const scr=()=>show([el('h3','',T),a?el('p','',a):null,s.sent?el('p','','Заявка передана'+(s.sent.n?', номер '+s.sent.n:'')+'. Сотрудник свяжется с вами, '+R.open+'.'):null,L.length?el('p','','О чём мы говорили:'):a||s.sent?null:el('p','','Спасибо, что заглянули. Можно спросить ещё в любой момент.'),...L],
  [n?btn('go','Открыть корзину',openCart):null,btn(n?'g2':'go','Поговорить ещё раз',start)]);
 if(small)over(T,scr);else scr()}
function hang(){const s=S;if(!s)return;S=null;unpill();if(!fr)hold(0);head();clearInterval(s.tick);try{hushNow(s)}catch(e){}if(s.ws){s.ws.onclose=s.ws.onmessage=null;try{if(s.ws.readyState===1)s.ws.send('{"t":"end"}');s.ws.close()}catch(e){}}
 if(s.mic)s.mic.getTracks().forEach(t=>{t.onended=null;t.stop()});if(s.node)try{s.node.disconnect();s.src.disconnect()}catch(e){}if(s.ctx)s.ctx.close().catch(()=>{});if(s.lock)s.lock.release().catch(()=>{});clearTimeout(s.away);try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}}
function wake(s){if(navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>{if(S===s)s.lock=l;else l.release()}).catch(()=>{})}
document.addEventListener('visibilitychange',()=>{const s=S;if(!s)return;clearTimeout(s.away);if(document.hidden){s.hid=1;s.away=setTimeout(()=>{if(S===s)bye('user')},180000)}else if(s.go){wake(s);s.ctx.resume().catch(()=>{})}});
document.addEventListener('pointerdown',()=>{if(S&&S.ctx&&S.ctx.state!=='running')S.ctx.resume().catch(()=>{})},{passive:true});
addEventListener('pagehide',()=>hang());

/* ---------- свёрнутый разговор (Артём 24.12: «я как бы лазю, и она идет внизу, поверх всего сайта»).
   Страницы сайта отдельные, обычный переход оборвал бы микрофон. Поэтому разговор остаётся в этом документе, а сайт открывается в рамке на весь экран, под плашкой.
   Разговора нет: рамки нет, сайт работает как раньше */
let fr=null,M=null,endT=0,armed=0;const UPI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
const view=()=>fr&&fr.on?fr.contentWindow:window,tell=o=>{try{if(S&&S.ws&&S.ws.readyState===1)S.ws.send(JSON.stringify(o))}catch(e){}};
/* сайт сам обновляется, когда на сервере новее; открытое окно его останавливает, во время разговора держим невидимое */
function hold(y){let h=document.getElementById('gs-hold');if(y&&!h){h=el('dialog');h.id='gs-hold';h.setAttribute('open','');h.style.display='none';document.body.append(h)}else if(!y&&h)h.remove()}
/* всё, что прижато к низу сайта, на время разговора встаёт над плашкой (Артём 24.12: «корзина должна быть над звонком»). Высоту меряем у самой плашки */
function pad(y){try{const w=fr.contentWindow,d=w.document;let c=d.getElementById('gs-pad');if(!c){if(!y)return;c=d.createElement('style');c.id='gs-pad';c.textContent='body::after,dialog .dbody::after,#lbody::after{content:"";display:block;height:var(--gsh,0px);flex:none}.cartbar{transform:translateY(calc(-1*var(--gsc,0px)));transition:transform .28s ease}@media(prefers-reduced-motion:reduce){.cartbar{transition:none}}';d.head.append(c)}
 const b=M&&M.m.getBoundingClientRect(),h=y&&b?Math.max(0,Math.round(innerHeight-b.top)):y?86:0,k=d.querySelector('.cartbar'),q=k?parseFloat(w.getComputedStyle(k).paddingBottom)||0:0,R=d.documentElement.style;R.setProperty('--gsh',(h?h+14:0)+'px');R.setProperty('--gsc',(h?Math.max(0,h+12-q):0)+'px')}catch(e){}}
addEventListener('resize',()=>{if(fr&&M)pad(1)});
/* рамка открылась на новой странице */
function inside(f){const w=f.contentWindow,d=w.document;if(!S)return;pad(1);const l=d.getElementById('live'),p=l&&l.dataset.id||'';if(S.pg!==p){S.pg=p;if(p)tell({t:'page',p})}
 /* ссылка на другой сайт — в новую вкладку, иначе она открылась бы под плашкой */
 d.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a&&!a.target&&/^https?:$/.test(a.protocol)&&a.origin!==location.origin){a.target='_blank';a.rel='noopener'}},true);
 d.addEventListener('pointerdown',()=>{if(S&&S.ctx&&S.ctx.state!=='running')S.ctx.resume().catch(()=>{})},{passive:true})}
/* разговор закончен: первый же переход открывает уже настоящую страницу, без рамки */
function out(e){if(S)return;const a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||a.target||e.ctrlKey||e.metaKey)return;const u=new URL(a.href),n=fr.contentWindow.location;if(u.origin!==location.origin||(u.pathname===n.pathname&&u.hash))return;e.preventDefault();location.href=u.href}
/* адрес в строке, заголовок и canonical — той страницы, что открыта в рамке (Артём 30.12: в строке стояло просто franmer-shop.ru). <base> держит пути этого документа прежними */
function mir(f,d){try{const h=f.contentWindow.location.href;if(h!==location.href&&h.indexOf(location.origin+'/')===0){if(!document.getElementById('gs-base')){const b=el('base');b.id='gs-base';b.href=document.baseURI;document.head.prepend(b)}history.replaceState(history.state,'',h)}
 if(document.title!==d.title)document.title=d.title;const c='link[rel="canonical"]',a=document.querySelector(c),b=d.querySelector(c);if(a&&b&&a.href!==b.href)a.href=b.href}catch(e){}}
function frame(url){return new Promise(res=>{const f=el('iframe','gs-fr');f.title='Сайт магазина';f.allow='microphone; autoplay; clipboard-write; web-share';f.src=url;fr=f;let seen=null,t0=Date.now(),ok=0;
 const t=setInterval(()=>{let d;try{d=f.contentDocument}catch(e){return}if(d&&d===seen&&f.on)mir(f,d);if(!d||d===seen||d.URL==='about:blank'||d.readyState==='loading'){if(!ok&&Date.now()-t0>9000){ok=1;res()}return}
  seen=d;if(ok&&!S){clearInterval(t);const h=f.contentWindow.location.href;if(h.split('#')[0]===location.href.split('#')[0]){history.replaceState(null,'',h);location.reload()}else location.replace(h);return}d.addEventListener('click',out);inside(f);if(!ok){ok=1;res()}},70);
 document.body.append(f)})}
async function mini(url){const s=S;if(!s||!s.go||s.mv)return;s.nw=0;
 if(!fr){s.mv=1;F.x.textContent='Сейчас…';F.x.disabled=true;const C=document.getElementById('cdlg'),co=!url&&C&&C.open,sp=!url&&!co&&history.state&&history.state.shopProduct,y=scrollY,
   V=co?['oname','ophone','omail','ocom'].map(i=>[i,(document.getElementById(i)||{}).value]).filter(v=>v[1]):[],O=[...document.querySelectorAll('dialog[open]:not(.gs):not(#gs-hold)')];
  /* своё окно корзины или товара закрываем заранее: оно само отступает в истории на шаг и иначе закрыло бы такое же окно в рамке */
  if(O.length){O.forEach(e=>e.close());await nap(400)}
  window.__gsHost={up,keep:R.keep};await frame(url||location.href.split('#')[0]+(sp?'#t='+sp:location.hash));const f=fr,w=f.contentWindow,d=w.document;s.mv=0;
  if(!url){const to=()=>w.scrollTo({top:y,behavior:'instant'});to();[250,700,1500].forEach(m=>setTimeout(()=>{if(!f.mv&&w===f.contentWindow&&Math.abs(w.scrollY-y)>4)to()},m));w.addEventListener('wheel',()=>f.mv=1,{passive:true});w.addEventListener('touchstart',()=>f.mv=1,{passive:true})}
  if(co){for(let i=0;i<40;i++){const c=d.getElementById('cdlg'),b=d.getElementById('cartb');if(c&&c.open)break;if(b)b.click();if(c&&c.open)break;await nap(120)}V.forEach(([i,v])=>{const e=d.getElementById(i);if(e&&!e.value){e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}})}
  f.on=1;f.classList.add('on');document.documentElement.classList.add('gs-lock');
  /* «Назад» ходит по страницам в рамке; дойдя до начала, разговор не теряем */
  setTimeout(()=>{armed=1;if(!(history.state&&history.state.gs))history.pushState({gs:1},'')},900)}
 else if(url)fr.contentWindow.location.href=url;
 if(S!==s){if(D.open&&!F.f.firstChild)D.close();return}s.min=1;if(D.open)D.close();pill();pad(1)}
addEventListener('popstate',()=>{if(armed&&S&&!(history.state&&history.state.gs))history.pushState({gs:1},'')});
function up(){if(S&&S.go){S.min=0;S.nw=0;unpill();head();opn();return}if(S)return;unpill();hello()}
function pill(){const s=S;if(!s||!s.min)return;if(!M){clearTimeout(endT);const m=el('div','gsm'),b=el('div');m.setAttribute('role','region');m.setAttribute('aria-label','Разговор с помощницей идёт');const o=btn('mo','',up),i=btn('mi','',mute),e=btn('me','Завершить',()=>bye('user'));o.innerHTML='<canvas class="mw" aria-hidden="true"></canvas><div class="mt"><b></b><span></span></div>';b.append(o,i,e);m.append(b);document.body.append(m);M={m,i,w:o.querySelector('canvas'),t:o.querySelector('b'),s:o.querySelector('span')}}
 let T={hear:'Слушаю вас',say:'Отвечаю',think:'Думаю…'}[s.k]||'На связи';const h=(s.lf?'Ещё минута':s.nw?'Есть товар':'Открыть')+UPI;if(s.mut&&s.k==='hear')T='Не слышу';if(M.u!==!!s.mut){M.u=!!s.mut;M.m.classList.toggle('mu',M.u);M.i.classList.toggle('on',M.u);M.i.innerHTML=(M.u?MOFF+'<u>Включить</u>':MIC);M.i.setAttribute('aria-label',(M.u?'Включить':'Выключить')+' микрофон')}if(M.t.textContent!==T)M.t.textContent=T;if(M.h!==h)M.s.innerHTML=M.h=h}
function unpill(){clearTimeout(endT);if(!S&&fr)setTimeout(()=>{if(!M)pad(0)},0);if(M){M.m.remove();M=null}}
function over(T,scr){unpill();const m=el('div','gsm off'),b=el('div'),o=btn('mo','',()=>{unpill();scr()}),x=btn('mx','×',unpill);o.innerHTML='<div class="mt"><b></b><span>Что обсудили'+UPI+'</span></div>';o.querySelector('b').textContent=T;x.setAttribute('aria-label','Убрать');b.append(o,btn('me b','Ещё раз',()=>{unpill();dlg();start()}),x);m.append(b);document.body.append(m);M={m};if(fr)pad(1);endT=setTimeout(unpill,14000)}

/* ---------- место кнопки */
function place(){if(document.querySelector('.gsb'))return;const c=document.querySelector('.hero .cta'),t=document.querySelector('.pcard .btn.call')||document.querySelector('.pcard .kup')||document.querySelector('.pcard .buy');if(!c&&!t)return;
 const b=btn('gsb','',HOST?HOST.up:hello);b.innerHTML='<i>'+MIC+'</i><div><b>Поговорить с помощницей</b><span>'+(t?'ИИ расскажет об этом товаре голосом':'ИИ подберёт товар и назовёт цену')+'.</span></div>';(c||t).after(b);const k=document.getElementById('askp');if(k)k.hidden=false}
let tries=0;function look(){get('/stock?golos=ready'+(X?'&x='+encodeURIComponent(X):'')).then(j=>{if(j&&j.on===true){R=j;if(!window.__gsTalk){document.head.append(Object.assign(el('style'),{textContent:CSS}));window.__gsTalk=hello;/* этой дверью пользуется блок «Есть вопросы?» в корзине */try{dispatchEvent(new Event('gs-ready'))}catch(e){}}place();let o='';try{o=sessionStorage.getItem('gs-open');sessionStorage.removeItem('gs-open')}catch(e){}if((o||/[?&]golos=/.test(location.search))){dlg();choose()}}else if(j&&j.on===false&&++tries<2)setTimeout(look,9000)}).catch(()=>{})}
try{if(sessionStorage.getItem('gs-cart')){sessionStorage.removeItem('gs-cart');let n=0;const t=setInterval(()=>{const b=document.getElementById('cartb'),m=document.getElementById('cartn');if(b&&m&&(!m.hidden||++n>40)){clearInterval(t);b.click()}},150)}}catch(e){}
if(HOST){document.head.append(Object.assign(el('style'),{textContent:CSS}));window.__gsTalk=HOST.up;try{dispatchEvent(new Event('gs-ready'))}catch(e){}place()}else look();
})();
