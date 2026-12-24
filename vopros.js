/* «Есть вопросы?» внутри корзины (Артём 24.12: «именно внутри… под корзиной или над корзиной», не плашкой справа). Отвечает ИИ через наш сервер, ключа здесь нет.
   Сервер не ответил или чат выключен: блока нет. Кнопка Max появляется, только когда сервер дал рабочий адрес. Убрать совсем: выключить на странице «Доступы магазина». */
(()=>{
const box=document.getElementById('cask'),dlg=document.getElementById('cdlg'),of=document.getElementById('of');
if(!box||!dlg||!of||!window.__FRF)return;
const SK='franmer-vopros',TEL='+7 (495) 565-32-70',HI=['Расскажите о товаре','Какая страна?','Как доставите?'];
let S={s:'',m:[]},ST=null,busy=false,asked=0,X='';
try{const j=JSON.parse(sessionStorage.getItem(SK)||'null');if(j&&Array.isArray(j.m))S={s:String(j.s||''),m:j.m.slice(-40)}}catch(e){}
try{X=new URLSearchParams(location.search).get('vopros')||sessionStorage.getItem(SK+'-x')||'';if(X)sessionStorage.setItem(SK+'-x',X)}catch(e){}
const keep=()=>{try{sessionStorage.setItem(SK,JSON.stringify({s:S.s,m:S.m.slice(-40)}))}catch(e){}};
const cart=()=>{try{return Object.entries(JSON.parse(localStorage.getItem('franmer-cart')||'{}')).filter(e=>e[1]>0).slice(0,30)}catch(e){return[]}};
const net=(p,b,ms)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);return window.__FRF(p,b?{method:'POST',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b)}:{cache:'no-store',signal:c.signal}).then(r=>r.json()).finally(()=>clearTimeout(t))};
const css=document.createElement('style');css.textContent=`
.vo{background:#fff;border-radius:22px;padding:16px;box-shadow:0 0 14px rgba(17,41,146,.07);display:grid;gap:12px}
.vo h4{margin:0;font-size:18px;font-weight:800;line-height:1.25;color:var(--ink)}
.vo .vs{margin:2px 0 0;font-size:14px;font-weight:500;color:var(--muted);line-height:1.4}
.vo .vl{display:grid;gap:10px;max-height:46vh;overflow-y:auto;overscroll-behavior:contain;padding:2px}
.vo .vm{max-width:88%;border-radius:18px;padding:10px 14px;font-size:16px;font-weight:500;line-height:1.42;overflow-wrap:anywhere;white-space:pre-line}
.vo .vm.u{justify-self:end;background:#1852aa;color:#fff;border-bottom-right-radius:6px}
.vo .vm.a{justify-self:start;background:#eef4fd;color:var(--ink);border-bottom-left-radius:6px}
.vo .vm small{display:block;font-size:12px;font-weight:700;color:#4a6796;margin-bottom:2px}
.vo .vm a{color:#1252ad;font-weight:700;white-space:nowrap}
.vo .vh{display:flex;flex-wrap:wrap;gap:8px}
.vo .vh button{border:0;border-radius:100px;background:#eef4fd;color:#1852aa;font:inherit;font-size:14px;font-weight:650;min-height:40px;padding:8px 14px;cursor:pointer}
.vo form{display:grid;grid-template-columns:minmax(0,1fr) 52px;gap:8px;align-items:end;margin:0}
.vo textarea{display:block;width:100%;box-sizing:border-box;border:0;border-radius:16px;background:#fff;box-shadow:inset 0 0 0 1px #7fb0ee;padding:14px 16px;font:inherit;font-size:16px;font-weight:500;line-height:1.4;color:var(--ink);resize:none;min-height:52px;max-height:140px;transition:box-shadow .18s}
.vo textarea:focus{outline:0;box-shadow:inset 0 0 0 2px #2f78dd}
.vo .go{width:52px;height:52px;border:0;border-radius:50%;background:linear-gradient(100deg,#1852aa,#2670d6);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0}
.vo .go:disabled{opacity:.45;cursor:default}
.vo .vb{display:flex;flex-wrap:wrap;gap:8px}
.vo .vb a{flex:1 1 140px;display:grid;place-items:center;text-align:center;min-height:48px;padding:6px 14px;border-radius:100px;background:#fff;box-shadow:0 0 10px rgba(17,41,146,.1);color:var(--ink);font-size:15px;font-weight:700;text-decoration:none}
.vo .vn{margin:0;font-size:12px;font-weight:500;line-height:1.4;color:var(--muted)}.vo .vn a{color:inherit}
.vo :is(button,a):focus-visible{outline:2px solid #1852aa;outline-offset:2px}
.vo .dt i{display:inline-block;width:7px;height:7px;margin-right:4px;border-radius:50%;background:#7c9fd0;animation:vod 1.1s infinite}.vo .dt i:nth-child(2){animation-delay:.18s}.vo .dt i:nth-child(3){animation-delay:.36s}
@keyframes vod{0%,60%,100%{opacity:.3}30%{opacity:1}}@media(prefers-reduced-motion:reduce){.vo .dt i{animation:none}}`;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let list,hints,ta,go,mx;
function build(){document.head.append(css);const r=el('section','vo');r.setAttribute('aria-labelledby','voh');
 r.innerHTML='<div><h4 id="voh">Есть вопросы?</h4><p class="vs">Спросите ИИ-помощника, ответит сразу</p></div><div class="vl ym-hide-content" role="log" aria-live="polite" hidden></div><div class="vh"></div><form novalidate><textarea class="ym-disable-keys" rows="1" maxlength="500" aria-label="Ваш вопрос" placeholder="Напишите вопрос" enterkeyhint="send"></textarea><button class="go" aria-label="Отправить вопрос" disabled><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></form><div class="vb"></div><p class="vn">Отвечает искусственный интеллект, он может ошибиться. Телефон и данные карты сюда не пишите. <a href="politika-konfidencialnosti.html" target="_blank" rel="noopener">Политика</a></p>';
 list=r.querySelector('.vl');hints=r.querySelector('.vh');ta=r.querySelector('textarea');go=r.querySelector('.go');const vb=r.querySelector('.vb');
 mx=el('a','','Написать в Max');mx.target='_blank';mx.rel='noopener';mx.addEventListener('click',()=>{mx.href=ST.max+'?start='+(S.s||'korzina')});
 const tl=el('a','','Позвонить');tl.href='tel:+74955653270';vb.append(mx,tl);
 HI.forEach(t=>{const b=el('button','',t);b.type='button';b.onclick=()=>ask(t);hints.append(b)});
 ta.addEventListener('input',size);
 ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();ask(ta.value)}});
 r.querySelector('form').addEventListener('submit',e=>{e.preventDefault();ask(ta.value)});
 S.m.forEach(x=>line(x[0],x[1]));box.replaceChildren(r);size()}
