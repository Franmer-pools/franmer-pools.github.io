/* Общая шапка магазина (24.12): корзина и меню справа на всех страницах, один код на всех, чтобы не расходились.
   Главная хранит своё меню в разметке, здесь оно не повторяется. На страницах товаров и документов самой корзины нет: кнопка ведёт на главную и открывает корзину там. */
(()=>{
const w=document.querySelector('.mast .wrap');if(!w)return;
const R=/\/tovar\//.test(location.pathname)?'../':'./',full=!!document.querySelector('script[src*="app.js"]'),P=location.pathname,TQ=/[?&]test=1(&|$)/.test(location.search)?'?test=1':'';   // пробу ?test=1 не теряем
/* товар открыли поверх корзины, обновили страницу и нажали «Назад»: браузер меняет только адрес, страницу загружаем сами */
if(!full)addEventListener('popstate',()=>{if(location.pathname!==P&&!document.querySelector('.gs-fr'))location.reload()});
if(!document.getElementById('cartb'))w.insertAdjacentHTML('beforeend','<button type="button" class="cartb" id="cartb" aria-label="Корзина"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h2l2.4 11h11L21 7H6.2"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg><b id="cartn" hidden></b></button>');
if(!document.querySelector('.store-menu')){
 w.insertAdjacentHTML('beforeend','<details class="store-menu smenu"><summary aria-label="Меню"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></summary><nav aria-label="Разделы магазина"><a href="'+R+'#cats">Каталог по разделам</a><a href="'+(document.getElementById('contacts')?'':R)+'#contacts">Контакты, оплата и доставка</a><a href="tel:+74955653270">+7 (495) 565-32-70</a><a href="'+R+'bu-oborudovanie-dlya-basseyna.html">Б/у оборудование</a></nav></details>');
 const m=w.lastElementChild;m.addEventListener('click',e=>{if(e.target.closest('a'))m.open=false});
 document.addEventListener('pointerdown',e=>{if(m.open&&!m.contains(e.target))m.open=false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;m.firstElementChild.focus()}})}
if(!full){   // где есть app.js, корзиной занимается он
const n=document.getElementById('cartn'),draw=()=>{let q=0;try{const M=JSON.parse(localStorage.getItem('franmer-m')||'[]');/* метры: строка — один товар */for(const [k,v] of Object.entries(JSON.parse(localStorage.getItem('franmer-cart')||'{}')||{}))if(v>0)q+=M.includes(k)?1:+v}catch(e){}n.hidden=!q;n.textContent=q||''};
draw();addEventListener('pageshow',draw);addEventListener('storage',draw);
document.getElementById('cartb').onclick=()=>{try{sessionStorage.setItem('fr-korzina','1')}catch(e){}location.href=R+TQ};
}
})();

/* «Поделиться» у товара (Артём 26.12): телефон открывает своё окно пересылки, на компьютере ссылка копируется. Кнопки: страница товара, карточка товара в корзине, запасное окно в каталоге */
(()=>{
const copy=async(t,b)=>{try{await navigator.clipboard.writeText(t);return true}catch(e){}
 const a=document.createElement('textarea');a.value=t;a.readOnly=true;a.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';b.after(a);a.select();a.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();b.focus({preventScroll:true});return ok};
const say=(b,t)=>{const s=b.querySelector('span');if(!b._t)b._t=s.textContent;s.setAttribute('role','status');s.textContent=t;clearTimeout(b._c);b._c=setTimeout(()=>{s.textContent=b._t},2500)};
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-share]');if(!b)return;const url=b.dataset.share;
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:b.dataset.name,url});return}catch(x){if(x&&x.name==='AbortError')return}}   // закрыл окно — ничего не делаем
 say(b,await copy(url,b)?'Скопировано':'Не скопировалось')});
/* артикул на странице товара: нажал — скопировал (Артём 26.12) */
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-copy]');if(b)say(b,await copy(b.dataset.copy,b)?'Скопировано':'Не скопировалось')});
})();

/* Сайт обновляется сам (Артём 24.12: «ни черта не вижу», потом раз в минуту). Пока страница открыта и видна, раз в минуту спрашиваем сервер, не вышла ли новая версия
   (не менялась — ответ в несколько сотен байт). Новее стили или скрипты: перезагружаем страницу и возвращаем человека на то же место; корзина хранится в телефоне.
   Во время разговора голосом, при открытой корзине, чате, меню, с текстом в поле и при отправке заказа ждём: перезагрузим, когда освободится. */
(()=>{
const KEY='franmer-upd',PL='fr-mesto',ss=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v);return true}catch(e){return null}};
/* вернуть место после своей перезагрузки */
{let m=null;try{m=JSON.parse(ss(PL)||'null')}catch(e){}ss(PL,null);
 if(m&&m.u===location.href&&Date.now()-m.t<6e4){let stop=0;for(const t of['touchstart','wheel','keydown','pointerdown'])addEventListener(t,()=>stop=1,{passive:true,once:true});
  const to=()=>{if(!stop&&Math.abs(scrollY-m.y)>4)scrollTo({top:m.y,behavior:'instant'})},go=()=>{if(m.k&&window.__frPut)try{window.__frPut(m.k)}catch(e){}[0,150,400,900,1700,2600].forEach(x=>setTimeout(to,x))};
  if(document.querySelector('script[src*="app.js"]'))addEventListener('franmer:ready',go,{once:true});else go()}}
