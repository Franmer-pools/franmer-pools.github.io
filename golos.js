/* Кнопка «Поговорить» (Артём 24.12): покупатель говорит с помощницей прямо на сайте, никуда не звоня. Слова и экраны рассчитаны на человека 60 лет.
   Звук идёт через наш сервер, ключа здесь нет. Сервер не ответил или голос выключен: кнопки нет. Свой файл, app.js и корзину не меняет. */
(()=>{
if(window.__gs)return;window.__gs=1;
const TEL='+7 (495) 565-32-70',TL='tel:+74955653270',H='vm2612045462.vds.ru',ROOT=/^\/tovar\//.test(location.pathname)?'../':'';
const AC=window.AudioContext||window.webkitAudioContext,UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),AND=/Android/.test(UA),APP=/FBAN|FBAV|Instagram|Telegram|VKAndroid|VKClient|OKApp|; wv\)/.test(UA);
let X='',R=null,D=null,S=null,VV='';
try{X=new URLSearchParams(location.search).get('golos')||sessionStorage.getItem('gs-x')||'';if(X)sessionStorage.setItem('gs-x',X)}catch(e){}
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const rub=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽';
const old8=()=>{try{return Date.now()-(+sessionStorage.getItem('fr-b8')||0)<6e5}catch(e){return false}};
const get=p=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),9000),o={cache:'no-store',signal:c.signal};return(window.__FRF?window.__FRF(p,o):fetch('https://'+H+p,o).then(r=>{if(!r.ok)throw 0;return r}).catch(()=>fetch('https://'+H+':8443'+p,o))).then(r=>r.json()).finally(()=>clearTimeout(t))};
const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.8" width="6" height="11.4" rx="3" fill="currentColor" stroke="none"/><path d="M5.4 11.2a6.6 6.6 0 0 0 13.2 0M12 17.8v3.4M8.6 21.2h6.8"/></svg>';
const CSS=`
.gsb{display:flex;align-items:center;gap:14px;width:100%;max-width:440px;margin:16px 0 0;padding:13px 18px 13px 13px;border:0;border-radius:20px;background:#fff;color:#15243c;font:inherit;text-align:left;cursor:pointer;box-shadow:0 0 12px rgba(17,41,146,.07);-webkit-tap-highlight-color:transparent}
.gsb i{flex:none;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:linear-gradient(140deg,#2f78dd,#1852aa);color:#fff}.gsb svg{width:27px;height:27px}
.gsb b{display:block;font-size:18px;font-weight:750;line-height:1.25}.gsb span{display:block;margin-top:2px;font-size:14px;font-weight:500;line-height:1.35;color:#4a5872}
.pcard .gsb{margin:0 0 10px;max-width:none;background:#eaf2fd}
.gs{box-sizing:border-box;width:min(460px,100vw);max-width:none;max-height:none;height:min(760px,100dvh);margin:auto;padding:0;border:0;border-radius:26px;background:#f2f6fc;color:#15243c;font-family:inherit;box-shadow:0 0 40px rgba(17,41,146,.12);overflow:hidden}
.gs::backdrop{background:rgba(21,36,60,.45)}
.gs *{box-sizing:border-box}.gs .gw{display:flex;flex-direction:column;height:100%;padding:calc(12px + env(safe-area-inset-top,0px)) 18px calc(16px + env(safe-area-inset-bottom,0px))}
@media(max-width:560px){.gs{width:100vw;height:100dvh;border-radius:0}}
.gs .gh{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:48px;flex:none}.gs .gh b{font-size:18px;font-weight:750}
.gs .gx{flex:none;border:0;border-radius:100px;background:#fff;color:#15243c;font:inherit;font-size:16px;font-weight:650;min-height:46px;padding:0 18px;cursor:pointer;box-shadow:0 0 10px rgba(17,41,146,.06)}
.gs .gm{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:14px;padding:10px 2px 14px}
.gs h3{margin:6px 0 0;font-size:27px;font-weight:800;line-height:1.2;letter-spacing:-.02em}
.gs p{margin:0;font-size:18px;font-weight:500;line-height:1.45}.gs .sm{font-size:14px;color:#4a5872;line-height:1.45}.gs .sm a{color:inherit}
.gs ol{list-style:none;margin:0;padding:0;display:grid;gap:10px;counter-reset:n}.gs li{counter-increment:n;display:flex;gap:14px;align-items:center;background:#fff;border-radius:18px;padding:14px 16px;font-size:18px;font-weight:500;line-height:1.35;box-shadow:0 0 12px rgba(17,41,146,.05)}
.gs li::before{content:counter(n);flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#dfeafb;color:#1852aa;font-size:19px;font-weight:800}.gs li b{font-weight:750}
.gs .go,.gs .gend,.gs .g2{display:grid;place-items:center;width:100%;flex:none;min-height:64px;padding:8px 18px;border:0;border-radius:20px;font:inherit;font-size:21px;font-weight:750;text-align:center;text-decoration:none;cursor:pointer}
.gs .go{background:linear-gradient(100deg,#1852aa,#2670d6);color:#fff}.gs .gend{background:#c62834;color:#fff}.gs .g2{min-height:56px;background:#fff;color:#15243c;font-size:18px;font-weight:650;box-shadow:0 0 12px rgba(17,41,146,.05)}
.gs .gf{flex:none;display:grid;gap:10px}
.gs .orb{align-self:center;flex:none;position:relative;width:132px;height:132px;margin:14px 0 4px;display:grid;place-items:center;color:#fff}.gs .orb u{position:absolute;inset:0;border-radius:50%;background:#bcd5f7;opacity:.55;transition:transform .12s linear}.gs .orb i{position:relative;display:grid;place-items:center;width:104px;height:104px;border-radius:50%;background:linear-gradient(140deg,#2f78dd,#1852aa);transition:background .3s}.gs .orb svg{width:50px;height:50px}
.gs .orb.say i{background:linear-gradient(140deg,#31a36a,#1d7a4a)}.gs .orb.say u{background:#bfe6d0;animation:gsp 1.1s ease-in-out infinite}.gs .orb.wait i{background:linear-gradient(140deg,#8ba0c0,#64789a)}.gs .orb.wait u{animation:gsp 1.6s ease-in-out infinite}
@keyframes gsp{0%,100%{transform:scale(.88)}50%{transform:scale(1.06)}}@media(prefers-reduced-motion:reduce){.gs .orb u{animation:none!important}}
.gs .st{text-align:center;font-size:26px;font-weight:800;line-height:1.2}.gs .ss{text-align:center;font-size:17px;color:#4a5872}
.gs .txt{background:#fff;border-radius:20px;padding:15px 17px;font-size:20px;font-weight:500;line-height:1.42;box-shadow:0 0 12px rgba(17,41,146,.05);overflow-wrap:anywhere}.gs .you{font-size:16px;color:#4a5872;padding:0 6px;overflow-wrap:anywhere}
.gs .warn{background:#fff3d6;border-radius:16px;padding:12px 15px;font-size:17px}
.gs .it{display:flex;gap:12px;align-items:center;background:#fff;border-radius:20px;padding:10px 12px;box-shadow:0 0 12px rgba(17,41,146,.05)}.gs .it img{flex:none;width:74px;height:74px;object-fit:contain;border-radius:12px;background:#fff}.gs .it div{flex:1;min-width:0;display:grid;gap:7px}
.gs .it span{font-size:15px;font-weight:500;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.gs .it em{font-style:normal;font-size:20px;font-weight:800;white-space:nowrap}.gs .it p{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 10px}
.gs .it button{border:0;border-radius:100px;background:#1852aa;color:#fff;font:inherit;font-size:16px;font-weight:700;min-height:44px;padding:0 18px;cursor:pointer}.gs .it button.in{background:#dff2e6;color:#1d6b40}
.gs .vv{display:grid;gap:8px;background:#fff;border-radius:18px;padding:12px 14px}.gs .vv button{border:0;border-radius:14px;background:#eef3fa;color:#15243c;font:inherit;font-size:16px;font-weight:600;min-height:46px;padding:6px 12px;cursor:pointer}.gs .vv button.on{background:#1852aa;color:#fff}
.gsb:focus-visible,.gs :is(button,a):focus-visible{outline:3px solid #2f78dd;outline-offset:3px}`;

