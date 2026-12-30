/* FRANMER 29.12: раздел «Переписка» на месте пустой плашки «Сообщения из мессенджеров». Только имитации /officeR и /officeSh (строка подключения в их index.html).
   Артём 29.12: «он не видит шов… между старыми архивными сообщениями и новыми»; «чтобы он имел больше, чем имел раньше»; готовый ответ «сереньким… в поле… нажимаешь пробел, и она заполняется».
   Чаты отдаёт сервер (/rectr?pr=list, ?pr=chat, ?pr=um: готов ли ответ) по коду, офис проверяет он же. В этом файле клиентов нет: сайт открытый.
   Отправки пока нет: стрелка говорит об этом, текст остаётся в поле. Отсюда ничего никуда не уходит.
   Раздел живёт в своём теневом слое: стили кабинета на него не действуют, а он не действует на кабинет. */
(function(){
'use strict';
if(window.frPerep)return;window.frPerep=1;
const D=document,TOUCH=()=>/Android|iP(hone|ad|od)|Mobile/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent);
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(t==='button')e.type='button';return e};
const ic=(p,s=20)=>{const w=el('span','ic');w.innerHTML='<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+p+'"/></svg>';return w};
const BACK='M15 5l-7 7 7 7',UP='M12 19V5M6 11l6-6 6 6',DOWN='M6 9l6 6 6-6',INFO='M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v5M12 8v.01',CLOCK='M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7.5V12l3 2',MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const msk=n=>new Date(Date.now()+3*36e5-(n||0)*864e5).toISOString().slice(0,10);
const day=d=>{if(!d)return '';if(d===msk())return 'Сегодня';if(d===msk(1))return 'Вчера';const [y,m,n]=d.split('-');return +n+' '+MON[m-1]+(y===msk().slice(0,4)?'':' '+y)};
const dshort=d=>{if(!d)return '';if(d===msk())return 'сегодня';if(d===msk(1))return 'вчера';const [y,m,n]=d.split('-');return y===msk().slice(0,4)?+n+' '+MON[m-1].slice(0,3):n+'.'+m+'.'+y};
const rub=n=>n?Math.round(n).toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽':'',low=s=>String(s||'').toLowerCase().replace(/ё/g,'е');
const SRC={max:'MAX',wa:'WhatsApp',tg:'Telegram'};
const CSS=`:host{all:initial;display:block;font:500 14px/1.4 Manrope,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--fs-ink,#1c1c1c);-webkit-text-size-adjust:100%}
*{box-sizing:border-box}[hidden]{display:none!important}button,input,textarea{font:inherit;color:inherit;margin:0}button{border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}button:active{filter:brightness(.93)}button:focus-visible{outline:2px solid #1852aa;outline-offset:2px}
.w{container-type:inline-size}.ic{display:flex}.mut{color:var(--fs-mut,#6b6b6b)}
.h{display:flex;align-items:center;gap:10px;margin:2px 2px 10px;min-height:38px}.h .bk{flex:none;width:36px;height:36px;border-radius:50%;background:#fff;box-shadow:var(--fs-sh2,0 0 10px rgba(17,41,146,.05));color:var(--fs-blue,#1852aa);display:grid;place-items:center}.h .tt{flex:1;min-width:0}.h b{display:block;font-size:17px;line-height:22px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.h small{display:block;font-size:12.5px;line-height:17px;color:var(--fs-mut,#6b6b6b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.go{background:var(--fs-go,linear-gradient(100deg,#1852aa,#2670d6));color:#fff;font-weight:700;border-radius:100px;padding:0 15px;height:36px;font-size:13.5px;box-shadow:var(--fs-gosh,0 2px 12px rgba(24,82,170,.14));white-space:nowrap}.so{background:var(--fs-soft,#eaf1fd);color:var(--fs-blue,#1852aa);font-weight:700;border-radius:100px;padding:0 15px;height:36px;font-size:13.5px}
.lk{color:var(--fs-blue,#1852aa);font-weight:700;font-size:12.5px;padding:4px 0}
.s{display:flex;gap:8px;margin-bottom:10px}.s input{flex:1;min-width:0;height:42px;border:0;outline:0;border-radius:100px;background:#fff;box-shadow:var(--fs-sh,0 3px 10px rgba(17,41,146,.08));padding:0 16px;font-size:16px;-webkit-appearance:none;appearance:none}.s input:focus{box-shadow:0 6px 20px rgba(17,41,146,.14)}.s input::placeholder{color:#8a8a8a}.s .go{height:42px}
.f{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:11px}.f button{height:32px;padding:0 13px;border-radius:100px;background:#fff;color:var(--fs-blue,#1852aa);font-size:13px;font-weight:650;box-shadow:var(--fs-sh2,0 0 10px rgba(17,41,146,.05))}.f button[aria-pressed=true]{background:var(--fs-go,linear-gradient(100deg,#1852aa,#2670d6));color:#fff}
.r{display:block;width:100%;text-align:left;background:#fff;border-radius:18px;box-shadow:var(--fs-sh2,0 0 10px rgba(17,41,146,.05));padding:11px 14px 12px;margin-bottom:8px}@media(hover:hover){.r:hover{box-shadow:var(--fs-sh,0 3px 10px rgba(17,41,146,.08));background:#fbfdff}}
.r .a{display:flex;gap:10px;align-items:baseline}.r .a b{flex:1;min-width:0;font-size:15px;line-height:20px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.r .a span{font-size:12.5px;color:var(--fs-mut,#6b6b6b);white-space:nowrap}.r p{margin:2px 0 6px;font-size:13.5px;line-height:19px;color:#4b4b4b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.g{display:inline-block;font-size:11.5px;line-height:17px;font-weight:650;border-radius:8px;padding:1px 8px;background:var(--fs-soft,#eaf1fd);color:var(--fs-blue,#1852aa);margin-right:7px}.r small{font-size:12.5px;color:var(--fs-mut,#6b6b6b)}.g.rd{background:#e3f3e6;color:var(--fs-gain,#1f7a30);font-weight:700}.r.no{cursor:default;box-shadow:none;background:#fbfbfb}
.e{background:#fff;border-radius:18px;box-shadow:var(--fs-sh2,0 0 10px rgba(17,41,146,.05));padding:16px;text-align:center;color:var(--fs-mut,#6b6b6b);display:grid;gap:10px;justify-items:center}.e.er{background:var(--fs-errbg,#fdecec);color:var(--fs-err,#c8161f);font-weight:600}
.sp{width:22px;height:22px;border-radius:50%;border:3px solid #d5e4f8;border-top-color:#1852aa;animation:sp .9s linear infinite}@keyframes sp{to{transform:rotate(1turn)}}@media(prefers-reduced-motion:reduce){.sp{animation-duration:3s}}
.c{display:grid;grid-template:auto auto minmax(clamp(150px,22vh,230px),1fr) auto auto/minmax(0,1fr);min-height:max(400px,min(700px,calc(100vh - 20px)));min-height:max(400px,min(700px,calc(100dvh - 20px)))}.c>*{min-width:0}.c>.m{contain:size}
.k{background:var(--fs-info,#dfeafc);border-radius:16px;padding:0 14px;margin-bottom:8px}.k .t{display:flex;align-items:center;gap:9px;width:100%;min-height:40px;text-align:left}.k .t b{font-weight:800;font-size:14.5px;white-space:nowrap}.k .t span.st{flex:1;min-width:0;font-weight:600;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.k .t .ic{color:var(--fs-blue,#1852aa);transition:transform .15s}.k .t[aria-expanded=true] .ic{transform:rotate(180deg)}.k .o{padding:0 0 12px;display:grid;gap:7px;font-size:13px;line-height:18px;max-height:34vh;overflow:auto}.k .o p{margin:0;overflow-wrap:anywhere}.k .o .so{justify-self:start;background:#fff;height:34px}
.m,.ta,.vs,.o{scrollbar-width:thin;scrollbar-color:#c3d3ea transparent}.m{overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:7px;padding:2px 2px 8px}.m .d{align-self:center;font-size:12.5px;font-weight:650;color:var(--fs-mut,#6b6b6b);margin:9px 0 3px}.m>:first-child{margin-top:auto}
.b{align-self:center;width:86%;background:#fff;border-radius:16px;box-shadow:var(--fs-sh2,0 0 10px rgba(17,41,146,.05));padding:8px 12px 7px;font-size:14px;line-height:1.4;overflow-wrap:anywhere;white-space:pre-wrap}.b.my{align-self:flex-end;width:auto;max-width:86%;background:var(--fs-info,#dfeafc);border-radius:16px 16px 5px 16px}.b.kl{align-self:flex-start;width:auto;max-width:86%;border-radius:16px 16px 16px 5px}
.b .i{display:flex;gap:8px;font-size:11.5px;line-height:15px;color:var(--fs-mut,#6b6b6b);margin-top:3px;white-space:normal}.b .i b{color:var(--fs-blue,#1852aa);font-weight:700}.b.kl .i b{color:var(--fs-gain,#1f7a30)}.b .n{color:var(--fs-mut,#6b6b6b);font-size:13px}.b a{color:var(--fs-blue,#1852aa)}.b .pv{font-size:12px;line-height:16px;color:var(--fs-mut,#6b6b6b)}
.b .q{display:block;border-left:3px solid #9fc0ec;padding:0 0 0 8px;margin:1px 0 5px;font-size:12.5px;line-height:17px;color:#4b4b4b;white-space:normal}.b .q span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.b .q b{display:block;font-size:11.5px;color:var(--fs-blue,#1852aa);font-weight:700}
.z{align-self:center;font-size:12.5px;color:var(--fs-mut,#6b6b6b);background:#eef1f6;border-radius:100px;padding:3px 12px}
.al{align-self:stretch;flex:none;display:flex;align-items:center;gap:10px;margin:10px 0 4px;font-size:12px;line-height:16px;font-weight:700;color:var(--fs-gain,#1f7a30);white-space:nowrap}.al:before,.al:after{content:'';flex:1;min-width:14px;height:5px;border-radius:5px;background:var(--fs-gain,#1f7a30)}
.y:empty{padding:0 0 6px}.y{font-size:11.5px;line-height:15px;color:var(--fs-mut,#6b6b6b);text-align:center;padding:5px 8px 6px}
.p{background:#fff;border-radius:22px;box-shadow:var(--fs-sh,0 3px 10px rgba(17,41,146,.08));padding:7px 7px 7px 15px}.p .ln{display:flex;gap:9px;align-items:flex-end}.p .ta{flex:1;min-width:0;display:grid;max-height:38vh;overflow:auto}.p .ta>*{grid-area:1/1;font:500 16px/22px Manrope,system-ui,-apple-system,sans-serif;padding:7px 0;white-space:pre-wrap;overflow-wrap:anywhere;letter-spacing:0}.p textarea{border:0;outline:0;background:none;resize:none;overflow:hidden;width:100%;height:100%;min-height:36px;border-radius:0}.p .gh{visibility:hidden;min-height:36px;color:#8b8f96}.p .gh.on{visibility:visible;pointer-events:none}.p .sd{flex:none;width:36px;height:36px;border-radius:50%;background:var(--fs-go,linear-gradient(100deg,#1852aa,#2670d6));color:#fff;display:grid;place-items:center}
.p .hn{display:flex;flex-wrap:wrap;gap:2px 14px;align-items:center;font-size:12.5px;color:var(--fs-mut,#6b6b6b);padding:0 0 3px}.p .wy{font-size:12px;line-height:16px;color:var(--fs-mut,#6b6b6b);padding:4px 8px 4px 0;-webkit-user-select:none;user-select:none;overflow-wrap:anywhere}.p .wy b{font-weight:700}.p .wy span{display:block}.pz{display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:18px;padding:4px 8px 4px 0;overflow-wrap:anywhere}.pz .ic{color:var(--fs-blue,#1852aa);padding-top:.5px}.pz b{font-weight:700}.pz .wn{display:inline}.pz .nx{display:block}.p0>.pz{padding:2px 8px 8px 12px}.sp.mn{width:14px;height:14px;border-width:2px;margin-right:-7px}.vs{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;max-height:38vh;overflow:auto;padding:2px 2px 9px}.v{background:#fff;border-radius:16px;box-shadow:var(--fs-sh2,0 0 10px rgba(17,41,146,.05));padding:9px 13px;text-align:left;display:flex;flex-direction:column;gap:5px}.v .wy{font-size:12px;line-height:16px;color:var(--fs-mut,#6b6b6b)}.v .vt{font-size:13.5px;line-height:19px;white-space:pre-wrap;flex:1}.nt{background:var(--fs-warnbg,#fff3d6);color:var(--fs-warn,#4a3300);font-weight:600;font-size:13px;border-radius:14px;padding:8px 13px;margin-bottom:7px}
.os{background:var(--fs-soft,#eaf1fd);border-radius:18px;padding:11px 14px 12px;margin-bottom:8px;display:grid;gap:7px;-webkit-user-select:none;user-select:none;overflow-wrap:anywhere}.os .tg{justify-self:start;font-size:12px;line-height:18px;font-weight:800;border-radius:9px;padding:1px 9px;background:var(--fs-gainbg,#dff3e3);color:var(--fs-gain,#1f7a30)}.os.nb .tg{background:var(--fs-warnbg,#fff3d6);color:var(--fs-warn,#4a3300)}.os .nm{font-size:16px;line-height:21px;font-weight:750;margin-top:-1px}.os .kn{font-size:13px;line-height:18px;margin-top:-4px}.os .kn b{font-weight:700;color:var(--fs-blue,#1852aa)}.os .rw{display:grid;grid-template-columns:62px minmax(0,1fr);gap:0 8px;font-size:13.5px;line-height:19px}.os .rw>b{font-weight:700;color:var(--fs-blue,#1852aa)}.os .rw .cl{font-weight:700}.os .rw .fk{display:block;color:var(--fs-mut,#6b6b6b);font-size:12.5px;line-height:17px;margin-top:1px}.v .os{background:none;padding:0;margin:0;border-radius:0}
@container(max-width:330px){.f{gap:5px}.f button{padding:0 9px;font-size:12.5px}}
@container(min-width:700px){.c{grid-template:auto minmax(clamp(150px,22vh,230px),1fr) auto auto/minmax(0,1fr) 232px;column-gap:14px}.c .h{grid-column:1/3}.c .k{grid-column:2;grid-row:2/5;align-self:start;margin:2px 0 0;padding:4px 14px}.c .k .t{pointer-events:none;flex-wrap:wrap;gap:0 9px;padding:8px 0}.c .k .t .ic{display:none}.c .k .t span.st{flex-basis:100%;white-space:normal}.c .k .o{display:grid!important;max-height:none}.c .m{grid-column:1;grid-row:2}.c .y{grid-column:1}.c .p0{grid-column:1}}`;
let host,sh,box,api,sec,seq=0,list=null,filt='all',q='',shown=20,cur=null,drafts={};
const DK='fr-perep-tekst';try{drafts=JSON.parse(sessionStorage.getItem(DK)||'{}')||{}}catch{}
const keep=(k,v)=>{if(v)drafts[k]=v;else delete drafts[k];try{sessionStorage.setItem(DK,JSON.stringify(drafts))}catch{}};
async function ask(p,ms=90000){
 if(typeof anFetch!=='function'||typeof anSession!=='function'||!anSession())return {ok:false,message:'Вход закончился. Обнови страницу и войди ещё раз.'};
 let r=null;try{r=await anFetch('/rectr?'+p+'&of='+window.frIsoOffice,ms,new AbortController().signal,{headers:{'X-Code':anActor.c}})}catch{}
 return r&&typeof r==='object'?r:{ok:false,message:'Нет связи с сервером.'}}
const show=(...n)=>box.replaceChildren(...n);
const wait=(t,late)=>{const e=el('div','e'),p=el('span',null,t);e.setAttribute('role','status');e.append(el('span','sp'),p);if(late)setTimeout(()=>{if(e.isConnected)p.textContent=late},4000);return e};
const oops=(t,again)=>{const e=el('div','e er');e.setAttribute('role','alert');e.append(el('span',null,t));if(again){const b=el('button','so','Повторить');b.onclick=again;e.append(b)}return e};
function head(t,sub,back,...more){const h=el('div','h'),b=el('button','bk'),x=el('div','tt');b.append(ic(BACK));b.setAttribute('aria-label','Назад');b.onclick=back;x.append(el('b',null,t));if(sub)x.append(el('small',null,sub));h.append(b,x,...more);return h}
const shut=()=>{seq++;cur=null;sec.querySelector('.ofSecHead')?.click()};
function neu(){const b=el('button','go','+ Новая');b.onclick=()=>fresh();return b}
/* ---- список ---- */
/* first: раздел открыли заново. Есть чат с готовым ответом, открываем сразу его, весь список в одном нажатии */
async function openList(force,first){
 const id=++seq;cur={v:'list'};let had=!!list&&!force;
 if(!list||force||first&&Date.now()-list.at>60000){had=false;show(head('Переписка','',shut,neu()),wait('Загружаю переписку…','Сверяю клиентов с 1С. Первый раз бывает до полминуты…'));
  const r=await ask('pr=list');if(id!==seq)return;
  if(!r.ok||!Array.isArray(r.chats)){show(head('Переписка','',shut,neu()),oops(r.message||'Переписка не загрузилась.',()=>openList(true)));return}
  if(r.of!==window.frIsoOffice){show(head('Переписка','',shut),oops('Сервер прислал чаты другого офиса, не показываю их.'));return}
  list=r;list.at=Date.now()}
 if(first){const c=list.chats.find(c=>c.rd);if(c){openChat({id:c.id,name:c.name,num:c.num},false,true);return}}
 const s=el('div','s'),i=el('input'),f=el('div','f'),o=el('div');i.type='search';i.placeholder='Фамилия или номер КП';i.setAttribute('aria-label',i.placeholder);i.value=q;i.autocomplete='off';s.append(i);
 const cnt=k=>k==='all'?list.chats.length:list.chats.filter(c=>c.src===k).length;
 for(const [k,t] of [['all','Все'],['max','MAX'],['wa','WhatsApp'],['tg','Telegram']]){const b=el('button',null,t);b.setAttribute('aria-pressed',filt===k);b.onclick=()=>{filt=k;shown=20;for(const x of f.children)x.setAttribute('aria-pressed',x===b);draw()};f.append(b)}
 i.oninput=()=>{q=i.value;shown=20;draw()};
 function draw(){
  o.replaceChildren();if(!cnt(filt)){const e=el('div','e');e.append(el('span',null,filt==='all'?'В этом офисе переписки пока нет.':SRC[filt]+': пока нет. Здесь появятся чаты, когда подключим.'));o.append(e);return}
  const w=low(q).replace(/№/g,' ').split(/\s+/).filter(Boolean),L=list.chats.filter(c=>(filt==='all'||c.src===filt)&&w.every(x=>low(c.name+' '+c.max+' '+c.n.join(' ')).includes(x)));
  if(!L.length){const e=el('div','e'),b=el('button','so','Начать новую переписку');e.append(el('span',null,'«'+q.trim()+'»: такой переписки нет.'),b);b.onclick=()=>fresh(q.trim());o.append(e);return}
  for(const c of L.slice(0,shown)){const b=el('button','r'),a=el('div','a'),t=el('div');a.append(el('b',null,c.name),el('span',null,dshort(c.d)));if(c.rd)t.append(el('span','g rd','Ответ готов'));t.append(el('span','g',SRC[c.src]||c.src),el('small',null,'КП № '+c.num+(low(c.max)&&!low(c.name).includes(low(c.max))?' · '+c.max:'')));b.append(a,el('p',null,c.last||'…'),t);b.onclick=()=>openChat({id:c.id,name:c.name,num:c.num});o.append(b)}
  if(L.length>shown){const b=el('button','so','Показать ещё');b.style.cssText='display:block;margin:4px auto 0';b.onclick=()=>{shown+=30;draw()};o.append(b)}
  o.append(el('div','y','Показано '+Math.min(shown,L.length)+' из '+L.length+'. Сохранено по '+day(list.snap)+'.'))}
 show(head('Переписка','',shut,neu()),s,f,o);draw();
 /* метки «Ответ готов» прибавляются, пока сервер считает: список тихо обновляем */
 for(let i=had?0:1;i<30;i++){if(i)await new Promise(z=>setTimeout(z,20000));if(id!==seq)return;if(D.hidden)continue;const r=await ask('pr=list');if(id!==seq)return;if(r.ok&&r.of===window.frIsoOffice&&Array.isArray(r.chats)){const k=x=>x.chats.map(c=>c.id+(c.rd||'')+c.last).join(),n=k(r)!==k(list);list=r;list.at=Date.now();if(n)draw()}}}
/* ---- новая ---- */
function fresh(t){
 const id=++seq;cur={v:'new'};const s=el('form','s'),i=el('input'),b=el('button','go','Найти'),o=el('div');let ac=null;b.type='submit';i.type='search';i.placeholder='Фамилия, телефон или номер КП';i.setAttribute('aria-label',i.placeholder);i.autocomplete='off';i.enterKeyHint='search';i.value=t||'';s.append(i,b);
 const tip=x=>{const e=el('div','e');e.append(el('span',null,x));return e};
 s.onsubmit=async e=>{e.preventDefault();const v=i.value.trim().replace(/^№\s*/,'');if(v.length<2){i.focus();return}ac?.abort();const me=ac=new AbortController();if(TOUCH())i.blur();o.replaceChildren(wait('Ищу в 1С…','1С отвечает медленно, ещё ищу…'));let L;
  try{const S=window.frOldSearch;L=/^\d{3,5}$/.test(v)?[await S.byNumber(v)].filter(Boolean):await S.find(v,me.signal)}catch(x){if(me.signal.aborted||id!==seq)return;o.replaceChildren(oops(x?.limit?x.message:'1С не ответила.',()=>s.requestSubmit()));return}
  if(id!==seq||me!==ac)return;o.replaceChildren();if(!L.length){o.append(tip('В 1С не нашлось. Проверь фамилию или номер.'));return}
  for(const h of L.sort((a,b)=>(b.office===window.frIsoOffice)-(a.office===window.frIsoOffice))){const my=h.office===window.frIsoOffice,r=el(my?'button':'div','r'+(my?'':' no')),a=el('div','a');a.append(el('b',null,h.client||'Без имени'),el('span',null,(h.date||'').split('-').reverse().join('.')));r.append(a,el('small',null,'КП № '+h.num+(my?(h.mgr?' · '+h.mgr:''):' · другой офис: '+h.offName)));if(my)r.onclick=()=>openChat({num:h.num,name:h.client},true);o.append(r)}};
 show(head('Новая переписка','Выбери клиента из 1С',()=>openList()),s,o);o.append(tip('Найди клиента, и откроется поле для сообщения.'));
 if(t)s.requestSubmit();else i.focus({preventScroll:true})}
/* ---- чат ---- */
function rich(x){const f=D.createDocumentFragment();let host='';x.split('\n').forEach((l,i)=>{if(i)f.append('\n');if(host&&low(l).startsWith(host)){f.append(el('span','pv',l));host='';return}host='';let p=0;for(const m of l.matchAll(/https?:\/\/[^\s<>"]+/g)){const a=el('a',null,m[0]);a.href=m[0];a.target='_blank';a.rel='noopener noreferrer';f.append(l.slice(p,m.index),a);p=m.index+m[0].length;if(l.trim()===m[0])try{host=low(new URL(m[0]).hostname)}catch{}}f.append(l.slice(p))});return f}
const WHO={my:'Мы',kl:'Клиент'};
function bubble(m){
 if(m.call)return el('div','z',m.call+' · '+m.t);
 const b=el('div','b'+(m.w?' '+m.w:''));
 if(m.q){const k=el('span','q');if(m.q.w)k.append(el('b',null,WHO[m.q.w]));k.append(el('span',null,m.q.x));b.append(k)}
 if(m.f){b.append(el('span','n',m.f));if(m.x)b.append('\n')}
 if(m.x)b.append(rich(m.x));
 const i=el('div','i');if(m.w)i.append(el('b',null,WHO[m.w]));i.append(el('span',null,m.t+(m.fw?' · переслано':'')+(m.ed?' · изменено':'')));b.append(i);return b}
function feed(M){const f=D.createDocumentFragment();let d='';for(const m of M){if(m.d!==d){d=m.d;const x=el('div','d',day(d));x.dataset.d=d;f.append(x)}f.append(bubble(m))}return f}
function cardBox(r){
 const c=r.card,k=el('div','k');if(!c){k.hidden=true;return k}const t=el('button','t'),o=el('div','o'),set=v=>{o.hidden=!v;t.setAttribute('aria-expanded',v)};
 t.append(el('b',null,rub(c.sum)||'Сумма не указана'),el('span','st',c.st||''),ic(DOWN,18));t.onclick=()=>set(o.hidden);
 o.append(el('p','mut','КП № '+c.num+' от '+c.day.split('-').reverse().join('.')+(c.mgr?'. Менеджер: '+c.mgr:'')));
 for(const x of r.sug?.imp||[]){const p=el('p');p.append(el('b',null,x.who+', '+x.day.slice(8)+'.'+x.day.slice(5,7)+': '),x.txt);o.append(p)}
 const b=el('button','so','Открыть КП');b.onclick=()=>{const f=D.getElementById('officeNumber');if(!f?.form)return;f.value=c.num;f.form.requestSubmit();f.scrollIntoView({block:'center',behavior:'smooth'})};o.append(b);k.append(t,o);set(false);return k}
function field(key,sug){
 const P=el('div','p0'),n=el('div','nt','Отправка из кабинета ещё не подключена. Текст остался в поле.'),p=el('div','p'),l=el('div','ln'),a=el('div','ta'),g=el('div','gh'),t=el('textarea'),s=el('button','sd'),h=el('div','hn'),y=el('div','wy'),vs=el('div','vs'),pz=el('div','pz'),ob=el('div');let V=[],S='',W=false;
 /* «Почему» видит только менеджер: строка живёт вне поля, в текст клиенту и в копирование не попадает */
 const why=x=>x.why?[el('b',null,'Почему: '),x.why.replace(/[.\s]*$/,'. '),el('b',null,[x.by,x.day&&day(x.day).toLowerCase()].filter(Boolean).join(', '))]:[];
 /* обоснование над текстом: приём, книга с автором, цель и почему он выбран именно этому клиенту. Видит только менеджер. Прежний сервер его не присылает: тогда как раньше, «Почему» под текстом */
 const osn=x=>{const o=el('div','os'+(x.own?' nb':'')),rw=(k,...n)=>{const r=el('div','rw'),z=el('div');z.append(...n);r.append(el('b',null,k),z);o.append(r)};
  o.append(el('span','tg',x.own?'Без книги':'Приём из книги'),el('div','nm',x.pr));if(x.kn){const k=el('div','kn');k.append(el('b',null,x.kn),x.why?'. '+x.why:'');o.append(k)}
  if(x.cel)rw('Цель',el('span','cl',x.cel));if(x.lic||x.fk)rw('Почему',...(x.lic?[el('span',null,x.lic)]:[]),...(x.fk?[el('span','fk',(x.fq?'«'+x.fq+'» · ':'')+x.fk)]:[]));return o};
 /* срок из 1С и когда уместно отправить, под ними готовый ответ; ответа нет, сказано почему. Строка остаётся и когда человек пишет сам */
 const fill=g=>{V=(g?.v||[]).filter(x=>x?.txt).slice(0,2);S=V.length===1?V[0].txt:'';W=!!g?.wait;y.replaceChildren(...(S&&!V[0].pr?why(V[0]):[]));ob.replaceChildren(...(S&&V[0].pr?[osn(V[0])]:[]));vs.replaceChildren();pz.replaceChildren();
  if(V.length>1)for(const x of V){const b=el('button','v'),w=x.pr?osn(x):el('span','wy');if(!x.pr)w.append(...why(x));b.append(w,el('span','vt',x.txt),el('span','lk','Взять этот ответ'));b.onclick=()=>put(x.txt);vs.append(b)}
  const z=g?.pause,q=V.length?g.when:W?'':g?.note;pz.hidden=!z?.txt&&!q;if(!pz.hidden){const t=el('span');if(z?.txt)t.append(el('b',null,z.txt),z.src?el('span','mut',' · '+z.src):'');if(q)t.append(el('span','wn'+(z?.txt?' nx':''),q));pz.append(ic(z?.txt||V.length?CLOCK:INFO,17),t)}
  if(V.length>1)P.insertBefore(pz,vs);else if(S&&V[0].pr)P.insertBefore(pz,ob);else p.prepend(pz)};
 n.hidden=true;n.setAttribute('role','status');t.rows=1;t.setAttribute('aria-label','Сообщение клиенту');s.append(ic(UP));s.setAttribute('aria-label','Отправить');a.append(g,t);l.append(a,s);p.append(h,l,y);P.append(n,vs,ob,p);fill(sug);let own=false;
 const put=v=>{t.value=v;t.oninput();t.focus({preventScroll:true});t.setSelectionRange(v.length,v.length)},take=()=>put(S);
 t.oninput=()=>{const v=t.value,gray=!v&&S&&!own;n.hidden=n.hidden||v!==t.was;keep(key,v);g.textContent=(v||(gray?S:'Написать в MAX'))+(v.endsWith('\n')?' ':'');g.classList.toggle('on',!v);h.replaceChildren();
  if(gray){h.append(el('span',null,TOUCH()?'Нажми, чтобы взять':'Пробел: взять этот ответ'));if(TOUCH()){const b=el('button','lk','Написать своё');b.onclick=()=>{own=true;t.oninput();t.focus({preventScroll:true})};h.append(b)}}
  else if(W&&!v)h.append(el('span','sp mn'),el('span',null,'Подбираю ответ…'));
  else if(v&&V.some(x=>x.txt===v)){h.append(el('span',null,'Можно править'));const b=el('button','lk','Стереть');b.onclick=()=>{own=TOUCH();put('')};h.append(b)}
  h.hidden=!h.childNodes.length;y.hidden=!y.childNodes.length||!(gray||v&&v===S);ob.hidden=!ob.childNodes.length||!(gray||v&&v===S);vs.hidden=!!v||!vs.childNodes.length};
 const free=()=>S&&!own&&!t.value;
 t.addEventListener('beforeinput',e=>{if(free()&&e.data===' '){e.preventDefault();take()}});
 a.onclick=()=>{if(free())take();else t.focus({preventScroll:true})};
 s.onclick=()=>{if(!t.value.trim()){t.focus({preventScroll:true});return}t.was=t.value;n.hidden=false};
 t.value=drafts[key]||'';t.oninput();P.set=g=>{fill(g);t.oninput()};P.go=()=>{if(!TOUCH())t.focus({preventScroll:true})};return P}
async function openChat(c,isNew,first){
 const id=++seq,back=()=>openList(),all=()=>{if(!first)return [];const b=el('button','so','Все клиенты');b.onclick=back;return [b]},w=el('div','c'),nm=c.name||'КП № '+c.num;cur={v:'chat',num:String(c.num)};
 show(head(nm,'КП № '+c.num,back),wait('Открываю переписку…','1С проверяет офис клиента, ещё немного…'));top();
 const r=await ask('pr=chat&'+(c.id?'id='+c.id:'n='+c.num));if(id!==seq)return;
 if(!r.ok){show(head(nm,'КП № '+c.num,back),oops(r.message||'Переписка не открылась.',()=>openChat(c,isNew)));return}
 if(r.many?.length){q=String(c.num);filt='all';openList();return} /* у номера несколько чатов: выбирает человек */
 const M=r.msgs||[],m=el('div','m'),y=el('div','y'),fl=field(r.id||'n'+c.num,r.sug);m.tabIndex=0;m.setAttribute('role','log');m.setAttribute('aria-label','Сообщения');
 if(r.none){const e=el('div','e');e.append(el('span',null,'Сохранённой переписки с этим клиентом нет.'+(isNew?' Напиши первое сообщение.':'')));m.append(e);y.textContent=list?'Архив сохранён по '+day(list.snap)+'.':''}
 /* граница: выше то, что загрузили из архива, новые сообщения лягут ниже неё */
 else{const l=el('div','al','Выше загружен архив'+(r.snap?' по '+(+r.snap.slice(8,10))+' '+MON[r.snap.slice(5,7)-1]:''));l.setAttribute('role','separator');m.append(feed(M),l)}
 let from=r.from||0,load=false;
 /* лента стояла внизу: остаётся внизу и когда меняется высота (варианты ответа, клавиатура телефона) */
 let dn=true;if(window.ResizeObserver)new ResizeObserver(()=>{if(dn)m.scrollTop=m.scrollHeight}).observe(m);
 m.onscroll=async()=>{dn=m.scrollHeight-m.scrollTop-m.clientHeight<30;if(!from||load||m.scrollTop>300)return;load=true;const x=await ask('pr=chat&id='+r.id+'&to='+from);if(id!==seq)return;if(x.ok&&x.msgs?.length){const f0=m.firstElementChild,h0=m.scrollHeight,s0=m.scrollTop;if(f0?.dataset.d===x.msgs.at(-1).d)f0.remove();m.prepend(feed(x.msgs));m.scrollTop=s0+m.scrollHeight-h0;from=x.from}load=false};
 w.append(head(r.card?.name||nm,'КП № '+(r.card?.num||c.num)+(r.none?'':' · '+(SRC[r.src]||'')),back,...all()),cardBox(r),m,y,fl);show(w);m.scrollTop=m.scrollHeight;top();fl.go();
 if(r.sug?.wait)(async()=>{for(let i=0;i<40;i++){await new Promise(z=>setTimeout(z,i<8?2500:5000));if(id!==seq)return;const x=await ask('pr=um&id='+r.id,20000);if(id!==seq)return;if(x.ok&&x.wait)continue;if(!x.ok&&i<39&&x.why!=='no')continue;const down=m.scrollHeight-m.scrollTop-m.clientHeight<60;fl.set({...r.sug,wait:0,...(x.ok?x.sug:{})});if(down)m.scrollTop=m.scrollHeight;return}fl.set({...r.sug,wait:0,note:'Ответ сейчас не посчитался. Открой переписку ещё раз минут через десять'})})();
 document.fonts?.ready.then(()=>{if(id===seq&&!load&&m.scrollHeight-m.scrollTop-m.clientHeight<200)m.scrollTop=m.scrollHeight})}
/* чат целиком в окне: на узком экране подвигаем страницу один раз, чтобы поле ответа было видно */
function top(){const a=host.getBoundingClientRect();if(a.bottom>innerHeight||a.top<0)scrollBy({top:a.top-10,behavior:'smooth'})}
/* ---- место в кабинете ---- */
function mount(refresh){
 const num=String(window.frQuote?.reviewContext?.()?.num||'').replace(/^0+/,'');
 if(host?.isConnected&&!sec.hidden){ /* кабинет зовёт нас и сам, при каждом обновлении КП: начатое не сбрасываем */
  if(num&&num!==mount.num&&cur?.num!==num)openChat({num});mount.num=num;return}
 api('chats',refresh);sec=D.querySelector('.ofSec');if(!sec)return;
 if(!host){host=el('div');host.id='frPerep';sh=host.attachShadow({mode:'open'});const st=el('style',null,CSS);box=el('div','w');sh.append(st,box);for(const t of ['keydown','keyup','keypress'])host.addEventListener(t,e=>e.stopPropagation())}
 const h=sec.querySelector('.ofSecHead');sec.replaceChildren(...(h?[h]:[]),host);if(h)h.style.setProperty('display','none','important');
 mount.num=num;if(num)openChat({num});else openList(false,true)}
function ready(){
 if(!(window.frIsoOffice>0)||window.frOv||typeof window.frOfficeSection!=='function')return false;const b=D.querySelector('#frManagerLaunch>button[data-tab=chats]');if(!b)return false;
 api=window.frOfficeSection;window.frOfficeSection=(k,refresh)=>k==='chats'?mount(refresh):api(k,refresh);
 for(const n of b.childNodes)if(n.nodeType===3)n.data='Переписка';const s=b.querySelector('.ofSub');if(s)s.textContent='с клиентами';
 const o=D.querySelector('.frOrderDialog ol');if(o)new MutationObserver(()=>{const x=o.querySelector('button[data-id=chats]')?.parentNode.firstChild;if(x&&x.textContent!=='Переписка')x.textContent='Переписка'}).observe(o,{childList:true});return true}
let n=0;const tm=setInterval(()=>{if(ready()||++n>600)clearInterval(tm)},100);
})();
