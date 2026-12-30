/* Страница товара: цена и «В корзину» под рукой, пока верхней кнопки нет на экране: ещё не долистали или уже пролистали (вид в kartochka.css). */
(()=>{
const el=document.getElementById('live'),box=el&&el.querySelector('.buy[data-id]'),pr=document.getElementById('ppr');if(!box||!pr||!('IntersectionObserver' in window))return;
document.body.insertAdjacentHTML('beforeend','<div class="kbar" hidden><b></b><button type="button">В корзину</button></div>');
const bar=document.querySelector('.kbar'),sum=bar.firstChild;let away=false;
/* tovar.js сам рисует в box кнопку «В корзину» или счётчик: по кнопке видно, лежит ли товар в корзине */
const add=()=>{const b=box.isConnected&&box.querySelector('button.add');return b&&b.getClientRects().length?b:null};   // у закончившегося кнопка спрятана
function draw(){const on=away&&!!add()&&/\d/.test(pr.textContent);bar.hidden=!on;document.body.classList.toggle('kb',on);sum.textContent=pr.textContent}
bar.lastChild.onclick=()=>{const b=add();if(b)b.click();draw()};
/* снизу запас на саму полоску: она уходит, когда верхняя кнопка целиком показалась над ней */
new IntersectionObserver(a=>{away=a[a.length-1].intersectionRatio<.9;draw()},{rootMargin:'0px 0px -66px 0px',threshold:[0,.5,.9,1]}).observe(box);
new MutationObserver(draw).observe(el,{childList:true,subtree:true,characterData:true});
})();
