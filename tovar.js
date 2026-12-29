/* Страница товара (Артём 26.12): в корзину кладём прямо здесь, количество меняем тут же. Корзина та же, что в каталоге (localStorage franmer-cart).
   Остаток ставит скрипт в самой странице: data-q у #live и событие fr-ost. */
(()=>{
const el=document.getElementById('live'),box=el&&el.querySelector('.buy[data-id]');if(!box)return;
const KEY='franmer-cart',id=el.dataset.id,read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return{}}},
 /* единица товара, как в app.js: «м» или «упак»; sh — длина палки жёсткой трубы, количество кратно ей */
 ed=el.dataset.ed||'',sh=+el.dataset.shag||1,M=()=>{try{const m=JSON.parse(localStorage.getItem('franmer-m')||'[]');return Array.isArray(m)?m:[]}catch(e){return[]}},
 max=()=>{const q=el.dataset.q?+el.dataset.q:99;return ed==='м'?Math.floor(Math.min(q,999)/sh)*sh:q},name=el.querySelector('h1').textContent,price=()=>+(document.getElementById('ppr').textContent.replace(/\D/g,''))||0;
/* отметки для Метрики, как в каталоге (ecm в app.js): смотрел, положил */
const ecm=(k,n)=>{try{const p={id,name:name.replace(/ \(б\/у\)$/,''),category:el.dataset.g||'',quantity:n};if(price())p.price=price();(window.dataLayer=window.dataLayer||[]).push({ecommerce:{currencyCode:'RUB',[k]:{products:[p]}}})}catch(e){}};
document.body.insertAdjacentHTML('beforeend','<div class="cartbar" id="cartbar" hidden><button type="button" id="cartgo"><span id="cartbt"></span><span>Оформить →</span></button></div>');
const bar=document.getElementById('cartbar');document.getElementById('cartgo').onclick=()=>document.getElementById('cartb').click();
let was=-1;
function draw(){const c=read(),n=+c[id]||0,m=M(),all=Object.entries(c).reduce((s,[k,v])=>s+(v>0?m.includes(k)?1:+v:0),0),mm=Object.keys(c).some(k=>c[k]>0&&m.includes(k));
 bar.hidden=!all;document.body.classList.toggle('hc',!!all);document.getElementById('cartbt').textContent='Корзина · '+all+' '+(!mm?'шт':all%10===1&&all%100!==11?'товар':all%10>1&&all%10<5&&(all%100<12||all%100>14)?'товара':'товаров');
 if(n===was||!box.isConnected)return;was=n;const a=document.activeElement,k=box.contains(a)?(a.dataset.d||'1'):'';
 box.innerHTML=n>0?'<div class="qty"><button type="button" data-d="-1" aria-label="Меньше">−</button>'+(ed==='м'?'<label class="qm"><small>В корзине</small><input type="text" inputmode="numeric" maxlength="3" autocomplete="off" value="'+n+'" aria-label="Сколько метров"><i>м</i></label>':'<span>В корзине: '+n+(ed?' '+ed:'')+'</span>')+'<button type="button" data-d="1" aria-label="Больше">+</button></div>':'<button type="button" class="add" data-d="1">В корзину</button>';
 if(k)(box.querySelector('[data-d="'+k+'"]')||box.firstElementChild).focus({preventScroll:true})}
/* этим же пользуется голосовая помощница (golos.js) */
window.setQ=(i,n)=>{const c=read(),o=+c[i]||0;if(i===id)n=Math.min(Math.ceil(n/sh-1e-9)*sh,max());if(n>0)c[i]=n;else delete c[i];if(i===id&&ed==='м'){const m=M().filter(k=>k!==id);if(n>0)m.push(id);try{m.length?localStorage.setItem('franmer-m',JSON.stringify(m)):localStorage.removeItem('franmer-m')}catch(e){}}try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}if(i===id&&n>o)ecm('add',n-o);dispatchEvent(new Event('storage'))};
box.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)setQ(id,(+read()[id]||0)+b.dataset.d*sh)});
const put=i=>{const n=+i.value.replace(/\D/g,'');was=-1;if(n)setQ(id,n);else draw()};
box.addEventListener('change',e=>{if(e.target.matches('.qm input'))put(e.target)});
box.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.qm input')){e.preventDefault();e.target.blur()}});
box.addEventListener('focusin',e=>{if(e.target.matches('.qm input'))e.target.select()});
box.addEventListener('input',e=>{if(e.target.matches('.qm input')){const v=e.target.value.replace(/\D/g,'');if(v!==e.target.value)e.target.value=v}});
addEventListener('storage',draw);addEventListener('pageshow',draw);draw();
let seen=0;const look=()=>{if(!seen){seen=1;ecm('detail',1)}};el.addEventListener('fr-ost',look);if('q' in el.dataset)look();
})();
