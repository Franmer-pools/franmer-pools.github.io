/* FRANMER 29.12, пакет 124: экран «Спецификация» во всю ширину, повтор формы 1С.
   Артём 29.12: «сделаешь этот экран как интерфейс 1С», «не в виде виджета, а в виде полноценного экрана на всю ширину. С левой стороны эти плашки, с правой стороны большое поле для строк»,
   «с левой стороны возникает такой моргающий какой-нибудь там зелененький кружок с циферкой 1… Я на него нажимаю, и у меня раскрывается здоровый экран, на котором уже открыт этот клиент с посчитанным оборудованием».
   Черновик готовит сервер (/rectr?sp=open), в 1С уходит только по кнопке «Создать» (/rectr?sp=new). Узкий виджет не меняется. */
(function(){
'use strict';
if(!window.frOffice||window.frOv||document.getElementById('spS')||typeof anFetch!=='function'||typeof anSession!=='function'||(typeof anTest!=='undefined'&&anTest))return;
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;if(t==='button')e.type='button';return e};
const add=(p,...k)=>{p.append(...k.filter(Boolean));return p};
const n2=new Intl.NumberFormat('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2}),n0=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}),nq=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:3});
const num=x=>{const s=String(x??'').trim().replace(/[\s\u00a0]/g,'').replace(',','.');return /^-?\d+(\.\d+)?$/.test(s)?+s:NaN};
const norm=x=>String(x??'').toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim();
const pl=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;
const uid=()=>{try{return crypto.randomUUID()}catch{const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20)}};
const nap=ms=>new Promise(r=>setTimeout(r,ms));
const css=el('style');css.id='spS';css.textContent=`
#spDot{position:fixed;z-index:60;width:46px;height:46px;border:0;border-radius:50%;background:#22a861;color:#fff;font:700 20px/46px Arial,sans-serif;text-align:center;padding:0;cursor:pointer;box-shadow:0 3px 12px #14603a40;-webkit-tap-highlight-color:transparent;animation:spB 1.5s ease-in-out infinite}
#spDot::before{content:"";position:absolute;inset:0;border-radius:50%;background:#22a861;z-index:-1;animation:spR 1.5s ease-out infinite}
@keyframes spB{50%{background:#5fd495}}@keyframes spR{from{transform:scale(1);opacity:.55}to{transform:scale(1.75);opacity:0}}
#spDot span{position:absolute;left:54px;top:9px;white-space:nowrap;font:600 13px/28px Arial,sans-serif;color:#14603a;background:#fff;border-radius:8px;padding:0 10px;box-shadow:0 2px 10px #123b7022;opacity:0;pointer-events:none;transition:opacity .15s}#spDot.l span{left:auto;right:54px}#spDot:hover span,#spDot:focus-visible span{opacity:1}
@media(prefers-reduced-motion:reduce){#spDot,#spDot::before{animation:none}}
html.spOn,html.spOn body{overflow:hidden!important}
#sp{position:fixed;inset:0;z-index:2147483000;background:#fff;color:#333;font:13px/17px Arial,"Helvetica Neue",sans-serif;display:grid;grid-template:42px minmax(0,1fr)/184px minmax(0,1fr);overflow:hidden;-webkit-text-size-adjust:100%}
#sp *{box-sizing:border-box}#sp [hidden]{display:none!important}#sp p,#sp h1{margin:0;font:inherit}
#sp button,#sp input,#sp select,#sp textarea{font:inherit;color:inherit;margin:0;letter-spacing:normal}
#sp button{cursor:pointer;-webkit-tap-highlight-color:transparent}
#sp :is(button,input,select,textarea,a):focus-visible{outline:2px solid #e3b200;outline-offset:0}
#sp .bar{grid-column:1/-1;background:#fbed9e;display:flex;align-items:center;gap:12px;padding:0 12px 0 14px;border-bottom:1px solid #e5d47c;font-size:13px}
#sp .bar b{font-size:14px;white-space:nowrap}#sp .bar span{color:#6b6135;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}#sp .bar .cl{margin-left:auto;flex:none;height:30px;padding:0 12px;border:1px solid #cdbd68;border-radius:3px;background:#fff8d2}
#sp .men{background:#fbed9e;overflow:auto;padding:8px 0;border-right:1px solid #e5d47c}
#sp .men>p{padding:4px 14px 6px;color:#6b6135;font-size:12px}
#sp .men button{display:block;width:100%;text-align:left;border:0;background:none;padding:8px 10px 8px 14px;line-height:17px;border-left:4px solid transparent}#sp .men button small{display:block;font-size:12px;line-height:15px;color:#6b6135}#sp .men button b{display:block;overflow:hidden;text-overflow:ellipsis}
#sp .men button:hover{background:#f6e27b}#sp .men button[aria-pressed=true]{background:#fff;border-left-color:#22a861}
#sp .doc{grid-column:2;display:flex;flex-direction:column;min-width:0;min-height:0;overflow:auto}
#sp .top{padding:9px 16px 8px;flex:none}
#sp h1{font-size:19px;line-height:25px;color:#333;margin-bottom:8px!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#sp .tb{display:flex;flex-wrap:wrap;gap:7px;align-items:center}
#sp .b{min-height:29px;padding:3px 12px;border:1px solid #bdbdbd;border-radius:3px;background:linear-gradient(#fff,#f1f1f1);white-space:nowrap}#sp .b:hover{background:#fff7d6}#sp .b:disabled{opacity:.5;cursor:default}
#sp .y{background:linear-gradient(#ffe74a,#ffd500);border-color:#d6b100;font-weight:700}#sp .y:hover{background:#ffe13a}
#sp .b[aria-pressed=true]{background:#ffe873;border-color:#d6b100;font-weight:700}
#sp .hd{display:grid;grid-template-columns:minmax(0,560px) minmax(0,1fr);gap:4px 40px;margin-top:10px}
#sp .f{display:grid;grid-template-columns:96px minmax(0,1fr);align-items:center;gap:8px;min-height:27px;color:#4b4b4b}#sp .f>:last-child{color:#222;min-width:0}
#sp :is(input:not([type=checkbox]):not([type=radio]),select,textarea){width:100%;height:27px;border:1px solid #bdbdbd;border-radius:2px;background:#fff;padding:2px 7px}#sp textarea{height:auto;resize:vertical;display:block;line-height:18px;padding:5px 7px}
#sp :is(input,select,textarea):focus{outline:none;border-color:#e3b200;box-shadow:inset 0 0 0 1px #e3b200}
#sp input[type=checkbox],#sp input[type=radio]{width:16px;height:16px;margin:0;accent-color:#2f9e4f;flex:none}
#sp .zy{grid-column:1/-1}#sp .zy>:last-child{padding:3px 0}#sp .no{font-size:12px;line-height:16px;color:#7a5200}#sp .good{color:#2b7a4f}
#sp .ln{color:#1a6fb5;text-decoration:underline;background:none;border:0;padding:0;text-align:left}#sp .gr{color:#2f8f3f}
#sp .mid{flex:1 0 auto;height:0;min-height:430px;display:grid;grid-template-columns:232px minmax(0,1fr);margin:0 16px;border-top:1px solid #d0d0d0}
#sp .tabs{overflow:auto;padding-top:8px;font-size:12px}
#sp .tab{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;border:1px solid #d0d0d0;border-top-width:0;background:#f5f5f5}#sp .tab:first-child{border-top-width:1px}
#sp .tab.on{background:#fff;border-right-color:#fff}
#sp .tab>.t{border:0;background:none;text-align:left;padding:5px 6px 5px 9px;min-height:28px;display:flex;gap:6px;align-items:center;line-height:16px}#sp .tab.on>.t{font-weight:700}#sp .tab:not(.on)>.t:hover{background:#fff7d6}
#sp .tab .c{margin-left:auto;flex:none;font-weight:400;color:#666;font-size:12px}#sp .tab .w{flex:none;min-width:17px;height:17px;border-radius:9px;background:#ffb52e;color:#4a2f00;font:700 11px/17px Arial;text-align:center;padding:0 5px}
#sp .tab>.pm{width:28px;border:0;border-left:1px solid #e3e3e3;background:none;font:400 18px/18px Arial;color:#555;padding:0}#sp .tab>.pm:hover{background:#fff7d6}
#sp .tab ul{grid-column:1/-1;list-style:none;margin:0;padding:0 8px 7px 9px;font-size:12px;line-height:15px;color:#555}#sp .tab li{padding:2px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#sp .tab li.x{text-decoration:line-through;color:#999}
#sp .pan{min-width:0;overflow:auto;border:1px solid #d0d0d0;border-width:0 1px;padding:10px;display:flex;flex-direction:column;gap:9px;background:#fff}
#sp .say{background:#eef7ff;border-left:4px solid #6db3ea;padding:6px 10px;color:#28455f}#sp .say b{font-weight:700}
#sp .wish{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;background:#fff3d6;border-left:4px solid #ffb52e;padding:6px 10px}#sp .wish>span{flex:1 1 260px;min-width:0}#sp .wish small{display:block;color:#7a5200}
#sp .tbl{border:1px solid #d0d0d0;min-width:0;overflow-x:auto}
#sp .r{display:grid;grid-template-columns:62px 72px minmax(148px,2fr) minmax(98px,1.1fr) 72px 58px 92px 56px 72px 72px 94px 26px;min-width:920px;border-top:1px solid #e6e6e6}#sp .r>*{padding:5px 7px;border-left:1px solid #ececec;min-width:0;overflow-wrap:anywhere;display:flex;align-items:center}#sp .r>:first-child{border-left:0;justify-content:center}
#sp .r.h{background:#f2f2f2;border-top:0;color:#555;position:sticky;top:0;z-index:1}#sp .r.h>*{align-items:flex-end;line-height:15px;font-size:12px;padding:5px;overflow-wrap:normal}
#sp .r .n{justify-content:flex-end;text-align:right;font-variant-numeric:tabular-nums}
#sp .r:not(.h):hover,#sp .r:focus-within{background:#fffbe6}#sp .r.x :is(.nm,.n,.u,.ar,.co){text-decoration:line-through;color:#999}#sp .r.x{background:#fafafa}
#sp .r.bad .nm{box-shadow:inset 3px 0 #ffb52e}
#sp .r .in{padding:0}#sp .r .in input{border:0;border-radius:0;height:100%;min-height:28px;background:none;text-align:right;padding:3px 7px;font-variant-numeric:tabular-nums}#sp .r .in input:focus{background:#ffe873;box-shadow:none}#sp .r .in input::placeholder{color:#b3261e;opacity:1}#sp .r .in input[placeholder^='0']::placeholder{color:#777}#sp .r .in.ro input{pointer-events:none}
#sp .r .del{border-left:1px solid #ececec;padding:0}#sp .r .del button{border:0;background:none;width:100%;height:100%;min-height:28px;color:#888;font-size:17px;line-height:17px;padding:0}#sp .r .del button:hover{color:#b3261e;background:#fdecea}
#sp .r small{color:#7a5200;font-size:12px;line-height:15px}#sp .r .lim{font-size:12px;line-height:15px;color:#777}#sp .r .lim.o{color:#c01c1c;font-weight:700}
#sp .sum{display:flex;justify-content:flex-end;gap:26px;background:#eee;padding:6px 12px;border:1px solid #d0d0d0;border-top:0;margin-top:-9px;font-variant-numeric:tabular-nums}
#sp .bo{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:6px 26px}#sp .bo .f{grid-template-columns:96px minmax(0,1fr)}#sp .bo .mo{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px}
#sp .op{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center}#sp .op label{display:flex;gap:6px;align-items:center;white-space:nowrap}#sp .op b{color:#1f5f99}#sp .op .th{color:#8a2b1b}
#sp .tw{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;background:#eefaf0;border-left:4px solid #58b871;padding:6px 10px}#sp .tw>span{flex:1 1 280px;min-width:0}
#sp .pk{border:1px solid #d6b100;background:#fffdf3;min-width:0}#sp .pk .q{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:7px;padding:8px}
#sp .pk .l{max-height:min(46vh,430px);overflow:auto;border-top:1px solid #ecdfa8}#sp .pk .i{display:grid;grid-template-columns:96px minmax(0,1fr) 118px 96px;width:100%;border:0;border-top:1px solid #f0e8c4;background:none;text-align:left;padding:0;align-items:center}#sp .pk .i:first-child{border-top:0}#sp .pk .i:hover{background:#fff3b8}
#sp .pk .i>*{padding:6px 9px;overflow-wrap:anywhere}#sp .pk .i .n{text-align:right;font-variant-numeric:tabular-nums}#sp .pk .i small{display:block;color:#777;font-size:12px;line-height:15px}#sp .pk .i .go{color:#1a6fb5;text-align:center}#sp .pk .i.ok{background:#eefaf0}#sp .pk .i.ok .go{color:#2b7a4f;font-weight:700}
#sp .pk .hh{padding:6px 9px;background:#f6eec9;color:#5d5120;font-size:12px}#sp .pk .mm{padding:9px;color:#7a5200}
#sp .low{flex:none;position:sticky;bottom:0;z-index:3;border-top:1px solid #d0d0d0;margin:0 16px;padding:8px 0 10px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 24px;align-items:start;background:#fff}
#sp .low .com{display:grid;gap:3px;max-width:640px}#sp .low .red{color:#c01c1c;font-weight:700;font-size:15px;line-height:19px;text-align:right}#sp .low .red small{font-weight:400;font-size:12px;line-height:16px;color:#8a3030}
#sp .low .tot{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:2px 18px;font-variant-numeric:tabular-nums;color:#555}#sp .low .all{display:flex;gap:16px;align-items:center;justify-content:flex-end;margin-top:6px}#sp .low .all b{font-size:21px;line-height:26px;color:#222;font-variant-numeric:tabular-nums;white-space:nowrap}#sp .low .all .y{min-height:38px;padding:0 26px;font-size:16px}
#sp .low .all b small{display:block;font:400 12px/15px Arial;color:#c01c1c;text-align:right}
#sp .wt{margin:60px auto;text-align:center;display:grid;gap:12px;justify-items:center;font-size:15px;line-height:20px;padding:0 20px}#sp .wt i{width:260px;height:5px;border-radius:5px;background:#22a86126;overflow:hidden}#sp .wt i::before{content:"";display:block;width:38%;height:100%;background:#22a861;border-radius:5px;animation:spL 1.4s ease-in-out infinite}@keyframes spL{0%{transform:translateX(-105%)}100%{transform:translateX(268%)}}
#sp .ask{position:absolute;inset:0;z-index:5;background:#0004;display:grid;place-items:center;padding:16px}#sp .ask>div{background:#fff;border:1px solid #aaa;border-radius:4px;box-shadow:0 10px 40px #0005;max-width:520px;width:100%;padding:18px 20px;display:grid;gap:12px;font-size:15px;line-height:20px;max-height:86vh;overflow:auto}#sp .ask b{font-size:17px;line-height:22px}#sp .ask .tb{justify-content:flex-start}#sp .ask .b{min-height:36px;white-space:normal;text-align:left}#sp .ask .big{font-size:26px;line-height:32px;color:#14603a}
#sp .msg{color:#c01c1c;font-weight:700}#sp .msg:empty{display:none}
#sp .mob{display:none}#sp .fix{display:none}
/* компьютер: раскладка 1С, вид Franmer Shop */
#sp:not(.m){background:#f6f6f6;color:#1c1c1c;font:500 13px/18px Manrope,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;grid-template-rows:50px minmax(0,1fr)}
#sp:not(.m) :is(button,a,input[type=checkbox],input[type=radio]):focus-visible{outline:2px solid #2f78dd;outline-offset:1px}#sp:not(.m) :is(input:not([type=checkbox]):not([type=radio]),select,textarea):focus-visible{outline:none}
#sp:not(.m) .bar{background:#fff;border:0;box-shadow:0 3px 10px #11299214;z-index:4;padding:0 16px 0 18px}#sp:not(.m) .bar b{font-size:16px;font-weight:800}#sp:not(.m) .bar span{color:#6b6b6b}#sp:not(.m) .bar .cl{border:0;border-radius:100px;background:#eaf1fd;color:#1852aa;font-weight:700;height:34px;padding:0 16px}
#sp:not(.m) .men{background:none;border:0;padding:12px 0 12px 12px}#sp:not(.m) .men>p{color:#6b6b6b;padding:2px 6px 8px}
#sp:not(.m) .men button{background:#fff;border:0;border-radius:16px;box-shadow:0 0 10px #1129920d;padding:10px 12px;margin-bottom:8px}#sp:not(.m) .men button b{font-weight:700}#sp:not(.m) .men button small{color:#6b6b6b}#sp:not(.m) .men button:hover{background:#f1f7ff}#sp:not(.m) .men button[aria-pressed=true]{background:#f1f7ff;color:#183c6a;box-shadow:inset 0 0 0 1px #bcd3eb}
#sp:not(.m) .mob button{border:0;border-radius:100px;background:#fff;box-shadow:0 3px 10px #11299214;color:#1c1c1c;font-weight:600;min-height:34px;padding:0 14px}#sp:not(.m) .mob button[aria-pressed=true]{background:#f1f7ff;color:#183c6a;box-shadow:inset 0 0 0 1px #bcd3eb}
#sp:not(.m) .top{padding:14px 18px 10px}#sp:not(.m) h1{color:#1c1c1c;font-size:21px;line-height:27px;font-weight:800}
#sp:not(.m) .b,#sp:not(.m) .b:hover{border:0;border-radius:100px;background:#eaf1fd;color:#1852aa;font-weight:700;min-height:34px;padding:4px 16px}#sp:not(.m) .b:hover{filter:brightness(.97)}#sp:not(.m) .b:active{filter:brightness(.93)}
#sp:not(.m) .b[aria-pressed=true],#sp:not(.m) .b[aria-pressed=true]:hover{background:#fafdfb;color:#1c1c1c;box-shadow:inset 0 0 0 2px #2f9e4f,0 0 0 3px #2f9e4f1f}
#sp:not(.m) .y,#sp:not(.m) .y:hover{background:linear-gradient(100deg,#1852aa,#2670d6);color:#fff;box-shadow:0 2px 12px #1852aa24}
#sp:not(.m) .b.g,#sp:not(.m) .b.g:hover,#sp:not(.m) .pan .y,#sp:not(.m) .pan .y:hover{background:linear-gradient(155deg,#f4faff,#d3e7ff);color:#193e78;border:1px solid #b9d2f0;font-weight:650;box-shadow:inset 0 1px 0 #ffffffeb,0 2px 6px #2c508407}
#sp:not(.m) .f{color:#6b6b6b}#sp:not(.m) .f>:last-child{color:#1c1c1c}#sp:not(.m) .no{color:#4a3300}#sp:not(.m) .good{color:#1d7a3a}#sp:not(.m) .gr{color:#1c1c1c;font-weight:600}#sp:not(.m) .ln{color:#1852aa;font-weight:600}
#sp:not(.m) :is(input:not([type=checkbox]):not([type=radio]),select,textarea){border:0;border-radius:11px;height:34px;padding:3px 11px;box-shadow:inset 0 0 0 1px #7fb0ee;color:#1c1c1c}#sp:not(.m) textarea{height:auto;padding:7px 11px}#sp:not(.m) :is(input:not([type=checkbox]):not([type=radio]),select,textarea):focus{box-shadow:inset 0 0 0 2px #2f78dd}#sp:not(.m) :is(input,select):is(:disabled,:read-only:not(select)){box-shadow:inset 0 0 0 1px #dcdfe6}
#sp:not(.m) select{appearance:none;-webkit-appearance:none;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%231852aa' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6'/%3E%3C/svg%3E") right 9px center/16px no-repeat!important;padding-right:30px!important}
#sp:not(.m) .mid{border:0;margin:0 18px;gap:12px;padding-bottom:12px}#sp:not(.m) .tabs{padding:0;background:#fff;border-radius:20px;box-shadow:0 3px 10px #11299214;font-size:13px;align-self:start;max-height:100%}
#sp:not(.m) .tab,#sp:not(.m) .tab:first-child{border:0;background:none}#sp:not(.m) .tab+.tab{box-shadow:inset 0 1px #edf0f4}#sp:not(.m) .tab>.t{padding:6px 6px 6px 14px;min-height:32px;line-height:17px;font-weight:600}#sp:not(.m) .tab.on{background:#eaf1fd}#sp:not(.m) .tab.on>.t{color:#1852aa}#sp:not(.m) .tab:not(.on)>.t:hover,#sp:not(.m) .tab>.pm:hover{background:#f1f7ff}#sp:not(.m) .tab>.pm{border:0;color:#1852aa}#sp:not(.m) .tab .c{color:#6b6b6b;font-weight:600}#sp:not(.m) .tab .w{background:#fff3d6;color:#4a3300;font-family:inherit}#sp:not(.m) .tab ul{color:#6b6b6b;padding:0 10px 8px 14px}
#sp:not(.m) .pan{border:0;border-radius:20px;box-shadow:0 3px 10px #11299214;padding:14px 16px;gap:11px}
#sp:not(.m) .say{border:0;border-radius:14px;background:#dfeafc;color:#1c1c1c;padding:8px 14px}#sp:not(.m) .wish{border:0;border-radius:14px;background:#fff3d6;color:#4a3300;padding:9px 14px}#sp:not(.m) .wish small{color:#4a3300}#sp:not(.m) .tw{border:0;border-radius:14px;background:#f3fbf5;padding:8px 14px}
#sp .ch{display:inline-block;background:#dff3e3;color:#1f7a30;font-weight:800;border-radius:9px;padding:1px 9px;margin-left:8px}
#sp:not(.m) .op b,#sp:not(.m) .op .th{color:#1c1c1c;font-weight:700}#sp:not(.m) .bo .f{grid-template-columns:104px minmax(0,1fr)}
#sp:not(.m) input[type=checkbox]{appearance:none;-webkit-appearance:none;width:18px;height:18px;border-radius:6px;background:#e3edfb;box-shadow:inset 0 0 0 1px #a9c9f2}#sp:not(.m) input[type=checkbox]:checked{background:#2f9e4f url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'%3E%3Cpath d='M7 13.5l4 4 8-9' fill='none' stroke='%23fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/18px no-repeat;box-shadow:none}
#sp:not(.m) .tbl{border:0}#sp:not(.m) .pan>*{flex:none}#sp:not(.m) .r{border-top-color:#edf0f4;grid-template-columns:64px 60px minmax(140px,2fr) minmax(94px,1.1fr) 74px 54px 114px 56px 62px 82px 108px 26px}#sp:not(.m) .r .su,#sp:not(.m) .r .ds,#sp:not(.m) .r .u,#sp:not(.m) .r .stk,#sp:not(.m) .r .stn{white-space:nowrap}#sp:not(.m) .r>*,#sp:not(.m) .r .del{border-left:0}#sp:not(.m) .r.h{background:#f6f6f6;color:#6b6b6b;border-radius:12px 12px 0 0}#sp:not(.m) .r .nm{font-weight:600}#sp:not(.m) .r .su{font-weight:800}#sp:not(.m) .r:not(.h):hover,#sp:not(.m) .r:focus-within{background:#f8fbff}#sp:not(.m) .r.x{background:none}#sp:not(.m) .r.bad .nm{box-shadow:none}#sp:not(.m) .r small{color:#4a3300}#sp:not(.m) .r.bad .co small{background:#fff3d6;border-radius:8px;padding:2px 8px;font-weight:600}
#sp:not(.m) .r .lim{color:#6b6b6b}#sp:not(.m) .r .lim.o{color:#c8161f}#sp:not(.m) .r .in input{border-radius:10px;box-shadow:none;font-weight:600}#sp:not(.m) .r .in input:focus{background:#fff;box-shadow:inset 0 0 0 2px #2f78dd}#sp:not(.m) .r .in input::placeholder{color:#c8161f}#sp:not(.m) .r .in input[placeholder^='0']::placeholder{color:#6b6b6b}
#sp:not(.m) .r.sk .dc input:not(:focus){background:#ffe7ec;color:#92243c;font-weight:700;height:24px;min-height:0;border-radius:8px}#sp:not(.m) .r.sk .dc{padding:0 3px}#sp:not(.m) .r.sk .ds{color:#92243c}
#sp:not(.m) .r .stk{color:#1d7a3a;font-weight:600}#sp:not(.m) .r .stn{color:#6b6b6b;font-weight:600}#sp:not(.m) .r .co{flex-wrap:wrap;gap:2px 8px;font-size:12px;line-height:16px}#sp:not(.m) .r .del button{border-radius:8px;color:#6b6b6b}#sp:not(.m) .r .del button:hover{color:#c8161f;background:#fdecec}
#sp:not(.m) .sum{border:0;background:#f6f6f6;border-radius:0 0 12px 12px;padding:9px 14px}#sp:not(.m) .sum b{font-weight:800}
#sp:not(.m) .pk{border:0;border-radius:16px;background:#fff;box-shadow:0 0 0 1px #e8ebf3,0 3px 10px #11299214;overflow:hidden}#sp:not(.m) .pk .q{padding:10px}#sp:not(.m) .pk .l,#sp:not(.m) .pk .i{border-top-color:#edf0f4}#sp:not(.m) .pk .i:hover{background:#f1f7ff}#sp:not(.m) .pk .i.ok{background:#f3fbf5}#sp:not(.m) .pk .i .go{color:#1852aa;font-weight:700}#sp:not(.m) .pk .i.ok .go{color:#1d7a3a}#sp:not(.m) .pk .i .n{font-weight:800}#sp:not(.m) .pk .i small,#sp:not(.m) .pk .mm{color:#6b6b6b}#sp:not(.m) .pk .hh{background:#dfeafc;color:#1c1c1c;font-size:13px}#sp:not(.m) .pk .stk{display:block;color:#1d7a3a;font-weight:600;font-size:12px;line-height:16px}#sp:not(.m) .pk .stn{display:block;color:#6b6b6b;font-weight:600;font-size:12px;line-height:16px}
#sp:not(.m) .low{border:0;margin:0;padding:10px 18px 12px;background:#fff;box-shadow:0 -3px 10px #11299214}#sp:not(.m) .low .red,#sp:not(.m) .low .all b small,#sp:not(.m) .msg{color:#c8161f}#sp:not(.m) .low .red{font-size:14px}#sp:not(.m) .low .red small{color:#6b6b6b}#sp:not(.m) .low .tot{color:#6b6b6b}#sp:not(.m) .low .all b{color:#1c1c1c;font-weight:800;font-size:22px}#sp:not(.m) .low .all b small{font-family:inherit}#sp:not(.m) .low .all .y{min-height:42px;font-size:15px;padding:0 30px}
@media(max-width:1180px){#sp:not(.m) .tabs{font-size:12px}#sp:not(.m) .tab>.t{padding-left:10px}}
@media(min-width:821px) and (max-width:1439px){#sp:not(.m) .r{min-width:796px;grid-template-columns:64px minmax(140px,2fr) minmax(94px,1.1fr) 74px 54px 114px 56px 62px 108px 26px}#sp:not(.m) .r>:nth-child(2),#sp:not(.m) .r>:nth-child(10){display:none}}
@media(min-width:821px) and (max-width:1290px){#sp:not(.m){grid-template-columns:0 minmax(0,1fr)}#sp:not(.m) .men{display:none}#sp:not(.m) .mob{display:flex;gap:7px;overflow-x:auto;padding:0 2px 7px;margin-bottom:4px}}
@media(min-width:821px) and (max-width:1079px){#sp:not(.m) .r{min-width:712px;grid-template-columns:58px minmax(102px,2fr) minmax(98px,1.1fr) 64px 50px 104px 52px 58px 98px 26px}#sp:not(.m) .r.h{font-size:11px}}
#sp:not(.m) .wt i{background:#1852aa1f}#sp:not(.m) .wt i::before{background:#1852aa}
#sp:not(.m) .ask{background:#1130925c}#sp:not(.m) .ask>div{border:0;border-radius:24px;box-shadow:0 10px 30px #11299224;padding:22px 24px}#sp:not(.m) .ask b{font-weight:800}#sp:not(.m) .ask .big{color:#1d7a3a}
@media(min-width:821px) and (max-width:1439px){#sp{grid-template-columns:158px minmax(0,1fr)}#sp .mid{grid-template-columns:206px minmax(0,1fr)}}
@media(min-width:821px) and (max-width:1180px){#sp{grid-template-columns:0 minmax(0,1fr)}#sp .men{display:none}#sp .mob{display:flex;gap:7px;overflow-x:auto;padding-bottom:7px;margin-bottom:4px}#sp .mob button{flex:none}#sp .mid{grid-template-columns:200px minmax(0,1fr)}}
#sp.m{grid-template:52px minmax(0,1fr) auto/minmax(0,1fr);background:#f2f4f7;color:#1f2733;font:400 16px/21px Manrope,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
#sp.m button{font-family:inherit}#sp.m .bar{background:#f2f4f7;border:0;padding:0 8px 0 16px;gap:2px}#sp.m .bar b{font-size:17px;font-weight:700;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}#sp.m .bar.in{padding-left:4px}
#sp.m .ib{border:0;background:none;min-width:44px;height:44px;padding:0 8px;font-size:20px;line-height:20px;color:#56657a;flex:none}#sp.m .bk{font-size:16px;color:#1f6fc4;padding:0 10px;white-space:nowrap}#sp.m .bk::before{content:"";display:inline-block;width:9px;height:9px;border:solid #1f6fc4;border-width:0 0 2px 2px;transform:rotate(45deg);margin:0 7px 1px 4px}
#sp.m .doc{grid-column:1;display:block;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:4px 12px 20px}#sp.m .doc>*+*{margin-top:12px}
#sp.m .cd{background:#fff;border-radius:14px;box-shadow:0 0 10px #1c335014;overflow:hidden}
#sp.m .mob{display:flex;gap:8px;overflow-x:auto;margin:0 -12px;padding:0 12px 4px;scrollbar-width:none}#sp.m .mob button{flex:none;border:0;border-radius:18px;height:36px;padding:0 14px;background:#e4e9f0;color:#44546a;font-size:14px;white-space:nowrap}#sp.m .mob button[aria-pressed=true]{background:#1f2733;color:#fff}
#sp.m .who{padding:14px 16px;display:grid;gap:5px}#sp.m .who>b,#sp.m .who input{font-size:20px;line-height:26px;font-weight:700}#sp.m .who small{font-size:14px;line-height:19px;color:#67768a}#sp.m .no{font-size:14px;line-height:19px;color:#8a5a00}#sp.m .good{color:#25834d}
#sp.m :is(input:not([type=checkbox]):not([type=radio]),select,textarea){border:0;border-radius:10px;background-color:#f1f3f7;height:42px;padding:0 12px;font-size:16px;color:#1f2733}#sp.m textarea{height:auto;padding:11px 12px;line-height:22px}#sp.m :is(input,select,textarea):focus{box-shadow:inset 0 0 0 2px #7db4ec}#sp.m input::placeholder{color:#8794a6}
#sp.m .li>button{display:grid;grid-template-columns:minmax(0,1fr) auto auto 10px;gap:0 10px;align-items:center;width:100%;min-height:52px;padding:9px 16px;border:0;background:none;text-align:left}#sp.m .li>button+button{box-shadow:inset 0 1px #edf0f4}
#sp.m .li .a{font-weight:600}#sp.m .li .a small{display:block;font-weight:400;font-size:14px;line-height:18px;color:#67768a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#sp.m .li .s{font-variant-numeric:tabular-nums;white-space:nowrap}#sp.m .li .z{color:#8794a6}#sp.m .li>button::after{content:"";width:7px;height:7px;border:solid #a9b4c2;border-width:2px 2px 0 0;transform:rotate(45deg);grid-column:4}#sp.m .li>button.dn::after{transform:rotate(135deg)}#sp.m .li>button.dn.up::after{transform:rotate(-45deg)}
#sp.m .w{min-width:22px;height:22px;border-radius:11px;background:#ffc14d;color:#4a2f00;font:700 13px/22px Arial;text-align:center;padding:0 6px}
#sp.m .ft{background:#fff;box-shadow:0 0 12px #1c33501f;padding:10px 16px calc(10px + env(safe-area-inset-bottom));display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 12px;align-items:center;z-index:2}#sp.m .ft>p{grid-column:1/-1;font-size:14px;line-height:18px}#sp.m .ft .rd{color:#c01c1c}#sp.m .ft .tt{font-size:20px;line-height:25px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}#sp.m .ft .tt small{display:block;font-size:13px;line-height:17px;font-weight:400;color:#67768a;white-space:normal}#sp.m .ft .tt small.am{color:#8a5a00}
#sp.m .b{border:0;border-radius:11px;background:#e9edf3;color:#26405f;min-height:42px;padding:6px 16px;font-size:15px;font-weight:600;white-space:normal}#sp.m .b:hover{background:#dfe5ed}#sp.m .y,#sp.m .y:hover{background:#ffd931;color:#2c2500;font-weight:700}#sp.m .ft .y{min-height:46px;padding:0 24px;font-size:17px}
#sp.m .say{border:0;background:none;padding:0 4px;color:#56657a;font-size:15px;line-height:20px}#sp.m .say b{font-weight:400}
#sp.m .wish{border:0;border-radius:14px;background:#fff3d6;padding:12px 16px;gap:10px}#sp.m .wish>span{flex-basis:100%;font-weight:600}#sp.m .wish small{font-weight:400;font-size:14px;line-height:19px}
#sp.m .it+.it{box-shadow:inset 0 1px #edf0f4}#sp.m .it>.hb{display:grid;grid-template-columns:minmax(0,1fr) auto 10px;gap:3px 10px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:12px 16px}#sp.m .it>.hb::after{content:"";width:7px;height:7px;border:solid #a9b4c2;border-width:0 2px 2px 0;transform:translateY(-2px) rotate(45deg)}#sp.m .it>.hb[aria-expanded=true]::after{transform:translateY(2px) rotate(225deg)}#sp.m .it .nm{grid-column:1/-1;font-weight:600;overflow-wrap:anywhere}#sp.m .it .q{color:#67768a;font-size:15px}#sp.m .it .su{font-variant-numeric:tabular-nums;font-weight:700}#sp.m .it.x :is(.nm,.q,.su){color:#9aa5b3;text-decoration:line-through;font-weight:400}
#sp.m .it .ht{display:flex;flex-wrap:wrap;gap:2px 12px;padding:0 16px 12px;margin-top:-6px;font-size:14px;line-height:19px;color:#8a5a00}#sp.m .it .ht:empty{display:none}#sp.m .ln{color:#1f6fc4;text-decoration:none;font-weight:600;min-height:28px;font-size:15px}
#sp.m .ed{padding:2px 16px 14px;display:grid;gap:8px}#sp.m .fl{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,56%);gap:4px 12px;align-items:center;min-height:42px;color:#56657a;font-size:15px}#sp.m .fl.wi{grid-template-columns:78px minmax(0,1fr)}#sp.m .fl>:nth-child(2){color:#1f2733}#sp.m .fl small{grid-column:1/-1;font-size:14px;line-height:18px;color:#67768a}#sp.m .fl small:empty{display:none}#sp.m .fl small.o{color:#c01c1c}#sp.m .fl .v{text-align:right;font-size:16px;font-variant-numeric:tabular-nums}#sp.m .fl input:not([type=checkbox]){text-align:right}
#sp.m .st{display:grid;grid-template-columns:42px minmax(0,1fr) 42px;gap:6px}#sp.m .st button{border:0;border-radius:10px;background:#e9edf3;color:#26405f;font-size:22px;line-height:22px;padding:0}#sp.m .st input{text-align:center!important;padding:0 4px!important}
#sp.m .tb{gap:8px}#sp.m .pd{padding:12px 16px;display:grid;gap:8px}#sp.m .pd>p{font-size:14px;line-height:19px;color:#67768a}#sp.m .pd>p b{color:#1f2733;font-size:16px;line-height:21px;font-weight:600}
#sp.m .sg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;background:#edf0f4;border-radius:12px;padding:3px}#sp.m .sg button{border:0;border-radius:10px;background:none;min-height:42px;padding:5px 2px;font-size:15px;line-height:19px;color:#44546a}#sp.m .sg button small{display:block;font-size:13px;line-height:16px;color:#67768a;font-variant-numeric:tabular-nums}#sp.m .sg button[aria-pressed=true]{background:#fff;font-weight:700;color:#1f2733;box-shadow:0 0 6px #1c33501f}
#sp.m label.fl{cursor:pointer}#sp.m label.fl input{justify-self:end;width:22px;height:22px;accent-color:#25834d}
#sp.m .pk{border:0;background:none}#sp.m .pk .q{display:block;padding:0}#sp.m .pk .q .b{display:none}#sp.m .pk .q input{background-color:#fff!important;height:46px!important;box-shadow:0 0 10px #1c335014}#sp.m .pk .l{max-height:none;overflow:hidden;border:0;margin-top:12px;background:#fff;border-radius:14px;box-shadow:0 0 10px #1c335014}
#sp.m .pk .i{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"n n" "a p";padding:11px 16px;gap:2px 12px;border-color:#edf0f4}#sp.m .pk .i:hover{background:none}#sp.m .pk .i:active,#sp.m .li>button:active,#sp.m .it>.hb:active{background:#f1f5fa}#sp.m .pk .i>*{padding:0}#sp.m .pk .i>:nth-child(1){grid-area:a;color:#67768a;font-size:14px}#sp.m .pk .i>:nth-child(2){grid-area:n;font-weight:600}#sp.m .pk .i small{font-weight:400;font-size:14px;line-height:19px;color:#67768a}#sp.m .pk .i .n{grid-area:p}#sp.m .pk .i .go{display:none}#sp.m .pk .i.ok .n::after{content:" ✓";color:#25834d;font-weight:700}#sp.m .pk .hh{background:none;color:#67768a;font-size:14px;line-height:19px;padding:12px 16px 6px}#sp.m .pk .mm{padding:16px;color:#67768a}#sp.m .pk .l>.b{margin:10px 16px 14px}
#sp.m .ask{padding:16px 12px;place-items:end stretch}#sp.m .ask>div{border:0;border-radius:18px;max-width:none;padding:20px 18px calc(18px + env(safe-area-inset-bottom));font-size:16px;line-height:22px}#sp.m .ask b{font-size:18px;line-height:24px;font-weight:700}#sp.m .ask .big{font-size:24px;line-height:30px}#sp.m .ask .tb{display:grid;gap:8px;justify-content:stretch;align-items:stretch}#sp.m .ask .b{min-height:46px;text-align:center}#sp.m .ask input{width:100%!important}
/* внутри раздела: вид Franmer Shop */
#sp.m.sec{background:#f6f6f6;color:#1c1c1c}#sp.m.sec .bar{background:#f6f6f6}#sp.m.sec .bk{color:#1852aa}#sp.m.sec .bk::before{border-color:#1852aa}
#sp.m.sec .cd,#sp.m.sec .pk .l{border-radius:24px;box-shadow:0 3px 10px #11299214}
#sp.m.sec .b,#sp.m.sec .b:hover{border:0;border-radius:100px;background:#eaf1fd;color:#1852aa;font-weight:700}#sp.m.sec .b:active{filter:brightness(.93)}
#sp.m.sec .b.g,#sp.m.sec .b.g:hover,#sp.m.sec .doc .b.y,#sp.m.sec .doc .b.y:hover{background:linear-gradient(155deg,#f4faff,#d3e7ff);color:#193e78;border:1px solid #b9d2f0;font-weight:650;box-shadow:inset 0 1px 0 #ffffffeb,0 2px 6px #2c508407}
#sp.m.sec .ft .b.go,#sp.m.sec .ft .b.go:hover,#sp.m.sec .ask .b.y,#sp.m.sec .ask .b.y:hover{background:linear-gradient(100deg,#1852aa,#2670d6);color:#fff;border:0;font-weight:700;box-shadow:0 2px 12px #1852aa24;padding:0 26px;min-height:46px}
#sp.m.sec .b.dl,#sp.m.sec .b.dl:hover{background:none;color:#6b6b6b;font-weight:500;text-decoration:underline;padding:6px 8px}
#sp.m.sec .say{background:#dfeafc;color:#1c1c1c;border-radius:18px;padding:10px 16px}#sp.m.sec .wish{border-radius:18px;color:#4a3300}#sp.m.sec .wish small{color:#4a3300}
#sp.m.sec .pd>p,#sp.m.sec .fl small:not(.o),#sp.m.sec .li .a small,#sp.m.sec .it .q,#sp.m.sec .ft .tt small,#sp.m.sec .pk .i small,#sp.m.sec .pk .i>:nth-child(1),#sp.m.sec .pk .hh,#sp.m.sec .pk .mm{color:#6b6b6b}#sp.m.sec .fl,#sp.m.sec .fl>:nth-child(2),#sp.m.sec .pd>p b{color:#1c1c1c}#sp.m.sec .fl>:first-child{font-weight:600}#sp.m.sec .fl small.o{color:#c8161f}#sp.m.sec .ln{color:#1852aa}
#sp.m.sec .doc :is(input:not([type=checkbox]):not([type=radio]),select,textarea){background-color:#fff;border-radius:13px;box-shadow:inset 0 0 0 1px #7fb0ee;color:#1c1c1c}#sp.m.sec .doc :is(input:not([type=checkbox]),select,textarea):focus{box-shadow:inset 0 0 0 2px #2f78dd}#sp.m.sec .doc :is(select,input):disabled{box-shadow:inset 0 0 0 1px #dcdfe6;color:#6b6b6b}
#sp.m.sec select{appearance:none;-webkit-appearance:none;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%231852aa' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6'/%3E%3C/svg%3E") right 11px center/18px no-repeat!important;padding-right:34px}
#sp.m.sec .st{grid-template-columns:42px minmax(0,1fr) 42px;gap:0;background:linear-gradient(150deg,#f3f8fe,#e5effc);border-radius:24px;box-shadow:inset 0 0 0 1px #ccddf2}#sp.m.sec .st button{height:42px;border-radius:50%;background:radial-gradient(circle closest-side,#fff 74%,#c5d8f1 78%,transparent 82%);color:#225390}#sp.m.sec .doc .fl .st input:not([type=checkbox]):not([type=radio]),#sp.m.sec .doc .fl .st input:not([type=checkbox]):focus{background:none;box-shadow:none;color:#173960;font-weight:650}#sp.m.sec .st:focus-within{box-shadow:inset 0 0 0 2px #2f78dd}
#sp.m.sec .sg{background:none;padding:0;gap:8px}#sp.m.sec .sg button{background:#fff;color:#1c1c1c;font-weight:600;border-radius:18px;box-shadow:inset 0 0 0 1px #a9c9f2;min-height:48px}#sp.m.sec .sg button small{color:#6b6b6b;font-weight:500}#sp.m.sec .sg button[aria-pressed=true]{background:#fafdfb;color:#1c1c1c;font-weight:800;box-shadow:inset 0 0 0 2px #2f9e4f,0 0 0 3px #2f9e4f1f}
#sp.m.sec label.fl input{appearance:none;-webkit-appearance:none;width:26px;height:26px;border-radius:9px;background:#e3edfb;box-shadow:inset 0 0 0 1px #a9c9f2}#sp.m.sec label.fl input:checked{background:#2f9e4f url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'%3E%3Cpath d='M7 13.5l4 4 8-9' fill='none' stroke='%23fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/26px no-repeat;box-shadow:none}
#sp.m.sec .it>.hb{grid-template-columns:minmax(0,1fr) auto 18px}#sp.m.sec .it>.hb::after,#sp.m.sec .li>button.dn::after{width:18px;height:18px;border:0;transform:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%231852aa' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6'/%3E%3C/svg%3E") center/18px no-repeat}#sp.m.sec .li>button.dn{grid-template-columns:minmax(0,1fr) auto auto 18px}#sp.m.sec .it>.hb[aria-expanded=true]::after,#sp.m.sec .li>button.dn.up::after{transform:rotate(180deg)}
#sp.m.sec .it .su,#sp.m.sec .ft .tt,#sp.m.sec .pk .i .n{font-weight:800}#sp.m.sec .ft .tt small{font-weight:500}#sp.m.sec .it .q s{color:#34465b;text-decoration:line-through #d13b49;white-space:nowrap}#sp.m.sec .it.x .q s,#sp.m.sec .it.x .sdt{display:none}
#sp.m .sdt{display:inline-block;font-weight:700;font-size:13px;line-height:19px;color:#92243c;background:#ffe7ec;border-radius:8px;padding:1px 6px;white-space:nowrap}#sp.m .stk{color:#1d7a3a;font-weight:600}#sp.m .stn{color:#6b6b6b;font-weight:600}
#sp.m.sec .it .ht{gap:6px 12px;margin-top:-4px;align-items:center}#sp.m.sec .it .ht .ak{background:#fff3d6;color:#4a3300;font-weight:600;border-radius:10px;padding:3px 10px}
#sp.m.sec .pd>p .ch{display:inline-block;background:#dff3e3;color:#1f7a30;font-weight:800;border-radius:9px;padding:1px 9px;margin-left:8px}#sp.m.sec .pd>p .pr{color:#1c1c1c;font-weight:800;font-size:16px}#sp.m.sec .pk .i.ok .n::after{color:#2f9e4f}#sp.m.sec .pk .i .stk,#sp.m.sec .pk .i .stn{display:block;font-size:14px;line-height:19px}#sp.m.sec .pk .i .stk{color:#1d7a3a;font-weight:600}
#frQuote .spNew,.frDesk #frQuote .spNew{display:grid;gap:1px;width:100%;box-sizing:border-box;margin:2px 0 12px;padding:10px 40px 10px 16px;border:1px solid #b9d2f0;border-radius:18px;text-align:left;font:inherit;color:#193e78;cursor:pointer;position:relative;background:linear-gradient(155deg,#f4faff,#d3e7ff);box-shadow:inset 0 1px 0 #ffffffeb,0 2px 6px #2c508407}#frQuote .spNew b{font-size:15px;line-height:20px;font-weight:650}#frQuote .spNew small{font-size:13px;line-height:18px;font-weight:500;color:#4d6687}#frQuote .spNew::after{content:'';position:absolute;right:18px;top:50%;width:8px;height:8px;margin-top:-4px;border:solid #1852aa;border-width:2px 2px 0 0;transform:rotate(45deg)}.frDesk #frQuote .spNew:hover{background:#d2e6ff}#frQuote .spNew:active{filter:brightness(.93)}

/* первый экран телефона в цветах franmer-shop.ru */
#sp.m:not(.sec),#sp.m:not(.sec) .bar{background:#f6f6f6;color:#1c1c1c}#sp.m:not(.sec) .bar b{font-weight:800}#sp.m:not(.sec) .cd{border-radius:24px;box-shadow:0 3px 10px #11299214}
#sp.m:not(.sec) .mob button{background:#fff;color:#1c1c1c;font-weight:600;box-shadow:0 3px 10px #11299214}#sp.m:not(.sec) .mob{padding-bottom:12px;margin-bottom:-8px}#sp.m:not(.sec) .mob button[aria-pressed=true]{background:#f1f7ff;color:#183c6a;box-shadow:inset 0 0 0 1px #bcd3eb}
#sp.m:not(.sec) .who>b{font-weight:800}#sp.m:not(.sec) .who small,#sp.m:not(.sec) .li .a small,#sp.m:not(.sec) .ft .tt small,#sp.m:not(.sec) .li .z{color:#6b6b6b}#sp.m:not(.sec) .no,#sp.m:not(.sec) .ft .tt small.am{color:#7a5200}#sp.m:not(.sec) .good{color:#1d7a3a}
#sp.m:not(.sec) .li .s{font-weight:800}#sp.m:not(.sec) .li .s.z{font-weight:500}#sp.m:not(.sec) .li>button::after{border-color:#1852aa}#sp.m:not(.sec) .li>button:active{background:#f1f7ff}#sp.m:not(.sec) .w{background:#fff3d6;color:#4a3300;font-family:inherit}
#sp.m:not(.sec) :is(input:not([type=checkbox]):not([type=radio]),select,textarea){border-radius:14px;background-color:#fff;box-shadow:inset 0 0 0 1px #7fb0ee;color:#1c1c1c}#sp.m:not(.sec) :is(input,select,textarea):focus{box-shadow:inset 0 0 0 2px #2f78dd}#sp.m:not(.sec) input::placeholder,#sp.m:not(.sec) textarea::placeholder{color:#6b6b6b}
#sp.m:not(.sec) .b,#sp.m:not(.sec) .b:hover{border-radius:100px;background:#eaf1fd;color:#1852aa;font-weight:700}#sp.m:not(.sec) .y,#sp.m:not(.sec) .y:hover{background:linear-gradient(100deg,#1852aa,#2670d6);color:#fff;box-shadow:0 2px 12px #1852aa24}
#sp.m:not(.sec) .ft{box-shadow:0 -3px 10px #11299214}#sp.m:not(.sec) .ft .tt{font-weight:800}#sp.m:not(.sec) .ft .rd,#sp.m:not(.sec) .msg{color:#c8161f}#sp.m:not(.sec) .say{color:#1c1c1c}#sp.m:not(.sec) .wish{color:#4a3300}#sp.m:not(.sec) .ln{color:#1852aa}
#sp.m:not(.sec) .ask>div{border-radius:24px}#sp.m:not(.sec) .ask b{font-weight:800}#sp.m:not(.sec) .ask .big{color:#1d7a3a}
@media print{#sp,#spDot{display:none}}`;
document.head.append(css);
async function api(q,body,ms){
 if(!anSession())return {ok:false,message:'Войдите заново.'};
 const of=q==='sp=open'&&(window.frOffice===1||window.frOffice===2)?'&office='+window.frOffice:'';
 const r=await anFetch('/rectr?'+q+of,ms||60000,new AbortController().signal,{method:'POST',body:JSON.stringify(body),headers:{'X-Code':anActor.c,'Content-Type':'application/json'}});
 return r?.denied?{ok:false,denied:1,message:'Для этого входа создание КП закрыто.'}:r
}
const EQ=new Set(['Рециркуляция','ПодогревВоды','Обеззараживание','Электрооборудование','УборкаЧаши','Аксессуары','Комплектующие']);
const LV={1:'Дешёвое',2:'Среднее',3:'Дорогое'},ZN={1:'4 × 2,5 м',2:'5 × 3 м',3:'6 × 3 м',4:'8 × 3,5 м',5:'12 × 4 м'},OPN={t3:'3 см',t5:'5 см',t15:'1,5 см'};
const all=new Map(); /* черновики по звонкам, живут, пока открыта страница; правки ещё и в памяти браузера */
let root=null,host=null,S=null,busy=false,calls=[],dead=new Set(),back=null;
const phone=()=>matchMedia('(max-width:820px)').matches;
/* кому экран открыт, решает сервер (sp=may): сейчас владелец и имитации. Остальным ни кружка, ни подготовки, прежний виджет */
let may=0;(async()=>{for(let i=0;i<40&&!may;i++){const r=await api('sp=may',{},15000);if(r?.ok){may=r.on;break}if(r?.denied)break;await nap(15000)}if(may)place()})();
/* ---------- кружок слева от виджета ---------- */
const dot=el('button');dot.id='spDot';dot.hidden=true;const dn=document.createTextNode(''),dt=el('span','Открыть готовые КП');dot.append(dn,dt);dot.onclick=()=>open();document.body.append(dot);
function place(){
 if(!may)return;const L=window.frZv?.state?.().calls;if(Array.isArray(L))calls=L.filter(c=>!dead.has(c.id));
 const off=!calls.length||!!root;if(dot.hidden!==off)dot.hidden=off;if(off)return;
 const n=String(calls.length);if(dn.data!==n){dn.data=n;dot.setAttribute('aria-label','Готовые КП по звонкам: '+n+'. Открыть')}
 const w=document.querySelector('.frDesk')?.getBoundingClientRect(),x=w?w.left-60:-1,l=w&&x>=6;
 dot.style.left=(l?x:10)+'px';dot.style.top=l?Math.max(16,Math.min(innerHeight-70,w.top+64))+'px':'auto';dot.style.bottom=l?'auto':'calc(16px + env(safe-area-inset-bottom))';dot.classList.toggle('l',!!l&&x>190)
}
setInterval(place,700);
let pre=0;setInterval(()=>{ /* первый звонок готов до нажатия, остальные по одному, когда экран открыт */
 if(!may||document.hidden||pre>Date.now()||!calls.length||[...all.values()].some(x=>x.st==='wait'))return;const c=root?calls.find(c=>!all.has(c.id)):all.has(calls[0].id)?0:calls[0];if(c){pre=Date.now()+(root?1500:60000);load(c.id,0,1)}},1500);addEventListener('resize',place);addEventListener('scroll',place,{passive:true});
/* ---------- без звонка: та же спецификация, строк нет. Кнопка стоит в «Создать КП» над прежним окном ---------- */
const BL='0'.repeat(16),isB=x=>x?.id===BL;
const lst=()=>isB(S)||all.has(BL)?[...calls,{id:BL,name:'Без звонка'}]:calls;
const callT=c=>isB(c)?'пустая спецификация':when(c)+', '+c.min+' '+pl(c.min,'минута','минуты','минут');
const wipe=()=>isB(S)?['Очистить',()=>ask('Очистить эту спецификацию?','Черновик пропадёт, в 1С ничего не изменится.',[['Очистить',()=>{drop(BL);load(BL,1)},1],['Оставить']])]:['Убрать звонок',()=>ask('Убрать этот звонок из списка?','Черновик пропадёт, в 1С ничего не изменится.',[['Убрать',()=>gone(S.id,1),1],['Оставить']])];
setInterval(()=>{const h=document.getElementById('frQuote');if(!may||!h||h.querySelector('.spNew'))return;const b=el('button',null,'spNew');b.type='button';add(b,el('b','Большой экран, как в 1С'),el('small','Пустая спецификация, звонок не нужен'));b.onclick=()=>open(BL);const m=h.querySelector('summary');m?m.after(b):h.prepend(b)},700);
/* ---------- черновик ---------- */
const KEY='fr-sp1';const mem=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}};
let sv=0;function keep(){clearTimeout(sv);const s=S;sv=setTimeout(()=>{if(!s?.touched)return;try{const m=mem();m[s.id]={t:Date.now(),v:Object.fromEntries(['rows','name','ck','make','clients','asked','note','loc','dist','col','beton','pereliv','z','lv','bowl','wish','by','own'].map(k=>[k,s[k]]))};for(const k of Object.keys(m).sort((a,b)=>m[b].t-m[a].t).slice(25))delete m[k];localStorage.setItem(KEY,JSON.stringify(m))}catch{}},300)}
const drop=id=>{try{const m=mem();delete m[id];localStorage.setItem(KEY,JSON.stringify(m))}catch{}};
let seq=1;const R=(x,o)=>({d:0,x:0,own:0,...x,...o,i:seq++});
const secs=()=>S.d.sec,sname=c=>secs().find(s=>s.c===c)?.n||c;
const auto=r=>r.sv&&'mpwz'.includes(r.sv)&&!r.man;
const price=r=>auto(r)?mont()[r.sv]:r.p||r.own||0;
const disc=r=>{const v=Math.round(price(r)*(r.q||0)*(r.d||0)*100)/10000;return r.d?Math.ceil(Math.round(v*10000)/10000):0};
const sum=r=>Math.round((price(r)*(r.q||0)-disc(r))*100)/100;
const live=r=>!r.x;
function mont(){ /* правило 1С, сверено с четырьмя КП. Скидка на монтаж не влияет, отменённые строки не входят */
 let a=[0,0,0],u=0,km=0;const k=S.d.kurs;for(const r of S.rows){if(r.x)continue;if(r.sv==='k')km=r.q||0;if(r.sv)continue;const v=(r.p||r.own||0)*(r.q||0);(r.pc||[]).forEach((c,i)=>a[i]+=v*c/100);u+=(r.q||0)*(r.z||0)}
 const h=km>50?30*(km-51):0,f=x=>x&&k?Math.round((x+h)*85/k):0;return {m:f(a[0]),p:f(a[1]),w:f(a[2]),z:u?Math.round(85*u+h):0}
}
const total=f=>Math.round(S.rows.filter(r=>live(r)&&(!f||f(r))).reduce((s,r)=>s+sum(r)*100,0))/100;
const nop=()=>S.rows.filter(r=>live(r)&&!price(r)&&(!r.sv||r.sv==='b'));
const theBowl=()=>S.rows.find(r=>r.bowl&&live(r))||S.rows.find(r=>r.bowl);
function touch(){S.touched=1;S.rid=S.sent?uid():S.rid;S.sent=0;S.zero=0;keep()}
function service(){ /* доставка чаши и строки 1С следуют за чашей */
 const b=theBowl(),d=S.rows.find(r=>r.sv==='b');
 if(b&&!d)S.rows.splice(S.rows.indexOf(b)+1,0,R({k:S.d.dbn,n:'Доставка чаши до объекта',a:'',u:'компл',sec:'Чаша',q:1,p:S.bowl?.del||null,pc:[0,0,0],z:0,sv:'b'}));
 else if(d&&!b)S.rows=S.rows.filter(r=>r!==d&&!r.opt);
 else if(d&&S.bowl&&S.bowl.k===b.k){d.p=S.bowl.del||null}
 if(S.bowl&&b&&S.bowl.k===b.k)for(const r of S.rows)if(r.opt)r.p=S.bowl.o[r.opt]||null;
 const roll=S.rows.some(r=>!r.sv&&live(r)&&/сматыва/i.test(r.n)),s=S.rows.find(r=>r.sv==='s');if(s&&!s.hand)s.x=roll?0:1
}
function build(d,id){
 const c=calls.find(x=>x.id===id)||{id,at:'',min:0};
 const s={id,c,d,at:Date.now(),st:'ok',rid:uid(),name:d.name||'',ck:'',make:0,clients:d.clients||[],asked:norm(d.name),note:d.note||'',loc:'',dist:0,col:'',beton:0,pereliv:0,z:d.z||0,lv:d.lv||0,sets:d.sets||{},setz:d.z||0,bowl:d.bowl||null,wish:d.wish||[],by:d.by||[],rows:[],open:new Set(),sel:'Чаша',test:d.test||0,own:0};
 s.rows=d.rows.map(r=>R(r));if(s.lv)s.rows.push(...(s.sets[s.lv]||[]).map(r=>R(r)));s.rows.push(...(d.svc||[]).map(r=>R(r)));
 if(s.bowl?.col?.length===1&&!s.rows.find(r=>r.bowl)?.ask)s.col=s.bowl.col[0].k;
 const m=mem()[id];if(m?.v&&Date.now()-m.t<9e8){Object.assign(s,m.v);s.rows=m.v.rows.map(r=>R(r));s.touched=1;s.was=1}
 else s.loc=d.loc||'';
 return s
}
function match(){const s=S;if(s.test){s.ck=s.clients[0]?.k||'';return}if(s.ck||s.make)return;const e=s.clients.filter(c=>norm(c.n)===norm(s.name));if(e.length===1)s.ck=e[0].k}
async function load(id,again,quiet){ /* quiet: готовим заранее, пока экран закрыт */
 const h=all.get(id);if(h&&h.st==='ok'&&!h.touched&&Date.now()-h.at>18e5)again=1;if(quiet&&h)return;if(h&&h.st==='ok'&&!again){S=h;draw();return}
 if(h&&h.st==='wait'){S=h;draw();return}
 const s={id,st:'wait',t0:Date.now(),say:'Подбираю товары'};all.set(id,s);if(!quiet){S=s;draw()}
 const w=uid();let miss=0,seen=0,r=null;
 for(;;){
  r=await api('sp=open',{id,w},9000);
  if(r&&!r.wait)break;
  if(r){seen=1;miss=0;s.say=r.say||s.say}else{miss++;s.say=navigator.onLine===false?'Нет интернета, жду связь':'Связь прервалась, пробую ещё раз'}
  if(S===s)tick();
  if(Date.now()-s.t0>70000){r={ok:false,message:miss?'Нет связи с сервером. Проверьте интернет.':'1С отвечает слишком долго.'};break}
  await nap(r?200:1200)
 }
 if(!r?.ok||!r.sec){const e={id,st:'err',err:r?.message||'Сервер не ответил.'};if(quiet&&S!==s){all.delete(id);return}all.set(id,e);if(S===s){S=e;draw()}return}
 const cur=S;const n=build(r,id);all.set(id,n);S=n;match();service();const f=secs().find(x=>need(x.c).length||x.c==='Чаша'&&(n.by.length&&!theBowl()));n.sel=f?.c||(n.rows.some(z=>z.sec==='Чаша')?'Чаша':n.rows.find(z=>live(z)&&!z.sv)?.sec||'Чаша');n.open=new Set();if(!phone()&&n.sel==='Чаша'&&!theBowl()&&(n.by.length||id===BL&&!n.touched)&&!n.by.some(y=>y.mod?.length))n.find={sec:'Чаша',q:''};
 if(cur===s){S=n;draw()}else S=cur
}
const need=c=>[...S.wish.filter(w=>!w.no&&(w.sec||'Чаша')===c),...S.rows.filter(r=>r.sec===c&&live(r)&&(r.ask||!price(r)&&(!r.sv||r.sv==='b'))),...(c==='Чаша'&&S.by.length&&!theBowl()?S.by.slice(0,1):[])];
/* ---------- вид ---------- */
const btn=(t,f,c)=>{const b=el('button',t,'b'+(c?' '+c:''));b.onclick=f;return b};
const when=c=>(c.day?c.day+' в ':'сегодня в ')+c.at;
function open(id){
 if(!may)return;place();if(!calls.length&&!id)return;
 if(!root){back=document.activeElement;host=el('div');host.id='spHost';host.style.cssText='all:initial;position:fixed;inset:0;z-index:2147483000';const sh=host.attachShadow({mode:'open'}),st=el('style');st.textContent=css.textContent;root=el('section');root.id='sp';sh.append(st,root);root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Спецификация: КП по звонку');document.body.append(host);document.documentElement.classList.add('spOn');history.pushState({sp:1},'')}
 place();load(id||S?.id&&calls.some(c=>c.id===S.id)&&S.id||calls[0].id)
}
function close(pop){if(!root||busy)return;keep();host.remove();root=host=null;document.documentElement.classList.remove('spOn');if(!pop&&history.state?.sp)history.back();place();back?.focus?.()}
addEventListener('popstate',()=>{if(root){if(busy||S?.ph&&S.st==='ok'&&(S.sheet||S.find)){history.pushState({sp:1},'');if(!busy)mback();return}close(1)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&root){if(root.querySelector('.ask')){root.querySelector('.ask').remove();return}if(S?.ph&&S.st==='ok'&&S.sheet){mback();return}if(S?.find){S.find=null;panel();return}close()}});
function tick(){const e=root?.querySelector('.wt b');if(e&&S?.st==='wait'){e.textContent=S.say;root.querySelector('.wt small').textContent=Math.floor((Date.now()-S.t0)/1000)+' с'}}
setInterval(()=>{if(root)tick()},500);
function draw(){
 if(!root)return;root.replaceChildren();root.className=phone()?'m':'';if(phone())return mdraw();
 const bar=el('div',null,'bar'),x=btn('Свернуть ✕',()=>close());x.className='cl';add(bar,el('b',isB(S)?'Новое КП':'КП по звонкам'),el('span','Черновики. В 1С попадут после кнопки «Создать»'),x);
 const list=()=>lst().map(c=>{const h=all.get(c.id),b=el('button'),nm=h?.st==='ok'&&h.name&&!isB(c)?h.name:c.name||'Имя не назвали';add(b,el('b',nm),el('small',callT(c)+(h?.touched?', с вашими правками':'')));b.setAttribute('aria-pressed',String(c.id===S?.id));b.onclick=()=>{if(!busy&&c.id!==S.id){keep();load(c.id)}};return b});
 const men=el('div',null,'men');add(men,el('p',calls.length?'Готово к отправке: '+calls.length:'Звонков о КП нет'),...list());
 const doc=el('div',null,'doc');add(root,bar,men,doc);
 const mob=el('div',null,'mob');if(lst().length>1)for(const c of lst()){const b=btn(isB(c)?'Без звонка':(c.day?c.day+' ':'')+c.at+' · '+((all.get(c.id)?.name||c.name||'без имени').split(' ')[0]),()=>{if(!busy&&c.id!==S.id){keep();load(c.id)}});b.setAttribute('aria-pressed',String(c.id===S?.id));mob.append(b)}
 if(S.st==='wait'){const w=el('div',null,'wt');add(w,el('b',S.say),el('i'),el('small',''));w.setAttribute('role','status');const t=el('div',null,'top');add(t,mob);add(doc,t,w);tick();return}
 if(S.st==='err'){const w=el('div',null,'wt'),t=el('div',null,'top');add(w,el('b',S.err),btn('Повторить',()=>load(S.id,1),'y'));add(t,mob);add(doc,t,w);return}
 const top=el('div',null,'top'),h=el('h1');S.h1=h;add(top,mob,h);
 const tb=el('div',null,'tb');add(tb,phone()?null:btn('Создать',()=>write(),'y'),btn('Установить скидку',()=>discAll()),btn(...wipe()));
 S.was&&add(tb,btn('Вернуть, как было',()=>{drop(S.id);load(S.id,1)}));
 const m=el('p','','msg');m.setAttribute('role','alert');S.msg=m;add(top,tb,m,head());
 const mid=el('div',null,'mid'),tabs=el('div',null,'tabs'),pan=el('div',null,'pan');S.tabs=tabs;S.pan=pan;add(mid,tabs);if(!phone())add(mid,pan);
 add(doc,top,mid,foot());panel();title()
}
addEventListener('resize',()=>{if(root&&S?.st==='ok'&&S.ph!==phone()&&!busy)draw()});
const title=()=>{S.h1.textContent=isB(S)&&!S.name.trim()?'Новая спецификация':(S.name.trim()||'Клиент не назван')+': спецификация (новая)'};
const f=(l,e)=>add(el('div',null,'f'),el('span',l),e);
function client(){
 const cl=el('div'),i=el('input');cl.style.cssText='display:grid;gap:4px;min-width:0';i.value=S.test?'Тест Claude':S.name;i.maxLength=98;i.placeholder='Имя клиента';i.setAttribute('aria-label','Контрагент');i.readOnly=!!S.test;
 const nt=el('div');nt.style.cssText='display:grid;gap:4px';
 const paint=()=>{ /* кто это в 1С */
  nt.replaceChildren();title();if(S.test){add(nt,el('p',S.d.fix?.bad||(S.ph?'Проба: запишу в КП № '+S.d.fix?.num+' офиса Б':0)||'Проба: запишу в КП № '+S.d.fix?.num+' офиса Б на «Тест Claude», прежние строки заменятся.'+(isB(S)?'':' Клиент по разговору: '+(S.name||'не назван')),'no'));return}
  if(S.d.away)add(nt,el('p','По номеру телефона это клиент другого офиса. Уточните у руководителя.','no'));
  if(!S.name.trim()){add(nt,el('p','Впишите имя клиента','no'));return}
  if(norm(S.name)!==S.asked){add(nt,el('p','Проверю в 1С…','no'));return}
  if(S.clients.length){const s=el('select');s.setAttribute('aria-label','Клиент в 1С');const o=(v,t)=>{const e=el('option',t);e.value=v;s.append(e)};o('','Похожие в 1С: выберите');for(const c of S.clients)o(c.k,c.n+(c.s?' · КП № '+c.s:''));o('new','Это новый клиент');s.value=S.make?'new':S.ck;
   s.onchange=()=>{S.make=s.value==='new'?1:0;S.ck=S.make?'':s.value;const c=S.clients.find(x=>x.k===S.ck);if(c){S.name=c.n;S.asked=norm(c.n);i.value=c.n}touch();paint()};
   if(S.ck){const c=S.clients.find(x=>x.k===S.ck);add(nt,el('p','Есть в 1С'+(c?.s?', последнее КП № '+c.s:''),'no good'))}if(!S.ck||S.clients.length>1)add(nt,s);return}
  add(nt,el('p',S.other||S.d.other?/\s/.test(S.name.trim())?'Похожего клиента ведёт другой офис. Уточните имя.':'Допишите фамилию: по одному имени клиента в 1С не узнать.':'В 1С его ещё нет. Заведу после вашего «да».','no'))
 };
 let tm=0;i.oninput=()=>{S.name=i.value;S.ck='';S.make=0;touch();paint();clearTimeout(tm);tm=setTimeout(async()=>{if(await find())paint()},900)};S.paintCl=paint;add(cl,i,nt);paint();
 return cl
}
function place1(){
 const lc=el('select');for(const [v,t] of [['','Не указано'],['Улица','Улица'],['Помещение','Помещение']]){const o=el('option',t);o.value=v;lc.append(o)}lc.value=S.loc;lc.onchange=()=>{S.loc=lc.value;touch()};S.lc=lc;
 return lc
}
function head(){
 S.ph=phone();const w=el('div',null,'hd'),a=el('div'),b=el('div');b.className='hr';a.style.cssText=b.style.cssText='display:grid;gap:4px;align-content:start;min-width:0';
 const cl=client(),lc=place1();
 add(a,f('Состояние:',el('span','Интересующийся')),f('Контрагент:',cl));
 const c=S.c;add(b,f('Номер:',el('span',S.test?S.d.fix?.num||'24067':'появится после «Создать»')),f('Звонок:',el('span',isB(c)?'нет, пустая спецификация':callT(c))));
 if(S.d.ld?.say)0;
 const z=add(w,a,b);if(S.d.ld?.say&&!/^Заявк\S* с сайта по этому номеру нет/.test(S.d.ld.say)){const q=f('Заявка:',el('span',S.d.ld.say+(S.d.ld.ask?'. '+S.d.ld.ask:'')));q.className='f zy';z.append(q)}return z
}
async function find(){
 const p=S,w=p.name.trim();if(p.test||!w||norm(w)===p.asked)return true;
 const r=await api('mk=plan',{who:w},45000);if(p!==S||norm(p.name)!==norm(w))return false;
 if(!r?.ok){say(r?.message||'1С не ответила. Повторите.');return false}
 p.clients=r.clients||[];p.other=r.other||0;p.asked=norm(w);match();return true
}
const say=t=>{if(S?.msg){S.msg.textContent=t||'';if(t)S.msg.scrollIntoView({block:'nearest'})}};
function foot(){
 const w=el('div',null,'low'),l=el('div'),r=el('div',null,'rt'),cm=el('div',null,'com'),t=el('textarea');l.style.cssText='display:grid;gap:8px;min-width:0';t.rows=2;t.maxLength=900;t.value=S.note;t.placeholder='Что важно в этом КП';t.setAttribute('aria-label','Комментарий');t.oninput=()=>{S.note=t.value;touch()};
 const red=el('p','Монтаж посчитан примерно, точная сумма будет в 1С','red');red.append(el('small',' Врезки сюда не входят.'));S.red=red;
 add(cm,el('span','Комментарий','gr'),t);add(l,cm);
 const tot=el('div',null,'tot'),al=el('div',null,'all'),b=el('b'),go=btn('Создать',()=>write(),'y');S.tot=tot;S.sumE=b;add(al,b,go);add(r,red,tot,al);
 const fx=el('div',null,'fix'),fb=el('b'),fr=el('p','Монтаж посчитан примерно, точная сумма будет в\u00a01С','fr');S.fixE=fb;S.fr=fr;add(fx,fr,fb,btn('Создать',()=>write(),'y'));S.fx=fx;const o=document.createDocumentFragment();o.append(add(w,l,r),fx);return o
}
function sums(){
 if(S.ph)return msums();
 const T=[['Чаша',total(r=>r.sec==='Чаша')],['Оборудование',total(r=>EQ.has(r.sec))],['Монтаж и услуги',total(r=>r.sv&&r.sv!=='b')],['Остальное',total(r=>r.sec!=='Чаша'&&!EQ.has(r.sec)&&!r.sv)]].filter(x=>x[1]||x[0]!=='Остальное');
 S.tot.replaceChildren(...T.map(([a,b])=>el('span',a+': '+n2.format(b))));
 const A=S.rows.filter(r=>live(r)&&r.ask).length,z=nop(),nb=S.by.length&&!theBowl(),t=n2.format(total())+' ₽',w=nb?'Без чаши: выберите её':z.length?'Неполный: '+(z.some(r=>r.bowl)?'впишите цену чаши':'без цены '+z.length+' '+pl(z.length,'строка','строки','строк')):A?'Уточните '+A+' '+pl(A,'строку','строки','строк'):'';
 for(const e of [S.sumE,S.fixE]){e.replaceChildren(document.createTextNode((e===S.sumE?'Итого: ':'')+t));if(w)e.append(el('small',w))}
 S.red.hidden=S.fr.hidden=!S.rows.some(r=>live(r)&&auto(r)&&price(r))
}
function panel(){
 if(S.ph)return mpanel();
 /* слева разделы 1С, справа строки выбранного; на телефоне строки раскрываются под разделом */
 const ph=phone(),tabs=S.tabs,y=S.pan.scrollTop,ty=tabs.scrollTop;tabs.replaceChildren();
 for(const s of secs()){
  const L=S.rows.filter(r=>r.sec===s.c&&s.c),A=L.filter(r=>live(r)&&(!r.sv||price(r))),nd=s.c?need(s.c).length:0,on=S.sel===(s.c||s.n),op=S.open.has(s.c||s.n),k=s.c||s.n;
  const t=el('div',null,'tab'+(on&&!ph?' on':'')),b=el('button',null,'t'),pm=el('button',op?'−':'+','pm');add(b,el('span',s.n),el('span',A.length?ph?n0.format(A.reduce((q,r)=>q+sum(r),0))+' ₽':String(A.length):'','c'),nd?el('span',String(nd),'w'):null);if(nd)b.lastChild.title='Нужно уточнить: '+nd;
  const tog=()=>{if(op)S.open.delete(k);else S.open.add(k)};
  b.onclick=()=>{if(ph){tog();S.sel=k;S.find=null}else{if(S.sel!==k)S.find=null;S.sel=k}panel()};pm.onclick=()=>{tog();if(ph){S.sel=k;S.find=null}panel()};
  pm.setAttribute('aria-label',(op?'Свернуть: ':'Раскрыть: ')+s.n);pm.setAttribute('aria-expanded',String(op));b.setAttribute('aria-current',String(on));
  add(t,b,pm);
  if(op&&ph){const p=el('div',null,'pan');fill(p,s);t.append(p)}
  if(op&&!ph){const u=el('ul');for(const r of L.filter(r=>!r.sv||price(r))){const i=el('li',(r.q>1?nq.format(r.q)+' × ':'')+r.n,r.x?'x':'');i.title=r.n;u.append(i)}if(!u.children.length)u.append(el('li',s.c?'Пусто. Нажмите название и «Добавить»':'Добавляется в самой 1С'));t.append(u)}
  tabs.append(t)
 }
 if(!ph){S.pan.replaceChildren();fill(S.pan,secs().find(s=>(s.c||s.n)===S.sel)||secs()[0]);S.pan.scrollTop=y;tabs.scrollTop=ty}
 sums()
}
function fill(p,s){
 if(!s.c){add(p,el('p','Этот раздел заполняют в самой 1С, когда КП уже создано.','no'));return}
 const Q=new Set([...S.wish,...S.by].filter(w=>!w.no).map(w=>w.say));for(const t of (S.d.say?.[s.c]||[]).filter(t=>!Q.has(t)||s.c==='Чаша'&&theBowl())){const q=el('div',null,'say');add(q,el('b','В разговоре: '),document.createTextNode('«'+t+'»'));p.append(q)}
 for(const w of S.wish.filter(w=>!w.no&&(w.sec||'Чаша')===s.c)){const q=el('div',null,'wish'),t=el('span','Просят: '+w.what);if(w.say)t.append(el('small','«'+w.say+'»'));add(q,t,btn('Найти в 1С',()=>{S.find={sec:s.c,q:w.what,wish:w};panel()},'y'),btn('Не нужно',()=>{w.no=1;touch();panel()}));p.append(q)}
 if(s.c==='Чаша')bowl(p);
 if(EQ.has(s.c)&&s.c!=='Комплектующие')level(p,s.c);
 const tb=el('div',null,'tb');add(tb,btn('Добавить',()=>{S.find=S.find?.sec===s.c&&!S.find.wish&&!S.find.sw?null:{sec:s.c,q:''};panel()}));
 const L=S.rows.filter(r=>r.sec===s.c),G=L.filter(r=>!r.sv);
 if(G.length>1)add(tb,btn(G.every(r=>r.x)?'Вернуть все':'Отменить все',()=>{const v=G.every(r=>r.x)?0:1;G.forEach(r=>r.x=v);touch();service();panel()}));
 p.append(tb);if(S.find?.sec===s.c)p.append(picker(s));
 const t=el('div',null,'tbl');if(L.length){t.append(hrow());for(const r of L)t.append(row(r))}else t.append(Object.assign(el('p','Строк нет. Нажмите «Добавить».'),{style:'padding:14px;color:#777'}));
 const sm=el('div',null,'sum');S['sum:'+s.c]=sm;add(p,t,sm);psum(s.c);ost(L.filter(own).map(r=>r.k)).then(x=>{if(x)L.forEach(r=>r.pt?.())})
}
const psum=c=>{const e=S['sum:'+c];if(!e)return;const L=S.rows.filter(r=>r.sec===c&&live(r)),d=L.reduce((q,r)=>q+disc(r),0);e.replaceChildren(...(d?[el('span',(d>0?'Скидка: ':'Наценка: ')+n2.format(Math.abs(d)))]:[]),el('b','Итого: '+n2.format(L.reduce((q,r)=>q+Math.round(sum(r)*100),0)/100)))};
const hrow=()=>{const h=el('div',null,'r h');for(const [t,c] of [['Отменено'],['Артикул'],['Номенклатура'],['Содержание'],['Количество','n'],['Ед.'],['Цена','n'],['% Скидки','n'],['Карточка'],['(сумма)','n'],['Сумма','n'],['']])h.append(el('span',t,c));h.firstChild.title='Отменено';return h};
function hints(r){
 const L=[];if(r.sv==='k'&&!r.x&&!r.q)L.push('впишите километры от склада');if(auto(r)&&price(r))L.push('примерно, по правилу 1С');if(r.man)L.push('цена вписана вручную');if(r.sv==='b'&&!r.p&&!r.own)L.push('в 1С цены нет');if(r.ns)L.push('без раздела в 1С');if(r.ask&&!r.x)L.push(r.ask.replace(', цена предварительная',''));if(r.noq&&!r.x)L.push('количество не назвали');if(r.pk==='k'&&!r.bowl)L.push('цена из последнего КП');return L
}
function row(r){
 const w=el('div',null,'r'),D=S.d.dis?.[r.sec],cell=(c,...k)=>add(el('span',null,c),...k),inp=(c,l,v,fn,ro,phd)=>{const s=el('span',null,'in '+c+(ro?' ro':'')),i=el('input');s.dataset.l=l;i.type='text';i.inputMode='decimal';i.value=v;i.placeholder=phd||'';i.readOnly=!!ro;if(ro)i.tabIndex=-1;i.setAttribute('aria-label',l+': '+r.n);i.oninput=()=>fn(i);i.onfocus=()=>i.select();i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const A=[...(S.pan.contains(i)||phone()?root:S.pan).querySelectorAll('.r .in:not(.ro) input')],n=A[A.indexOf(i)+1];n?n.focus():i.blur()}};s.append(i);return s};
 const ck=el('input');ck.type='checkbox';ck.checked=!!r.x;ck.setAttribute('aria-label','Отменено: '+r.n);ck.title='Отменено: строка останется в КП, но в сумму не войдёт';ck.onchange=()=>{r.x=ck.checked?1:0;if(r.sv)r.hand=1;touch();service();panel()};
 const co=cell('co'),ds=el('span',null,'n ds'),su=el('span',null,'n su'),lim=el('span',null,'lim');
 const pr=inp('pr','Цена',price(r)?n2.format(price(r)):'',i=>{const v=num(i.value);if(r.sv&&'mpwz'.includes(r.sv)){r.man=i.value.trim()?1:0;r.p=v>=0?v:0;}else r.own=v>=0?v:0;ch()},!(r.sv?r.sv!=='b'||!r.p:!r.p),r.bowl?'впишите цену':auto(r)?'0,00':'впишите');
 const paint=()=>{
  w.className='r'+(r.x?' x':'')+(!r.x&&r.d>0?' sk':'')+(!r.x&&(r.ask||!price(r)&&(!r.sv||r.sv==='b'))?' bad':'');co.replaceChildren();if(own(r)&&!r.x){const e=stq(r.k,r.sec,r.u);if(e)co.append(e)}const L=hints(r);if(L.length){co.append(el('small',L.join(', ')));if(r.ask&&!r.x&&!r.bowl){co.style.flexWrap='wrap';co.style.gap='3px 8px';const b=el('button','Верно','ln');b.onclick=()=>{r.ask='';r.noq=0;touch();panel()};co.append(b)}}
  if(root.getRootNode().activeElement!==pr.firstChild)pr.firstChild.value=price(r)?n2.format(price(r)):'';ds.textContent=r.d?n2.format(disc(r)):'';su.textContent=n2.format(sum(r));lim.textContent=D&&!r.sv?(r.d>D[1]?'в КП не ставили больше '+nq.format(D[1])+' %':r.d>D[0]?'обычно до '+nq.format(D[0])+' %':'обычно до '+nq.format(D[0])+' %'):'';lim.classList.toggle('o',!!D&&!r.sv&&r.d>D[0])};
 const ch=()=>{touch();paint();S.rows.forEach(z=>{if(z!==r&&auto(z))z.pt?.()});psum(r.sec);sums()};r.pt=paint;
 const nm=cell('nm',document.createTextNode(r.n));
 const del=el('span',null,'del'),x=el('button','×');x.setAttribute('aria-label','Удалить строку: '+r.n);x.onclick=()=>{S.rows=S.rows.filter(z=>z!==r);if(r.bowl)S.bowl=null;touch();service();panel()};if(!r.sv)del.append(x);
 add(w,cell('ck',ck),cell('ar',document.createTextNode(r.a||'')),nm,co,inp('qt',r.sv==='k'?'Км':'Кол-во',r.q?nq.format(r.q):'',i=>{const v=num(i.value);r.q=v>=0?v:0;if(r.sv==='k'){r.x=v>0?0:r.x;w.querySelector('input[type=checkbox]').checked=!!r.x}r.noq=0;ch()},0,'0'),cell('u',document.createTextNode(r.u||'шт')),pr,inp('dc','Скидка, %',r.d?nq.format(r.d):'',i=>{const v=num(i.value);r.d=v>=-500&&v<=100?v:0;ch()}),lim,ds,su,del);
 Object.defineProperty(r,'pt',{enumerable:false,value:paint,writable:true,configurable:true});paint();return w
}
/* ---------- чаша: как в 1С, модель, габариты, серия, утепление ---------- */
function bowl(p){
 const b=theBowl();
 if(!b){
  for(const y of S.by){const q=el('div',null,'wish'),t=el('span','Просят: '+y.what);if(y.say)t.append(el('small','«'+y.say+'»'));add(q,t);p.append(q);
   if(y.mod?.length){const k=el('div',null,'pk');add(k,el('p',y.S?'Подходят по размеру, выберите чашу. Цена за самое простое покрытие':'Выберите чашу','hh'));const l=el('div',null,'l');for(const m of y.mod)l.append(item({a:m.b,n:m.n,s:m.s,p:m.p},()=>setBowl(m.k)));k.append(l);p.append(k)}}
  return}
 const g=S.bowl,w=el('div',null,'bo'),mo=el('div',null,'mo');
 const ms=el('select');ms.setAttribute('aria-label','Модель и покрытие');for(const c of g?.coat||[{k:b.k,n:b.n,p:b.p}]){const o=el('option',c.n.trim()+(c.p?' · '+n0.format(c.p)+' ₽':' · цены нет'));o.value=c.k;ms.append(o)}ms.value=b.k;ms.onchange=()=>setBowl(ms.value);
 add(mo,ms,btn('Другая чаша',()=>{S.find=S.find?.sw?null:{sec:'Чаша',q:'',sw:1};panel()}));
 const col=el('select');col.setAttribute('aria-label','Цвет');add(col,Object.assign(el('option','Не выбран'),{value:''}));for(const c of g?.col||[]){const o=el('option',c.n);o.value=c.k;col.append(o)}col.value=S.col;if(col.value!==S.col)S.col='';col.disabled=!g?.col?.length;col.onchange=()=>{S.col=col.value;touch()};
 const di=el('input');di.type='text';di.inputMode='decimal';di.value=S.dist||0;di.style.width='90px';di.setAttribute('aria-label','Расстояние от оборудования, м');di.oninput=()=>{S.dist=Math.max(0,Math.round(num(di.value)||0));touch()};
 add(w,f('Модель:',mo),f('Цвет:',col),f('Габариты:',el('span',g?.s||'в 1С не заполнены')),f('Расположение:',S.lc));p.append(w);
 const o=el('div',null,'op');add(o,el('b','Серия чаши:'));for(const s of ['MARSHALL','PRIME','FAROL']){const l=el('label'),r=el('input');r.type='radio';r.name='spser';r.checked=g?.b===s;r.disabled=g?.b!==s;add(l,r,document.createTextNode(s));o.append(l)}
 add(o,el('b','THERMOPOOL:','th'));
 const opt=(k,t)=>{const l=el('label'),c=el('input');c.type='checkbox';c.checked=S.rows.some(r=>r.opt===k);l.title=g?.o?.[k]?n0.format(g.o[k])+' ₽':'в 1С цены нет';c.onchange=()=>setOpt(k,c.checked);add(l,c,document.createTextNode(t));return l};
 add(o,opt('t3','3 см'),opt('t5','5 см'),opt('t15','1,5 см'),opt('pl','Power lock'));
 for(const [k,t] of [['beton','Бетонный'],['pereliv','Переливной']]){const l=el('label'),c=el('input');c.type='checkbox';c.checked=!!S[k];c.onchange=()=>{S[k]=c.checked?1:0;touch()};add(l,c,document.createTextNode(t));o.append(l)}
 p.append(o);const dd=f('Расстояние от оборудования, м:',di);dd.style.gridTemplateColumns='auto 90px';dd.style.justifyContent='start';p.append(dd);
 for(const t of g?.tw||[]){const q=el('div',null,'tw'),s=el('span');add(s,el('b',t.n.trim()+', '+t.b),document.createTextNode(': похожая по размеру, '+n0.format(t.p)+' ₽'+((b.p||b.own)&&t.p>=price(b)?', дороже на '+n0.format(t.p-price(b))+' ₽':'')),(b.p||b.own)&&t.p<price(b)?el('span','дешевле на '+n0.format(price(b)-t.p)+' ₽','ch'):null);add(q,s,btn('Поставить её',()=>setBowl(t.k),'g'));p.append(q)}
}
function setOpt(k,on){
 const g=S.bowl;S.rows=S.rows.filter(r=>r.opt!==k&&!(on&&k!=='pl'&&r.opt&&r.opt!=='pl'));if(on)S.rows.splice(S.rows.findIndex(r=>r.bowl)+1,0,R({k:S.d.opt[k],n:k==='pl'?'POWER LOCK':'Утепление пенополиуретаном Термопул '+OPN[k],a:'',u:'компл',sec:'Чаша',q:1,p:g?.o?.[k]||null,pc:[0,0,0],z:0,opt:k}));touch();panel()
}
async function setBowl(k){
 if(busy)return;busy=1;root.style.cursor='progress';say('');const p=S,r=await api('sp=bowl',{k},45000);busy=0;if(root)root.style.cursor='';if(p!==S)return;
 if(!r?.ok){say(r?.message||'1С не ответила. Повторите.');return}
 const c=r.coat.find(x=>x.k===k),b=theBowl(),was=b?norm(S.bowl?.coat?.length?S.bowl.coat[0].n:'').split('"')[0]:'';S.bowl=r;const one=norm(c.n).split('"')[0]===was;
 const nr=R({k,n:c.n.trim(),a:'',u:'шт',sec:'Чаша',q:b?.q||1,d:b?.d||0,p:c.p||null,pk:r.b,pc:[0,0,0],z:0,bowl:1,ask:b?'':r.coat.length>1&&!S.find?'Уточните покрытие, цена предварительная':''});
 if(b)S.rows[S.rows.indexOf(b)]=nr;else S.rows.unshift(nr);S.col=r.col.length===1?r.col[0].k:one?S.col:'';S.find=null;service();
 if(!b)for(const z of S.rows)if(z.sv&&z.sv!=='s'&&!z.hand)z.x=0;
 touch();panel()
}
/* ---------- набор: дешёвое, среднее, дорогое ---------- */
function level(p,c){
 const t=el('div',null,'tb');t.append(el('span','Набор оборудования:'));
 const L=l=>(S.sets[l]||[]).reduce((s,r)=>s+(r.p||0)*r.q,0);
 for(const l of [1,2,3]){const b=btn(LV[l]+(S.setz&&S.sets[l]?' · '+n0.format(L(l))+' ₽':''),()=>setLv(l));b.setAttribute('aria-pressed',String(S.lv===l));if(S.d.lev?.[l]?.t)b.title='«'+S.d.lev[l].t+'»';t.append(b)}
 const z=el('select');z.style.width='auto';z.setAttribute('aria-label','Размер бассейна для набора');if(!S.setz)add(z,Object.assign(el('option','размер бассейна'),{value:''}));for(const k in ZN){const o=el('option','бассейн '+ZN[k]);o.value=k;z.append(o)}z.value=S.setz||'';z.onchange=()=>setZ(+z.value);t.append(z);
 if(S.lv)t.append(btn('Без набора',()=>setLv(0)));p.append(t);
 const v=S.d.lev?.[S.lv];if(v?.t&&c==='Рециркуляция'){const q=el('div',null,'say');add(q,el('b','Почему '+LV[S.lv].toLowerCase()+': '),document.createTextNode('«'+v.t+'»'));p.append(q)}
}
async function setZ(z,l){
 if(!z||busy)return;busy=1;const p=S,r=await api('sp=set',{z},45000);busy=0;if(p!==S)return;if(!r?.ok){say(r?.message||'1С не ответила. Повторите.');panel();return}
 say('');S.setz=z;S.sets=r.sets;setLv(l||S.lv||2,1)
}
function setLv(l,force){
 if(l&&!S.setz){say('Выберите размер бассейна, потом набор.');return}
 const go=()=>{S.rows=S.rows.filter(r=>!r.set);if(l){const N=(S.sets[l]||[]).map(r=>R(r)),i=S.rows.findIndex(r=>r.sv&&r.sv!=='b');S.rows.splice(i<0?S.rows.length:i,0,...N)}S.lv=l;touch();service();panel()};
 const ed=S.rows.filter(r=>r.set&&r.ed);if(S.lv===l&&!force)return;
 if(S.rows.some(r=>r.set&&(r.d||r.x)))ask('Заменить набор?','Скидки и отметки «Отменено» у строк прежнего набора пропадут. Добавленное вами останется.',[['Заменить',go,1],['Оставить',()=>panel()]]);else go()
}
/* ---------- телефон: первый лист короткий, каждый раздел открывается отдельным листом (Артём 29.12: «страшновато… все очень напихано») ---------- */
const rub=v=>(Number.isInteger(v)?n0:n2).format(v)+' ₽';
const ib=(t,l,f,c)=>{const b=el('button',t,'ib'+(c?' '+c:''));if(l)b.setAttribute('aria-label',l);b.onclick=f;return b};
const secRows=c=>S.rows.filter(r=>r.sec===c&&live(r)&&(!r.sv||price(r)));
function mdraw(){
 const bar=el('div',null,'bar'),doc=el('div',null,'doc'),ft=el('div',null,'ft');add(root,bar,doc,ft);S.ph=true;S.bar=bar;S.tabs=S.pan=doc;S.ft=ft;S.h1=el('h1');
 if(S.st==='ok'){const m=el('p','','msg');m.setAttribute('role','alert');S.msg=m;S.key=null;panel();return}
 add(bar,el('b',isB(S)?'Новое КП':'КП по звонку'),ib('✕','Свернуть',()=>close()));ft.hidden=true;const w=el('div',null,'wt');
 if(S.st==='wait'){add(w,el('b',S.say),el('i'),el('small',''));w.setAttribute('role','status')}else add(w,el('b',S.err),btn('Повторить',()=>load(S.id,1),'y'));
 add(doc,chips(),w);tick()
}
function chips(){
 if(lst().length<2)return null;const m=el('div',null,'mob');for(const c of lst()){const b=el('button',isB(c)?'Без звонка':(c.day?c.day+' ':'')+c.at+' · '+((all.get(c.id)?.name||c.name||'без имени').split(' ')[0]));b.setAttribute('aria-pressed',String(c.id===S.id));b.onclick=()=>{if(!busy&&c.id!==S.id){keep();load(c.id)}};m.append(b)}return m
}
function mgo(c){S.hy=S.pan.scrollTop;S.sheet=c;S.sel=c;S.ex=S.more=0;S.find=c==='Чаша'&&!theBowl()&&(S.by.length||isB(S))&&!S.by.some(y=>y.mod?.length)?{sec:c,q:''}:null;panel()}
function mback(){if(S.find)S.find=null;else S.sheet='';S.ex=0;panel()}
function mpanel(){
 const D=S.pan,c=S.sheet||'',key=c+(S.find?'?':''),y=S.key===key?D.scrollTop:key?0:S.hy||0,moved=S.key!=null&&S.key!==key,s=secs().find(x=>(x.c||x.n)===c);S.key=key;
 root.classList.toggle('sec',!!c);S.bar.replaceChildren();S.bar.className='bar'+(c?' in':'');S.ft.replaceChildren();D.replaceChildren();
 if(!c){add(S.bar,el('b',isB(S)?'Новое КП':'КП по звонку'),ib('⋯','Другие действия',menu),ib('✕','Свернуть',()=>close()));home(D)}
 else{const b=ib('Назад','',()=>mback(),'bk');add(S.bar,b,el('b',S.find?(S.find.sw?'Другая чаша':'Подбор'):s?s.n:c==='*'?'Набор оборудования':'Комментарий'));if(c==='*')mlevel(D);else if(!s)note(D);else if(S.find)D.append(picker(s));else sheet(D,s);if(moved)b.focus({preventScroll:true})}
 const t=el('b',null,'tt');S.tt=t;S.rd=!c||s&&s.c&&S.rows.some(r=>r.sec===s.c&&auto(r)&&live(r)&&price(r))?el('p','Монтаж посчитан примерно, точная сумма будет в 1С','rd'):null;
 add(S.ft,S.msg,S.rd,t,c?btn('Готово',()=>{if(S.find)S.find=null;else S.sheet='';S.ex=0;panel()},'go'):btn('Создать',()=>write(),'y'));msums();D.scrollTop=y;if(s&&!S.find)ost(S.rows.filter(r=>r.sec===c&&own(r)).map(r=>r.k)).then(x=>{if(x)S.rows.forEach(r=>r.pt?.())})
}
function msums(){
 if(!S.tt)return;const c=S.sheet;
 if(c){const s=secs().find(x=>x.c===c);S.tt.replaceChildren(...(s?[el('small','Итого по разделу'),document.createTextNode(rub(Math.round(S.rows.filter(r=>r.sec===c&&live(r)).reduce((q,r)=>q+sum(r)*100,0))/100))]:[]));return}
 const z=nop(),nb=S.by.length&&!theBowl(),A=S.rows.filter(r=>live(r)&&r.ask).length+S.wish.filter(w=>!w.no).length,w=nb?'Без чаши: выберите её':z.length?(z.some(r=>r.bowl)?'Неполный: впишите цену чаши':'Неполный: без цены '+z.length+' '+pl(z.length,'строка','строки','строк')):A?'Уточнить: '+A:'';
 S.tt.replaceChildren(el('small','Итого'),document.createTextNode(rub(total())));if(w)S.tt.append(el('small',w,'am'));if(S.rd)S.rd.hidden=!S.rows.some(r=>live(r)&&auto(r)&&price(r))
}
function menu(){
 const B=[['Скидка на все товары',()=>{S.sel='';discAll()}],...(S.was?[['Вернуть, как было',()=>{drop(S.id);load(S.id,1)}]]:[]),wipe(),['Закрыть']];ask('Другие действия','',B)
}
function home(D){
 const w=el('div',null,'cd who');
 if(S.test){const nt=client().lastChild;add(w,el('b',isB(S)?'Тест Claude':S.name.trim()||'Клиент не назван'),nt)}else for(const e of [client()])w.append(e);
 const ld=S.d.ld?.say&&!/^Заявк\S* с сайта по этому номеру нет/.test(S.d.ld.say)?S.d.ld.say+(S.d.ld.ask?'. '+S.d.ld.ask:''):'';
 add(w,el('small',isB(S)?'Без звонка, пустая спецификация':'Звонок '+callT(S.c)),ld?el('small',ld):null);add(D,chips(),w);
 const L=el('div',null,'cd li'),E=[],line=s=>{
  const k=s.c||s.n,A=s.c?secRows(s.c):[],nd=s.c?need(s.c).length:0,b=el('button'),a=el('span',s.n,'a');
  const b1=s.c==='Чаша'?theBowl():0,sub=s.c==='Чаша'?b1?b1.n.replace(/^Чаша /,''):S.by.length?'Просят: '+S.by[0].what:'':!A.length&&nd&&S.wish.find(w=>!w.no&&w.sec===s.c)?'Просят: '+S.wish.find(w=>!w.no&&w.sec===s.c).what:'';
  if(sub)a.append(el('small',sub));add(b,a);const bd=el('span',nd?String(nd):'',nd?'w':'');if(nd)bd.title='Нужно уточнить: '+nd;add(b,bd,el('span',A.length?rub(Math.round(A.reduce((q,r)=>q+sum(r)*100,0))/100):'',A.length?'s':'z'));b.onclick=()=>mgo(k);return b};
 const ns=()=>{const b=el('button'),a=el('span','Набор оборудования','a');a.append(el('small',S.lv?LV[S.lv]+(S.setz?', бассейн '+ZN[S.setz]:''):'Дешёвое, среднее или дорогое'));add(b,a,el('span'),el('span',S.lv?'':'выбрать','z'));b.onclick=()=>mgo('*');return b};
 for(const s of secs()){if(s.c&&(secRows(s.c).length||need(s.c).length||isB(S)&&(s.c==='Чаша'||EQ.has(s.c)&&s.c!=='Комплектующие'||/^Отделка/.test(s.n))))L.append(line(s));else E.push(s);if(s.c==='Чаша')L.append(ns())}
 if(E.length){const b=el('button',null,'dn'+(S.oth?' up':''));add(b,el('span','Другие разделы','a'),el('span'),el('span',String(E.length),'z'));b.setAttribute('aria-expanded',String(!!S.oth));b.onclick=()=>{S.oth=!S.oth;panel()};L.append(b);if(S.oth)for(const s of E)L.append(line(s))}
 const C=el('div',null,'cd li'),n=el('button'),a=el('span','Комментарий','a');a.append(el('small',S.note.trim().replace(/\s+/g,' ')||'Что важно в этом КП'));add(n,a,el('span'),el('span'));n.onclick=()=>mgo('#');C.append(n);add(D,L,C)
}
function note(D){const w=el('div',null,'cd pd'),t=el('textarea');t.rows=9;t.maxLength=900;t.value=S.note;t.placeholder='Что важно в этом КП';t.setAttribute('aria-label','Комментарий');t.oninput=()=>{S.note=t.value;touch()};add(w,t,el('p','Попадёт в комментарий КП в 1С.'));D.append(w)}
const fl=(l,e,sm)=>add(el('div',null,'fl'),el('span',l),e,sm);
function sheet(D,s){
 if(!s.c){const w=el('div',null,'cd pd');add(w,el('p','Этот раздел заполняют в самой 1С, когда КП уже создано.'));D.append(w);return}
 const Q=new Set([...S.wish,...S.by].filter(w=>!w.no).map(w=>w.say)),T=(S.d.say?.[s.c]||[]).filter(t=>!Q.has(t)||s.c==='Чаша'&&theBowl());
 for(const t of T)D.append(el('p','«'+t+'»','say'));
 for(const w of S.wish.filter(w=>!w.no&&(w.sec||'Чаша')===s.c)){const q=el('div',null,'wish'),t=el('span','Просят: '+w.what);if(w.say)t.append(el('small','«'+w.say+'»'));add(q,t,btn('Найти в 1С',()=>{S.find={sec:s.c,q:w.what,wish:w};panel()},'y'),btn('Не нужно',()=>{w.no=1;touch();panel()}));D.append(q)}
 const b=s.c==='Чаша'&&theBowl();if(s.c==='Чаша'&&!b)bowl(D);
 const L=S.rows.filter(r=>r.sec===s.c);if(L.length){const t=el('div',null,'cd');for(const r of L)t.append(mrow(r));D.append(t)}
 if(b)mbowl(D,b);
 const G=L.filter(r=>!r.sv),tb=el('div',null,'tb');add(tb,btn(s.c==='Чаша'?b?'Добавить товар':'Найти чашу':'Добавить',()=>{S.find={sec:s.c,q:''};panel()}));
 if(G.length>1&&s.c!=='Чаша')add(tb,btn(G.every(r=>r.x)?'Вернуть все':'Не считать все',()=>{const v=G.every(r=>r.x)?0:1;G.forEach(r=>r.x=v);touch();service();panel()}));D.append(tb)
}
/* свободный остаток Основного склада, тот же, что на Franmer Shop. Не ответили: строки нет */
const own=r=>!r.sv&&!r.bowl&&!r.opt&&r.sec!=='Чаша';
const stq=(k,sec,u)=>{const n=S.ost?.[k];return typeof n!=='number'?null:n>0?el('span','В наличии: '+nq.format(n)+' '+(u||'шт'),'stk'):EQ.has(sec)?el('span','Нет на складе','stn'):null};
async function ost(K){const s=S,o=s.ost||={},L=[...new Set(K)].filter(k=>!(k in o)&&(s.ostn||0)<4);let y=0;for(let i=0;i<L.length;i+=60){const P=L.slice(i,i+60);P.forEach(k=>o[k]=null);const r=await api('sp=ost',{k:P},40000);if(r?.ok&&r.q){Object.assign(o,r.q);y=1}else{s.ostn=(s.ostn||0)+1;P.forEach(k=>delete o[k])}}return y&&S===s}
function mrow(r){
 const w=el('div'),h=el('button',null,'hb'),nm=el('span',r.n.trim(),'nm'),q=el('span',null,'q'),su=el('span',null,'su'),ht=el('div',null,'ht'),op=S.ex===r.i||(r.sv==='k'&&!r.q&&S.ex!==-r.i),D=S.d.dis?.[r.sec];add(h,nm,q,su);add(w,h,ht);h.setAttribute('aria-expanded',String(op));h.onclick=()=>{S.ex=op?-r.i:r.i;panel()};
 const U=r.sv==='k'?'км':r.u||'шт',ed=op?el('div',null,'ed'):null;let pi=null,dm=null,pv=null;
 const paint=()=>{
  w.className='it'+(r.x?' x':'')+(!r.x&&(r.ask||!price(r)&&(!r.sv||r.sv==='b'))?' bad':'');q.textContent=nq.format(r.q||0)+' '+U+(r.d<0?', наценка '+nq.format(-r.d)+' %':'')+(r.x?', не считаем':'');if(r.d>0&&price(r))q.append(' ',el('s',rub(Math.round(price(r)*(r.q||0)*100)/100)),' ',el('span','−'+nq.format(r.d)+'%','sdt'));su.textContent=price(r)?rub(sum(r)):r.sv&&r.sv!=='b'?rub(0):'цены нет';
  ht.replaceChildren();if(own(r)&&!r.x){const e=stq(r.k,r.sec,U);if(e)ht.append(e)}const L=hints(r).filter(t=>op||!/^(без раздела|цена из)/.test(t));if(L.length){ht.append(el('span',L.join(', '),r.ask&&!r.x?'ak':''));if(r.ask&&!r.x&&!r.bowl){const b=el('button','Верно','ln');b.onclick=()=>{r.ask='';r.noq=0;touch();panel()};ht.append(b)}}
  if(pv)pv.textContent=price(r)?rub(price(r)):'в 1С нет';if(pi&&root.getRootNode().activeElement!==pi)pi.value=price(r)?n2.format(price(r)):'';
  if(dm){dm.textContent=(r.d?'Минус '+rub(disc(r))+'. ':'')+(D&&!r.sv?r.d>D[1]?'В КП не ставили больше '+nq.format(D[1])+' %':'Обычно до '+nq.format(D[0])+' %':'');dm.className=D&&!r.sv&&r.d>D[0]?'o':''}
 };
 const ch=()=>{S.ex=r.i;touch();paint();S.rows.forEach(z=>{if(z!==r&&auto(z))z.pt?.()});sums()},I=(l,v,fn,ph)=>{const i=el('input');i.type='text';i.inputMode='decimal';i.value=v;i.placeholder=ph||'';i.setAttribute('aria-label',l+': '+r.n);i.oninput=()=>fn(i);i.onfocus=()=>i.select();i.onkeydown=e=>{if(e.key==='Enter')i.blur()};return i};
 if(op){
  const set=v=>{r.q=v>=0?v:0;if(r.sv==='k'){r.x=v>0?0:r.x}r.noq=0;ch()},qi=I(r.sv==='k'?'Км':'Кол-во',r.q?nq.format(r.q):'',i=>set(num(i.value)),'0');
  if(r.sv==='k')add(ed,fl('Километры от склада',qi));else{const st=el('div',null,'st'),go=d=>()=>{set(Math.max(0,Math.round(((r.q||0)+d)*1000)/1000));qi.value=r.q?nq.format(r.q):''};const m=el('button','−'),p=el('button','+');m.setAttribute('aria-label','Меньше');p.setAttribute('aria-label','Больше');m.onclick=go(-1);p.onclick=go(1);add(st,m,qi,p);add(ed,fl('Количество, '+U,st))}
  if(!(r.sv?r.sv!=='b'||!r.p:!r.p)||auto(r)&&!r.man&&!r.sv){pv=el('span',null,'v');add(ed,fl('Цена',pv))}
  else{pi=I('Цена',price(r)?n2.format(price(r)):'',i=>{const v=num(i.value);if(r.sv&&'mpwz'.includes(r.sv)){r.man=i.value.trim()?1:0;r.p=v>=0?v:0}else r.own=v>=0?v:0;ch()},r.bowl?'впишите цену':auto(r)?'0,00':'впишите');add(ed,fl('Цена, ₽',pi))}
  dm=el('small');add(ed,fl('Скидка, %',I('Скидка, %',r.d?nq.format(r.d):'',i=>{const v=num(i.value);r.d=v>=-500&&v<=100?v:0;ch()},'0'),dm));
  const tb=el('div',null,'tb');add(tb,btn(r.x?'Вернуть в КП':'Не считать',()=>{r.x=r.x?0:1;if(r.sv)r.hand=1;touch();service();panel()}),r.sv?null:btn('Удалить',()=>{S.rows=S.rows.filter(z=>z!==r);if(r.bowl)S.bowl=null;touch();service();panel()},'dl'));add(ed,tb);w.append(ed)
 }
 Object.defineProperty(r,'pt',{enumerable:false,value:paint,writable:true,configurable:true});paint();return w
}
function mbowl(D,b){
 const g=S.bowl,w=el('div',null,'cd pd'),ms=el('select');ms.setAttribute('aria-label','Модель и покрытие');for(const c of g?.coat||[{k:b.k,n:b.n,p:b.p}]){const n=c.n.trim(),o=el('option',(n.match(/"([^"]+)"/)?.[1]||n)+(c.p?' · '+n0.format(c.p)+' ₽':' · цены нет'));o.value=c.k;ms.append(o)}ms.value=b.k;ms.onchange=()=>setBowl(ms.value);
 add(w,el('p',[g?.b?'Серия '+g.b:'',g?.s||''].filter(Boolean).join(', ')||'Габариты в 1С не заполнены'),Object.assign(fl('Покрытие',ms),{className:'fl wi'}),btn('Другая чаша',()=>{S.find={sec:'Чаша',q:'',sw:1};panel()}));D.append(w);
 for(const t of g?.tw||[]){const q=el('div',null,'cd pd'),x=el('p','Похожая по размеру');x.append(el('br'),el('b',t.n.trim()+', '+t.b),el('br'),el('span',n0.format(t.p)+' ₽','pr'),...(b.p||b.own?[t.p<price(b)?el('span','дешевле на '+n0.format(price(b)-t.p)+' ₽','ch'):', дороже на '+n0.format(t.p-price(b))+' ₽']:[]));add(q,x,btn('Поставить её',()=>setBowl(t.k),'g'));D.append(q)}
 const m=el('div',null,'cd li'),h=el('button',null,'dn'+(S.more?' up':'')),cn=(g?.col||[]).find(c=>c.k===S.col)?.n,a=el('span','Ещё','a'),has=k=>S.rows.some(r=>r.opt===k);
 a.append(el('small',S.more?'':[cn?'Цвет '+cn.toLowerCase():'Цвет не выбран',S.loc.toLowerCase(),...['t3','t5','t15'].filter(has).map(k=>'утепление '+OPN[k])].filter(Boolean).join(', ')));add(h,a,el('span'),el('span'));h.setAttribute('aria-expanded',String(!!S.more));h.onclick=()=>{S.more=!S.more;panel()};m.append(h);
 if(S.more){
  const e=el('div',null,'ed'),col=el('select');col.setAttribute('aria-label','Цвет');add(col,Object.assign(el('option','Не выбран'),{value:''}));for(const c of g?.col||[]){const o=el('option',c.n);o.value=c.k;col.append(o)}col.value=S.col;if(col.value!==S.col)S.col='';col.disabled=!g?.col?.length;col.onchange=()=>{S.col=col.value;touch()};
  add(e,fl('Цвет',col),fl('Место',place1()),el('span','Утепление THERMOPOOL','no'));e.lastChild.style.color='#56657a';const sg=el('div',null,'sg');for(const k of ['t15','t3','t5']){const x=el('button',OPN[k]);x.append(el('small',g?.o?.[k]?rub(g.o[k]):'цены нет'));x.setAttribute('aria-pressed',String(has(k)));x.onclick=()=>setOpt(k,!has(k));sg.append(x)}e.append(sg);
  const tick1=(t,v,fn)=>{const l=el('label',null,'fl'),c=el('input');c.type='checkbox';c.checked=!!v;c.onchange=()=>fn(c.checked);add(l,el('span',t),c);e.append(l)};
  tick1('Power lock',has('pl'),v=>setOpt('pl',v));tick1('Бетонный',S.beton,v=>{S.beton=v?1:0;touch()});tick1('Переливной',S.pereliv,v=>{S.pereliv=v?1:0;touch()});
  const di=el('input');di.type='text';di.inputMode='decimal';di.value=S.dist||'';di.placeholder='0';di.setAttribute('aria-label','Расстояние от оборудования, м');di.oninput=()=>{S.dist=Math.max(0,Math.round(num(di.value)||0));touch()};add(e,fl('До оборудования, м',di));m.append(e)
 }D.append(m)
}
function mlevel(D){
 const w=el('div',null,'cd pd'),g=el('div',null,'sg'),L=l=>(S.sets[l]||[]).reduce((s,r)=>s+(r.p||0)*r.q,0);
 for(const l of [1,2,3]){const b=el('button',LV[l]);if(S.setz&&S.sets[l])b.append(el('small',n0.format(L(l))+' ₽'));b.setAttribute('aria-pressed',String(S.lv===l));b.onclick=()=>setLv(l);g.append(b)}
 const z=el('select');z.setAttribute('aria-label','Размер бассейна для набора');if(!S.setz)add(z,Object.assign(el('option','выберите'),{value:''}));for(const k in ZN){const o=el('option',ZN[k]);o.value=k;z.append(o)}z.value=S.setz||'';z.onchange=()=>setZ(+z.value);
 add(w,el('p','Ставит сразу всё оборудование: фильтр, насос, подогрев, свет, уборку'),g,fl('Бассейн',z));if(S.lv){const b=el('button','Убрать набор','ln');b.onclick=()=>setLv(0);w.append(b)}D.append(w);
 const v=S.d.lev?.[S.lv];if(v?.t)D.append(el('p','Почему '+LV[S.lv].toLowerCase()+': «'+v.t+'»','say'))
}
/* ---------- подбор ---------- */
function item(m,go,ok){
 const b=el('button',null,'i'+(ok?' ok':'')),n=el('span',m.n);if(m.s)n.append(el('small',m.s));add(b,el('span',m.a||''),n,el('span',m.p?S.ph?rub(m.p):n2.format(m.p):'цены нет','n'),el('span',ok?'добавлено':'выбрать','go'));b.onclick=()=>go(b);return b
}
function picker(s){
 const F=S.find,w=el('div',null,'pk'),q=el('div',null,'q'),i=el('input'),l=el('div',null,'l');i.type='search';i.value=F.q||'';i.maxLength=120;i.placeholder=s.c==='Чаша'?'Поиск: часть имени, размер или цвет, например «корс» или «6х3»':'Поиск: название, марка, размер или артикул';i.setAttribute('aria-label','Поиск в разделе «'+s.n+'»');
 const cx=btn('Закрыть',()=>{S.find=null;panel()});cx.classList.add('cx');add(q,i,btn('Найти',()=>run(1)),cx);add(w,q,l);let my=0,tm=0;
 const put=(r,b)=>{
  if(r.bowl){setBowl(r.k);if(F.wish)F.wish.no=1;return}
  const sec=r.sec,n=R({...r,q:r.q||1});const old=S.rows.find(z=>z.k===r.k&&z.sec===sec&&!z.sv);
  if(old&&old.x)old.x=0;else if(old)old.q=(old.q||0)+(r.q||1);else{const L=S.rows.filter(z=>z.sec===sec&&!z.sv).pop(),k=L?S.rows.indexOf(L)+1:S.rows.findIndex(z=>z.sv&&z.sv!=='b');S.rows.splice(k<0?S.rows.length:k,0,n)}
  if(F.wish){F.wish.no=1;S.find=null}F.done=(F.done||new Set()).add(r.k);touch();service();const y=l.scrollTop;panel();const nl=root.querySelector('.pk .l');if(nl){nl.scrollTop=y;say('')}
 };
 const show=(r,from)=>{
  F.res=from?{...F.res,rows:[...F.res.rows,...r.rows]}:r;l.replaceChildren();const X=F.res;
  if(X.models){if(X.say)l.append(el('p',X.say,'hh'));const N=F.all||X.models.length<=40?X.models:X.models.slice(0,40);for(const m of N)l.append(item({a:m.b||'',n:m.n,s:[m.s,m.c+' '+pl(m.c,'покрытие','покрытия','покрытий')].filter(Boolean).join(', '),p:m.p},()=>{F.m=m.k;run(1)}));if(N.length<X.models.length)l.append(btn('Показать все '+X.models.length,()=>{F.all=1;show(X)}));return}
  if(!X.rows?.length){l.append(el('p',X.say||'Ничего не нашла. Напишите иначе.','mm'));return}
  if(X.back){const h=el('p',X.got+'. Выберите покрытие ','hh'),b=el('button','К списку чаш','ln');b.onclick=()=>{F.m='';run(1)};h.append(b);l.append(h)}
  let g='';for(const r of X.rows){const t=r.far?'В других разделах 1С':r.ns?'Без раздела в 1С: лягут в «'+s.n+'»':'';if(t!==g){g=t;if(t)l.append(el('p',t,'hh'))}const e=item({a:r.a||(r.bowl?r.pk:''),n:r.n,s:r.far?'Раздел: '+r.far:'',p:r.p},()=>put(r),F.done?.has(r.k));e.sk=r;l.append(e)}
  if(s.c!=='Чаша'){const fill=()=>{for(const e of l.querySelectorAll('.i'))if(e.sk&&!e.querySelector('.stk,.stn')){const t=stq(e.sk.k,e.sk.sec,e.sk.u);if(t)e.children[1].append(t)}};fill();ost(X.rows.filter(r=>!r.bowl).map(r=>r.k)).then(x=>{if(x)fill()})}
  if(X.rows.length<X.total)l.append(btn('Показать ещё, всего '+X.total,()=>run(1,X.rows.length)))
 };
 async function run(now,from){
  clearTimeout(tm);const me=++my;F.q=i.value.trim();if(!from){l.replaceChildren(el('p','Ищу в 1С…','mm'))}
  const r=await api('sp=seek',{sec:s.c,q:F.m?'':F.q,...(F.m?{m:F.m}:{}),...(from?{from}:{})},60000);if(me!==my||!S||S.find!==F)return;
  if(!r?.ok){l.replaceChildren(el('p',r?.message||'1С не ответила. Повторите.','mm'));return}show(r,from)
 }
 i.oninput=()=>{F.m='';clearTimeout(tm);tm=setTimeout(()=>run(),450)};i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();run(1)}};
 if(F.res)show(F.res);else run(1);if(!phone()||F.wish)setTimeout(()=>{if(S?.find===F&&i.isConnected&&!F.f){F.f=1;i.focus()}},0);return w
}
function discAll(){
 const i=el('input');i.type='text';i.inputMode='decimal';i.placeholder='10';i.style.width='110px';i.setAttribute('aria-label','Скидка, %');
 const go=fn=>()=>{const v=num(i.value);if(!(v>=0&&v<=100)){say('Впишите скидку числом.');return}S.rows.forEach(r=>{if(!r.sv&&fn(r)&&live(r))r.d=v});touch();panel()};
 const c=secs().find(s=>s.c===S.sel),D=S.d.dis||{},t=[...EQ].map(k=>D[k]?.[0]).filter(Boolean);
 ask('Установить скидку, %',t.length?'Обычно на оборудование ставят до '+nq.format(Math.max(...t))+' %. Больше лимита 1С не пропустит.':'Больше лимита 1С не пропустит.',[['На всё оборудование',go(r=>EQ.has(r.sec)),1],...(c&&c.c?[['Только «'+c.n+'»',go(r=>r.sec===c.c)]]:[]),['Не менять']],i)
}
function ask(t,sm,B,extra){
 root.querySelector('.ask')?.remove();const w=el('div',null,'ask'),d=el('div'),b=el('div',null,'tb');d.setAttribute('role','alertdialog');add(d,el('b',t),sm?el('p',sm):null,extra,b);
 for(const [n,fn,y] of B)b.append(btn(n,()=>{w.remove();fn?.()},y?'y':''));w.append(d);root.append(w);(extra||b.firstChild).focus()
}
/* ---------- запись: только по кнопке ---------- */
async function gone(id,tell){
 drop(id);dead.add(id);all.delete(id);if(tell){const r=await api('zv=drop',{id},20000);if(!r?.ok){dead.delete(id);say(r?.message||'Не получилось. Повторите.');return}window.frZv?.poll?.()}
 place();S=null;if(calls.length)load(calls[0].id);else close()
}
const goto=(c,q)=>{S.sel=c;S.find=q||null;if(S.ph)S.sheet=c;panel();root.querySelector('.r.bad,.it.bad,.wish')?.scrollIntoView({block:'center'})};
async function write(){
 const p=S;if(!p||busy||p.st!=='ok')return;say('');
 if(p.test&&p.d.fix?.bad){say(p.d.fix.bad);return}
 if(!p.test&&!p.name.trim()){say('Впишите имя клиента.');return}
 const A=p.rows.filter(live),G=A.filter(r=>!r.sv);
 if(!G.length){say('В КП нет ни одного товара. Добавьте хотя бы один.');return}
 const bq=G.find(r=>!(r.q>0));if(bq){goto(bq.sec);say('Проверьте количество: '+bq.n);return}
 if(!p.test&&!p.ck){
  busy=1;const f=await find();busy=0;if(p!==S)return;p.paintCl();if(!f)return;
  if(!p.ck&&p.clients.length&&!p.make){say('Выберите клиента из похожих в 1С или отметьте, что он новый.');return}
  if(!p.ck&&p.make!==2){ask('Завести в 1С нового клиента «'+p.name.trim()+'»?',p.other?'Похожего клиента уже ведёт другой офис.':'',[['Завести и создать КП',()=>{p.make=2;write()},1],['Исправлю имя']]);return}
 }
 const W=[...p.wish.filter(w=>!w.no),...(p.by.length&&!theBowl()?p.by.slice(0,1).map(y=>({...y,sec:'Чаша'})):[])];
 if(W.length&&!p.lost){ask('В КП не войдёт: '+W.map(w=>w.what).join('; '),'Товар из 1С не выбран. Слова клиента добавлю в комментарий, дописать можно в этом же КП в 1С.',[['Выбрать сейчас',()=>goto(W[0].sec||'Чаша',W[0].mod?null:{sec:W[0].sec||'Чаша',q:W[0].what,wish:p.wish.includes(W[0])?W[0]:null}),1],['Создать без этого',()=>{p.lost=1;write()}]]);return}
 const Q=G.filter(r=>r.ask);
 if(Q.length&&!p.sure){ask('Не уточнено: '+Q.map(r=>r.n).join('; '),'Эти строки программа подобрала сама, проверьте их.',[['Проверю',()=>goto(Q[0].sec),1],['Всё верно, создать',()=>{p.sure=1;write()}]]);return}
 const Z=nop();
 if(Z.length&&!p.zero){ask('Без цены: '+Z.map(r=>r.n).join('; '),'В КП эти строки встанут по 0 ₽, итог будет неполный.',[['Впишу цену',()=>goto(Z[0].sec),1],['Создать с нулевой ценой',()=>{p.zero=1;write()}]]);return}
 const miss=W.map(w=>({s:w.sec||'',w:w.what})),note=[p.note.trim(),W.length?'Дописать: '+W.map(w=>w.what+(w.say?' («'+w.say+'»)':'')).join('; '):''].filter(Boolean).join('\n').slice(0,990);
 busy=1;p.sent=1;const v=el('div',null,'ask'),vd=el('div'),t0=Date.now(),vs=el('p','');add(vd,el('b','Записываю в 1С…'),vs);v.append(vd);root.append(v);const tm=setInterval(()=>{vs.textContent=Math.floor((Date.now()-t0)/1000)+' с'},500);
 const r=await api('sp=new',{rid:p.rid,office:window.frOffice||0,zv:p.id,note,client:p.test?{k:p.clients[0]?.k}:p.ck?{k:p.ck}:{new:p.name.trim(),make:1},zero:p.zero?1:0,...(p.d.fix?{ver:p.d.fix.ver}:{}),loc:p.loc,dist:p.dist||0,col:p.col,beton:p.beton,pereliv:p.pereliv,miss,
  rows:order(p.rows).filter(z=>z.sv?live(z)||z.p||price(z)||'dk'.includes(z.sv):true).map(z=>({k:z.k,q:z.q||0,p:auto(z)?0:z.p||z.own||0,d:z.d||0,...(z.x?{x:1}:{}),...(z.man?{man:1}:{}),...(z.ns?{sec:z.sec}:{})}))},150000);
 clearInterval(tm);busy=0;v.remove();if(p!==S)return;
 if(!r){say('Ответ от 1С не пришёл. Нажмите «Создать» ещё раз, второе КП не появится.');return}
 if(!r.ok){
  if(r.stage==='price')for(const x of r.prices||[])for(const z of p.rows)if(z.k===x.k){z.p=x.p;p.rid=uid()}
  if(r.stage==='disc'){const z=p.rows.find(z=>z.k===r.k);if(z)goto(z.sec)}
  if(r.stage==='changed'){let n=null;if(isB(p)){const w=uid();for(let k=0;k<9&&(!n||n.wait);k++)n=await api('sp=open',{id:BL,w},9000)}else n=await api('zv=one',{id:p.id},75000);if(n?.ok&&p===S){p.d.fix=n.fix||null;p.rid=uid()}}
  if(r.stage==='price')panel();say(r.message||'КП не создано.');return}
 drop(p.id);all.delete(p.id);if(!isB(p)){dead.add(p.id);api('zv=drop',{id:p.id},20000).then(()=>window.frZv?.poll?.())}done(r,p,W)
}
const order=L=>{const o=secs().map(s=>s.c);return [...L].sort((a,b)=>o.indexOf(a.sec)-o.indexOf(b.sec))};
function done(r,p,W){
 place();calls=calls.filter(c=>c.id!==p.id);const w=el('div',null,'ask'),d=el('div'),n=el('b','КП № '+r.num+(r.fixed?' исправлено':' создано')+' в 1С','big'),cp=btn('Скопировать номер',async()=>{try{await navigator.clipboard.writeText(String(r.num));cp.textContent='Скопировано'}catch{cp.textContent='№ '+r.num}});
 add(d,n,el('p',(p.test?'Тест Claude':r.client||p.name)+', '+r.n+' '+pl(r.n,'строка','строки','строк')+', '+n2.format(Number(r.sum)||0)+' ₽'));
 if(p.rows.some(z=>live(z)&&z.sv&&'mpwz'.includes(z.sv)))add(d,Object.assign(el('p','Монтаж посчитан примерно. Откройте КП в 1С и проверьте раздел «Монтаж оборудования».','msg')));
 if(W.length)add(d,el('p','Допишите в этом же КП: '+W.map(x=>x.what+(x.sec?' (раздел «'+(p.d.sec.find(s=>s.c===x.sec)?.n||x.sec)+'»)':'')).join('; ')+'.'));
 if(r.newclient)add(d,el('p','Клиент добавлен в 1С. Телефон и адрес впишите в его карточку.'));if(r.noresp)add(d,el('p','Ответственный не заполнен. Укажите менеджера в 1С.'));if(r.noprice)add(d,el('p','Без цены: '+r.noprice+'. Поставьте цену в 1С.'));
 if(r.head===0)add(d,el('p','Серия, цвет или место чаши записались не полностью. Проверьте их в КП.'));if(!r.checked)add(d,el('p','Проверьте состав и сумму в 1С: прочитать КП обратно не удалось.'));if(r.fixed)add(d,el('p','Если КП открыто в 1С, закройте его и откройте заново.'));
 const b=el('div',null,'tb');add(b,cp,calls.length?btn('Следующий звонок',()=>{w.remove();S=null;load(calls[0].id)},'y'):null,btn('Свернуть',()=>{S=null;close()},calls.length?'':'y'));add(d,b);w.append(d);root.append(w)
}
window.frSpec={open,close,state:()=>S,all};
place();
})();