if(window!==top)return;   // страница в рамке под идущим разговором: не трогаем
const V=/(?:src|href)="((?:\.\.\/)?[\w.-]+\.(?:js|css)\?v=[\w.]+)"/g,num=l=>+(/app\.js\?v=(\d+)/.exec(l.join(' '))||[0,0])[1],
 mine=[...document.querySelectorAll('script[src*="?v="],link[href*="?v="]')].map(e=>e.getAttribute('src')||e.getAttribute('href'));
let at=0,run=false,tag='',wait='',act=0;const born=Date.now();
for(const t of['pointerdown','touchmove','wheel','keydown','scroll'])addEventListener(t,()=>act=Date.now(),{passive:true,capture:true});
const P=location.pathname;   // свой адрес: у открытого поверх корзины товара в строке другой
const D0=new Set(document.querySelectorAll('details[open]'));   // раскрыты самой страницей (характеристики товара): не признак, что человек занят
const F='textarea,input:not([type=radio]):not([type=checkbox]):not([type=hidden])';
const busy=()=>!!(window.__frBusy&&window.__frBusy())||!!document.querySelector('dialog[open],.rbox,.gs-fr,.gsm')||[...document.querySelectorAll('details[open]')].some(e=>!D0.has(e))||!!(document.activeElement&&document.activeElement.matches(F+',select'))
 ||[...document.querySelectorAll(F)].some(e=>e.value!==e.defaultValue)||Date.now()-act<(Date.now()-born<1e4?1200:4000);
/* одну и ту же версию пробуем не больше двух раз за посещение: даже если кэш упорно отдаёт старую, по кругу не пойдём. Негде отметить — не перезагружаем */
const go=()=>{if(!wait||busy())return;let n={};try{n=JSON.parse(ss(KEY)||'{}')||{}}catch(e){}const h=n[wait]||[0,0];if(h[0]>=2){wait='';return}if(Date.now()-h[1]<5e4)return;
 n[wait]=[h[0]+1,Date.now()];const j=JSON.stringify(n);if(!ss(KEY,j)||ss(KEY)!==j){wait='';return}
 let k=null;try{k=window.__frKeep&&window.__frKeep()}catch(e){}ss(PL,JSON.stringify({u:location.href,y:Math.round(scrollY),t:Date.now(),k}));location.reload()};
const look=async()=>{if(run||document.hidden||Date.now()-at<15e3)return;run=true;at=Date.now();const c=new AbortController(),tm=setTimeout(()=>c.abort(),12e3);
 try{const r=await fetch(P,{cache:'no-cache',signal:c.signal});if(!r.ok)return;const g=r.headers.get('etag')||'';if(g&&g===tag){c.abort();return}
  const now=[...(await r.text()).matchAll(V)].map(m=>m[1]);tag=g;wait=!now.length||num(now)<num(mine)||now.every(x=>mine.includes(x))?'':now.join(' ');go()}catch(e){}finally{clearTimeout(tm);run=false}};
if(document.readyState==='complete')look();else addEventListener('load',look,{once:true});
document.addEventListener('visibilitychange',()=>{look();go()});addEventListener('pageshow',e=>{if(e.persisted)look()});
setInterval(look,6e4);setInterval(go,5e3);
})();

/* Склад на праздники (Артём 30.12.2026, 15:39: до 11 января не работает, 11-го открывается). Короткая строка рядом с часами на всех страницах и в окошке б/у (bu.js берёт window.__sklad).
   11.01 в 00:00 по Москве исчезает сама, и на открытой странице тоже. В корзине своя надпись, HOL в app.js. Про телефон в праздники не пишем: не знаем. */
(()=>{
const T0=Date.parse('2026-12-30T18:00:00+03:00'),T1=Date.parse('2027-01-11T00:00:00+03:00'),now=()=>window.__NOW||Date.now();
window.__sklad=()=>now()>=T1?'':now()<T0?'Сегодня склад работает до 18:00, потом откроется 11 января.':'Склад откроется 11 января.';
if(!window.__sklad())return;
const mk=()=>{const b=document.createElement('b');b.className='sklad-ny';b.style.cssText='font-weight:700;color:inherit';b.textContent=' '+window.__sklad();return b};
const H=/18:00, (?:сб и вс|суббота и воскресенье) выходные\.?/,W=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),L=[];
while(W.nextNode()){const n=W.currentNode;if(H.test(n.data)&&!n.parentNode.closest('script,style,dialog,#cart,.pk'))L.push(n)}
for(const n of L){
 if(/Контакт-центр/.test(n.data)){const a=n.parentNode.parentNode.querySelector('.mapa');if(a)a.after(mk());continue}   // это часы телефона: строка про склад стоит у его адреса
 const m=H.exec(n.data),r=n.splitText(m.index+m[0].length);r.before(mk())}
document.querySelectorAll('.doc a.bu-c').forEach(a=>{const p=document.createElement('p'),b=mk();b.textContent=b.textContent.trim();p.append(b);a.after(p)});   // страница «Как мы продаём б/у», под кнопкой звонка
const upd=()=>{const t=window.__sklad();document.querySelectorAll('.sklad-ny').forEach(b=>t?b.textContent=' '+t:b.remove())};
for(const t of[T0,T1])if(t>now())setTimeout(upd,t-now()+500);
addEventListener('pageshow',upd);document.addEventListener('visibilitychange',upd);
})();
