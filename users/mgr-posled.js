/* FRANMER 30.12: язычок «Последние» под поиском виджета менеджера: до 10 последних КП, номер и ФИО.
   Артём 30.12: «оставляй последние запросы в списке… 10 последних… Вот такой открывай язычок, чтобы менеджер смотрел, что он там запрашивал. В идеале, конечно, чтобы он не запрашивал… все остальное затирается».
   Список держит сервер (/posled) по коду входа: сюда попадает и то, что искали здесь, и КП, с которым работали в 1С. На устройстве ничего не хранится, имён в этом файле нет.
   Живёт в своём теневом слое: стили кабинета на него не действуют. Фон белый (Артём 30.12: «Ставь белый фон»). Подключён на /officeR и /officeSh; настоящим менеджерам строкой в mgr.html (frPosledMgr); там же владельцу, если он открыл /users/mgr.html?office=1 или 2.
   Нажатие на строку: сразу экран «Создать КП» с этим КП (frSpec.kp из №151), а под ним обычный поиск, чтобы в виджете стояло оно же. */
(function(){
'use strict';
if(window.frPosled)return;window.frPosled=1;
const D=document,el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(t==='button')e.type='button';return e};
const CSS=`:host{all:initial;display:block;font:500 13.5px/1.35 Manrope,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--fs-ink,#1c1c1c);-webkit-text-size-adjust:100%}
:host([hidden]){display:none}*{box-sizing:border-box}[hidden]{display:none!important}
button{font:inherit;color:inherit;margin:0;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}button:focus-visible{outline:2px solid #1852aa;outline-offset:2px}
.t{display:flex;align-items:center;gap:7px;min-height:30px;margin:0 0 0 14px;padding:4px 13px 5px 11px;border-radius:0 0 14px 14px;background:#fff;box-shadow:var(--fs-sh,0 3px 10px rgba(17,41,146,.08));color:var(--fs-blue,#1852aa);font-size:13px;font-weight:700}.t:active{filter:brightness(.94)}
.t svg{flex:none}.t .v{transition:transform .2s}.t[aria-expanded=true] .v{transform:rotate(180deg)}
.w{container-type:inline-size}.p{margin-top:8px;padding:6px;border-radius:18px;background:#fff;box-shadow:var(--fs-sh,0 3px 10px rgba(17,41,146,.08))}
.l{display:grid;gap:2px;margin:0;padding:0;list-style:none}
.r{display:flex;align-items:center;gap:10px;width:100%;min-height:36px;padding:6px 10px;border-radius:12px;text-align:left}.r:hover{background:#f6f9ff}.r:active{filter:brightness(.96)}
.r i{flex:none;min-width:62px;font-style:normal;font-size:12.5px;color:var(--fs-mut,#6b6b6b);white-space:nowrap;font-variant-numeric:tabular-nums}.r b{flex:1 1 auto;min-width:0;font-weight:650;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:anywhere}
.r em{flex:none;font-style:normal;font-size:12px;font-weight:700;color:var(--fs-gain,#1f7a30)}.r.on,.r.go{background:var(--fs-soft,#eaf1fd)}.r.go em{color:var(--fs-blue,#1852aa);display:flex;align-items:center;gap:6px}
.r.go em::before{content:'';width:12px;height:12px;border-radius:50%;border:2px solid #d5e4f8;border-top-color:#1852aa;animation:s .9s linear infinite}@keyframes s{to{transform:rotate(1turn)}}
.e{margin:0;padding:8px 10px;color:var(--fs-mut,#6b6b6b);font-size:13px}.e button{margin-left:8px;color:var(--fs-blue,#1852aa);font-weight:700}
@container(min-width:560px){.l.two{grid-auto-flow:column;grid-template-rows:repeat(var(--n,5),auto);grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){.t .v{transition:none}.r.go em::before{animation-duration:3s}}`;
let host,tab,pan,body,form,inp,L=[],code='',open=false,seq=0,busy=0,going='',goT=0,cur='',sent={},ready=false,fail='',Z=null;   /* Z: порядок строк на время открытия, чтобы список не прыгал под пальцем */
const ofn=()=>window.frIsoOffice>0?window.frIsoOffice:typeof officeNo!=='undefined'&&officeNo>0?officeNo:0,iso=()=>ofn()>0,on=()=>iso()||!!window.frPosledMgr&&typeof anActor==='object'&&anActor?.r==='m'&&!(typeof anTest!=='undefined'&&anTest);
const q=()=>'/posled'+(iso()?'?office='+ofn():'');
const sess=()=>typeof anFetch==='function'&&typeof anSession==='function'&&anSession()&&typeof anActor==='object'&&anActor?.c;
const now=()=>String(window.frQuote?.reviewContext?.()?.num||'');
async function ask(n){
 const c=anActor.c,id=++seq;let r=null;
 try{r=await anFetch(q(),25000,new AbortController().signal,n?{method:'POST',headers:{'X-Code':c,'Content-Type':'application/json'},body:JSON.stringify({n})}:{headers:{'X-Code':c}})}catch{}
 if(!sess()||anActor.c!==c)return null;                         /* вошёл другой: чужой ответ не показываем */
 if(r&&r.ok&&Array.isArray(r.l)){if(id===seq||n){L=r.l;fail='';ready=true;draw()}return r}
 if(id===seq&&!n){fail=r?.message||'Нет связи с сервером.';draw()}
 return r}
/* что искали: номер из поля сразу, а найденное по ФИО, телефону или голосом, когда КП открылось */
function note(n){n=String(n||'').replace(/\D/g,'').replace(/^0+/,'');if(!n||n.length>5||!sess()||Date.now()-(sent[n]||0)<6000)return;sent[n]=Date.now();ask(n).then(r=>{if(!r?.ok)delete sent[n]})}
function row(x){
 const b=el('button','r'),on=x.n===now();b.append(el('i',null,'КП '+x.n),el('b',null,x.c||'Клиент не указан'));b.title=x.c||'';
 if(going===x.n){b.classList.add('go');b.append(el('em',null,'Открываю'))}else if(on){b.classList.add('on');b.append(el('em',null,'открыто'))}
 b.onclick=()=>go(x.n);const li=el('li');li.append(b);return li}
function draw(){
 if(!host)return;host.hidden=!ready;tab.setAttribute('aria-expanded',String(open));pan.hidden=!open;if(!open)return;
 const V=going&&Z||L,k=JSON.stringify([V,going,now(),fail,busy]);if(body.dataset.k===k)return;body.dataset.k=k;
 const keep=[...body.querySelectorAll('.r')].indexOf(host.shadowRoot.activeElement);
 if(fail&&!V.length){const p=el('p','e',fail),b=el('button',null,'Повторить');b.onclick=()=>{fail='';draw();ask()};p.append(b);body.replaceChildren(p);return}
 if(!V.length){body.replaceChildren(el('p','e',busy?'Загружаю…':'Пока пусто. Найдите КП или поработайте с ним в 1С, и оно останется здесь.'));return}
 const u=el('ul','l'+(V.length>5?' two':''));u.style.setProperty('--n',Math.ceil(V.length/2));u.append(...V.map(row));body.replaceChildren(u);if(keep>=0)body.querySelectorAll('.r')[keep]?.focus({preventScroll:true})}
/* нажали строку: КП сразу открывается в «Создать КП», как нажатием на плашку. Экрана нет (выключен или ещё не ответил): остаётся обычный поиск, КП встаёт плашкой */
function spec(n){try{if(!window.frSpec?.can?.()||!window.frSpec.kp)return false;window.frSpec.kp(n);return true}catch{return false}}
function go(n){
 if(going)return;
 if(now()===n){toggle(false);spec(n);return}
 if(typeof anLoading!=='undefined'&&anLoading)return;
 going=n;Z=L;goT=Date.now();draw();let shown=spec(n);inp.value=n;form.requestSubmit();
 const st=D.getElementById('officeState');let quiet=0;
 const tm=setInterval(()=>{
  if(now()===n){clearInterval(tm);going='';toggle(false);if(!shown)spec(n);return}
  quiet=anLoading||/…$/.test(st?.textContent||'')?0:quiet+1;
  if(quiet>12||Date.now()-goT>60000){clearInterval(tm);going='';draw()} /* не нашлось: причина написана под поиском, список остаётся */
 },150)}
function toggle(v){open=v;draw();if(v&&sess()){busy=1;draw();ask().finally(()=>{busy=0;draw()})}}
function drop(){L=[];sent={};seq++;ready=false;open=false;going='';cur='';fail='';if(host){body.replaceChildren();delete body.dataset.k;host.hidden=true}}
function mount(){
 inp=D.getElementById('officeNumber');form=inp?.form;if(!form||!form.closest('.officeBody'))return false;
 host=el('div');host.id='frPosled';host.hidden=true;const sh=host.attachShadow({mode:'open'}),w=el('div','w');
 tab=el('button','t');tab.innerHTML='<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="5.6"/><path d="M7 4v3.2l2 1.3"/></svg><span>Последние</span><svg class="v" width="11" height="7" viewBox="0 0 12 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 1l5 5 5-5"/></svg>';
 pan=el('div','p');body=el('div');pan.id='p';tab.setAttribute('aria-controls','p');pan.append(body);w.append(tab,pan);sh.append(el('style',null,CSS),w);
 tab.onclick=()=>toggle(!open);for(const t of ['keydown','keyup','keypress'])host.addEventListener(t,e=>e.stopPropagation());
 form.after(host);
 form.addEventListener('submit',()=>{const t=inp.value.trim().replace(/^№\s*/,'');if(/^0*\d{1,5}$/.test(t)&&t.length<6)note(t);else if(/\S/.test(t)&&open&&!going)toggle(false)},true);
 return true}
let n=0,tick=0;
D.addEventListener('frClearSheet',()=>{if(typeof anClosed!=='undefined'&&anClosed)drop()});
setInterval(()=>{
 if(window.frOv||!on())return;
 if(!host&&!mount())return;
 const c=sess();if(!c){if(code){code='';drop()}return}
 if(c!==code){drop();code=c;tick=0}
 const k=now();if(k!==cur){cur=k;if(k)note(k);draw()}
 if(D.visibilityState==='hidden')return;
 if(tick--<=0){tick=ready?(open?40:240):60;ask()}               /* открыт: раз в 20 секунд; закрыт: раз в 2 минуты; сервер ещё не ответил: раз в 30 секунд */
},500);
})();