/* ---------- корзина сайта */
const key='franmer-cart',read=()=>{try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch(e){return{}}};
const cart=()=>Object.entries(read()).filter(e=>e[1]>0).slice(0,30);
function put(id,n){if(typeof window.setQ==='function'){try{window.setQ(id,n)}catch(e){}}
 const c=read();if((c[id]||0)!==n){if(n>0)c[id]=n;else delete c[id];try{localStorage.setItem(key,JSON.stringify(c))}catch(e){}}}
function openCart(){shut();const b=document.getElementById('cartb');if(b)return b.click();try{sessionStorage.setItem('gs-cart','1')}catch(e){}location.href=ROOT||'./'}

/* ---------- окно */
const F={};
function dlg(){if(D)return;D=el('dialog','gs ym-hide-content');D.setAttribute('aria-label','Разговор с помощницей');D.innerHTML='<div class="gw"><div class="gh"><b>Помощница магазина</b><button class="gx" type="button">Закрыть</button></div><div class="gm"></div><div class="gf"></div></div>';
 document.body.append(D);F.m=D.querySelector('.gm');F.f=D.querySelector('.gf');D.querySelector('.gx').onclick=shut;D.addEventListener('cancel',e=>{e.preventDefault();shut()});D.addEventListener('click',e=>{if(e.target===D&&!S)shut()})}
