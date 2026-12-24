/* «Есть вопросы?» внутри корзины (Артём 24.12: «именно внутри… под корзиной или над корзиной», не плашкой справа). Отвечает ИИ через наш сервер, ключа здесь нет.
   Сервер не ответил или чат выключен: блока нет. Кнопка Max появляется, только когда сервер дал рабочий адрес. Убрать совсем: выключить на странице «Доступы магазина».
   Артём 24.12, 10:01Z: «Ничего не должно теряться. Все должно быть видно»: отдельное окно с заметным фоном, белое поле первым («не огромным, просто заметным»), под ним переписка, свежий ответ сразу под полем. */
(()=>{
const box=document.getElementById('cask'),dlg=document.getElementById('cdlg'),of=document.getElementById('of');
if(!box||!dlg||!of||!window.__FRF)return;
const SK='franmer-vopros',TEL='+7 (495) 565-32-70',HI=['Есть в наличии?','Как доставите?','Расскажите о товаре'];
let S={s:'',m:[]},ST=null,busy=false,asked=0,X='';
try{const j=JSON.parse(sessionStorage.getItem(SK)||'null');if(j&&Array.isArray(j.m))S={s:String(j.s||''),m:j.m.slice(-40)}}catch(e){}
try{X=new URLSearchParams(location.search).get('vopros')||sessionStorage.getItem(SK+'-x')||'';if(X)sessionStorage.setItem(SK+'-x',X)}catch(e){}
const keep=()=>{try{sessionStorage.setItem(SK,JSON.stringify({s:S.s,m:S.m.slice(-40)}))}catch(e){}};
const cart=()=>{try{return Object.entries(JSON.parse(localStorage.getItem('franmer-cart')||'{}')).filter(e=>e[1]>0).slice(0,30)}catch(e){return[]}};
const net=(p,b,ms)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);return window.__FRF(p,b?{method:'POST',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b)}:{cache:'no-store',signal:c.signal}).then(r=>r.json()).finally(()=>clearTimeout(t))};
const css=document.createElement('style');css.textContent=`
.vo{background:#dfeafb;border-radius:18px;padding:14px 13px 12px;box-shadow:0 0 12px rgba(17,41,146,.07);display:grid;gap:10px}
.vo h4{margin:0;font-size:16px;font-weight:800;line-height:1.25;color:var(--ink)}
.vo .vs{margin:1px 0 0;font-size:13px;font-weight:500;color:#3f4f6b;line-height:1.4}
.vo .vl{display:grid;gap:14px}.vo .vt{display:grid;gap:8px}
.vo .vm{max-width:90%;box-sizing:border-box;border-radius:15px;padding:8px 12px;font-size:14px;font-weight:500;line-height:1.42;overflow-wrap:anywhere;white-space:pre-line}
.vo .vm.u{justify-self:end;background:#1852aa;color:#fff;border-bottom-right-radius:5px}
.vo .vm.a{justify-self:start;background:#fff;color:var(--ink);border-bottom-left-radius:5px}
.vo .vm small{display:block;font-size:11px;font-weight:700;color:#4a6796;margin-bottom:1px}
.vo .vm a{color:#1252ad;font-weight:700;white-space:nowrap}
.vo .vh{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.vo .vh span{flex:1 0 100%;font-size:12px;font-weight:500;color:#3f4f6b}
.vo .vh button{border:0;border-radius:100px;background:#fff;color:#1852aa;font:inherit;font-size:13px;font-weight:650;min-height:36px;padding:6px 12px;cursor:pointer}
.vo .vw{justify-self:start;border:0;background:none;color:#1852aa;font:inherit;font-size:13px;font-weight:700;min-height:40px;padding:0 2px;cursor:pointer}
.vo form{display:grid;gap:8px;margin:0}
.vo textarea{display:block;width:100%;box-sizing:border-box;border:0;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 1px #7fb0ee,0 0 10px rgba(17,41,146,.07);padding:12px 14px;font:inherit;font-size:16px;font-weight:500;line-height:1.35;color:var(--ink);resize:none;min-height:46px;max-height:130px;transition:box-shadow .18s}
.vo textarea::placeholder{color:#4d5f7d;opacity:1}.vo textarea:focus{outline:0;box-shadow:inset 0 0 0 2px #2f78dd}
.vo .vb{display:flex;flex-wrap:wrap;gap:8px}
.vo .vb :is(a,button){flex:1 1 118px;box-sizing:border-box;display:grid;place-items:center;text-align:center;min-height:42px;padding:5px 12px;border:0;border-radius:100px;background:#fff;color:var(--ink);font:inherit;font-size:14px;font-weight:700;text-decoration:none;cursor:pointer}
.vo .vb .go{flex:1 0 100%;background:linear-gradient(100deg,#1852aa,#2670d6);color:#fff}.vo .go:disabled{opacity:.5;cursor:default}
.vo .vb .two{flex:1 0 100%;grid-template-columns:30px 1fr;gap:1px 10px;justify-items:start;text-align:left;min-height:50px;padding:7px 15px 7px 11px;border-radius:16px}.vo .two svg{grid-row:1/3;width:30px;height:30px}.vo .two b{align-self:end;font-size:14px;font-weight:750;line-height:1.2}.vo .two small{align-self:start;font-size:12px;font-weight:500;line-height:1.3;color:#3f4f6b}
.vo .talk{display:grid;grid-template-columns:44px 1fr;gap:1px 13px;align-items:center;width:100%;box-sizing:border-box;min-height:70px;padding:12px 16px 12px 14px;border:0;border-radius:20px;background:linear-gradient(100deg,#1852aa,#2670d6);color:#fff;font:inherit;text-align:left;cursor:pointer;box-shadow:0 0 14px rgba(24,82,170,.22);-webkit-tap-highlight-color:transparent}.vo .talk[hidden]{display:none}
.vo .talk svg{grid-row:1/3;width:44px;height:44px}.vo .talk b{align-self:end;font-size:18px;font-weight:800;line-height:1.2}.vo .talk small{align-self:start;font-size:13px;font-weight:500;line-height:1.3;color:#e6effd}
@media(max-width:374px){.vo .talk{grid-template-columns:36px 1fr;gap:1px 9px;padding:12px 9px}.vo .talk svg{width:36px;height:36px}.vo .talk b{font-size:16px;letter-spacing:-.025em;white-space:nowrap}.vo .talk small{font-size:12px}}
.vo .vi{margin:0;font-size:13px;font-weight:600;color:#3f4f6b}.vo:not(.tk) .vi{display:none}.vo.tk .vb .go{background:#fff;color:#1852aa}
.vo .vn{margin:0;font-size:11px;font-weight:500;line-height:1.4;color:#4a5872}.vo .vn a{color:inherit}
.vo :is(button,a):focus-visible{outline:2px solid #1852aa;outline-offset:2px}
.vo .dt i{display:inline-block;width:7px;height:7px;margin-right:4px;border-radius:50%;background:#7c9fd0;animation:vod 1.1s infinite}.vo .dt i:nth-child(2){animation-delay:.18s}.vo .dt i:nth-child(3){animation-delay:.36s}
@keyframes vod{0%,60%,100%{opacity:.3}30%{opacity:1}}@media(prefers-reduced-motion:reduce){.vo .dt i{animation:none}}`;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
/* голос живёт в golos.js: есть его кнопка на странице, значит, голос работает */
const talk=()=>typeof window.__gsTalk==='function'?window.__gsTalk:(b=>b?()=>b.click():null)(document.querySelector('.gsb'));
let list,hints,more,ta,go,mx,vc,fail=null,all=false;
function build(){document.head.append(css);const r=el('section','vo');r.setAttribute('aria-labelledby','voh');
 r.innerHTML='<div><h4 id="voh">Есть вопросы?</h4><p class="vs">Напишите здесь, ИИ-помощник ответит сразу</p></div><form novalidate><p class="vi">Или напишите вопрос</p><textarea class="ym-disable-keys" rows="1" maxlength="500" aria-label="Ваш вопрос" placeholder="Напишите свой вопрос" enterkeyhint="send"></textarea><div class="vb"><button class="go">Задать вопрос</button></div></form><p class="vn vk" hidden>Разговор сохраним на 7 дней, <a href="politika-konfidencialnosti.html" target="_blank" rel="noopener">чтобы помощник отвечал лучше</a>.</p><div class="vh"><span>Например, можно спросить:</span></div><div class="vl ym-hide-content" role="log" aria-live="polite" hidden></div><button class="vw" type="button" hidden></button><p class="vn">Отвечает искусственный интеллект, он может ошибиться. Телефон и данные карты сюда не пишите. <a href="politika-konfidencialnosti.html" target="_blank" rel="noopener">Политика</a></p>';
 list=r.querySelector('.vl');hints=r.querySelector('.vh');more=r.querySelector('.vw');ta=r.querySelector('textarea');go=r.querySelector('.go');const vb=r.querySelector('.vb');
 mx=el('a','','Написать в Max');mx.target='_blank';mx.rel='noopener';mx.addEventListener('click',()=>{mx.href=ST.max+'?start='+(S.s||'korzina')});
 /* Артём 24.12, 12:52Z: «Позвонить» принял за разговор с ИИ. Поэтому на каждой кнопке написано, кто ответит */
 const two=(e,d,b,t)=>{e.className='two';e.innerHTML='<svg viewBox="0 0 30 30" fill="none" aria-hidden="true"><circle cx="15" cy="15" r="15" fill="#dfeafb"/>'+d+'</svg>';e.append(el('b','',b),el('small','',t));return e};
 /* Артём 24.12, 13:55Z: голос первым, «в синюю жирную кнопку», письмо «вторым номером» */
 vc=el('button','talk');vc.innerHTML='<svg viewBox="0 0 44 44" fill="none" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#fff"/><rect x="17.9" y="10" width="8.2" height="14.2" rx="4.1" fill="#1852aa"/><path d="M14 20.6a8 8 0 0 0 16 0M22 28.6v4.9" stroke="#1852aa" stroke-width="2.4" stroke-linecap="round"/></svg>';vc.append(el('b','','Поговорить голосом с ИИ'),el('small','','Прямо здесь, звонить никуда не нужно'));r.querySelector('form').before(vc);vc.type='button';vc.hidden=true;vc.onclick=()=>{const f=talk();if(f)f()};
 const tl=two(el('a'),'<path d="M11.3 8.2l1.9 3.4-1.4 1.6c.9 1.9 2.3 3.3 4.2 4.2l1.6-1.4 3.4 1.9c-.2 2-1.5 3.2-3.2 3-5-.7-8.9-4.6-9.6-9.6-.2-1.7 1.1-3 3.1-3.1z" fill="#1852aa"/>','Позвонить в магазин','Ответит живой сотрудник, будни с 10 до 18');tl.href='tel:+74955653270';vb.append(mx,tl);
 HI.forEach(t=>{const b=el('button','',t);b.type='button';b.onclick=()=>ask(t);hints.append(b)});
 more.onclick=()=>{all=!all;fold()};
 ta.addEventListener('input',size);
 ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();ask(ta.value)}});
 r.querySelector('form').addEventListener('submit',e=>{e.preventDefault();if(ta.value.trim())ask(ta.value);else ta.focus()});
 let t=null;S.m.forEach(x=>{if(x[0]==='u'||!t)t=turn();line(t,x[0],x[1])});box.replaceChildren(r);fold();size()}