function size(){ta.style.height='auto';ta.style.height=Math.min(140,ta.scrollHeight)+'px';go.disabled=busy||!ta.value.trim()}
function line(w,t){const e=el('div','vm '+w);if(w==='a')e.append(el('small','','ИИ-помощник'));
 t.replace(/\u00a0/g,' ').split(TEL).forEach((p,i)=>{if(i){const a=el('a','',TEL);a.href='tel:+74955653270';e.append(a)}e.append(w==='a'?p.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0').replace(/ ₽/g,'\u00a0₽'):p)});
 list.append(e);list.hidden=false;hints.hidden=true;return e}
function down(e){list.scrollTop=e.offsetTop-list.offsetTop-8}
function ask(t){t=t.trim().slice(0,500);if(!t||busy)return;busy=true;ta.value='';size();
 const u=line('u',t);S.m.push(['u',t]);keep();
 const w=el('div','vm a dt');w.setAttribute('aria-label','ИИ-помощник печатает');w.innerHTML='<small>ИИ-помощник</small><i></i><i></i><i></i>';list.append(w);down(u);
 const b={q:t,s:S.s,c:cart()};if(X)b.x=X;
 net('/stock?chat=say',b,60000).catch(()=>null).then(j=>{busy=false;w.remove();
  const a=j&&typeof j.a==='string'&&j.a?j.a:'Не получилось ответить: нет связи. Спросите ещё раз или позвоните: '+TEL+', будни с 10 до 18.';
  if(j&&j.s)S.s=String(j.s);line('a',a);if(j&&j.ok)S.m.push(['a',a]);else{S.m.pop();if(!j||j.why!=='long')ta.value=ta.value||t}
  keep();size();down(u)})}
function draw(){const on=dlg.open&&!of.hidden&&ST&&(ST.on||ST.max);if(!on){box.hidden=true;return}
 if(!box.firstChild)build();box.hidden=false;mx.hidden=!ST.max;mx.style.display=ST.max?'':'none';if(ST.max)mx.href=ST.max+'?start='+(S.s||'korzina');
 for(const e of [list,hints,ta.form,box.querySelector('.vs')])e.style.display=ST.on?'':'none'}
function look(){draw();if(!dlg.open||Date.now()-asked<60000)return;asked=Date.now();
 net('/stock?chat=ready'+(X?'&x='+encodeURIComponent(X):''),null,8000).then(j=>{ST=j&&typeof j.on==='boolean'?{on:j.on,max:/^https:\/\/max\.ru\/[A-Za-z0-9_]{3,64}$/.test(j.max||'')?j.max:''}:null;draw()}).catch(()=>{asked=0})}
new MutationObserver(look).observe(dlg,{attributes:true,attributeFilter:['open']});
new MutationObserver(draw).observe(of,{attributes:true,attributeFilter:['hidden']});
look();
})();