function shut(){hang();if(D&&D.open)D.close()}
const btn=(c,t,f)=>{const b=el('button',c,t);b.type='button';b.onclick=f;return b},call=(t)=>{const a=el('a','g2',t||'Позвонить '+TEL);a.href=TL;return a};
const show=(m,f)=>{F.m.replaceChildren(...m.filter(Boolean));F.f.replaceChildren(...f.filter(Boolean));F.m.scrollTop=0;if(!D.open)D.showModal()};
const steps=L=>{const o=el('ol');L.forEach(h=>{const l=el('li'),s=el('span');s.innerHTML=h;l.append(s);o.append(l)});return o};
function hello(){hang();dlg();scout();const n=el('p','sm');n.innerHTML='Вам ответит программа, искусственный интеллект. Она может ошибиться.'+(R.keep?' Разговор сохраним на 7 дней, чтобы она отвечала лучше.':'')+' <a href="'+ROOT+'politika-konfidencialnosti.html" target="_blank" rel="noopener">Политика</a>';
 let v=null;if(R.v){VV=VV||R.now;v=el('div','vv');v.append(el('p','sm','Проба, покупатели этого не видят. Каким голосом говорить:'));R.v.forEach(([k,t])=>{const b=btn(k===VV?'on':'',t,()=>{VV=k;v.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});v.append(b)})}
 show([el('h3','','Поговорите с помощницей'),el('p','','Подберёт товар, назовёт цену, посчитает доставку. Звонить никуда не нужно.'),
  steps(['Нажмите синюю кнопку <b>«Начать разговор»</b>','Появится вопрос про микрофон. Нажмите <b>«Разрешить»</b>','Говорите обычным голосом, как по телефону']),v,n],[btn('go','Начать разговор',start)])}
function fail(t,L,f){hang();show([el('h3','',t)].concat(L),f)}
const again=(t)=>btn('go',t||'Попробовать ещё раз',start);
function noMic(e){const n=e&&e.name;
 if(APP&&!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)||n==='gsapp')return fail('Здесь микрофон не работает',[el('p','','Сайт открыт внутри другого приложения, оно не даёт микрофон. Откройте franmer-shop.ru в '+(IOS?'Safari':'Chrome')+' и нажмите «Поговорить» ещё раз.')],[call()]);
 if(n==='NotFoundError'||n==='OverconstrainedError')return fail('Микрофон не найден',[el('p','','Подключите микрофон или наушники с микрофоном и попробуйте ещё раз. Или откройте сайт на телефоне.')],[again(),call()]);
 if(n==='NotReadableError'||n==='AbortError')return fail('Микрофон занят',[el('p','','Его сейчас держит звонок или другая программа. Закончите звонок и попробуйте ещё раз.')],[again(),call()]);
 const L=IOS?['Нажмите ниже <b>«Попробовать ещё раз»</b>, страница обновится','На вопрос про микрофон ответьте <b>«Разрешить»</b>','Вопроса нет? Откройте <b>Настройки</b> телефона, найдите <b>Safari</b>, затем <b>Микрофон</b>, выберите <b>«Разрешить»</b>']
  :AND?['Нажмите на значок <b>слева от адреса сайта</b>, вверху экрана','Откройте <b>«Разрешения»</b> и включите <b>«Микрофон»</b>','Вернитесь сюда и нажмите <b>«Попробовать ещё раз»</b>']
  :['Нажмите на значок <b>слева от адреса сайта</b>, вверху окна','Включите <b>«Микрофон»</b>','Нажмите <b>«Попробовать ещё раз»</b>'];
 fail('Микрофон выключен',[el('p','','Без него помощница вас не услышит. Включить просто:'),steps(L)],[btn('go','Попробовать ещё раз',()=>{try{sessionStorage.setItem('gs-open','1')}catch(e){}location.reload()}),call('Или позвоните: '+TEL)])}