function size(){ta.style.height='auto';ta.style.height=Math.max(46,Math.min(130,ta.scrollHeight))+'px';go.disabled=busy}
function turn(){const t=el('div','vt');list.prepend(t);list.hidden=false;return t}
function fold(){const n=list.children.length;[...list.children].forEach((t,i)=>{t.style.display=all||i<2?'':'none'});hints.style.display=n?'none':'';more.style.display='';more.hidden=n<3;more.textContent=all?'Свернуть прошлые вопросы':'Показать прошлые вопросы: '+(n-2)}
function fill(e,w,t){t.replace(/\u00a0/g,' ').split(TEL).forEach((p,i)=>{if(i){const a=el('a','',TEL);a.href='tel:+74955653270';e.append(a)}e.append(w==='a'?p.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0').replace(/ ₽/g,'\u00a0₽'):p)})}
function line(to,w,t){const e=el('div','vm '+w);if(w==='a')e.append(el('small','','ИИ-помощник'));fill(e,w,t);to.append(e);return e}
/* ответ появляется по мере написания: сервер отдаёт только проверенные фразы, в конце придёт весь ответ */
function live(w,r){const x=document.createElement('span'),dots=w.querySelector('.di');let was='';const go=()=>{if(!w.isConnected)return;net('/stock?chat=part&r='+r,null,6000).then(j=>{const a=j&&typeof j.a==='string'?j.a:'';if(!w.isConnected)return;if(a.length>was.length){was=a;x.textContent='';fill(x,'a',a+' ');dots.before(x)}setTimeout(go,600)}).catch(()=>setTimeout(go,2000))};setTimeout(go,1200)}
/* поле и свежий ответ вместе в верхней части корзины; на телефоне клавиатура убирается, чтобы не закрывала ответ */
function up(){if(matchMedia('(pointer:coarse)').matches)ta.blur();let d=box.parentElement;while(d&&!(/auto|scroll/.test(getComputedStyle(d).overflowY)&&d.scrollHeight>d.clientHeight))d=d.parentElement;if(!d)return;const h=dlg.querySelector('.dtop'),e=box.querySelector('.tk form')||box;d.scrollTop+=e.getBoundingClientRect().top-Math.max(d.getBoundingClientRect().top,h&&d.contains(h)&&/sticky|fixed/.test(getComputedStyle(h).position)?h.getBoundingClientRect().bottom:0)-10}
function ask(t){t=t.trim().slice(0,500);if(!t||busy)return;busy=true;ta.value='';if(fail){fail.remove();fail=null}
 const n=turn();line(n,'u',t);S.m.push(['u',t]);keep();
 const w=el('div','vm a dt');w.setAttribute('aria-label','ИИ-помощник печатает');w.innerHTML='<small>ИИ-помощник</small><span class="di"><i></i><i></i><i></i></span>';n.append(w);fold();size();up();
 const b={q:t,s:S.s,c:cart()};if(X)b.x=X;if(ST&&ST.part&&window.crypto&&crypto.getRandomValues){b.r=[...crypto.getRandomValues(new Uint8Array(16))].map(v=>v.toString(16).padStart(2,'0')).join('');live(w,b.r)}
 net('/stock?chat=say',b,60000).catch(()=>null).then(j=>{busy=false;w.remove();
  const a=j&&typeof j.a==='string'&&j.a?j.a:'Не получилось ответить: нет связи. Спросите ещё раз или позвоните: '+TEL+', будни с 10 до 18.';
  if(j&&j.s)S.s=String(j.s);line(n,'a',a);if(j&&j.ok)S.m.push(['a',a]);else{S.m.pop();fail=n;if(!j||j.why!=='long')ta.value=ta.value||t}
  keep();size()})}
function draw(){const on=dlg.open&&!of.hidden&&ST&&(ST.on||ST.max);if(!on){box.hidden=true;return}
 if(!box.firstChild)build();box.hidden=false;const tk=!!talk();vc.hidden=!tk;box.firstChild.classList.toggle('tk',tk);box.querySelector('.vs').textContent=tk?'Спросите голосом, ИИ-помощница ответит сразу':'Напишите здесь, ИИ-помощник ответит сразу';mx.hidden=!ST.max;mx.style.display=ST.max?'':'none';if(ST.max)mx.href=ST.max+'?start='+(S.s||'korzina');
 for(const e of [list,ta,go,box.querySelector('.vi')])e.style.display=ST.on?'':'none';box.querySelector('.vs').style.display=ST.on||tk?'':'none';if(ST.on)fold();else hints.style.display=more.style.display='none';
 box.querySelector('.vk').hidden=!(ST.on&&ST.keep)}
function look(){draw();if(!dlg.open)return;setTimeout(draw,3000);if(Date.now()-asked<60000)return;asked=Date.now();
 net('/stock?chat=ready'+(X?'&x='+encodeURIComponent(X):''),null,8000).then(j=>{ST=j&&typeof j.on==='boolean'?{on:j.on,part:j.part===true,keep:j.keep===true,max:/^https:\/\/max\.ru\/[A-Za-z0-9_]{3,64}$/.test(j.max||'')?j.max:''}:null;draw()}).catch(()=>{asked=0})}
new MutationObserver(look).observe(dlg,{attributes:true,attributeFilter:['open']});
new MutationObserver(draw).observe(of,{attributes:true,attributeFilter:['hidden']});
look();
})();
