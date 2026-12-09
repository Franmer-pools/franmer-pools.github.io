/* FRANMER chk: автопроверка выравнивания отгрузок на копии кабинета (регламент выпуска, п.3). Только для проверочных копий (fxnN.html), в живой кабинет не подключается.
   Кнопка «Проверка» внизу слева: по очереди открывает каждую позицию накладной и все её плашки (оригинал и аналоги) в открытых позициях накладных, меряет и пишет итог.
   Правила: подписи калькулятора в одну строку; правые края цен/₽ на всех плашках и в калькуляторе совпадают ±2 px; кнопка «Сделать заказ» кончается там же; % в одной колонке; строки калькулятора одной высоты. */
(function(){var T=2;
function rr(el){var r=document.createRange();r.selectNodeContents(el);var a=[].slice.call(r.getClientRects()).filter(function(x){return x.width>0});return a.length?Math.max.apply(null,a.map(function(x){return x.right})):el.getBoundingClientRect().right}
function rl(el){var r=document.createRange();r.selectNodeContents(el);var a=[].slice.call(r.getClientRects()).filter(function(x){return x.width>0});return a.length?Math.min.apply(null,a.map(function(x){return x.left})):el.getBoundingClientRect().left}
function lines(el){var r=document.createRange();r.selectNodeContents(el);var R=[].slice.call(r.getClientRects()).filter(function(x){return x.width>0}).sort(function(a,b){return a.top-b.top}),n=0,b=-1e9;R.forEach(function(x){if(x.top>=b-1){n++;b=x.bottom}else b=Math.max(b,x.bottom)});return n}
function nm(v){var n=v.querySelector('.vanm');return (v.classList.contains('vorig')?'оригинал ':'')+(n?n.textContent.trim().slice(0,22):'плашка')}
function f1(x){return Math.round(x*10)/10}
function measure(A){var E=[],n={pl:0,calc:0,rows:0},W=Math.round(document.body.getBoundingClientRect().width);
 [].slice.call(document.querySelectorAll('#fkc .shw')).forEach(function(sh){if(!sh.offsetWidth)return;var P=null,pc=null;
  [].slice.call(sh.querySelectorAll(':scope>.vap')).forEach(function(v){var pp=v.querySelector(':scope>.vat .vapp');if(!pp||!/₽/.test(pp.textContent))return;n.pl++;var x=rr(pp);
   if(x>W+1)E.push(nm(v)+': цена вылезает за экран');
   if(P==null)P=x;else if(Math.abs(x-P)>T)E.push(nm(v)+': цена на плашке кончается на '+f1(x-P)+' px от общей вертикали');
   var vi=v.querySelector(':scope>.vat .vai b');if(vi&&Math.abs(rr(vi)-x)>T)E.push(nm(v)+': «Ваш доход до» кончается на '+f1(rr(vi)-x)+' px от цены');
   var c=v.querySelector(':scope>.vac');if(!c)return;n.calc++;var H=[];
   [].slice.call(c.querySelectorAll('.vcr')).forEach(function(r){n.rows++;var lb=r.querySelector(':scope>span:first-child'),vv=r.querySelector('.vcv'),t=lb?lb.textContent.trim():'строка';
    if(lb&&(lines(lb)>1||lb.scrollWidth>lb.clientWidth+1))E.push(nm(v)+': подпись «'+t+'» не в одну строку (строк '+lines(lb)+', текст '+lb.scrollWidth+' > место '+lb.clientWidth+', цифры '+(vv?Math.round(vv.getBoundingClientRect().width):0)+', шрифт '+getComputedStyle(lb).fontSize+')');
    H.push(r.getBoundingClientRect().height);
    if(vv){var rb=vv.querySelector(':scope>.vrb:last-child');if(rb){var y=rr(rb);if(Math.abs(y-x)>T)E.push(nm(v)+': «'+t+'» ₽ кончается на '+f1(y-x)+' px от цены плашки')}
     var lb2=vv.querySelector(':scope>.vrb:not(:last-child)');if(lb2&&/%/.test(lb2.textContent)){var z=rl(lb2);if(pc==null)pc=z;else if(Math.abs(z-pc)>T)E.push(nm(v)+': «'+t+'» знак % не в общей колонке ('+f1(z-pc)+' px)')}
     if(rr(vv)>c.getBoundingClientRect().right+1)E.push(nm(v)+': «'+t+'» цифры вылезают из калькулятора')}});
   if(H.length&&Math.max.apply(null,H)-Math.min.apply(null,H)>T)E.push(nm(v)+': строки калькулятора разной высоты ('+H.map(Math.round).join('/')+')');
   var b=c.querySelector('.vtake');if(b){var br=b.getBoundingClientRect().right;if(Math.abs(br-x)>T)E.push(nm(v)+': кнопка «'+b.textContent.trim()+'» кончается на '+f1(br-x)+' px от цены')}})});
 if(A){E.forEach(function(e){if(A.E.indexOf(e)<0)A.E.push(e)});A.pl=Math.max(A.pl,n.pl);A.calc+=n.calc;A.rows+=n.rows;return}
 var ok=!E.length&&n.pl>0,t=(ok?'ПРОВЕРКА: ОК':'ПРОВЕРКА: ОШИБКА')+' (ширина '+W+', плашек '+n.pl+', калькуляторов '+n.calc+', строк '+n.rows+')'+(n.pl?'':' — нет открытых позиций с ценами')+(E.length?'\n- '+E.join('\n- '):'');
 var o=document.getElementById('chkout');if(!o){o=document.createElement('pre');o.id='chkout';o.style.cssText='position:fixed;left:6px;right:6px;top:6px;z-index:99999;max-height:45vh;overflow:auto;margin:0;padding:8px;background:#111;color:#fff;font:12px/1.35 monospace;white-space:pre-wrap;opacity:.92';o.onclick=function(){o.remove()};document.body.appendChild(o)}
 o.textContent=t;o.style.background=ok?'#145a32':'#7b1d1d';document.title=(ok?'CHK OK':'CHK FAIL '+E.length)+' | '+document.title.replace(/^CHK [^|]*\| /,'');return t}
function openOne(){var b=[].slice.call(document.querySelectorAll('#fkc .shw>.vap:not(.op)>.vat:is(button,[data-ocl])')).filter(function(x){return x.offsetWidth})[0];if(b){b.click();return 1}return 0}
function plates(A,cb){var L=[].slice.call(document.querySelectorAll('#fkc .shw>.vap>.vat:is(button,[data-ocl])')).filter(function(x){return x.offsetWidth}),i=0;
 (function step(){if(i<L.length){var b=L[i++];if(!b.parentNode.classList.contains('op'))b.click();setTimeout(function(){measure(A);step()},300)}else cb()})()}
function vis(q){return [].slice.call(document.querySelectorAll(q)).filter(function(x){return x.offsetWidth})}
function run(){var A={E:[],pl:0,calc:0,rows:0,ln:0},n=vis('#fkc .shi').length,i=0;
 if(!n){plates(A,function(){report(A)});return}
 (function next(){if(i>=n){report(A);return}var L=vis('#fkc .shi'),b=L[i++];if(!b){report(A);return}A.ln++;if(b.getAttribute('aria-expanded')!=='true')b.click();setTimeout(function(){var pl=A.pl;A.pl=0;plates(A,function(){A.pl=Math.max(pl,A.pl);next()})},500)})()}
function report(A){var E=A.E,ok=!E.length&&A.pl>0,W=Math.round(document.body.getBoundingClientRect().width),sv=document.querySelector('script[src*="pn"]'),t=(ok?'ПРОВЕРКА: ОК':'ПРОВЕРКА: ОШИБКА')+' ['+(sv?sv.getAttribute('src'):'?')+'] (ширина '+W+(A.ln?', позиций '+A.ln:'')+', плашек '+A.pl+', калькуляторов проверено '+A.calc+', строк '+A.rows+')'+(A.pl?'':' — нет открытых позиций с ценами')+(E.length?'\n- '+E.join('\n- '):'');
 var o=document.getElementById('chkout');if(!o){o=document.createElement('pre');o.id='chkout';o.style.cssText='position:fixed;left:6px;right:6px;top:6px;z-index:99999;max-height:45vh;overflow:auto;margin:0;padding:8px;background:#111;color:#fff;font:12px/1.35 monospace;white-space:pre-wrap;opacity:.92';o.onclick=function(){o.remove()};document.body.appendChild(o)}
 o.textContent=t;o.style.background=ok?'#145a32':'#7b1d1d';document.title=(ok?'CHK OK':'CHK FAIL '+E.length)+' | '+document.title.replace(/^CHK [^|]*\| /,'');return t}
window.__CHK=run;
function btn(){if(document.getElementById('chkbtn')||!document.body)return;var b=document.createElement('button');b.id='chkbtn';b.type='button';b.textContent='Проверка';b.style.cssText='position:fixed;left:6px;bottom:84px;z-index:99999;padding:8px 10px;border:0;border-radius:8px;background:#333;color:#fff;font:600 13px Arial,sans-serif;opacity:.85';b.onclick=run;document.body.appendChild(b)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',btn);else btn()})();