/* ---------- экран разговора */
function live(){const o=el('div','orb wait');o.innerHTML='<u></u><i>'+MIC+'</i>';F.o=o;F.u=o.querySelector('u');F.st=el('p','st');F.ss=el('p','ss');F.w=el('p','warn');F.w.hidden=true;F.you=el('p','you');F.say=el('div','txt');F.say.hidden=true;F.g=el('div');F.g.style.cssText='display:grid;gap:10px';
 F.st.setAttribute('role','status');show([o,F.st,F.ss,F.w,F.say,F.you,F.g],[btn('gend','Закончить разговор',()=>bye('user'))])}
function st(k){if(!S||S.k===k)return;S.k=k;S.kt=Date.now();const T={mic:['Нажмите «Разрешить»','Телефон спрашивает про микрофон'],net:['Соединяю…','Это несколько секунд'],hear:['Слушаю вас','Говорите, как по телефону'],think:['Думаю…',''],say:['Отвечаю','Можно перебить: просто говорите']}[k];
 if(k==='mic'&&!IOS&&!AND)T[1]='Браузер спрашивает про микрофон';F.st.textContent=T[0];F.ss.textContent=T[1];F.o.className='orb '+({hear:'hear',say:'say'}[k]||'wait');if(k!=='hear')F.u.style.transform='';note('')}
function note(t){if(F.w.textContent===t)return;F.w.textContent=t;F.w.hidden=!t}
function card(x){const d=el('div','it'),i=el('img'),b=el('div'),p=el('p');i.alt='';i.src=ROOT+'img-fit/'+x.id+'.jpg';i.onerror=()=>{if(i.dataset.t)i.remove();else{i.dataset.t=1;i.src=ROOT+'img/'+x.id+'.jpg'}};
 const u=btn('','',()=>{const n=read()[x.id]||0;if(n)return;put(x.id,1);dr()}),dr=()=>{const n=read()[x.id]||0;u.className=n?'in':'';u.textContent=n?(n>1?'В корзине: '+n:'В корзине'):'В корзину'};dr();d.dr=dr;
 p.append(el('em','',rub(x.p)),u);b.append(el('span','',(x.b?'Б/у: ':'')+x.n),p);d.append(i,b);return d}
function goods(L){L.forEach(x=>{if(!/^[0-9a-z]{4,40}$/.test(x.id))return;S.goods.delete(x.id);S.goods.set(x.id,x)});draw()}
function draw(){const L=[...S.goods.values()].reverse().slice(0,3);F.g.replaceChildren(...L.map(card))}

