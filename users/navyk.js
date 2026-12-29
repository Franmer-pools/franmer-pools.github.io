/* FRANMER 29.12: раздел «Как я считаю» в виджете менеджера: чему помощник научился на его КП.
   Артём 29.12: «раздел прям менеджером в их виджет, в котором описан этот скилл… подсвечивать… зеленой кругляшком… на каком кейсе ты научился… оставит это, изменит или особый случай… и оно перестанет гореть зелененьким».
   Данные отдаёт сервер (/rectr?nv=may, list, ans) по коду входа. Настоящим менеджерам сервер отвечает «выключено», тогда плитки нет. Клиентов в этом файле нет: сайт открытый.
   Раздел живёт в своём теневом слое: стили кабинета на него не действуют, а он не действует на кабинет. */
(function(){
'use strict';
if(window.frNavyk)return;window.frNavyk=1;
const D=document,MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(t==='button')e.type='button';return e};
const btn=(c,x,f)=>{const b=el('button',c,x);b.onclick=f;return b};
const day=d=>{const [y,m,n]=String(d||'').slice(0,10).split('-');return n?+n+' '+MON[m-1]:''},cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const kp=n=>n+' КП',low=s=>s&&/^(Фильтр|Насос|Станция|Скиммер|Форсунки|Датчик|Регулятор|Утепление|Плитка|Прожектор|Теплообменник|Тепловой|Электронагреватель)/.test(s)?s[0].toLowerCase()+s.slice(1):s;
const PIC='M4 6l1.5 1.5L8 5M4 13l1.5 1.5L8 12M11 6h9M11 13h9M11 20h9M4 20h3';
const CSS=`:host{all:initial;display:block;font:500 14px/1.42 Manrope,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--fs-ink,#1c1c1c);-webkit-text-size-adjust:100%}
*{box-sizing:border-box}[hidden]{display:none!important}button{font:inherit;color:inherit;margin:0;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}button:active{filter:brightness(.94)}button:focus-visible{outline:2px solid #1852aa;outline-offset:2px}button:disabled{opacity:.6;cursor:default}
.w{container-type:inline-size}.mut{color:var(--fs-mut,#6b6b6b)}.sm{font-size:12.5px;line-height:17px}
.h{display:flex;align-items:center;gap:10px;margin:2px 2px 4px;min-height:38px}.h b{flex:1;font-size:18px;line-height:23px;font-weight:700}.x{flex:none;width:34px;height:34px;border-radius:50%;background:#fff;box-shadow:var(--fs-sh2,0 0 10px rgba(17,41,146,.05));color:var(--fs-blue,#1852aa);display:grid;place-items:center}
.pl{margin:0 2px 12px}.g{display:grid;gap:14px}.t{font-size:15px;font-weight:700;margin:2px 4px 8px}
.p{background:#fff;border-radius:20px;box-shadow:var(--fs-sh2,0 0 10px rgba(17,41,146,.05));padding:12px 15px;margin-bottom:8px}
.n{background:linear-gradient(160deg,#f3fbf3,#e2f5e5);border-radius:22px;box-shadow:var(--fs-sh,0 3px 10px rgba(17,41,146,.08));padding:14px;margin-bottom:10px}
.n h3{margin:0 2px;font-size:15.5px;line-height:21px;font-weight:700;display:flex;gap:9px;align-items:baseline}.dot{flex:none;width:10px;height:10px;border-radius:50%;background:var(--fs-ok,#2f9e4f);box-shadow:0 0 0 4px rgba(47,158,79,.16)}
.b{background:#fff;border-radius:16px;padding:10px 13px 11px;margin-top:9px;overflow-wrap:anywhere}.b .l{font-size:12px;line-height:16px;color:var(--fs-mut,#6b6b6b);margin-bottom:2px}.b .now{font-weight:700}.b .was{color:var(--fs-mut,#6b6b6b);text-decoration:line-through}.b .c{font-weight:650}
.fd{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:5px 2px 0 21px}.fd .lk{padding:0;white-space:nowrap}.lk{color:var(--fs-blue,#1852aa);font-weight:700;font-size:13px;padding:5px 0 0}
.q{font-weight:700;margin:12px 4px 8px}.go,.so{display:block;width:100%;min-height:42px;border-radius:100px;font-weight:700;font-size:14px;padding:8px 12px}.go{background:var(--fs-go,linear-gradient(100deg,#1852aa,#2670d6));color:#fff;box-shadow:var(--fs-gosh,0 2px 12px rgba(24,82,170,.14))}
.so{background:linear-gradient(155deg,rgba(244,250,255,.97),rgba(211,231,255,.91));color:var(--fs-iceink,#193e78)}.two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.o{display:block;width:100%;text-align:left;background:var(--fs-soft,#eaf1fd);border-radius:12px;padding:9px 12px;margin-top:6px;font-weight:600}.o[aria-pressed=true]{background:var(--fs-okbg,#dff3e3);color:var(--fs-gain,#1f7a30);font-weight:700}
.tg{display:inline-block;border-radius:100px;padding:2px 9px;font-size:11.5px;line-height:16px;font-weight:700;background:#dff3e3;color:#1f7a30}.tg.y{background:#fff3d6;color:#4a3300}
.r{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.f{font-weight:650;margin-top:1px;overflow-wrap:anywhere}
.ln{padding:9px 0}.ln+.ln{padding-top:0}.ln:first-child{padding-top:1px}.ln:last-child{padding-bottom:1px}
.ch{display:flex;flex-wrap:wrap;gap:7px;margin:0 2px 12px}.ch button{min-height:32px;padding:4px 13px;border-radius:100px;background:#fff;color:var(--fs-blue,#1852aa);font-size:13px;font-weight:650;box-shadow:var(--fs-sh2,0 0 10px rgba(17,41,146,.05))}.ch button[aria-pressed=true]{background:var(--fs-go,linear-gradient(100deg,#1852aa,#2670d6));color:#fff}
.e{background:#fff;border-radius:18px;box-shadow:var(--fs-sh2,0 0 10px rgba(17,41,146,.05));padding:16px;text-align:center;color:var(--fs-mut,#6b6b6b);display:grid;gap:10px;justify-items:center}.e.er{background:var(--fs-errbg,#fdecec);color:var(--fs-err,#c8161f);font-weight:600}.e .so{width:auto;padding:8px 20px}
.ok{background:var(--fs-okbg,#dff3e3);color:var(--fs-gain,#1f7a30);font-weight:650;border-radius:16px;padding:11px 15px;margin-bottom:10px}
.er2{color:var(--fs-err,#c8161f);font-weight:600;margin:8px 4px 0}
.sp{width:22px;height:22px;border-radius:50%;border:3px solid #d5e4f8;border-top-color:#1852aa;animation:sp .9s linear infinite}@keyframes sp{to{transform:rotate(1turn)}}@media(prefers-reduced-motion:reduce){.sp{animation-duration:3s}}
@container(min-width:700px){.g{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}}`;
const TILE=`html:not(#s):not(#s):not(#s):not(#s):not(#s) #frManagerLaunch>button[data-tab=navyk].nvOn:not([aria-pressed=true]){background:linear-gradient(155deg,#f3fbf3,#dff3e3)!important}html:not(#s):not(#s):not(#s):not(#s):not(#s) #frManagerLaunch>button[data-tab=navyk].nvOn:not([aria-pressed=true]) svg{background:#2f9e4f!important;stroke:#fff!important}
html:not(#s):not(#s):not(#s):not(#s):not(#s) #frManagerLaunch>button[data-tab=navyk].nvOn:not([aria-pressed=true]) .ofSub{color:#1f7a30!important;font-weight:700!important}html:not(#s):not(#s):not(#s):not(#s):not(#s) #frManagerLaunch>button[data-tab=navyk].nvOn:not([aria-pressed=true]) .ofSub::before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;background:#2f9e4f;margin-right:6px}`;
let host,sh,box,sec,tile,base,mgr='',seq=0,said='',se='';
const of=()=>window.frIsoOffice>0?String(window.frIsoOffice):'';
async function ask(p,body){
 if(typeof anFetch!=='function'||typeof anSession!=='function'||!anSession())return {ok:false,message:'Вход закончился. Обновите страницу и войдите ещё раз.'};
 let r=null;try{r=await anFetch('/rectr?nv='+p+'&of='+of()+(mgr?'&m='+encodeURIComponent(mgr):''),60000,new AbortController().signal,body?{method:'POST',headers:{'X-Code':anActor.c,'Content-Type':'application/json'},body:JSON.stringify(Object.assign({of:of(),m:mgr},body))}:{headers:{'X-Code':anActor.c}})}catch{}
 return r&&typeof r==='object'?r:{ok:false,message:'Нет связи с сервером. Проверьте интернет.'}}
const show=(...n)=>box.replaceChildren(...n);
const head=()=>{const h=el('div','h'),x=btn('x','',shut);x.setAttribute('aria-label','Закрыть раздел');x.innerHTML='<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9"/></svg>';h.append(el('b',null,'Как я считаю'),x);return h};
function badge(n){if(!tile)return;tile.classList.toggle('nvOn',n>0);tile.querySelector('.ofSub').textContent=n>0?n+(n%10===1&&n%100!==11?' новое':' новых'):'мои привычки в КП'}
function shut(){seq++;sec.hidden=true;tile.setAttribute('aria-pressed','false')}
function open1(num){const i=D.getElementById('officeNumber');if(!i?.form)return;shut();i.value=num;i.form.requestSubmit();i.scrollIntoView({block:'center',behavior:'smooth'})}
/* один случай: что было в разговоре, что ставили раньше, что завели, и три ответа */
function caseBox(c,j,fold){
 const w=el('div','n'),t=el('h3'),many=c.ch.length>1;t.append(el('span','dot'),el('span',null,'Изменилось: '+c.ch.map(x=>x.nm).join(', ')));w.append(t);
 const a=el('div','b');a.append(el('div','l','Клиент'+(c.q?' и разговор':'')),el('div','c',c.cl||'Имя клиента сейчас не прочиталось'));
 if(c.q)a.append(el('div',null,cap(c.q.w)+' '+day(c.q.d)+(c.q.q?': «'+c.q.q+'»':'. Об этом в разговоре ничего не сказано.')));
 else a.append(el('div','mut sm','Разговора или переписки с этим клиентом помощник не нашёл.'));w.append(a);
 const p=el('div','b');p.append(el('div','l','Раньше на чаше '+c.se+' вы ставили'));for(const x of c.ch){p.append(el('div','was',cap(x.was)));p.append(el('div','mut sm','в '+x.n+' из '+x.all+' похожих КП'))}w.append(p);
 const n=el('div','b');n.append(el('div','l','А '+day(c.d)+' завели'));for(const x of c.ch)n.append(el('div','now',cap(x.now)));n.append(btn('lk','Открыть КП '+c.num,()=>open1(c.num)));w.append(n);
 const f=el('div'),er=el('p','er2');er.hidden=true;er.setAttribute('role','alert');
 const send=async(k,v,b)=>{const B=[...w.querySelectorAll('button')];B.forEach(x=>x.disabled=true);const o=b.textContent;b.textContent='Сохраняю…';const r=await ask('ans',{id:c.id,a:k,v});if(!w.isConnected)return;
  if(!r.ok){B.forEach(x=>x.disabled=false);b.textContent=o;er.textContent=r.message||'Не сохранилось. Повторите.';er.hidden=false;return}
  said=(k==='special'?'Понятно, это особый случай. Дальше ставлю как раньше.':k==='keep'?'Запомнил. Теперь на чаше '+c.se+' ставлю: '+c.ch.map(x=>low(x.now)).join(', ')+'.':'Исправлено. На чаше '+c.se+' ставлю: '+c.ch.map(x=>low((j.opt[x.s]||[]).find(z=>z[0]===v[x.s])?.[1]||x.now)).join(', ')+'.')+(r.test?' Это проба: у менеджера ничего не изменилось.':'');load()};
 const main=()=>{f.replaceChildren(el('div','q',c.ch.some(x=>x.self)?'Вы так поставили уже несколько раз подряд, поэтому теперь ставлю так. Верно?':many?'Теперь всегда ставить всё это?':'Теперь всегда ставить так?'));const y=btn('go','Да, оставить',()=>send('keep',null,y)),t2=el('div','two'),s=btn('so','Особый случай',()=>send('special',null,s));t2.append(btn('so','Нет, исправить',fix),s);f.append(y,t2)};
 const fix=()=>{const v={};f.replaceChildren(el('div','q','Что ставить на чаше '+c.se+'?'));
  for(const x of c.ch){const L=(j.opt[x.s]||[]).map(z=>z);if(many)f.append(el('div','l mut sm',cap(x.nm)));const g=el('div');for(const z of L){const o=btn('o',cap(z[1]),()=>{v[x.s]=z[0];for(const q of g.children)q.setAttribute('aria-pressed',String(q===o));sv.disabled=Object.keys(v).length<c.ch.length});o.setAttribute('aria-pressed','false');g.append(o)}f.append(g)}
  const t2=el('div','two'),sv=btn('go','Сохранить',()=>send('fix',v,sv));sv.disabled=true;t2.append(btn('so','Назад',main),sv);f.append(t2)};
 main();w.append(f,er);
 if(fold){const K=[...w.children].slice(1),m=el('div','fd'),b=btn('lk','Посмотреть',()=>{m.hidden=true;K.forEach(x=>x.hidden=x===er)});m.append(el('span',null,(c.cl||'КП '+c.num)+', '+day(c.d)),b);K.forEach(x=>x.hidden=true);w.append(m)}
 return w}
function habits(j){
 const o=el('div');
 if(j.fz.length){o.append(el('div','t','Что значат ваши слова'));const p=el('div','p');for(const x of j.fz){const l=el('div','ln');l.append(el('div','mut sm','Прозвучало: '+x.p+(x.se?', чаша '+x.se:'')),el('div','f',x.t),el('div','mut sm',x.n+' из '+x.all+' КП'));p.append(l)}o.append(p)}
 const S=[...new Set(j.hb.map(x=>x.se))];if(!S.length){o.append(el('div','e','Пока мало КП, чтобы говорить о привычках.'));return o}
 if(!S.includes(se))se=S[0];const p=el('div','p'),ch=el('div','ch');
 const draw=()=>{p.replaceChildren();for(const b of ch.children)b.setAttribute('aria-pressed',String(b.dataset.s===se));for(const x of j.hb.filter(x=>x.se===se)){const l=el('div','ln'),r=el('div','r');r.append(el('span','mut sm',cap(x.nm)));if(x.ok)r.append(el('span','tg','подтвердили '+day(x.ok)));else if(x.weak)r.append(el('span','tg y','ставите по-разному'));l.append(r,el('div','f',cap(x.f)),el('div','mut sm',x.n+' из '+kp(x.all)));p.append(l)}};
 for(const s of S){const b=btn('','Чаша '+s,()=>{se=s;draw()});b.dataset.s=s;ch.append(b)}
 o.append(el('div','t','Обычно вы ставите'),ch,p);draw();return o}
async function load(){
 const id=++seq;if(!box.firstChild||!said)show(head(),(()=>{const e=el('div','e');e.setAttribute('role','status');e.append(el('span','sp'),el('span',null,'Открываю ваши привычки…'));return e})());
 const j=await ask('list');if(id!==seq)return;
 if(!j.ok||j.wait){const e=el('div','e'+(j.ok?'':' er'));e.append(el('span',null,j.message||'Раздел не открылся.'),btn('so','Повторить',load));show(head(),e);return}
 badge(j.left);const N=[head(),el('p','pl mut sm',j.test?'Так раздел увидит '+j.m+'. Нажимать можно: это проба, у менеджера ничего не изменится.':'Так помощник заполняет КП за вас. Он учится на ваших КП.')];
 if(j.ms.length>1){const c=el('div','ch');for(const m of j.ms){const b=btn('',m.split(' ')[1]||m,()=>{mgr=m;said='';load()});b.setAttribute('aria-pressed',String(m===j.m));c.append(b)}N.push(c)}
 const g=el('div','g'),l=el('div');if(said){const o=el('div','ok',said);o.setAttribute('role','status');l.append(o);said=''}
 j.new.forEach((c,i)=>l.append(caseBox(c,j,i>0)));   /* первый случай открыт, остальные строкой */
 if(j.left>j.new.length)l.append(el('p','pl mut sm','Ещё новых: '+(j.left-j.new.length)+'. Покажутся, когда ответите на эти.'));
 if(!j.new.length)l.append(el('div','e','Нового нет. Когда вы заведёте КП не так, как обычно, случай появится здесь.'));
 g.append(l,habits(j));N.push(g);show(...N)}
function mount(){
 sec=D.querySelector('.ofSec');if(!sec)return;
 D.dispatchEvent(new CustomEvent('frManagerOpenPanel',{detail:'frManagerCurrent'}));   /* закрыть другой раздел */
 if(!host){host=el('div');host.id='frNavyk';sh=host.attachShadow({mode:'open'});box=el('div','w');sh.append(el('style',null,CSS),box);for(const t of ['keydown','keyup','keypress'])host.addEventListener(t,e=>e.stopPropagation())}
 for(const b of tile.parentNode.children)b.setAttribute('aria-pressed',String(b===tile));
 sec.replaceChildren(host);sec.hidden=false;said='';load()}
async function start(){
 const nav=D.getElementById('frManagerLaunch');const r=await ask('may');if(!r.ok||!r.on)return;
 D.head.append(el('style',null,TILE));tile=el('button');tile.dataset.tab='navyk';tile.setAttribute('aria-pressed','false');tile.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+PIC+'"/></svg>';tile.append('Как я считаю',el('span','ofSub'));badge(r.new);
 tile.onclick=()=>host?.isConnected&&!sec.hidden?shut():mount();nav.append(tile);
 nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b!==tile){seq++;tile.setAttribute('aria-pressed','false')}},true);
 new MutationObserver(()=>{if(nav.lastElementChild!==tile&&!tile.isConnected)nav.append(tile)}).observe(nav,{childList:true});
 /* кабинет сам обновляет открытый раздел при смене КП: наш не трогаем */
 base=window.frOfficeSection;window.frOfficeSection=(k,f)=>host?.isConnected&&sec&&!sec.hidden?undefined:base?.(k,f);
 setInterval(async()=>{if(D.visibilityState==='hidden'||host?.isConnected&&!sec.hidden)return;const x=await ask('may');if(x.ok)badge(x.new)},600000)}
let n=0;const tm=setInterval(()=>{if(++n>600){clearInterval(tm);return}if(window.frOv||!D.getElementById('frManagerLaunch')||!D.querySelector('.ofSec')||typeof window.frOfficeSection!=='function'||typeof anSession!=='function'||!anSession())return;clearInterval(tm);start()},300);
})();
