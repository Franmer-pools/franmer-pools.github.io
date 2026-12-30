/* Окошко «Товар б/у» (Артём 30.12.2026): открывается с плашки на странице товара, из раздела б/у и из корзины, любой ссылкой с data-bu.
   Кнопка звонка здесь по его прямой просьбе: свежие фото б/у присылает только менеджер. В остальном телефон стоит только в шапке. */
(()=>{
const S=document.currentScript.src,R=new URL('./',S).href;let d;
function show(){
 if(!d){d=document.createElement('dialog');d.id='bud';d.setAttribute('aria-labelledby','budh');
  d.innerHTML='<button type="button" class="bu-x" aria-label="Закрыть">×</button><h2 id="budh">Товар б/у: что важно знать</h2><ul>'
  +'<li>Товар уже был в употреблении и имеет следы износа: потёртости, царапины, следы воды и монтажа.</li>'
  +'<li>На фото модель, а не сам товар. <b>До покупки позвоните менеджеру и попросите свежие фото этого экземпляра.</b></li>'
  +'<li>Сразу спросите, что входит в комплект и проверяли ли товар в работе.</li>'
  +'<li>Если найдёте недостаток, о котором мы не предупредили, ваши права по закону остаются.</li></ul>'
  +'<a class="bu-c" href="tel:+74955653270">Позвонить менеджеру<small>пн–пт с 10:00 до 18:00</small></a>'
  +'<p class="bu-s" hidden></p>'
  +'<a class="bu-a" href="'+R+'bu-tovary.html" target="_blank" rel="noopener">Все условия продажи б/у</a>';
  document.body.append(d);
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.bu-x'))d.close()})}
 const s=d.querySelector('.bu-s'),t=window.__sklad?window.__sklad():'';s.hidden=!t;s.textContent=t;   // склад закрыт на праздники: строка из shapka.js, 11.01 пропадёт
 if(!d.open)d.showModal();d.scrollTop=0}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-bu]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||!('showModal' in document.createElement('dialog')))return;e.preventDefault();e.stopPropagation();show()},true);
})();