/* ---------- звук */
const WK='class P extends AudioWorkletProcessor{constructor(o){super();const r=o.processorOptions.r;this.k=sampleRate/r;this.t=this.a=this.n=this.v=this.j=0;this.b=new Int16Array(Math.round(r/25))}process(I){const x=I[0]&&I[0][0];if(x)for(let i=0;i<x.length;i++){this.a+=x[i];this.n++;this.t++;while(this.t>=this.k){this.t-=this.k;if(this.n){this.v=this.a/this.n;this.a=this.n=0}this.b[this.j++]=Math.max(-1,Math.min(1,this.v))*32767;if(this.j===this.b.length){this.port.postMessage(this.b.slice(0));this.j=0}}}return true}}registerProcessor("gsm",P)';
async function ear(s,rate){const c=s.ctx,src=c.createMediaStreamSource(s.mic),z=c.createGain();z.gain.value=0;z.connect(c.destination);
 if(c.audioWorklet&&window.AudioWorkletNode){const u=URL.createObjectURL(new Blob([WK],{type:'text/javascript'}));try{await c.audioWorklet.addModule(u)}finally{URL.revokeObjectURL(u)}if(S!==s)return;
  const n=new AudioWorkletNode(c,'gsm',{numberOfInputs:1,numberOfOutputs:1,channelCount:1,channelCountMode:'explicit',processorOptions:{r:rate}});n.port.onmessage=e=>heard(s,e.data);src.connect(n);n.connect(z);s.node=n}
 else{const n=c.createScriptProcessor(4096,1,1),k=c.sampleRate/rate;let t=0;n.onaudioprocess=e=>{const x=e.inputBuffer.getChannelData(0),o=[];for(;t<x.length;t+=k)o.push(Math.max(-1,Math.min(1,x[t|0]))*32767);t-=x.length;heard(s,Int16Array.from(o))};src.connect(n);n.connect(z);s.node=n}
 s.src=src}
/* пока говорит она, в микрофон возвращается её же голос. Пускаем дальше только явную речь покупателя, остальное заменяем тишиной */
function heard(s,b){if(S!==s||!s.go||s.ws.readyState!==1)return;let q=0,m=0;for(let i=0;i<b.length;i++){q+=b[i]*b[i];const a=Math.abs(b[i]);if(a>m)m=a}const v=Math.sqrt(q/b.length)/32768,now=Date.now();if(m>12)s.lastSnd=now;
 const talk=s.ctx.currentTime<s.next+.25;
 if(!talk||now<s.open)s.ws.send(b.buffer);
 if(talk&&now>=s.open){s.pre.push(b);if(s.pre.length>5)s.pre.shift();s.loud=v>.05?s.loud+1:0;if(s.loud>=4){s.open=now+900;s.pre.forEach(x=>s.ws.send(x.buffer))}else s.ws.send(new Int16Array(b.length).buffer)}
 else{if(talk&&v>.03)s.open=now+900;s.pre=[];s.loud=0}
 if(s.k==='hear'){s.lv=Math.max(v,s.lv*.8);F.u.style.transform='scale('+(.86+Math.min(s.lv*4,.5)).toFixed(3)+')'}}
function play(s,ab){const d=new Int16Array(ab),n=d.length;if(!n)return;const b=s.ctx.createBuffer(1,n,s.out),f=b.getChannelData(0);for(let i=0;i<n;i++)f[i]=d[i]/32768;const q=s.ctx.createBufferSource();q.buffer=b;q.connect(s.ctx.destination);const t=Math.max(s.ctx.currentTime+.05,s.next);q.start(t);s.next=t+b.duration;s.q.add(q);q.onended=()=>s.q.delete(q);st('say')}
function hushNow(s){s.q.forEach(q=>{try{q.onended=null;q.stop()}catch(e){}});s.q.clear();s.next=0}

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
async function start(){if(S)return;const s=S={k:'',goods:new Map(),q:new Set(),next:0,open:0,loud:0,pre:[],lv:0,lastSnd:Date.now(),text:'',max:600,put:0};
 live();st('mic');
 try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!AC)throw{name:'gsapp'};
  try{if(navigator.audioSession)navigator.audioSession.type='play-and-record'}catch(e){}
  s.ctx=new AC();s.ctx.resume().catch(()=>{});
  s.mic=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1}})}
 catch(e){if(S!==s)return;return noMic(e)}
 if(S!==s){s.mic.getTracks().forEach(t=>t.stop());return}
 s.mic.getAudioTracks()[0].onended=()=>{if(S===s)fail('Микрофон отключился',[el('p','','Так бывает, если пришёл звонок. Нажмите кнопку, и продолжим.')],[again(),call()])};
 st('net');if(s.ctx.state!=='running')s.ctx.resume().catch(()=>{});
 wake(s);s.tick=setInterval(()=>tick(s),500);s.t0=Date.now();
 const h={t:'hi',c:cart()},pg=document.getElementById('live');if(pg&&pg.dataset.id)h.p=pg.dataset.id;if(X){h.x=X;if(VV)h.v=VV}
 const J=JSON.stringify(h),W=(R.p443&&!old8()?['wss://'+H]:[]).concat('wss://'+H+':8443').map(u=>()=>sock(u+'/stock?golos=ws',R.http?5000:9000)),T=R.http?[()=>tube('https://'+H,J)]:[];
 const direct=!T.length||R.p443||await scout();
 for(const go of direct?W.concat(T):T.concat(W)){if(S!==s)return;const w=await go();if(w){if(S!==s)return w.close();s.ws=w;break}}
 if(S!==s)return;if(!s.ws)return noway();
 const w=s.ws;
 w.onclose=()=>{if(S===s&&!s.over)lost()};w.onerror=null;
 w.onmessage=e=>{if(S!==s)return;if(typeof e.data!=='string')return play(s,e.data);let j;try{j=JSON.parse(e.data)}catch(x){return}on(s,j)};
 if(!w.tube)w.send(J)}
