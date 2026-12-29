/* 29.12.2026 единый стиль с franmer-shop.ru: подключает magazin.css и отмечает настоящую скидку (больше нуля), чтобы она была розовой, как в магазине. Редактор чертежей открывает с меткой #fs: по ней mgr-sheet.html сам берёт magazin-list.css (фрейм закрытый, снаружи стиль в него не вставить). Данные и нажатия не трогает */
(function(){'use strict';
if(window.frMagazin)return;window.frMagazin=1;
var D=document,l=D.createElement('link'),t=0;l.rel='stylesheet';l.href='/users/magazin.css?v=2';D.head.appendChild(l);
function mark(){t=0;var a=D.querySelectorAll('#stack .fd.w2');for(var i=0;i<a.length;i++){var p=a[i].parentNode,on=parseFloat(a[i].textContent.replace(',','.'))>0;if(p.hasAttribute('data-sk')!==on){if(on)p.setAttribute('data-sk','');else p.removeAttribute('data-sk')}}}
new MutationObserver(function(){var f=D.querySelector('#frDrawings iframe[src="mgr-sheet.html"]');if(f)f.src='mgr-sheet.html#fs';if(!t)t=setTimeout(mark,60)}).observe(D,{childList:true,subtree:true,characterData:true});
})();
