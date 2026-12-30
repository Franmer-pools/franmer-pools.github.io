/* Папки внутри больших папок «Сводки» (30.12, Артём: «плашки внутри больших папок… еще такие же папки, квадратненькие… Строчки — это просто записи для меня… Разделы для меня — это папки. Да, они поменьшего размера»).
   Один вид на всех: PLIT.tile — маленькая папка, PLIT.grid — ряд папок, PLIT.bar — шапка открытой папки с «Назад». Раздел со своим содержимым показываем папкой, запись (товар, звонок, счёт) — строкой.
   Открытая папка занимает место соседних: их прячет sync(). Данных здесь нет. Подключается до остальных файлов «Сводки». */
(function(){'use strict';
if(window.PLIT)return;
var css='.pls,#pg .fs{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:9px}'+
/* папка */
'.plt{position:relative;display:flex;flex-direction:column;align-items:flex-start;width:100%;height:100%;min-height:86px;padding:9px 8px 9px 10px;border-radius:15px;background:#fff;box-shadow:var(--sh);text-align:left;transition:background .15s}.plt:active{background:#e8f0fc}'+
'.plt>svg{flex:none;display:block;margin-bottom:5px}.plt>span{display:block;max-width:100%;font-weight:600;font-size:13px;line-height:1.2;letter-spacing:-.01em;overflow-wrap:break-word}.plt>span small{display:block;margin-top:1px;font-weight:400;font-size:12px;line-height:1.2;color:var(--mut)}'+
'.plt>b{margin-top:auto;padding-top:6px;font-weight:750;font-size:14px;line-height:1.2;letter-spacing:-.02em;white-space:nowrap}.plt>b.o{font-weight:400;font-size:12.5px;letter-spacing:0;color:var(--mut);white-space:normal}.plt>b i{display:block;margin-top:2px;font-style:normal;font-weight:400;font-size:12px;letter-spacing:0;color:var(--mut);white-space:normal}'+
'.plt.sp{background:#e4effd}.plt.hot{background:#e2f6ea}'+
/* в углу: скидка чуть розовым, как в магазине; новое зелёным кружком, как на больших папках */
'.plt .pd{position:absolute;top:9px;right:8px;padding:1px 6px;border-radius:8px;background:#ffe7ec;color:#92243c;font-weight:700;font-size:12px;line-height:1.45}.plt .pn{margin-top:3px;font-weight:600;font-size:12px;line-height:1.2;color:var(--blue)}'+
'.plt em[data-nw]{position:absolute;top:8px;right:8px;font-size:0}.plt em[data-nw]::before{content:attr(data-nw);display:block;box-sizing:border-box;min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:#0f8a4b;color:#fff;font:650 12px/19px Onest,Arial,sans-serif;text-align:center}'+
'.plt em.la{display:block;margin-top:4px;font-style:normal;font-weight:400;font-size:12px;line-height:1.25;color:var(--mut);letter-spacing:0}.plt em.la s{display:none}.plt.lz:not(.hot)>b.o{display:none}'+
/* шапка открытой папки: остаётся сверху, пока листаешь */
'.plb{position:sticky;top:0;z-index:4;display:flex;align-items:center;gap:11px;width:calc(100% + 32px);margin:0 -16px 7px;padding:8px 16px 8px;background:var(--bg);text-align:left}.plb>svg{display:none}'+
'.plb::before{content:"Назад";flex:none;padding:9px 12px 9px 27px;border-radius:12px;background:#dfeafc url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'8\' height=\'13\' fill=\'none\' stroke=\'%231852aa\' stroke-width=\'2.1\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M6.500 1.500l-5 5 5 5\'/%3E%3C/svg%3E") no-repeat 12px center;color:var(--blue);font-weight:650;font-size:14px;line-height:1.25}'+
'.plb>span{flex:1;min-width:0;font-weight:750;font-size:16px;line-height:1.22;overflow-wrap:anywhere}.plb>span::before{content:attr(data-p);display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;margin-bottom:1px;font-weight:400;font-size:12px;line-height:1.25;color:var(--mut)}.plb>span small{font-weight:400;font-size:13px;color:var(--mut)}'+
'.plb>b{flex:none;text-align:right;font-weight:750;font-size:15px;line-height:1.22;white-space:nowrap}.plb>b.o{font-weight:400;font-size:13px;color:var(--mut)}.plb>b i{display:block;margin-top:1px;font-style:normal;font-weight:400;font-size:12px;color:var(--mut)}.plb em{display:block;margin-top:1px;font-style:normal;font-weight:400;font-size:12.5px;line-height:1.3;color:var(--mut)}.plb em[data-nw]{color:#0b6b3a;font-weight:600}.plb em s{text-decoration:none}'+
/* открыта одна: соседи по большой папке спрятаны */
'#pg .dr.opn>:not(.opn),#pg .fs.opn>.fd:not(.on){display:none}#pg .fs.opn{display:block}.fd>.fb{min-width:0}'+
/* «Ликвид» и «Неликвид» собирают ряд из трёх файлов: «Что вошло и вышло», «Поставщики» и папки */
'#d-lk:not(.opn):not([hidden]),#d-nl:not(.opn):not([hidden]){display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:9px}#d-lk:not(.opn)>*,#d-nl:not(.opn)>*,.lkb:not(.opn)>*,.pv:not(.opn)>*{grid-column:1/-1}#pg :is(#d-lk,#d-nl):not(.opn)>.fs,.lkb:not(.opn):not([hidden]),.pv:not(.opn):not([hidden]){display:contents}#pg .dr>.fs>.fd:not(.on),.lkb:not(.opn)>.plt,.pv:not(.opn)>.plt{grid-column:auto}:is(#d-lk,#d-nl):not(.opn)>h2{order:-2;margin-bottom:0}.lkb:not(.opn)>.pla{order:-1}'+
'@media(prefers-reduced-motion:reduce){.plt{transition:none}}';
var s=document.createElement('style');s.id='plcss';s.textContent=css;document.head.appendChild(s);
var esc=function(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var ICO='<svg width="22" height="18" viewBox="0 0 32 26" aria-hidden="true"><path fill="#8fb8f0" d="M2 5.5A3.5 3.5 0 0 1 5.500 2h6.300c1 0 1.900.4 2.500 1.100L16 5h10.500A3.500 3.500 0 0 1 30 8.500V20H2z"/><path fill="#c3dafa" d="M2 11.500A2.500 2.500 0 0 1 4.500 9h23a2.500 2.500 0 0 1 2.500 2.500v9a3.500 3.500 0 0 1-3.500 3.500h-21A3.500 3.500 0 0 1 2 20.500z"/></svg>';
/* слово длиннее 13 букв не влезает в папку: разрешаем перенос по слогам. Скобки в названии мельче */
var shy=function(w){return w.replace(/[А-Яа-яЁё]{14,}/g,function(x){return x.replace(/([А-Яа-яЁё]{2}[аеёиоуыэюя])(?=[бвгджзйклмнпрстфхцчшщ][аеёиоуыэюя][А-Яа-яЁё])/g,'$1\u00ad')})};
var nm=function(n){var m=/^(.+?)\s+(\([^)]*\))$/.exec(n);return m?esc(shy(m[1]))+'<small>'+esc(m[2])+'</small>':esc(shy(String(n)))};
/* o: n название, v главное число, s под числом, off скидка в процентах, p призыв («переложить: 5»), a атрибуты кнопки, c класс (sp голубая), z=1 число серым («пусто», «смотрю…») */
var tile=function(o){return'<button class="plt'+(o.c?' '+o.c:'')+'" type="button" '+(o.a||'')+'>'+ICO+'<span>'+nm(o.n)+'</span>'+(o.p?'<span class="pn">'+esc(o.p)+'</span>':'')+(o.v||o.s?'<b'+(o.z?' class="o"':'')+'>'+esc(o.v||'')+(o.s?'<i>'+esc(o.s)+'</i>':'')+'</b>':'')+(o.off?'<span class="pd" aria-label="скидка '+o.off+'%">−'+o.off+'%</span>':'')+'</button>'};
/* p откуда пришли («Ликвид › Неликвид»), остальное как у папки. Нажатие в любом месте шапки ведёт на уровень выше */
var bar=function(o){return'<button class="plb" type="button" '+(o.a||'data-up="1"')+' aria-label="Назад, '+esc(o.p||'')+'"><span data-p="'+esc(o.p||'')+'">'+esc(o.n)+'</span>'+(o.v||o.s?'<b'+(o.z?' class="o"':'')+'>'+esc(o.v||'')+(o.s?'<i>'+esc(o.s)+'</i>':'')+'</b>':'')+'</button>'};
var R={},Y=[];   /* R: кто внутри большой папки может быть открыт; Y: где стояла страница перед входом в папку */
function sync(){document.querySelectorAll('.fs').forEach(function(f){f.classList.toggle('opn',!!f.querySelector(':scope>.fd.on'))});
  document.querySelectorAll('.dr').forEach(function(d){d.classList.toggle('opn',Array.prototype.some.call(d.children,function(c){return!c.hidden&&c.classList.contains('opn')}))})}
/* e: любое место открытой папки. Вошёл: шапка на экране, длинное подтягиваем вверх. Вышел: страница стоит там же, где была */
function at(e,on){var d=e&&(e.closest('.dr')||e);if(!d)return;
  if(on){Y.push(window.scrollY);var r=d.getBoundingClientRect(),m=r.bottom+8-window.innerHeight;if(r.top<0)window.scrollBy(0,r.top);else if(m>0&&r.top>8)window.scrollBy({top:Math.min(m,r.top),behavior:'smooth'});return}
  var y=Y.pop();if(y!=null)window.scrollTo(0,y);else if(d.getBoundingClientRect().top<0)window.scrollBy(0,d.getBoundingClientRect().top-6)}
window.PLIT={v:1,ico:ICO,tile:tile,bar:bar,grid:function(L){return'<div class="pls">'+L.join('')+'</div>'},nm:nm,sync:sync,at:at,
  reg:function(k,f){(R[k]=R[k]||[]).push(f)},                                    /* f(): закрыть своё в большой папке k, вернуть true, если было открыто */
  shut:function(k){Y=[];return(R[k]||[]).reduce(function(a,f){return f()||a},false)}};
})();
