/* 29.12.2026 единый стиль с franmer-shop.ru: подключает magazin.css и отмечает настоящую скидку (больше нуля), чтобы она была розовой, как в магазине. Редактор чертежей открывает с меткой #fs: по ней mgr-sheet.html сам берёт magazin-list.css (фрейм закрытый, снаружи стиль в него не вставить). Данные и нажатия не трогает */
(function(){'use strict';
if(window.frMagazin)return;window.frMagazin=1;
var D=document,l=D.createElement('link'),t=0;l.rel='stylesheet';l.href='/users/magazin.css?v=3';D.head.appendChild(l);
function mark(){t=0;var a=D.querySelectorAll('#stack .fd.w2');for(var i=0;i<a.length;i++){var p=a[i].parentNode,on=parseFloat(a[i].textContent.replace(',','.'))>0;if(p.hasAttribute('data-sk')!==on){if(on)p.setAttribute('data-sk','');else p.removeAttribute('data-sk')}}}
new MutationObserver(function(){var f=D.querySelector('#frDrawings iframe[src="mgr-sheet.html"]');if(f)f.src='mgr-sheet.html#fs';if(!t)t=setTimeout(mark,60)}).observe(D,{childList:true,subtree:true,characterData:true});
})();
/* КРУЖОК: начало */
/* 29.12.2026 зелёный кружок «готовые КП по звонкам» (#spDot из mgr-spec.js) не закрывает поле ввода: отъезжает выше поля; в открытом чате «Переписки» встаёт справа в шапку чата, чтобы не лечь и на сообщения. Число и нажатие прежние. Поля рядом нет: стоит на своём месте */
(function(){
var W=window,D=document,q=0,padded=null,F='input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]),textarea,select,[contenteditable=true]';
function seen(e){return e.checkVisibility?e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}):!!(e.offsetWidth||e.offsetHeight)}
function pad(h){if(padded===h)return;if(padded)padded.style.paddingRight='';padded=h;if(h)h.style.paddingRight='60px'}
function step(){
 q=0;var d=D.getElementById('spDot');if(!d||d.hidden||!d.offsetWidth){pad(null);return}
 var S=6,w=d.offsetWidth,x=d.offsetLeft,y=d.offsetTop,vh=W.innerHeight,roots=[D],chat=null,dx=0,dy=0,R=[],i,j;
 var hs=D.querySelectorAll('.ofSec>*');for(i=0;i<hs.length;i++)if(hs[i].shadowRoot&&seen(hs[i])){roots.push(hs[i].shadowRoot);chat=chat||hs[i].shadowRoot.querySelector('.c')}
 for(i=0;i<roots.length;i++){var a=roots[i].querySelectorAll(F);for(j=0;j<a.length;j++){if(!seen(a[j]))continue;var r=(i&&a[j].closest('.p')||a[j]).getBoundingClientRect();if(r.width&&r.bottom>0&&r.top<vh&&x-S<r.right&&x+w+S>r.left)R.push(r)}}
 var c=chat&&chat.getBoundingClientRect(),h=c&&chat.querySelector('.h'),b=h&&h.getBoundingClientRect(),dock=false;
 if(c&&x-S<c.right&&x+w+S>c.left&&y-S<c.bottom&&y+w+S>c.top&&b&&b.height&&b.top>=0&&b.bottom<=vh){dock=true;dx=b.right-w-4-x;dy=b.top+(b.height-w)/2-y}
 pad(dock?h:null);
 if(!dock)for(i=0;i<12;i++){var hit=null;for(j=0;j<R.length;j++)if(y+dy-S<R[j].bottom&&y+dy+w+S>R[j].top){hit=R[j];break}if(!hit)break;dy=hit.top-S-4-w-y}
 if(y+dy<4){dx=dy=0}
 var v=dx||dy?Math.round(dx)+'px '+Math.round(dy)+'px':'';
 if(d.getAttribute('data-sdvig')!==v){d.setAttribute('data-sdvig',v);d.style.transition='translate .18s ease-out';d.style.translate=v}
}
function ask(){if(!q)q=W.requestAnimationFrame(step)}
D.addEventListener('scroll',ask,{capture:true,passive:true});D.addEventListener('focusin',ask,true);D.addEventListener('input',ask,true);W.addEventListener('resize',ask);setInterval(ask,350);
})();
/* КРУЖОК: конец */
