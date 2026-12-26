/* Страница товара (Артём 26.12): в корзину кладём прямо здесь, количество меняем тут же. Корзина та же, что в каталоге (localStorage franmer-cart).
   Остаток ставит скрипт в самой странице: data-q у #live и событие fr-ost. */
(()=>{
const el=document.getElementById('live'),box=el&&el.querySelector('.buy[data-id]');if(!box)return;
const KEY='franmer-cart',id=el.dataset.id,read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return{}}},
 max=()=>el.dataset.q?+el.dataset.q:99,name=el.querySelector('h1').textContent,price=()=>+(document.getElementById('ppr').textContent.replace(/\D/g,''))||0;
/* отметки для Метрики, как в каталоге (ecm в app.js): смотрел, положил */
const ecm=(k,n)=>{try{const p={id,name:name.replace(/ \(б\/у\)$/,''),category:el.dataset.g||'',quantity:n};if(price())p.price=price();(window.dataLayer=window.dataLayer||[]).push({ecommerce:{currencyCode:'RUB',[k]:{products:[p]}}})}catch(e){}};
document.body.insertAdjacentHTML('beforeend','<div class="cartbar" id="cartbar" hidden><button type="button" id="cartgo"><span id="cartbt"></span><span>Оформить →</span></button></div>');
const bar=document.getElementById('cartbar');document.getElementById('cartgo').onclick=()=>document.getElementById('cartb').click();
let was=-1;
function draw(){const c=read(),n=+c[id]||0,all=Object.values(c).reduce((s,v)=>s+(v>0?+v:0),0);
 bar.hidden=!all;document.body.classList.toggle('hc',!!all);document.getElementById('cartbt').textContent='Корзина · '+all+' шт';
 if(n===was||!box.isConnected)return;was=n;const a=document.activeElement,k=box.contains(a)?(a.dataset.d||'1'):'';
 box.innerHTML=n>0?'<div class="qty"><button type="button" data-d="-1" aria-label="Меньше">−</button><span>В корзине: '+n+'</span><button type="button" data-d="1" aria-label="Больше">+</button></div>':'<button type="button" class="add" data-d="1">В корзину</button>';
 if(k)(box.querySelector('[data-d="'+k+'"]')||box.firstElementChild).focus({preventScroll:true})}
/* этим же пользуется голосовая помощница (golos.js) */
window.setQ=(i,n)=>{const c=read(),o=+c[i]||0;if(i===id)n=Math.min(n,max());if(n>0)c[i]=n;else delete c[i];try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}if(i===id&&n>o)ecm('add',n-o);dispatchEvent(new Event('storage'))};
box.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)setQ(id,(+read()[id]||0)+ +b.dataset.d)});
addEventListener('storage',draw);addEventListener('pageshow',draw);draw();
let seen=0;const look=()=>{if(!seen){seen=1;ecm('detail',1)}};el.addEventListener('fr-ost',look);if('q' in el.dataset)look();
})();
