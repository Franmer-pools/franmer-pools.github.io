/* Подробная карточка: цена и «В корзину» под рукой, когда верхняя кнопка ушла с экрана (только телефон, вид в kartochka.css). */
(()=>{
const el=document.getElementById('live'),box=el&&el.querySelector('.buy[data-id]'),pr=document.getElementById('ppr');if(!box||!pr||!('IntersectionObserver' in window))return;
document.body.insertAdjacentHTML('beforeend','<div class="kbar" hidden><b></b><button type="button">В корзину</button></div>');
const bar=document.querySelector('.kbar'),sum=bar.firstChild;let away=false;
/* tovar.js сам рисует в box кнопку «В корзину» или счётчик: по кнопке видно, лежит ли товар в корзине */
const add=()=>box.isConnected&&box.querySelector('button.add');
function draw(){const on=away&&!!add()&&/\d/.test(pr.textContent);bar.hidden=!on;document.body.classList.toggle('kb',on);sum.textContent=pr.textContent}
bar.lastChild.onclick=()=>{const b=add();if(b)b.click();draw()};
new IntersectionObserver(a=>{const e=a[a.length-1];away=!e.isIntersecting&&e.boundingClientRect.top<0;draw()}).observe(box);
new MutationObserver(draw).observe(el,{childList:true,subtree:true,characterData:true});
})();
