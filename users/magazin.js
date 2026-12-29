/* 29.12.2026 единый стиль с franmer-shop.ru: подключает magazin.css и отмечает настоящую скидку (больше нуля), чтобы она была розовой, как в магазине. Данные и нажатия не трогает */
(function(){'use strict';
if(window.frMagazin)return;window.frMagazin=1;
var D=document,l=D.createElement('link'),t=0;l.rel='stylesheet';l.href='/users/magazin.css?v=1';D.head.appendChild(l);
function mark(){t=0;var a=D.querySelectorAll('#stack .fd.w2');for(var i=0;i<a.length;i++){var p=a[i].parentNode,on=parseFloat(a[i].textContent.replace(',','.'))>0;if(p.hasAttribute('data-sk')!==on){if(on)p.setAttribute('data-sk','');else p.removeAttribute('data-sk')}}}
new MutationObserver(function(){if(!t)t=setTimeout(mark,60)}).observe(D.documentElement,{childList:true,subtree:true,characterData:true});
})();