function noway(){if(navigator.onLine===false)return fail('Нет интернета',[el('p','','Телефон или компьютер сейчас не в сети. Включите интернет и попробуйте ещё раз.')],[again(),call()]);
 way=null;fail('Не получилось соединиться',[el('p','','Похоже, ваша сеть не пропускает разговор. Попробуйте так:'),steps([...(IOS||AND?['Выключите <b>Wi‑Fi</b>, пусть работает мобильный интернет']:['Откройте этот сайт <b>на телефоне</b> с мобильным интернетом']),'Включён <b>VPN</b>? Выключите его','Нажмите <b>«Попробовать ещё раз»</b>'])],[again(),call('Или позвоните: '+TEL)])}
const lost=()=>fail('Нет связи',[el('p','','Проверьте интернет и попробуйте ещё раз. Или позвоните нам, '+R.open+'.')],[again(),call()]);
function on(s,j){switch(j.t){
 case'go':s.go=1;s.out=j.out;s.max=j.max||600;s.lastSnd=Date.now();ear(s,j.in).catch(()=>{if(S===s)noMic({name:'NotReadableError'})});break;
 case'hear':hushNow(s);st('hear');F.ss.textContent='Слышу вас…';break;
 case'think':st('think');break;
 case'you':F.you.textContent='Вы сказали: '+j.s;break;
 case'work':st('think');F.ss.textContent=j.s;break;
 case'new':s.fresh=1;break;
 case'say':if(s.fresh){s.fresh=0;s.text=''}s.text+=j.s;F.say.hidden=false;F.say.textContent=s.text.replace(/[*_#`]/g,'');break;
 case'goods':if(Array.isArray(j.L))goods(j.L);break;
 case'cart':(j.L||[]).forEach(([i,n])=>{if(/^[0-9a-z]{4,40}$/.test(i)){put(i,n);s.put+=n>0?1:0}});draw();break;
 case'sent':s.sent=j;break;
 case'left':note('Осталась одна минута. Потом можно начать новый разговор.');s.left=1;break;
 case'no':s.over=1;fail('Не получилось соединить',[el('p','',j.a)],[j.why==='net'||j.why==='full'?again():null,call()]);break;
 case'bye':s.over=1;s.last=j;const wait=Math.max(0,s.next-s.ctx.currentTime)*1000;setTimeout(()=>{if(S===s)bye(j.why)},Math.min(wait+300,20000))}}
function tick(s){if(S!==s)return;const now=Date.now();if(s.ctx.state!=='running'&&!document.hidden)s.ctx.resume().catch(()=>{});
 if(!s.go){if(now-s.t0>40000)return lost();if(s.k==='net'&&now-s.t0>2500)F.ss.textContent=s.ws?'Помощница сейчас ответит':'Ищу, как соединиться в вашей сети. Подождите ещё несколько секунд';return}
 if(s.k==='say'&&s.ctx.currentTime>=s.next)st('hear');
 
 if(s.left)return;
 if(now-s.lastSnd>5000)note('Не слышу звука с микрофона. Проверьте, не закрыт ли он пальцем или чехлом и не идёт ли звонок.');
 else if(s.ctx.state!=='running')note('Телефон остановил звук. Коснитесь экрана.');
 else if(s.k==='hear'&&now-s.kt>14000)note('Спросите, например: «Какой насос нужен на бассейн тридцать кубов?» Плохо слышно? Прибавьте громкость кнопкой сбоку телефона.');
 else if(F.w.textContent)note('')}
function bye(why){const s=S;if(!s)return;hang();const L=[...s.goods.values()].reverse().slice(0,6).map(card),n=cart().length;
 const T=why==='end'||why==='user'?'Разговор закончен':why==='quiet'?'Стало тихо':why==='long'?'Время вышло':'Разговор закончен',a=s.last&&s.last.a;
 show([el('h3','',T),a?el('p','',a):null,s.sent?el('p','','Заявка передана'+(s.sent.n?', номер '+s.sent.n:'')+'. Сотрудник свяжется с вами, '+R.open+'.'):null,L.length?el('p','','О чём мы говорили:'):a||s.sent?null:el('p','','Спасибо, что заглянули. Можно спросить ещё в любой момент.'),...L],
  [n?btn('go','Открыть корзину',openCart):null,btn(n?'g2':'go','Поговорить ещё раз',start),call()])}
function hang(){const s=S;if(!s)return;S=null;clearInterval(s.tick);try{hushNow(s)}catch(e){}if(s.ws){s.ws.onclose=s.ws.onmessage=null;try{if(s.ws.readyState===1)s.ws.send('{"t":"end"}');s.ws.close()}catch(e){}}
 if(s.mic)s.mic.getTracks().forEach(t=>{t.onended=null;t.stop()});if(s.node)try{s.node.disconnect();s.src.disconnect()}catch(e){}if(s.ctx)s.ctx.close().catch(()=>{});if(s.lock)s.lock.release().catch(()=>{});clearTimeout(s.away);try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}}
function wake(s){if(navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>{if(S===s)s.lock=l;else l.release()}).catch(()=>{})}
document.addEventListener('visibilitychange',()=>{const s=S;if(!s)return;clearTimeout(s.away);if(document.hidden)s.away=setTimeout(()=>{if(S===s)bye('user')},40000);else if(s.go){wake(s);s.ctx.resume().catch(()=>{})}});
document.addEventListener('pointerdown',()=>{if(S&&S.ctx&&S.ctx.state!=='running')S.ctx.resume().catch(()=>{})},{passive:true});
addEventListener('pagehide',()=>hang());

/* ---------- место кнопки */
function place(){if(document.querySelector('.gsb'))return;const c=document.querySelector('.hero .cta'),t=document.querySelector('.pcard .btn.call');if(!c&&!t)return;
 const b=btn('gsb','',hello);b.innerHTML='<i>'+MIC+'</i><div><b>Поговорить с помощницей</b><span>'+(t?'Спросите об этом товаре голосом. Звонить не нужно':'Подберёт товар и назовёт цену. Звонить не нужно')+'</span></div>';(c||t).after(b)}
let tries=0;function look(){get('/stock?golos=ready'+(X?'&x='+encodeURIComponent(X):'')).then(j=>{if(j&&j.on===true){R=j;if(!window.__gsTalk){document.head.append(Object.assign(el('style'),{textContent:CSS}));window.__gsTalk=hello;/* этой дверью пользуется блок «Есть вопросы?» в корзине */try{dispatchEvent(new Event('gs-ready'))}catch(e){}}place();let o='';try{o=sessionStorage.getItem('gs-open');sessionStorage.removeItem('gs-open')}catch(e){}if((o||/[?&]golos=/.test(location.search)))hello()}else if(j&&j.on===false&&++tries<2)setTimeout(look,9000)}).catch(()=>{})}
try{if(sessionStorage.getItem('gs-cart')){sessionStorage.removeItem('gs-cart');let n=0;const t=setInterval(()=>{const b=document.getElementById('cartb'),m=document.getElementById('cartn');if(b&&m&&(!m.hidden||++n>40)){clearInterval(t);b.click()}},150)}}catch(e){}
look();
})();
