/* FRANMER 29.12, №129: «Создать КП» на весь экран, устроено как КП по ссылке у клиента, вид Franmer Shop.
   Артём 29.12: «точно так же, как у нас сделано КП по ссылке… раздел, нажимаешь в раздел, открывается список товаров», «нажимать справа на него… стрелочку, и открывается оно уже внутри каталога, и ты можешь его поменять»,
   «выглядеть оно должно как магазин, франмершоп». Черновик готовит сервер (/rectr?sp=open), в 1С уходит только по кнопке «Создать» (/rectr?sp=new). */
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
#frQuote .spNew,.frDesk #frQuote .spNew{display:grid;gap:1px;width:100%;box-sizing:border-box;margin:2px 0 12px;padding:10px 40px 10px 16px;border:1px solid #b9d2f0;border-radius:18px;text-align:left;font:inherit;color:#193e78;cursor:pointer;position:relative;background:linear-gradient(155deg,#f4faff,#d3e7ff);box-shadow:inset 0 1px 0 #ffffffeb,0 2px 6px #2c508407}#frQuote .spNew b{font-size:15px;line-height:20px;font-weight:650}#frQuote .spNew small{font-size:13px;line-height:18px;font-weight:500;color:#4d6687}#frQuote .spNew::after{content:'';position:absolute;right:18px;top:50%;width:8px;height:8px;margin-top:-4px;border:solid #1852aa;border-width:2px 2px 0 0;transform:rotate(45deg)}.frDesk #frQuote .spNew:hover{background:#d2e6ff}#frQuote .spNew:active{filter:brightness(.93)}
@media print{#spDot,#spHost{display:none}}`;
document.head.append(css);
const css2=`#sp .al{list-style:none;margin:0;padding:0 12px 10px 42px}#sp .al:empty{display:none}
#sp .ah{display:flex;align-items:center;gap:8px;width:100%;min-height:34px;padding-left:16px;font-size:13px;line-height:17px;font-weight:700;color:#1852aa;text-align:left}#sp .ah span{flex:1}#sp .ah i{width:24px;height:24px;border-radius:50%;background:#eaf1fd;display:grid;place-items:center}
#sp .nb{display:inline-flex;align-items:center;gap:7px;min-height:30px;margin-left:16px;padding:3px 12px 3px 5px;border-radius:100px;background:#fff3cf;color:#6b4a00;font-size:12.5px;font-weight:700}#sp .nb i{font-style:normal;min-width:21px;height:21px;border-radius:50%;background:#ffdf8a;display:grid;place-items:center;font-size:12px;font-weight:800}
#sp .av{position:relative;display:grid;grid-template-columns:44px minmax(0,1fr);gap:4px 10px;margin:0 0 8px 16px;padding:8px 11px;border-radius:14px;background:#f3f8ff}#sp .av.op{background:#eaf2fe;padding:10px 11px}
#sp .av:before{content:"";position:absolute;left:-17px;top:-10px;width:15px;height:42px;border-left:2px solid #c5d9f5;border-bottom:2px solid #c5d9f5;border-bottom-left-radius:9px}#sp .av:not(:last-child):after{content:"";position:absolute;left:-17px;top:20px;bottom:-12px;width:2px;background:#c5d9f5}
#sp .av .ph{width:44px;height:44px;border-radius:10px;background:#fff}#sp .av .ph img{width:100%;height:100%;object-fit:contain}
#sp .av .an{display:block;width:100%;text-align:left;font-size:13px;line-height:17px;font-weight:600;color:#17324d}#sp .av .an{padding:7px 0;margin:-7px 0 -5px}#sp .av:not(.op){cursor:pointer}#sp .av:not(.op) .an span{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
#sp .av .ap{display:flex;flex-wrap:wrap;gap:2px 7px;align-items:center;margin-top:3px;font-size:14px}#sp .av .ap b{font-weight:800}#sp .av .ap s{color:#34465b;text-decoration-color:#d13b49;font-size:12.5px;font-weight:500}
#sp .av .sl{background:#ffe7ec;color:#92243c;font-size:12px;font-weight:700;border-radius:8px;padding:1px 6px;line-height:16px}#sp .up,#sp .dn{font-size:11.5px;font-weight:700;border-radius:7px;padding:1px 6px;line-height:16px}#sp .dn{background:#d9f3df;color:#186a34}#sp .up{background:#dfe8f4;color:#3c4c60}
#sp .av .stk{font-size:12px;line-height:17px}#sp .av .am{grid-column:1/-1;display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 10px;font-size:12.5px;line-height:17px;color:#46586c;padding-top:3px}#sp .av .am b{color:#17324d;font-weight:800}
#sp .av .df{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:4px 7px;font-size:12.5px;font-weight:600;color:#17324d;margin-top:3px}#sp .av .df input{width:66px;height:32px;padding:0 10px;border:0;border-radius:10px;background:#fff;box-shadow:0 1px 5px #11299214;font:700 16px/20px Manrope,-apple-system,Arial,sans-serif;color:#17324d;text-align:center}#sp .av .df small{flex-basis:100%;font-size:12px;line-height:16px;font-weight:500;color:#46586c}#sp .av .df small.o{color:#8a4b00;font-weight:600}
#sp .av .bt{grid-column:1/-1;margin-top:4px;background:#1852aa;color:#fff;min-height:36px}
#sp .wz{display:flex;align-items:center;gap:10px;margin-left:16px;padding:7px 11px;border-radius:12px;background:#f3f8ff;font-size:12.5px;line-height:16px;color:#46586c}#sp .wz span{flex:1;min-width:0}#sp .wz .bt{min-height:32px;padding:0 12px;font-size:12.5px;white-space:nowrap}
#sp .ah small{font-size:12px;font-weight:600;color:#186a34}
#sp .kl .ah{min-height:28px}#sp .kl .av{cursor:default;grid-template-columns:44px minmax(0,1fr)}#sp .kl .av .an{padding:0;margin:0}
#sp .hd .al0{color:#1852aa;font-weight:600}
#sp .av{grid-template-columns:44px minmax(0,1fr) 34px}#sp .av>.ch{align-self:center}#sp .ac svg{transition:transform .15s}#sp .ac[aria-expanded=true] svg{transform:rotate(90deg)}#sp .av.op>.ch{background:#fff}#sp .fl1 .ac{background:#fff}#sp .ac{position:relative}#sp .ac:after{content:"";position:absolute;inset:-5px}
#sp .bon{font-size:12.5px;line-height:18px;color:#186a34;font-weight:600}#sp .bon b{font-weight:800;color:#186a34;white-space:nowrap}
#sp .sub{grid-column:1/-1;margin-top:6px;padding:12px 12px 12px;border-radius:12px;background:#fff;box-shadow:0 2px 8px #1129920d;cursor:default}#sp .cx .sub{margin:0 0 8px 16px;background:#f3f8ff}
#sp .sub .lb{display:flex;align-items:center;gap:7px;font-size:13px;line-height:18px;font-weight:600;color:#46586c}
#sp .sub .qm{position:relative;flex:none;width:19px;height:19px;border-radius:50%;background:#eaf1fd;color:#1852aa;font-size:12px;line-height:19px;font-weight:700;text-align:center;padding:0}#sp .sub .qm:after{content:"";position:absolute;inset:-11px}#sp .sub .qm[aria-expanded=true]{background:#1852aa;color:#fff}#sp .cx .sub .qm:not([aria-expanded=true]){background:#fff}
#sp .sub .qt{margin:5px 0 8px;padding:8px 11px;border-radius:10px;background:#f3f6fb;font-size:12.5px;line-height:17px;font-weight:500;color:#17324d}#sp .cx .sub .qt{background:#fff}#sp .sub [hidden]{display:none}
#sp .sub .pv{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;margin:5px 0 2px}#sp .sub .pi{display:flex;align-items:center;gap:4px;padding:0 12px 0 6px;border-radius:12px;background:#eaf2fe}#sp .cx .sub .pi{background:#fff}#sp .sub .pi i{font-style:normal;font-size:20px;font-weight:800;color:#17324d}#sp#sp .sub input.p{width:112px;max-width:150px;height:44px;padding:0 4px;border:0;border-radius:12px;background:none;box-shadow:none;font:800 23px/30px Manrope,-apple-system,Arial,sans-serif;color:#17324d;text-align:right}#sp .sub .pv s{color:#34465b;text-decoration-color:#d13b49;font-size:15px;font-weight:500;white-space:nowrap}
#sp .sub .r{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:46px;margin-top:4px}#sp .sub .st{display:flex;align-items:center;gap:6px}#sp .sub .sb{position:relative;width:36px;height:36px;border-radius:50%;background:#eaf1fd;color:#1852aa;display:grid;place-items:center;padding:0;touch-action:manipulation}#sp .sub .sb:after{content:"";position:absolute;inset:-4px}#sp .cx .sub .sb{background:#fff}#sp .sub .sb:disabled{opacity:.4}#sp .sub .sl{min-width:58px;text-align:center;background:#ffe7ec;color:#92243c;font-size:16px;line-height:24px;font-weight:800;border-radius:9px;padding:3px 8px}#sp .sub .sl.z{background:#eef2f7;color:#46586c}
#sp#sp .sub input.rg{-webkit-appearance:none;appearance:none;display:block;width:100%;height:34px;margin:0;padding:0;border:0;background:none;box-shadow:none;cursor:pointer}#sp .sub .rg::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(#1852aa,#1852aa) 0/var(--v) 100% no-repeat,#d9e5f6}#sp .sub .rg::-moz-range-track{height:6px;border-radius:3px;background:linear-gradient(#1852aa,#1852aa) 0/var(--v) 100% no-repeat,#d9e5f6}#sp .sub .rg::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-10px;border-radius:50%;background:#fff;border:0;box-shadow:0 1px 7px #11299247}#sp .sub .rg::-moz-range-thumb{width:26px;height:26px;border-radius:50%;background:#fff;border:0;box-shadow:0 1px 7px #11299247}#sp .sub .rg:focus-visible{outline:2px solid #1852aa;outline-offset:2px;border-radius:8px}
#sp .sub .lo{display:flex;justify-content:flex-end;margin:1px 0 6px}#sp .sub .lo .lb{font-size:12.5px;font-weight:500}
#sp .sub .msg{background:none;padding:0 0 6px;margin:0;border-radius:0;font-size:12.5px;line-height:17px;color:#8a4b00;font-weight:600}
#sp .tt1{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:4px;padding:10px 12px;border-radius:10px;background:#dff3e3;color:#186a34}#sp .sub .tt1 .lb{color:#186a34;font-size:13.5px;font-weight:700}#sp .tt1 .qm{background:#fff!important;color:#186a34!important}#sp .tt1 b{font-size:19px;font-weight:800;white-space:nowrap}#sp .tt1 small{display:block;font-size:12.5px;line-height:16px;font-weight:600;margin-top:2px}#sp .tt1 small:empty{display:none}#sp .sub .tt1+.qt{margin-bottom:0}
#sp .av .ck{grid-column:1/-1;display:flex;align-items:center;gap:10px;min-height:40px;margin-top:2px;font-size:14px;line-height:18px;font-weight:700;color:#17324d;cursor:pointer}#sp .av .ck small{display:block;font-size:12px;line-height:16px;font-weight:500;color:#46586c}#sp .av .ck small:empty{display:none}#sp .av .ck input{width:22px;height:22px;margin:0;accent-color:#2f9e4f;flex:none}
@media(max-width:374px){#sp .sub{padding:10px 9px}#sp#sp .sub input.p{font-size:21px}}
#sp .earn{display:flex;align-items:center;gap:12px;margin-bottom:12px;padding:11px 16px;border-radius:18px;background:linear-gradient(120deg,#eaf2fe,#f6faff);box-shadow:0 3px 10px #11299214}#sp .earn div{flex:1;min-width:0}#sp .earn span{display:block;font-size:13px;line-height:18px;font-weight:600;color:#46586c}#sp .earn b{font-size:21px;line-height:27px;font-weight:800;color:#17324d;white-space:nowrap}#sp .earn.on b{color:#186a34}#sp .earn small{font-size:12.5px;line-height:16px;color:#46586c;text-align:right;max-width:104px}
#sp .av .nm0{flex-basis:100%;color:#8a4b00;font-size:12px;line-height:16px;font-weight:600}
#sp .av:not(.op) .ap>span:not([class]){font-size:12px;line-height:16px;color:#46586c}#sp .av:not(.op) .ap>span:not([class]) b{font-size:12px;font-weight:700;color:#17324d}
#sp .al .av.hot{background:linear-gradient(120deg,#ffe1e8,#fff1f3);box-shadow:0 0 0 2px #d13b49,0 6px 18px #d13b4926;padding:11px 12px 12px;margin-bottom:12px}#sp .al .av.hot:before{border-color:#eba3b0}
#sp .al .hot .tag{grid-column:1/-1;justify-self:start;display:inline-flex;align-items:center;gap:5px;background:#d13b49;color:#fff;font-size:12.5px;line-height:17px;font-weight:800;border-radius:100px;padding:4px 11px 4px 8px;margin-bottom:3px}
#sp .al .hot .an{color:#1c1c1c;font-weight:700}#sp .al .hot .ap b{color:#b3243a}#sp .al .hot.op .ap b{font-size:19px;line-height:24px}#sp .al .hot .sl{background:#d13b49;color:#fff}#sp .al .hot .ap>span:not([class]) b,#sp .al .hot .am b{color:#17324d;font-size:inherit}
#sp .al .hot .ws{grid-column:1/-1;background:#fff;border-radius:11px;padding:7px 11px;font-size:14px;line-height:19px;color:#5b3a42;font-weight:500;margin-top:4px}#sp .al .hot .ws b{color:#b3243a;font-weight:800}#sp .al .hot .bt{background:#d13b49;min-height:40px}
#sp .al .nbs{display:flex;flex-wrap:wrap;gap:8px;margin-left:16px}#sp .al .nbs .nb{margin-left:0}#sp .al .nb.hot{background:#ffe1e8;color:#92243c;box-shadow:0 0 0 1.5px #d13b49;padding:3px 12px 3px 8px}#sp .al .nb.hot svg{color:#d13b49}
#sp{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;background:#f6f6f6;color:#1c1c1c;font:500 14px/19px Manrope,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;overflow:hidden}
#sp *{box-sizing:border-box}#sp [hidden]{display:none!important}#sp :is(p,h1,h2,ul){margin:0;padding:0;font:inherit;list-style:none}#sp i,#sp em{font-style:normal}#sp b{font-weight:700}#sp svg{display:block;flex:none}
#sp button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;letter-spacing:normal}#sp button:active{filter:brightness(.95)}
#sp :is(button,a,input[type=checkbox]):focus-visible{outline:2px solid #2f78dd;outline-offset:1px}
#sp :is(input:not([type=checkbox]),select,textarea){font:inherit;color:#1c1c1c;width:100%;margin:0;border:0;border-radius:13px;height:40px;padding:0 13px;background:#f1f6fd;letter-spacing:normal}#sp textarea{height:auto;padding:11px 13px;line-height:20px;resize:vertical;display:block}#sp :is(input:not([type=checkbox]),select,textarea):focus{outline:none;box-shadow:inset 0 0 0 2px #2f78dd;background-color:#fff}#sp :is(input,textarea)::placeholder{color:#5f6b7a;opacity:1}#sp select:disabled{color:#6b6b6b}
#sp.m :is(input:not([type=checkbox]),select,textarea){font-size:16px}
#sp#sp select{appearance:none;-webkit-appearance:none;background:#f1f6fd url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%231852aa' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6'/%3E%3C/svg%3E") right 11px center/17px no-repeat!important;padding-right:34px;text-overflow:ellipsis}
#sp .tp{flex:none;z-index:3;display:flex;align-items:center;gap:8px;height:56px;padding:0 10px;background:linear-gradient(90deg,#fff,#eef5fd);box-shadow:0 3px 10px #11299214}#sp .tp .lg{height:24px;margin:0 auto 0 2px}#sp .tp .t{flex:1;min-width:0;font-size:16px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#sp .ib{width:40px;height:40px;flex:none;border-radius:14px;background:#fff;box-shadow:0 0 10px #1129920d;display:grid;place-items:center}
#sp .ey{display:flex;gap:6px;align-items:center;height:36px;padding:0 13px 0 10px;border-radius:100px;background:#eaf1fd;color:#1852aa;font-weight:700;font-size:13px;white-space:nowrap}
#sp .doc{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}#sp main{padding:12px 14px 104px;max-width:640px;margin:0 auto}
#sp .mob{display:flex;gap:7px;overflow-x:auto;margin:-12px -14px 0;padding:12px 14px;scrollbar-width:none}#sp .mob button{flex:none;height:34px;padding:0 14px;border-radius:100px;background:#fff;box-shadow:0 3px 10px #11299214;font-weight:600;font-size:13px;white-space:nowrap}#sp .mob.al{flex-wrap:wrap;max-height:220px;overflow:auto}#sp .mob .mr{background:#eaf1fd;color:#1852aa}#sp .own.cl1{padding:0;background:#fff7e2}#sp .o1{display:flex;gap:8px;align-items:center;width:100%;min-height:42px;padding:0 14px;text-align:left;font-weight:600;font-size:13.5px;line-height:18px;color:#4a3300}#sp .own .o1{padding:0}#sp .own.cl1 .o1{padding:0 14px}#sp .o1 span{flex:1;min-width:0}#sp .o1 svg{flex:none;color:#7a5200}#sp .who .pr0{display:block;margin-bottom:2px}#sp .ht button.ak{border:0;cursor:pointer;min-height:30px;padding:4px 12px}#sp .ht button.ak.k2{background:#ffd98a}#sp .wy{flex:1 1 100%;background:#fff8e6;border-radius:14px;padding:10px 12px;color:#4a3300;font-size:13px;line-height:18px;display:grid;gap:6px;justify-items:start}#sp .wy p{margin:0;padding:0}#sp .ht .yy{color:#626b78}#sp .who .osn{margin-top:6px;font-size:13.5px;line-height:18px;font-weight:600;color:#1852aa}#sp .st1{margin:0;padding:10px 14px 0;font-size:12.5px;line-height:17px;color:#626b78}\n#sp .arh{font-size:12.5px;line-height:17px;color:#626b78;margin:0 0 10px;padding:0}#sp .arh.rd{color:#17602a}
#sp .mob button[aria-pressed=true]{background:#1852aa;color:#fff}
#sp .who{margin-bottom:12px}#sp .who h1{font-size:21px;line-height:26px;font-weight:800;overflow-wrap:anywhere}#sp .who h1 span{display:block}#sp .who small{color:#6b6b6b;font-size:13px}#sp .cl{background:#fff;border-radius:20px;box-shadow:0 3px 10px #11299214;padding:12px 14px;margin-bottom:12px;display:grid;gap:6px}#sp .cl>span{font-weight:700}#sp .no{font-size:13px;line-height:18px;color:#7a5200}#sp .no.good{color:#1d7a3a}
#sp .own{background:#fff3d6;color:#4a3300;border-radius:16px;padding:8px 14px 10px;margin-bottom:12px;font-size:13.5px;font-weight:600;display:grid;gap:5px}#sp .own>.lk{display:flex;gap:6px;align-items:center;font-size:12px;font-weight:700;color:#7a5200}#sp .own small{display:block;font-size:12.5px;line-height:17px;font-weight:500}#sp .own .wish{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;justify-content:space-between}#sp .own .wish>span:first-child{flex:1 1 180px;min-width:0}#sp .own .wish .bs{display:flex;gap:4px;align-items:center}#sp .own .wish .ib{width:34px;height:34px;background:none;box-shadow:none;color:#7a5200}#sp .own>.wish>span:first-child{flex-basis:120px}#sp .own .bt{min-height:34px;padding:0 13px;font-size:13px;background:#fff}#sp .own .bt.q{background:none;color:#7a5200;padding:0 6px}
#sp .sec>.own{border-radius:0;margin:0;padding:8px 14px 10px;border-top:1px solid #edf0f4}
#sp .sec{background:#fff;border-radius:20px;box-shadow:0 3px 10px #11299214;margin-bottom:9px;overflow:hidden}#sp .hd{display:flex;align-items:center;gap:10px;width:100%;padding:8px 10px 8px 8px;min-height:60px}
#sp .ti{width:44px;height:44px;flex:none;border-radius:14px;box-shadow:0 0 8px #1129920d;display:grid;place-items:center;overflow:hidden;color:#345d89;background:#fff}#sp .ti img{width:40px;height:40px;object-fit:contain}
#sp .tt{flex:1;font-weight:700;line-height:18px;min-width:0}#sp .tt small{display:block;font-weight:500;font-size:12.5px;line-height:17px;color:#6b6b6b;overflow-wrap:anywhere}#sp .tt small.rd{color:#c8161f;font-weight:600}
#sp .hd>b{font-weight:800;font-size:14.5px;white-space:nowrap}#sp .w{min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:#ffe3a3;color:#4a3300;font-weight:800;font-size:12.5px;line-height:22px;text-align:center;flex:none}
#sp .pm{width:30px;height:30px;border-radius:50%;background:#eaf1fd;color:#1852aa;display:grid;place-items:center;flex:none}#sp .sec.on>.hd{background:linear-gradient(100deg,#eaf2fe,#f6faff)}#sp .sec.on>.hd .pm{background:#1852aa;color:#fff}
#sp .oth{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:42px;margin:2px 0 9px;color:#1852aa;font-weight:700;font-size:13.5px}
#sp .it{display:grid;grid-template-columns:60px minmax(0,1fr) 34px;gap:10px;padding:11px 10px 11px 12px;border-top:1px solid #edf0f4;align-items:center;transition:background .6s}#sp .it.bad{background:#fffaf0}#sp .it.fl1{background:#e4f5e8}
#sp .ph{width:60px;height:60px;align-self:start;display:grid;place-items:center;color:#345d89;border-radius:14px;overflow:hidden}#sp .ph:not(:has(img)){background:#f1f6fd}#sp .ph img{width:100%;height:100%;object-fit:contain}
#sp .nm{display:block;width:100%;padding:7px 0;margin:-7px 0}#sp .nm span{font-weight:600;font-size:13.5px;line-height:17.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}#sp .it.op .nm span{display:block}#sp .it.op>.ch{align-self:start;margin-top:12px}
#sp .ar{font-size:12px;line-height:16px;color:#6b6b6b;overflow-wrap:anywhere}#sp .pr{display:flex;flex-wrap:wrap;gap:1px 7px;align-items:center;font-size:12.5px;line-height:19px;color:#46586c}#sp .pr s{color:#34465b;text-decoration:line-through #d13b49}#sp .sdt{background:#ffe7ec!important;color:#92243c!important;border-radius:8px;padding:1px 6px!important;font-weight:700!important;font-size:12.5px}#sp .ln{color:#1852aa;font-weight:700;font-size:12.5px;line-height:19px;min-height:26px}#sp .pr .ln{min-height:0;padding:3px 0;margin:-3px 0}
#sp .nn{color:#5a6878;font-size:14px;line-height:20px}#sp .say{display:grid;gap:10px}#sp .say .sf{position:relative}#sp .pd textarea{height:auto;padding:11px 13px;line-height:20px}#sp .say textarea{padding-right:62px;height:92px;resize:none}#sp .say .ib{position:absolute;right:8px;top:8px;background:#eaf1fd;color:#1852aa}#sp .say .ib[aria-pressed=true]{background:#1852aa;color:#fff;animation:mc 1.4s ease-in-out infinite}@keyframes mc{50%{box-shadow:0 0 0 7px #1852aa22}}#sp .say p{color:#33445a}#sp .say .go{justify-self:start}#sp .stk{display:block;color:#1d7a3a;font-weight:600;font-size:12.5px;line-height:18px}#sp .stn{display:block;color:#6b6b6b;font-weight:600;font-size:12.5px;line-height:18px}
#sp .ht{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;font-size:12.5px;line-height:17px;color:#7a5200}#sp .ht:not(:empty){margin-top:3px}#sp .ht .ak{background:#fff3d6;color:#4a3300;font-weight:600;border-radius:9px;padding:3px 9px}#sp .ht .rd{color:#c8161f;font-weight:600}
#sp .cr{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:6px}#sp .qty{display:grid;grid-template-columns:32px 54px 32px;align-items:center;height:34px;padding:0 1px;border-radius:17px;background:linear-gradient(150deg,#eef5fe,#e0ecfb);color:#173960}#sp .qty button{width:30px;height:30px;margin:0 1px;border-radius:50%;background:#fff;color:#225390;display:grid;place-items:center;box-shadow:0 1px 4px #11299214}#sp .qty input{height:30px;padding:0!important;border-radius:10px;background:none;text-align:center;font-weight:650;font-size:13px!important;color:#173960}#sp .qt1{font-weight:650;font-size:13px;color:#46586c}
#sp .su{font-weight:800;font-size:15px;white-space:nowrap;margin-left:auto}#sp .ch{width:34px;height:34px;border-radius:50%;background:#eaf1fd;color:#1852aa;display:grid;place-items:center}
#sp .it.off{grid-template-columns:minmax(0,1fr) auto auto;padding:8px 10px 8px 14px;color:#6b6b6b;font-size:13px;line-height:17px}#sp .it.off span small{display:block;font-size:12px}#sp .it.off .n{text-decoration:line-through;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block}
#sp .ed{grid-column:1/-1;display:grid;gap:8px;background:#f8fbff;border-radius:16px;padding:10px 12px;margin-top:4px}#sp .fl{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,56%);gap:3px 12px;align-items:center;min-height:40px;font-weight:600}#sp .fl.wi{grid-template-columns:80px minmax(0,1fr)}#sp .fl small{grid-column:1/-1;font-size:12.5px;line-height:17px;color:#6b6b6b;font-weight:500}#sp .fl small:empty{display:none}#sp .fl small.o{color:#c8161f}#sp#sp :is(.ed,.bx) :is(input:not([type=checkbox]),select){background-color:#fff!important;box-shadow:0 0 8px #11299214}#sp .ed .fl input:not([type=checkbox]){text-align:right}
#sp .bx{border-top:1px solid #edf0f4;background:#f8fbff;padding:12px 14px;display:grid;gap:8px}#sp .bx input[type=checkbox]{appearance:none;-webkit-appearance:none;justify-self:end;width:24px;height:24px;margin:0;border-radius:8px;background:#dce9fb}#sp .bx input[type=checkbox]:checked{background:#2f9e4f url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'%3E%3Cpath d='M7 13.5l4 4 8-9' fill='none' stroke='%23fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/24px no-repeat}
#sp .tw{background:#fff;border-radius:16px;box-shadow:0 0 8px #11299214;padding:10px 12px;display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between}#sp .tw>span{flex:1 1 180px;min-width:0}#sp .tw small{display:block;color:#6b6b6b;font-size:12.5px}#sp .bd{display:inline-block;font-size:12px;line-height:17px;font-weight:700;border-radius:8px;padding:1px 6px;margin:2px 0;white-space:nowrap}#sp .dn{background:#dff3e3;color:#1f7a30}#sp .up{background:#f1f4f8;color:#46586c}
#sp .sg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}#sp .sg button{min-height:46px;padding:5px 4px;border-radius:16px;background:#fff;box-shadow:0 0 8px #11299214;text-align:center;font-weight:700;font-size:13.5px;line-height:18px}#sp .sg small{display:block;font-size:12px;line-height:16px;font-weight:500;color:#6b6b6b;white-space:nowrap}#sp .sg button[aria-pressed=true]{background:#dff3e3;color:#17602a}#sp .sg button[aria-pressed=true] small{color:#17602a}
#sp .add{display:flex;flex-wrap:wrap;gap:8px;padding:10px 12px 12px;border-top:1px solid #edf0f4}#sp .pd{padding:12px 14px;border-top:1px solid #edf0f4;display:grid;gap:8px}#sp .pd>p{color:#6b6b6b;font-size:13px}
#sp .bt{display:flex;align-items:center;justify-content:center;gap:7px;min-height:38px;padding:0 16px;border-radius:100px;background:#eaf1fd;color:#1852aa;font-weight:700;font-size:13.5px;text-align:center}#sp .bt.q{background:none;color:#5f6b7a;padding:0 8px}#sp .bt.ice{background:linear-gradient(155deg,#eaf4ff,#cfe4ff);color:#193e78;width:100%}#sp .bt.ok{background:#dff3e3;color:#17602a;width:100%}#sp .go{display:flex;align-items:center;justify-content:center;gap:6px;min-height:46px;padding:0 22px;border-radius:100px;background:linear-gradient(100deg,#1852aa,#2670d6);color:#fff;font-weight:700;font-size:15px;box-shadow:0 2px 12px #1852aa24}
#sp .ft{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:14px 12px calc(14px + env(safe-area-inset-bottom));pointer-events:none;background:linear-gradient(#f6f6f600,#f6f6f6 55%)}#sp .ft>*{pointer-events:auto;max-width:640px;margin-left:auto;margin-right:auto}
#sp .bn{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:56px;padding:0 6px 0 20px;border-radius:100px;background:linear-gradient(155deg,#f4faff,#cfe4ff);box-shadow:0 8px 22px #11299229;color:#193e78}#sp .bn>span{min-width:0}#sp .bn small{display:block;font-weight:600;font-size:12px;line-height:15px;white-space:nowrap}#sp .bn b{font-weight:800;font-size:17px;line-height:21px;white-space:nowrap}#sp .bn .go{min-height:44px;padding:0 14px 0 20px;box-shadow:none}
#sp .msg{background:#fdecec;color:#a5121a;font-weight:700;font-size:13.5px;border-radius:16px;padding:10px 14px;margin-bottom:8px}#sp .msg:empty{display:none}
#sp .ts{display:flex;align-items:center;justify-content:space-between;gap:12px;background:#17355f;color:#fff;border-radius:18px;padding:9px 10px 9px 16px;margin-bottom:8px;font-size:13.5px;line-height:18px;box-shadow:0 8px 22px #11299229}#sp .ts span{min-width:0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}#sp .ts button{flex:none;background:#fff;color:#1852aa;border-radius:100px;padding:7px 14px;font-weight:700;font-size:13px}
#sp aside{background:#fff;border-radius:24px;box-shadow:0 3px 10px #11299214;padding:18px 18px 16px;margin:3px 0 12px;display:grid}#sp aside h2{font-size:18px;line-height:24px;font-weight:800;margin-bottom:6px}#sp aside .l{display:flex;justify-content:space-between;gap:10px;line-height:27px;color:#46586c}#sp aside .l b{color:#1c1c1c;white-space:nowrap}#sp aside .tl{font-size:27px;line-height:36px;font-weight:800;margin-top:8px;white-space:nowrap}#sp aside .dc{justify-self:start;background:#ffe7ec;color:#92243c;font-weight:700;font-size:13px;border-radius:9px;padding:3px 9px;margin:2px 0 4px}#sp aside .rd{color:#c8161f;font-weight:600;font-size:13px;line-height:18px;margin-top:4px}#sp aside .am{color:#7a5200;font-weight:700;font-size:13px;line-height:18px;margin-top:4px}#sp aside .bt,#sp aside .go{width:100%;margin-top:8px}#sp aside .go{margin-top:12px}
#sp .sr{display:flex;align-items:center;gap:10px;height:44px;padding:0 6px 0 16px;border-radius:100px;background:#fff;box-shadow:0 3px 10px #11299214;color:#1852aa}#sp .sr:focus-within{box-shadow:inset 0 0 0 2px #2f78dd}#sp .sr input,#sp .sr input:focus{background:none;box-shadow:none;padding:0;height:42px;-webkit-appearance:none;appearance:none}
#sp .cs{display:flex;gap:7px;margin:0 -14px;padding:11px 14px 12px;overflow-x:auto;scrollbar-width:none}#sp .cs button{display:flex;align-items:center;gap:5px;flex:none;height:34px;padding:0 13px;border-radius:100px;background:#fff;box-shadow:0 3px 10px #11299214;font-weight:600;font-size:13px;white-space:nowrap}#sp .cs button[aria-pressed=true]{background:#1852aa;color:#fff}
#sp .now{display:flex;gap:10px;align-items:center;padding:8px 12px 8px 8px;background:#e9f7ec;border-radius:18px;margin-bottom:12px}#sp .now .ph{width:52px;height:52px;align-self:center;background:#fff;flex:none}#sp .now small{display:block;font-size:12px;color:#17602a;font-weight:700}#sp .now b{display:block;font-weight:600;font-size:13.5px;line-height:17px}#sp .now span:not(.ph){font-size:13px;font-weight:700}#sp .now em{color:#5f6b7a;font-weight:600}
/* фото крупнее */
#sp .zm:has(img){cursor:zoom-in;outline:0;-webkit-tap-highlight-color:transparent}#sp .zm:focus-visible{box-shadow:0 0 0 3px #1a52b055}
#sp .zf{position:fixed;inset:0;z-index:9;display:grid;place-items:center;padding:16px;background:#11309200;transition:background .25s;overscroll-behavior:contain;touch-action:none}#sp .zf.on{background:#1130924d}
#sp .zc{position:relative;width:min(100%,440px,calc(100dvh - 150px));min-width:240px;background:#fff;border-radius:24px;box-shadow:0 14px 44px #11299233;padding:12px;will-change:transform}
#sp .zs{aspect-ratio:1;border-radius:16px;overflow:hidden;background:#fff;touch-action:none;cursor:zoom-in;user-select:none;-webkit-user-select:none}#sp .zs.big{cursor:zoom-out}#sp .zs img{display:block;width:100%;height:100%;object-fit:contain;-webkit-user-drag:none;-webkit-touch-callout:none}
#sp .zn{padding:10px 6px 4px;text-align:center}#sp .zn b{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-weight:600;font-size:14px;line-height:18px;color:#1c1c1c}#sp .zn small{display:block;margin-top:4px;font-size:12px;line-height:16px;color:#626b78}
#sp .zx{position:absolute;right:10px;top:10px;width:38px;height:38px;border:0;border-radius:50%;padding:0;display:grid;place-items:center;background:#eaf0fc;color:#1a52b0;cursor:pointer;box-shadow:0 1px 6px #1129921f}#sp .zx:focus-visible{outline:0;box-shadow:0 0 0 3px #1a52b055}
@media print{#sp .zf{display:none}}
#sp .gr{display:grid;grid-template-columns:1fr 1fr;gap:12px}#sp .gr>p{grid-column:1/-1;font-weight:700;padding:4px 2px 0}#sp .gr>.bt{grid-column:1/-1}#sp .cd{background:#fff;border-radius:20px;box-shadow:0 3px 10px #11299214;padding:12px 10px 10px;display:flex;flex-direction:column;min-width:0}#sp .cn{font-weight:600;font-size:13px;line-height:17px;min-height:34px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:3px;overflow-wrap:anywhere}#sp .np .cn{min-height:0;font-size:14px}#sp .me{font-size:11.5px;line-height:16px;color:#6b6b6b;overflow:hidden;text-overflow:ellipsis}#sp .pcl{font-size:11.5px;line-height:15px;color:#6b6b6b}#sp .cp{height:104px;margin:8px 0;display:grid;place-items:center;color:#345d89;border-radius:14px;overflow:hidden}#sp .cp:not(:has(img)){background:#f1f6fd}#sp .cp img{max-width:100%;height:104px;object-fit:contain}#sp .pb{margin:auto 0 9px;padding:0 2px}#sp .pb b{display:block;font-weight:800;font-size:16px;line-height:21px}
#sp .mm{padding:18px 6px;color:#5f6b7a;text-align:center}#sp .mm+.gr{margin-top:0}
#sp .sg .g4{grid-column:1/-1}#sp .wt{margin:70px auto;text-align:center;display:grid;gap:12px;justify-items:center;font-size:15px;line-height:20px;padding:0 20px}#sp .wt i{width:260px;height:5px;border-radius:5px;background:#1852aa1f;overflow:hidden}#sp .wt i::before{content:"";display:block;width:38%;height:100%;background:#1852aa;border-radius:5px;animation:spL 1.4s ease-in-out infinite}@keyframes spL{0%{transform:translateX(-105%)}100%{transform:translateX(268%)}}
#sp .ask{position:absolute;inset:0;z-index:6;background:#1130925c;display:grid;place-items:center;padding:16px}#sp .ask>div{background:#fff;border-radius:24px;box-shadow:0 10px 30px #11299224;max-width:480px;width:100%;padding:22px 24px;display:grid;gap:12px;font-size:15px;line-height:21px;max-height:86vh;overflow:auto}#sp .ask b{font-size:18px;line-height:24px;font-weight:800;overflow-wrap:anywhere}#sp .ask .big{font-size:24px;line-height:30px;color:#1d7a3a}#sp .ask .tb{display:grid;gap:8px}#sp .ask .b{min-height:46px;padding:8px 16px;border-radius:100px;background:#eaf1fd;color:#1852aa;font-weight:700;text-align:center}#sp .ask .b.y{background:linear-gradient(100deg,#1852aa,#2670d6);color:#fff}#sp .ask .msg{margin:0}#sp.m .ask{place-items:end stretch;padding:12px}#sp.m .ask>div{max-width:none;padding:20px 18px calc(18px + env(safe-area-inset-bottom))}
#sp.w .tp{height:60px;padding:0 22px}#sp.w .tp .lg{height:28px}#sp.w main{max-width:1160px;padding:22px 20px 60px}#sp.w .wd{display:grid;grid-template-columns:minmax(0,1fr) 316px;gap:24px;align-items:start}#sp.w .sd{position:sticky;top:0;padding-top:0}#sp.w .who h1{font-size:26px;line-height:32px}#sp.w .hd{padding:9px 14px 9px 10px}#sp.w .tt{font-size:15px}#sp.w .hd>b{font-size:16px}
#sp.w .it:not(.off){grid-template-columns:64px minmax(0,1fr) 36px;padding:10px 14px}#sp.w .it.off{padding:8px 14px}#sp.w .in{display:grid;grid-template-columns:minmax(0,1fr) 262px;column-gap:18px}#sp.w .in>*{grid-column:1}#sp.w .in>.cr{grid-column:2;grid-row:1/7;margin:0;align-self:center}#sp.w .in>.ed{grid-column:1/-1;max-width:430px}#sp.w .bx{grid-template-columns:1fr 1fr;gap:10px 22px}#sp.w .bx>:is(.tw,.sg,p,.xt){grid-column:1/-1}#sp.w .bx>.bt{justify-self:start}
#sp.w .gr{grid-template-columns:repeat(auto-fill,minmax(208px,1fr))}#sp.w .sr{max-width:560px}#sp.w .cs{flex-wrap:wrap;margin:0;padding:12px 0 14px}#sp.w .now{max-width:560px}#sp.w .ft{background:none}#sp.w .ft>*{max-width:560px}#sp.w .mob{margin:-22px 0 0;padding:14px 0}
@media(max-width:1000px){#sp.w .wd{grid-template-columns:minmax(0,1fr) 280px;gap:16px}#sp.w .in{grid-template-columns:minmax(0,1fr)}#sp.w .in>.cr{grid-column:1;grid-row:auto;margin-top:6px}}
@media(max-width:400px){#sp.m .bn .go{padding:0 16px}#sp.m .bn .go svg{display:none}}@media(max-width:375px){#sp.m .bn{padding-left:16px}#sp.m .bn .go{padding:0 12px;font-size:14px}#sp.m .bn small{font-size:11.5px}}@media(prefers-reduced-motion:reduce){#sp *{transition:none!important}}
`;
async function api(q,body,ms){
 if(!anSession())return {ok:false,message:'Войдите заново.'};
 const of=q==='sp=open'&&(window.frOffice===1||window.frOffice===2)?'&office='+window.frOffice:'';
 const r=await anFetch('/rectr?'+q+of,ms||60000,new AbortController().signal,{method:'POST',body:JSON.stringify(body),headers:{'X-Code':anActor.c,'Content-Type':'application/json'}});
 return r?.denied?{ok:false,denied:1,message:'Для этого входа создание КП закрыто.'}:r
}
const EQ=new Set(['Рециркуляция','ПодогревВоды','Обеззараживание','Электрооборудование','УборкаЧаши','Аксессуары','Комплектующие']);
const LV={1:'Дешёвое',2:'Среднее',3:'Дорогое',4:'Как обычно ставят'},ZN={1:'4 × 2,5 м',2:'5 × 3 м',3:'6 × 3 м',4:'8 × 3,5 м',5:'12 × 4 м'},OPN={t3:'3 см',t5:'5 см',t15:'1,5 см'};
const all=new Map(); /* черновики по звонкам, живут, пока открыта страница; правки ещё и в памяти браузера */
let root=null,host=null,S=null,busy=false,calls=[],dead=new Set(),back=null;
const phone=()=>matchMedia('(max-width:820px)').matches;
/* кому экран открыт, решает сервер (sp=may): сейчас владелец и имитации. Остальным ни кружка, ни подготовки, прежний виджет */
const MK='fr-sp-may',me=()=>{try{return (anActor?.r||'')+'|'+(anActor?.n||'')}catch{return ''}};let kpc=0,ans=0,may=(()=>{try{return me()&&localStorage.getItem(MK)===me()?1:0}catch{return 0}})();
(async()=>{for(let i=0;!ans;i++){const r=await api('sp=may',{},9000);if(r?.ok){ans=1;may=r.on;kpc=r.kp?1:0;break}if(r?.denied){ans=1;may=0;break}await nap(i<3?1500:4000)}try{may?localStorage.setItem(MK,me()):localStorage.removeItem(MK)}catch{}if(may)place();else if(root)close()})();
/* ---------- кружок слева от виджета ---------- */
const dot=el('button');dot.id='spDot';dot.hidden=true;const dn=document.createTextNode(''),dt=el('span','Открыть готовые КП');dot.append(dn,dt);dot.onclick=()=>open();document.body.append(dot);
function place(){
 if(!may)return;const L=window.frZv?.state?.().calls;if(Array.isArray(L))calls=L.filter(c=>!dead.has(c.id));
 const off=!calls.length||!!root;if(dot.hidden!==off)dot.hidden=off;if(off)return;
 const n=String(calls.filter(c=>!eld(c)).length||1);if(dn.data!==n){dn.data=n;dot.setAttribute('aria-label','Готовые КП по звонкам: '+n+'. Открыть')}
 const w=document.querySelector('.frDesk')?.getBoundingClientRect(),x=w?w.left-60:-1,l=w&&x>=6;
 dot.style.left=(l?x:10)+'px';dot.style.top=l?Math.max(16,Math.min(innerHeight-70,w.top+64))+'px':'auto';dot.style.bottom=l?'auto':'calc(16px + env(safe-area-inset-bottom))';dot.classList.toggle('l',!!l&&x>190)
}
setInterval(place,700);
let want=0,hs=null,hw=0;const QB='#frManagerLaunch>button[data-tab=quote]',srv0=t=>navigator.onLine===false?'Нет интернета, жду связь':Date.now()-t>5000?'Сервер обновляется, подождите полминуты':'Открываю';
/* сервер ещё не ответил: новый экран с ожиданием, спрашиваем сами, пока не ответит или пока не закроют */
function hold(){if(root||!want)return;mkroot();S=hs={id:'~',st:'wait',t0:want,say:srv0(want)};draw()}
setInterval(()=>{if(!want)return;if(hs&&!root){hs=null;want=0;return}if(hs)hs.say=srv0(want);place();const got=calls.length||window.frZv?.state?.().got;
 if(ans&&!may){want=0;hs=null;if(root)close();document.querySelector(QB)?.click();return}
 if(may&&got){want=0;hs=null;open(calls.length?undefined:BL);window.frZv?.saw?.();return}
 if(Date.now()-hw>3000){hw=Date.now();window.frZv?.poll?.()}if(Date.now()-want>600)hold()},150);
const go132=()=>{want=Date.now()};
addEventListener('click',e=>{if(!e.target.closest?.('#frManagerLaunch>button[data-tab=quote]'))return;if(may||!ans){e.preventDefault();e.stopImmediatePropagation();if(!root)go132()}},true);
let pre=0;setInterval(()=>{ /* первый звонок готов до нажатия, остальные по одному, когда экран открыт */
 if(!may||document.hidden||pre>Date.now()||!calls.length||[...all.values()].some(x=>x.st==='wait'))return;const c=root?calls.slice(0,8).find(c=>!all.has(c.id)):all.has(calls[0].id)?0:calls[0];if(c){pre=Date.now()+(root?1500:60000);load(c.id,0,1)}},1500);addEventListener('resize',place);addEventListener('scroll',place,{passive:true});
/* ---------- без звонка: та же спецификация, строк нет. Кнопка стоит в «Создать КП» над прежним окном ---------- */
const BL='0'.repeat(16),isB=x=>x?.id===BL;
/* ---------- №151 (30.12): готовое КП по номеру. Состав, цены и скидки из 1С, под товарами альтернативы, записывается НОВОЕ КП, исходное не меняется ---------- */
let KPN='';const isK=x=>/^kp\d+$/.test(x?.id||''),kn=x=>'КП № '+x.id.slice(2);
const nw=()=>isK(S)&&!kpc; /* записывать новое КП сервер ещё не умеет: кнопки записи нет */
const KU={'4c9c6b65-8785-11db-9a29-001558177c42':'км','4c9c6b62-8785-11db-9a29-001558177c42':'компл','4c9c6b66-8785-11db-9a29-001558177c42':'м','4943ce00-2cc7-11dd-beaf-0080c838d545':'м2','e8edaf96-e81b-11f1-8c87-005056024eef':'м3','3b05ac5e-e9fe-11ed-84a8-4ea14262873a':'кг','9866b2c8-bcde-11ed-8155-4ea14262873a':'л','4943ce02-2cc7-11dd-beaf-0080c838d545':'набор','4943ce03-2cc7-11dd-beaf-0080c838d545':'пар','254a3f6e-1bf0-11ee-83a3-4ea14262873a':'пог. м','7b9d756f-0afb-11dd-be2b-00151718189d':'усл.','d00a2d0c-ac5a-11ed-8c8f-4ea14262873a':'упак','4943ce05-2cc7-11dd-beaf-0080c838d545':'рул','4943cdf9-2cc7-11dd-beaf-0080c838d545':'бут','4f5d5f72-1bee-11ee-83a3-4ea14262873a':'боб','4a53e13d-8dcd-11e5-80d2-d4ae5290bab1':'нормо-час','5fa6e3a5-9600-11ec-b9fd-e0d0586cc440':'ч','402a42ea-bd9f-11e0-b470-bcaec5b88262':'100 шт'},KG=/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
async function kq(p){let r=null;for(let i=0;i<3;i++){r=await anFetch('/oq?p='+encodeURIComponent(p),30000,new AbortController().signal,{headers:{'X-Code':anActor.c}});if(r?.ok&&Array.isArray(r.rows)&&!r.cut)return r.rows;if(r?.denied||r?.limit)break;await nap(900)}throw Error(r?.message&&!r.cut?r.message:'1С не ответила. Повторите.')}
/* скидка строки: из суммы, как её округляет 1С (сумма скидки вверх до рубля) */
function kd(p,q,s){const a=p*q;if(!a)return 0;const o=a-s,e=o/a*100;for(const n of [1,10,100]){const v=Math.round(e*n)/n;if(Math.abs((v?Math.ceil(Math.round(a*v*100)/10000):0)-o)<.51)return v}return Math.round(e*100)/100}
async function kpRead(id,w){
 const num=id.slice(2),T='Document_ЛФБ_СпецификацияНаБассейн',base=(async()=>{for(let k=0;k<30;k++){const r=await api('sp=open',{id:BL,w},9000);if(r&&!r.wait){if(!r.ok||!r.sec)throw Error(r.message||'Сервер не ответил.');return r}await nap(r?200:1500)}throw Error('1С отвечает слишком долго.')})();base.catch(()=>{});
 const h=(await kq(T+"?$filter=Number eq '"+num.padStart(11,'0')+"' and DeletionMark eq false&$select=Ref_Key,Number,Date,Контрагент_Key,РасположениеБассейна,РасстояниеОтЧашиКОборудованию,ЦветЧаши_Key,ЭтоБетонныйБассейн,ЭтоПереливнойБассейн&$orderby=Date desc&$top=1"))[0];
 if(!h||!KG.test(h.Ref_Key))throw Error('КП № '+num+' в 1С не нашла.');
 const N=v=>+String(v??0).replace(',','.')||0,L=(await kq(T+"_Запасы?$filter=Ref_Key eq guid'"+h.Ref_Key+"'&$select=Ref_Key,LineNumber,Раздел,Номенклатура,Количество,Цена,Отменено,Сумма&$orderby=LineNumber&$top=500")).sort((a,b)=>a.LineNumber-b.LineNumber);
 if(!L.length)throw Error('В КП № '+num+' нет строк.');
 const K=[...new Set(L.map(z=>z.Номенклатура).filter(k=>KG.test(k)))],P=[];for(let i=0;i<K.length;i+=35)P.push(K.slice(i,i+35));
 const [d,ct,...C]=await Promise.all([base,KG.test(h.Контрагент_Key)&&!/^0{8}/.test(h.Контрагент_Key)?kq("Catalog_Контрагенты(guid'"+h.Контрагент_Key+"')?$select=Ref_Key,Description").catch(()=>[]):[],...P.map(p=>kq('Catalog_Номенклатура?$filter='+p.map(k=>"Ref_Key eq guid'"+k+"'").join(' or ')+'&$select=Ref_Key,Description,Артикул,ЕдиницаИзмерения_Key,ЛФБ_ПроцентМонтаж,ЛФБ_ПроцентПусконаладка,ЛФБ_ПроцентВодоподготовка,ЛФБ_СуммаУЗД&$top=40'))]);
 const G=new Map(C.flat().map(x=>[x.Ref_Key,x])),sv=new Map((d.svc||[]).map(x=>[x.k,x])),op=new Map(Object.entries(d.opt||{}).map(([o,k])=>[k,o])),rows=[],src=new Map();let main=null;
 for(const z of L){
  const k=z.Номенклатура,q=N(z.Количество),p=N(z.Цена),x=z.Отменено===true||!q?1:0,ds=kd(p,q,N(z.Сумма));
  if(sv.has(k)){if(!src.has(k))src.set(k,{q,p,d:ds,x});continue}
  const g=G.get(k)||{},n=String(g.Description||'').replace(/\s+/g,' ').trim()||(k===d.dbn?'Доставка чаши до объекта':'Товар без названия в 1С'),sec=z.Раздел||'Комплектующие';
  if(!d.sec.some(s=>s.c===sec))d.sec.push({c:sec,n:sec});
  const r={k,n,a:String(g.Артикул||'').trim(),u:KU[g.ЕдиницаИзмерения_Key]||'шт',sec,q:q||1,p:p||null,d:ds,x,pc:[N(g.ЛФБ_ПроцентМонтаж),N(g.ЛФБ_ПроцентПусконаладка),N(g.ЛФБ_ПроцентВодоподготовка)],z:N(g.ЛФБ_СуммаУЗД),kp:p};
  if(k===d.dbn)Object.assign(r,{sv:'b',u:'компл',pc:[0,0,0],z:0});else if(op.has(k))Object.assign(r,{opt:op.get(k),pc:[0,0,0],z:0});else if(sec==='Чаша'&&/^(чаш|купел)/i.test(n)){r.bowl=1;if(!x)main||=r}
  rows.push(r)
 }
 const svc=(d.svc||[]).map(s=>{const z=src.get(s.k);if(!z)return {...s,x:1,hand:1};const own='mpwz'.includes(s.sv);return {...s,q:z.q||s.q,d:z.d,x:z.x||s.sv==='s'&&!z.p?1:0,hand:1,...(own?{src:z.p}:{p:z.p||s.p,kp:z.p})}});
 let bw=null;if(main){const r=await api('sp=bowl',{k:main.k},45000);if(r?.ok){bw={...r,p:main.p||r.p,o:{...r.o}};const dl=rows.find(r=>r.sv==='b');if(dl?.p)bw.del=dl.p;for(const r of rows)if(r.opt&&r.p)bw.o[r.opt]=r.p}}
 const dt=String(h.Date||''),loc=h.РасположениеБассейна;
 return {...d,id,rows,svc,bowl:bw,name:String(ct[0]?.Description||'').replace(/\s+/g,' ').trim(),clients:d.test?d.clients:ct[0]?[{k:h.Контрагент_Key,n:String(ct[0].Description||'').replace(/\s+/g,' ').trim(),s:num}]:[],loc:loc==='Улица'||loc==='Помещение'?loc:'',wish:[],by:[],say:{},sets:{},lv:0,ld:null,fill:0,
  base:{num,day:dt.slice(8,10)+'.'+dt.slice(5,7)+'.'+dt.slice(0,4)},hd:{dist:Math.max(0,Math.round(N(h.РасстояниеОтЧашиКОборудованию))),col:KG.test(h.ЦветЧаши_Key)&&!/^0{8}/.test(h.ЦветЧаши_Key)?h.ЦветЧаши_Key:'',beton:h.ЭтоБетонныйБассейн===true?1:0,pereliv:h.ЭтоПереливнойБассейн===true?1:0}}
}
const lst=()=>[...(KPN?[{id:KPN}]:[]),...calls,{id:BL,name:'Пустое КП'}];
const callT=c=>isK(c)?kn(c):isB(c)?'пустое КП':when(c)+', '+(mx(c)?'переписка в MAX':c.min+' '+pl(c.min,'минута','минуты','минут'));
const wipe=()=>isK(S)?['Вернуть, как в '+kn(S),()=>ask('Вернуть всё, как в '+kn(S)+'?','Ваши изменения на экране пропадут, в 1С ничего не изменится.',[['Вернуть',()=>{drop(S.id);load(S.id,1)},1],['Оставить']])]:isB(S)?['Очистить',()=>ask('Очистить это КП?','Черновик пропадёт, в 1С ничего не изменится.',[['Очистить',()=>{drop(BL);load(BL,1)},1],['Оставить']])]:['Убрать '+(mx(S.c)?'переписку':'звонок'),()=>ask('Убрать '+(mx(S.c)?'эту переписку':'этот звонок')+' из списка?','Черновик пропадёт, в 1С ничего не изменится.',[['Убрать',()=>gone(S.id,1),1],['Оставить']])];
setInterval(()=>{const h=document.getElementById('frQuote');if(!may||!h||h.querySelector('.spNew'))return;const b=el('button',null,'spNew');b.type='button';add(b,el('b','Собрать КП по разделам'),el('small','Как увидит клиент. Звонок не нужен'));b.onclick=()=>open(BL);const m=h.querySelector('summary');m?m.after(b):h.prepend(b)},700);
/* ---------- черновик ---------- */
const KEY='fr-sp1';const mem=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}};
let sv=0;function keep(){clearTimeout(sv);const s=S;sv=setTimeout(()=>{if(!s?.touched)return;try{const m=mem();m[s.id]={t:Date.now(),f:2,v:Object.fromEntries(['rows','name','ck','make','clients','asked','note','loc','dist','col','beton','pereliv','z','lv','bowl','wish','by','own'].map(k=>[k,s[k]]))};for(const k of Object.keys(m).sort((a,b)=>m[b].t-m[a].t).slice(25))delete m[k];localStorage.setItem(KEY,JSON.stringify(m))}catch{}},300)}
const drop=id=>{try{const m=mem();delete m[id];localStorage.setItem(KEY,JSON.stringify(m))}catch{}};
let seq=1;const R=(x,o)=>({d:0,x:0,own:0,...x,...o,i:seq++});
const secs=()=>S.d.sec,sname=c=>secs().find(s=>s.c===c)?.n||c;
const auto=r=>r.sv&&'mpwz'.includes(r.sv)&&!r.man;
const price=r=>auto(r)?mont()[r.sv]:r.p||r.own||0;
const disc=r=>{const v=Math.round(price(r)*(r.q||0)*(r.d||0)*100)/10000;return r.d?Math.ceil(Math.round(v*10000)/10000):0};
const sum=r=>Math.round((price(r)*(r.q||0)-disc(r))*100)/100;
const live=r=>!r.x;
const mont=()=>{const m=mont0(),z=S.k0m;if(z)for(const v in z)m[v]=Math.max(0,Math.round(z[v][0]+m[v]-z[v][1]));return m};
function mont0(){ /* правило 1С, сверено с четырьмя КП. Скидка на монтаж не влияет, отменённые строки не входят */
 let a=[0,0,0],u=0,km=0;const k=S.d.kurs;for(const r of S.rows){if(r.x)continue;if(r.sv==='k')km=r.q||0;if(r.sv)continue;const v=(r.p||r.own||0)*(r.q||0);(r.pc||[]).forEach((c,i)=>a[i]+=v*c/100);u+=(r.q||0)*(r.z||0)}
 const h=km>50?30*(km-51):0,f=x=>x&&k?Math.round((x+h)*85/k):0;return {m:f(a[0]),p:f(a[1]),w:f(a[2]),z:u?Math.round(85*u+h):0}
}
const total=f=>Math.round(S.rows.filter(r=>live(r)&&(!f||f(r))).reduce((s,r)=>s+sum(r)*100,0))/100;
const nop=()=>S.rows.filter(r=>live(r)&&!price(r)&&(!r.sv||r.sv==='b'));
const theBowl=()=>S.rows.find(r=>r.bowl&&live(r))||S.rows.find(r=>r.bowl);
function touch(){S.touched=1;S.rid=S.sent?uid():S.rid;S.sent=0;S.zero=0;keep()}
function service(){ /* доставка чаши и строки 1С следуют за чашей */
 const b=theBowl(),d=S.rows.find(r=>r.sv==='b');
 if(b&&!d&&!(isK(S)&&S.d.bowl?.k===b.k))S.rows.splice(S.rows.indexOf(b)+1,0,R({k:S.d.dbn,n:'Доставка чаши до объекта',a:'',u:'компл',sec:'Чаша',q:1,p:S.bowl?.del||null,pc:[0,0,0],z:0,sv:'b'}));
 else if(d&&!b&&!(isK(S)&&!S.d.bowl))S.rows=S.rows.filter(r=>r!==d&&!r.opt);
 else if(d&&S.bowl&&S.bowl.k===b.k){d.p=S.bowl.del||null}
 if(S.bowl&&b&&S.bowl.k===b.k)for(const r of S.rows)if(r.opt)r.p=S.bowl.o[r.opt]||null;
 const roll=S.rows.some(r=>!r.sv&&live(r)&&/сматыва/i.test(r.n)),s=S.rows.find(r=>r.sv==='s');if(s&&!s.hand)s.x=roll?0:1
}
function build(d,id){
 const c=calls.find(x=>x.id===id)||{id,at:'',min:0},hd=d.hd;
 const s={id,c,d,at:Date.now(),st:'ok',rid:uid(),name:d.name||'',ck:'',make:0,clients:d.clients||[],asked:norm(d.name),note:d.note||'',loc:'',dist:0,col:'',beton:0,pereliv:0,z:d.z||0,lv:d.lv||0,sets:d.sets||{},setz:d.z||0,bowl:d.bowl||null,wish:d.wish||[],by:d.by||[],rows:[],open:new Set(),sel:'Чаша',test:d.test||0,own:0};
 s.rows=d.rows.map(r=>R(r));if(s.lv)s.rows.push(...(s.sets[s.lv]||[]).map(r=>R(r)));s.rows.push(...(d.svc||[]).map(r=>R(r)));
 if(s.bowl?.col?.length===1&&!s.rows.find(r=>r.bowl)?.ask)s.col=s.bowl.col[0].k;
 if(hd){s.dist=hd.dist||0;s.col=hd.col||s.col;s.beton=hd.beton;s.pereliv=hd.pereliv;const o=S;S=s;const m=mont0();S=o;s.k0m=Object.fromEntries(s.rows.filter(r=>r.sv&&r.src!=null).map(r=>[r.sv,[r.src,m[r.sv]]]))}
 const m=mem()[id];if(m?.v&&(m.f===2||!d.fill)&&Date.now()-m.t<9e8){Object.assign(s,m.v);s.rows=m.v.rows.map(r=>R(r));s.touched=1;s.was=1}
 else s.loc=d.loc||'';
 return s
}
function match(){const s=S;if(s.test){s.ck=s.clients[0]?.k||'';return}if(s.ck||s.make)return;const e=s.clients.filter(c=>norm(c.n)===norm(s.name));if(e.length===1)s.ck=e[0].k}
async function load(id,again,quiet){ /* quiet: готовим заранее, пока экран закрыт */
 if(isK({id}))KPN=id;const h=all.get(id);if(h&&h.st==='ok'&&!h.touched&&Date.now()-h.at>18e5)again=1;if(quiet&&h)return;if(h&&h.st==='ok'&&!again){S=h;draw();return}
 if(h&&h.st==='wait'){S=h;draw();return}
 const s={id,st:'wait',t0:Date.now(),say:isK({id})?'Читаю '+kn({id})+' из 1С':'Подбираю товары'};all.set(id,s);if(!quiet){S=s;draw()}
 const w=uid();let miss=0,seen=0,r=null,t1=s.t0;
 for(;;){
  if(isK({id})){try{r=await kpRead(id,w)}catch(e){r={ok:false,message:e.message||'1С не ответила. Повторите.'}}break}
  r=await api('sp=open',{id,w},9000);
  if(r&&!r.wait)break;
  if(r){seen=1;if(miss)t1=Date.now();miss=0;s.say=r.say||'Подбираю товары'}else{miss++;s.say=navigator.onLine===false?'Нет интернета, жду связь':miss>1?'Сервер обновляется, подождите полминуты':s.say}
  if(S===s)tick();
  if(Date.now()-t1>(miss?240000:70000)){r={ok:false,message:miss?'Нет связи с сервером. Проверьте интернет.':'1С отвечает слишком долго.'};break}
  await nap(r?200:1200)
 }
 if(/списке больше нет/.test(r?.message||'')&&!quiet){await window.frZv?.poll?.();place();const q=calls.find(c=>c.id!==id);if(q){all.delete(id);if(S===s)load(q.id);return}} /* тот же клиент написал позже: открываем свежее */
 if(!r?.ok||!r.sec){const e={id,st:'err',err:r?.message||'Сервер не ответил.'};if(quiet&&S!==s){all.delete(id);return}all.set(id,e);if(S===s){S=e;draw()}return}
 const cur=S;const n=build(r,id);all.set(id,n);S=n;match();service();const f=secs().find(x=>need(x.c).length||x.c==='Чаша'&&(n.by.length&&!theBowl()));n.sel=f?.c||(n.rows.some(z=>z.sec==='Чаша')?'Чаша':n.rows.find(z=>live(z)&&!z.sv)?.sec||'Чаша');n.open=new Set(!theBowl()&&(n.by.length||id===BL)?['Чаша']:[]);
 if(cur===s){S=n;draw()}else S=cur
}
const need=c=>[...S.wish.filter(w=>!w.no&&(w.sec||'Чаша')===c),...S.rows.filter(r=>r.sec===c&&live(r)&&(r.ask||!price(r)&&(!r.sv||r.sv==='b'))),...(c==='Чаша'&&S.by.length&&!theBowl()?S.by.slice(0,1):[])];
/* ---------- вид: как КП по ссылке, в стиле Franmer Shop (Артём 29.12: «раздел, нажимаешь в раздел, открывается список товаров… нажимать справа на него стрелочку, и открывается каталог, и ты можешь его поменять») ---------- */
const I={mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',bowl:'<path d="M3 8c0-1.7 1.3-3 3-3h12c1.7 0 3 1.3 3 3v5c0 3.3-2.7 6-6 6H9c-3.3 0-6-2.7-6-6z"/><path d="M6.5 11.5c1.4-1.2 2.7-1.2 4 0s2.7 1.2 4 0 2.4-1.1 3.5-.3"/>',
truck:'<path d="M3 6h11v10H3zM14 9.5h4l3 3.3V16h-7z"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
tool:'<path d="M14.5 6.2a4 4 0 0 0-5.2 5.1L4 16.6 7.4 20l5.3-5.3a4 4 0 0 0 5.1-5.2l-2.5 2.5-2.7-.7-.7-2.7z"/>',
stone:'<path d="M3 7h8v5H3zM13 7h8v5h-8zM3 14h5v4H3zM10 14h11v4H10z"/>',pipe:'<path d="M4 5v6a3 3 0 0 0 3 3h7a2 2 0 0 1 2 2v3M9 5v3a1 1 0 0 0 1 1h5a6 6 0 0 1 6 6v4M3 5h7M15 19h7"/>',
sand:'<path d="M7 4h10l-1.5 3.5C18 9.5 19 12 19 15c0 3-1.5 5-4 5H9c-2.5 0-4-2-4-5 0-3 1-5.5 3.5-7.5z"/><path d="M9 14h6"/>',tank:'<path d="M7 7.5C7 5.6 9.2 4 12 4s5 1.6 5 3.5v9c0 1.9-2.2 3.5-5 3.5s-5-1.6-5-3.5z"/><path d="M10 2.5h4M7 12h10"/>',
drop:'<path d="M12 4c3 3.6 5.5 6.5 5.5 9.7a5.5 5.5 0 0 1-11 0C6.5 10.5 9 7.6 12 4z"/>',gauge:'<circle cx="12" cy="12" r="7.5"/><path d="M12 12l3-3.5M8 15h8"/>',heat:'<path d="M5 8c2-2 3 2 5 0s3 2 5 0 3 1 4 0M5 13c2-2 3 2 5 0s3 2 5 0 3 1 4 0M5 18c2-2 3 2 5 0s3 2 5 0 3 1 4 0"/>',
pump:'<circle cx="9" cy="13" r="5"/><path d="M9 8h9v4h-4M9 13h.01M4 20h13M14 14h6v4h-6"/>',lamp:'<circle cx="12" cy="12" r="4.5"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>',bolt:'<path d="M13 3L6 13.5h5L10 21l8-11h-5.5z"/>',brush:'<path d="M14 4l6 6M12.5 11.5L17 7M5 20c0-4 1.5-7.5 4.5-9.5l4 4C11.5 17.5 9 19.5 5 20z"/>',
star:'<path d="M12 4l2.3 5 5.2.6-3.9 3.6 1.1 5.3L12 15.8 7.3 18.5l1.1-5.3L4.5 9.6 9.7 9z"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',lock:'<rect x="5.5" y="10.5" width="13" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
plus:'<path d="M12 6v12M6 12h12"/>',minus:'<path d="M6 12h12"/>',go:'<path d="M9.5 6l6 6-6 6"/>',back:'<path d="M14.5 6l-6 6 6 6"/>',x:'<path d="M7 7l10 10M17 7L7 17"/>',find:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',dots:'<path d="M6 12h.01M12 12h.01M18 12h.01"/>',pen:'<path d="M5 19l1-4L16 5l3 3L9 18z"/>',bin:'<path d="M5 7.5h14M10 7V5h4v2M7 7.5l.8 11.5h8.4L17 7.5M10.5 11v5M13.5 11v5"/>',perc:'<path d="M6 18L18 6"/><circle cx="7.5" cy="7.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>'};
const svg=(k,s,w)=>{const t=document.createElement('template');t.innerHTML='<svg width="'+(s||24)+'" height="'+(s||24)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||1.7)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[k]+'</svg>';return t.content.firstChild};
const rub=v=>(Number.isInteger(v)?n0:n2).format(v)+' ₽';
const btn=(t,f,c)=>{const b=el('button',t,'b'+(c?' '+c:''));b.onclick=f;return b};
const bt=(t,f,c,ic)=>{const b=el('button',null,c||'bt');add(b,ic?svg(ic,18,2):null,document.createTextNode(t));b.onclick=f;return b};
const ib=(ic,l,f)=>{const b=el('button',null,'ib');b.append(svg(ic,22,ic==='dots'?3:2));b.setAttribute('aria-label',l);b.onclick=f;return b};
const mx=c=>c?.src==='max',rz=c=>mx(c)?'переписка':'звонок';
const eld=c=>{if(/^\d\d\.\d\d\.\d{4}$/.test(c?.day||''))return 1;const m=/^(\d\d)\.(\d\d)$/.exec(c?.day||'');if(!m)return 0;const n=new Date(),d=new Date(n.getFullYear(),m[2]-1,+m[1]);if(d>n)d.setFullYear(d.getFullYear()-1);return n-d>8.5*864e5};
const when=c=>(c.day?c.day+' в ':'сегодня в ')+c.at;
/* фото: только те, что уже есть в магазине. Нет фото: аккуратный значок */
let FT=null,FL=0;const foto=()=>{if(FT||FL)return;FL=1;fetch('/users/mgr-foto.json?v=f4').then(r=>r.ok?r.json():0).then(j=>{if(j?.k){FT=j;if(root&&S?.st==='ok')panel()}}).catch(()=>{}).finally(()=>FL=0)};
const pmod=r=>{const m=(r.bowl?/^(?:Чаша\s+)?([^"«(,]+)/i:/^Чаша\s+([^"«(,]+)/i).exec(r.n||'');return m?m[1].trim().toLowerCase().replace(/\s+/g,' '):''},pkey=r=>FT.k[r.k]||FT.a[String(r.a||'').toLowerCase().replace(/[^0-9a-zа-я]/g,'')]||'',pic=r=>FT?pkey(r)||FT.m?.[pmod(r)]||'':'';
/* чаша снята в голубом: у других покрытий говорим, что цвет показан для примера */
const pcol=r=>{const i=FT&&pic(r);return i&&(FT.c?.includes(r.k)||!pkey(r)&&!/голуб/i.test(r.n))?el('div','Цвет на фото показан для примера','pcl'):null};
/* фото крупнее по нажатию: небольшая картинка со скруглениями, увеличить двумя пальцами. Крупный файл «-b» может не быть, тогда остаётся основной */
const zcap=r=>typeof pcol==='function'?!!pcol(r):!!(FT&&FT.c&&FT.c.includes(r.k));
const zoomPic=(box,r)=>{
 const small=box.querySelector('img');if(!small||!root)return;
 const id=pic(r),bg=el('div',null,'zf'),cd=el('div',null,'zc'),st=el('div',null,'zs'),im=el('img'),nm=el('div',null,'zn'),x=el('button',null,'zx'),touch=matchMedia('(hover:none)').matches;
 const hint=el('small',touch?'Увеличить: двумя пальцами':'Нажмите на фото, чтобы увеличить');
 const name=String(r.n||'').trim();im.src=small.src;im.alt=name;im.draggable=false;
 const pre=new Image();pre.onload=()=>{if(pre.naturalWidth>im.naturalWidth)im.src=pre.src};pre.src='/img/'+id+'-b.jpg';
 x.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';x.type='button';x.setAttribute('aria-label','Закрыть фото');
 bg.setAttribute('role','dialog');bg.setAttribute('aria-modal','true');bg.setAttribute('aria-label','Фото: '+name);
 st.append(im);nm.append(el('b',name));if(zcap(r))nm.append(el('small','Цвет на фото показан для примера'));nm.append(hint);cd.append(st,nm,x);bg.append(cd);root.append(bg);
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches,from=()=>{const a=box.getBoundingClientRect(),b=cd.getBoundingClientRect();return a.width&&box.isConnected?`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${a.width/b.width})`:'scale(.9)'};
 if(!still)cd.animate([{transform:from(),opacity:.2},{transform:'none',opacity:1}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'});requestAnimationFrame(()=>bg.classList.add('on'));
 let k=1,X=0,Y=0,gone=0;const P=new Map();let base=null,moved=0,last=0;
 const put=()=>{const w=st.clientWidth*(k-1)/2,h=st.clientHeight*(k-1)/2;X=Math.max(-w,Math.min(w,X));Y=Math.max(-h,Math.min(h,Y));im.style.transform=`translate(${X}px,${Y}px) scale(${k})`;st.classList.toggle('big',k>1.01);if(k>1.01)hint.style.visibility='hidden'};
 const at=(nk,cx,cy)=>{nk=Math.max(1,Math.min(4,nk));const b=st.getBoundingClientRect(),dx=cx-b.left-b.width/2,dy=cy-b.top-b.height/2;X=dx-(dx-X)*nk/k;Y=dy-(dy-Y)*nk/k;k=nk;put()};
 const glide=f=>{im.style.transition='transform .2s ease-out';f();setTimeout(()=>im.style.transition='',220)};
 const mid=()=>{const [a,b]=[...P.values()];return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}:{x:a.x,y:a.y,d:0}};
 st.onpointerdown=e=>{if(P.size>1)return;try{st.setPointerCapture(e.pointerId)}catch{}if(!P.size)moved=0;P.set(e.pointerId,{x:e.clientX,y:e.clientY});base=mid()};
 st.onpointermove=e=>{const q=P.get(e.pointerId);if(!q)return;if(Math.hypot(e.clientX-q.x,e.clientY-q.y)>3||moved)moved=1;else return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const m=mid();X+=m.x-base.x;Y+=m.y-base.y;if(m.d&&base.d)at(k*m.d/base.d,m.x,m.y);else put();base=m};
 const up=e=>{if(!P.delete(e.pointerId))return;if(P.size){base=mid();return}if(moved||e.type==='pointercancel')return;const t=Date.now(),dbl=t-last<320;last=dbl?0:t;if(e.pointerType==='mouse'||dbl)glide(()=>k>1.01?at(1,e.clientX,e.clientY):at(2.5,e.clientX,e.clientY))};
 st.onpointerup=up;st.onpointercancel=up;st.addEventListener('wheel',e=>{e.preventDefault();at(k*(e.deltaY<0?1.2:1/1.2),e.clientX,e.clientY)},{passive:false});
 for(const n of ['gesturestart','touchmove'])bg.addEventListener(n,e=>e.preventDefault(),{passive:false});
 const key=e=>{if(!bg.isConnected){removeEventListener('keydown',key,true);return}if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();shut()}else if(e.key==='Tab'){e.preventDefault();x.focus()}};
 const shut=()=>{if(gone)return;gone=1;removeEventListener('keydown',key,true);bg.classList.remove('on');const end=()=>{bg.remove();if(box.isConnected)box.focus({preventScroll:true})};if(still)return end();const a=cd.animate([{transform:'none',opacity:1},{transform:from(),opacity:0}],{duration:200,easing:'ease-in',fill:'forwards'});a.onfinish=a.oncancel=end;setTimeout(()=>bg.isConnected&&end(),400)};
 addEventListener('keydown',key,true);x.onclick=shut;bg.onclick=e=>{e.stopPropagation();if(e.target===bg)shut()};x.focus({preventScroll:true})
};
const zoomable=(box,r)=>{if(!pic(r))return box;box.classList.add('zm');box.tabIndex=0;box.setAttribute('role','button');box.setAttribute('aria-label','Показать фото крупнее: '+String(r.n||'').trim());const go=e=>{if(!box.querySelector('img'))return;e.stopPropagation();e.preventDefault();zoomPic(box,r)};box.onclick=go;box.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')go(e)};return box};
const PK=[['доставк','truck'],['монтаж|пускон|установка закл|документ|водоподгот','tool'],['песок','sand'],['фильтр|мкост','tank'],['насос','pump'],['теплообм|нагрев|термо|температ','heat'],['камень|камн|плитк|утепл|настил','stone'],['прожектор|фонар|ламп','lamp'],['трансформ|панел|щит|электро|блок упр','bolt'],['щетк|щётк|штанг|сачок|пылесос','brush'],['труб|обвяз|шланг|муфт|клапан|вентил|кран|гайк','pipe'],['реле|датчик|регулятор','gauge'],['чаша|купель','bowl']].map(([a,b])=>[new RegExp('^(?:.*?)(?:'+a+')','i'),b]);
const SI={Чаша:['','bowl'],Рециркуляция:['2244ff4c63a1b2','pump'],ПодогревВоды:['a1027399e87862','heat'],Обеззараживание:['0dab6e92712bd1','drop'],Электрооборудование:['40c142fe34f46f','bolt'],УборкаЧаши:['5665becfa0c2eb','brush'],Аксессуары:['67ea0369024c27','star'],Отделка:['','stone'],Настил:['','stone'],Павильоны:['','stone'],Террассы:['','stone'],МонтажОборудования:['','tool'],ДополнительныеУслуги:['','truck'],Комплектующие:['8734aa6566964e','pipe']};
const img=(e,i,ic,s)=>{if(i){const m=el('img');m.src='/img/'+i+'.jpg';m.alt='';m.loading='lazy';m.onerror=()=>{m.remove();e.append(svg(ic,s,1.5))};e.append(m)}else e.append(svg(ic,s,1.5));return e};
const icon=r=>r.bowl?'bowl':r.opt?'stone':PK.map(([x,i])=>[(r.n.match(x)||[''])[0].length,i]).filter(x=>x[0]).sort((a,b)=>a[0]-b[0])[0]?.[1]||(r.sec==='Рециркуляция'?'drop':SI[r.sec]?.[1])||'drop';
const ph=(r,c,s)=>img(el('span',null,c||'ph'),pic(r),icon(r),s||26);
/* что за товар: каталог замены открывается сразу на таких же. [слово в названии, что искать, «Заменить …», подпись кнопки, разделы] */
const TY=[['насос','насос','насос','Насосы','Рециркуляция,ПодогревВоды,Аксессуары'],['фильтр','фильтр','фильтр','Фильтры','Рециркуляция'],['песок','песок','песок','Песок','Рециркуляция'],['скиммер','скиммер','скиммер','Скиммеры','Рециркуляция'],['форсунк','форсунка','форсунку','Форсунки','Рециркуляция'],['дюз','дюза','дюзу','Дюзы','Рециркуляция'],['клапан','клапан','клапан','Клапаны','Рециркуляция'],['вентил','вентиль','вентиль','Вентили',''],['реле','реле','реле','Реле','Рециркуляция'],['датчик','датчик','датчик','Датчики',''],
['теплообменник','теплообменник','теплообменник','Теплообменники','ПодогревВоды'],['водонагреват','водонагреватель','водонагреватель','Водонагреватели','ПодогревВоды'],['регулятор','регулятор','регулятор','Регуляторы',''],['гильз','гильза','гильзу','Гильзы',''],['установк','установка','установку','Установки','Обеззараживание'],['средство','средство','средство','Средства','Обеззараживание'],['дезинфекци','дезинфекция','средство','Дезинфекция','Обеззараживание'],['уменьшител','уменьшитель','средство','Уменьшители pH',''],['набор проверки','набор проверки','набор проверки','Наборы проверки','Обеззараживание'],
['прожектор','прожектор','прожектор','Прожекторы','Электрооборудование'],['фонарь','фонарь','фонарь','Фонари','Электрооборудование'],['ламп','лампа','лампу','Лампы','Электрооборудование'],['трансформатор','трансформатор','трансформатор','Трансформаторы','Электрооборудование'],['коробк','коробка','коробку','Коробки','Электрооборудование'],['панель','панель','панель','Панели управления','Электрооборудование'],['щетк','щетка','щётку','Щётки','УборкаЧаши'],['штанг','штанга','штангу','Штанги','УборкаЧаши'],['шланг','шланг','шланг','Шланги','УборкаЧаши'],['сачок','сачок','сачок','Сачки','УборкаЧаши'],['пылесос','пылесос','пылесос','Пылесосы','УборкаЧаши'],['робот','робот','робот','Роботы','УборкаЧаши'],
['противоток','противоток','противоток','Противотоки','Аксессуары'],['лестниц','лестница','лестницу','Лестницы','Аксессуары'],['поручен','поручень','поручень','Поручни','Аксессуары'],['душ','душ','душ','Души','Аксессуары'],['покрыти','покрытие','покрытие','Покрытия','Аксессуары,Павильоны'],['барабан','барабан','барабан','Барабаны','Аксессуары'],['сматыва','сматывающее','сматывающее устройство','Сматывающие устройства','Аксессуары'],['кам(?:ень|ня)','камень','камень','Камень','Отделка'],['плитк','плитка','плитку','Плитка','Отделка'],['труб','труба','трубу','Трубы','Комплектующие'],['муфт','муфта','муфту','Муфты','Комплектующие'],['кран','кран','кран','Краны','Комплектующие'],['гайк','гайка','гайку','Гайки',''],['рамк','рамка','рамку','Рамки',''],['комплект','комплект','комплект','Комплекты',''],['обвязк','обвязка','обвязку','Обвязка','']].map(([w,q,a,p,s])=>({x:new RegExp('(?:^|[^а-яё])'+w,'i'),q,a,p,s:s.split(',')}));
const typ=n=>{const t=norm(n);let b=null,p=1e9;for(const y of TY){const m=t.match(y.x);if(m&&m.index<p){p=m.index;b=y}}return b};
let V={};
function open(id){
 if(!may)return;place();if(!calls.length&&!id)return;foto();
 if(!root)mkroot();
 place();load(id||S?.id&&calls.some(c=>c.id===S.id)&&S.id||calls[0].id)
}
function mkroot(){back=document.activeElement;host=el('div');host.id='spHost';host.style.cssText='all:initial;position:fixed;inset:0;z-index:2147483000';const sh=host.attachShadow({mode:'open'}),st=el('style');st.textContent=css2;root=el('section');root.id='sp';sh.append(st,root);root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Создать КП');document.body.append(host);document.documentElement.classList.add('spOn');history.pushState({sp:1},'')}
function close(pop){if(!root||busy)return;micOff();keep();host.remove();root=host=null;V={};document.documentElement.classList.remove('spOn');if(!pop&&history.state?.sp)history.back();place();back?.focus?.()}
const deep=()=>S?.st==='ok'&&(S.find||S.eye);
addEventListener('popstate',()=>{if(root){if(busy||deep()){history.pushState({sp:1},'');if(!busy)mback();return}close(1)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&root){if(root.querySelector('.ask')){if(!busy)root.querySelector('.ask').remove();return}if(deep()){mback();return}close()}});
function tick(){const e=root?.querySelector('.wt b');if(e&&S?.st==='wait'){e.textContent=S.say;root.querySelector('.wt small').textContent=Math.floor((Date.now()-S.t0)/1000)+' с'}}
setInterval(()=>{if(root)tick()},500);
const logo=()=>{const i=el('img',null,'lg');i.src='/franmer-shop-header.svg';i.alt='Franmer';return i};
function chips(){
 if(lst().length<2)return null;const A=lst(),mo=CH?0:Math.max(0,calls.length-6),m=el('div',null,'mob'+(CH?' al':''));for(const c of A){if(mo&&!isB(c)&&!isK(c)&&A.indexOf(c)>5&&c.id!==S.id)continue;const b=el('button',isK(c)?kn(c):isB(c)?'Пустое КП':(c.day?c.day+' ':'')+c.at+(mx(c)?' MAX':'')+' · '+((all.get(c.id)?.name||c.name||'без имени').split(' ')[0]));b.setAttribute('aria-pressed',String(c.id===S.id));b.onclick=()=>{if(!busy&&c.id!==S.id){keep();load(c.id)}};m.append(b)}if(calls.length>6){const b=el('button',CH?'Свернуть':'Ещё '+mo,'mr');b.onclick=()=>{CH=!CH;m.replaceWith(chips())};m.append(b)}m.n=calls.map(c=>c.id).join();return m
}
let CH=false;const upto=()=>{const d=/^(\d{4})-(\d\d)-(\d\d)$/.exec(window.frZv?.state?.().mx?.to||'');return d?d[3]+'.'+d[2]:''};
function arch(){const x=window.frZv?.state?.().mx;if(!x)return null;const d=/^(\d{4})-(\d\d)-(\d\d)$/.exec(x.to||''),p=el('p',null,'arh');p.up=()=>{const x=window.frZv?.state?.().mx;if(!x)return;const go=x.scan||x.done+x.bad<x.all;p.classList.toggle('rd',!!go);p.textContent=(d?'Переписка в MAX загружена по '+d[3]+'.'+d[2]+(d[1]===String(new Date().getFullYear())?'':'.'+d[1])+', новее здесь нет.':'')+(x.scan?' Ищу, кто просил КП.':x.done+x.bad<x.all?' Читаю чаты: разобрано '+x.done+' из '+x.all+'.':'')+(x.bad&&!go?' Не удалось прочитать чатов: '+x.bad+'.':'')};p.up();return p}
setInterval(()=>{if(!root)return;root.querySelector('.arh')?.up?.();const m=root.querySelector('.mob'),n=calls.map(c=>c.id).join();if(m&&S&&!S.eye&&m.n!==n){const z=chips();if(z){z.scrollLeft=m.scrollLeft;m.replaceWith(z)}}},3000);
function draw(){
 if(!root)return;root.replaceChildren();const p=phone();S.ph=p;root.className=p?'m':'w';
 const tp=el('header',null,'tp'),doc=el('div',null,'doc'),ft=el('div',null,'ft');add(root,tp,doc,ft);V={tp,doc,ft,sm:[]};
 if(S.st==='ok'){const m=el('p',S.err1||'','msg');m.setAttribute('role','alert');S.msg=m;panel();return}
 const x=ib('x','Закрыть',()=>close()),w=el('div',null,'wt'),m=el('main');add(tp,x,logo());ft.hidden=true;
 if(S.st==='wait'){add(w,el('b',S.say),el('i'),el('small',''));w.setAttribute('role','status')}else add(w,el('b',S.err),bt('Повторить',()=>load(S.id,1),'go'));
 add(m,chips(),w);doc.append(m);tick()
}
addEventListener('resize',()=>{if(root&&S?.st==='ok'&&S.ph!==phone()&&!busy)draw()});
const say=t=>{if(S?.msg){S.msg.textContent=t||'';if(t&&S.find)V.doc.scrollTop=0;if(t)S.msg.scrollIntoView({block:'nearest'})}};
function mback(){if(S.find){if(S.find.m){S.find.m='';S.find.res=null}else S.find=null}else S.eye=0;say('');panel()}
const goto=(c,q)=>{S.sel=c;S.eye=0;S.find=q||null;S.open.add(c);panel();if(!q){const b=root.querySelector('.sec[data-k="'+c+'"]');(b?.querySelector('.it.bad,.wish')||b)?.scrollIntoView({block:'center'})}};
/* ---------- лист целиком. Место на странице не прыгает ---------- */
function panel(){
 if(!V.doc)return;altAuto();const F=S.find,k=F?'f'+(F.m||''):S.eye?'e':'h',D=V.doc,y=V.k===k?D.scrollTop:k==='h'?V.hy||0:0,a=root.getRootNode().activeElement?.dataset?.f;if(V.k==='h'&&k!=='h')V.hy=D.scrollTop;if(V.k&&V.k!==k&&V.t){V.t.remove();V.t=null}V.k=k;V.sm=[];
 const m=el('main');V.tp.replaceChildren();V.ft.replaceChildren();D.replaceChildren(m);V.ft.hidden=false;
 if(F)finder(m);else home(m);
 if(V.t)V.ft.prepend(V.t);D.scrollTop=y;sums();if(a)root.querySelector('[data-f="'+a+'"]')?.focus({preventScroll:true})
}
function menu(){
 const B=[['Скидка на товары',()=>{S.sel='';discAll()}],...(S.was?[['Вернуть, как было',()=>{drop(S.id);load(S.id,1)}]]:[]).slice(isK(S)?1:0),wipe(),['Закрыть']];ask('Другие действия','',B)
}
const nice=n=>n.trim().replace(/^Чаша\s+/,'').replace(/"([^"]+)"/g,'«$1»');
const goods=()=>S.rows.filter(r=>live(r)&&!r.sv).length;
const secRows=c=>S.rows.filter(r=>r.sec===c&&live(r)&&(!r.sv||price(r)));
function home(m){
 const e=S.eye,w=!S.ph;
 if(e)add(V.tp,ib('back','Назад к правке',mback),el('span','Глазами клиента','t'));
 else{const v=bt('Глазами клиента',()=>{S.eye=1;S.eo=new Set();S.ex=0;panel()},'ey','eye');v.dataset.f='eye';add(V.tp,ib('x','Закрыть',()=>close()),logo(),w?null:v,ib('dots','Другие действия',menu))}
 const L=w?el('div'):m,wh=el('div',null,'who'),h1=el('h1'),sm=el('small');add(m,e?null:chips());
 /* №157. Артём 30.12: «Самое главное название этого КП это номер КП и ФИО клиента. А Кан 4D это уже вторичная информация», «Также дата, от которой создано КП» */
 (V.who=()=>{const k=isK(S),b=theBowl(),c=((k&&S.d.name)||S.name||'').trim(),n=k?kn(S)+(S.d.base?.day?' от '+S.d.base.day:''):'',B=b?nice(b.n):'',H=[c,n].filter(Boolean);
  h1.replaceChildren(...(H.length?H:[B||(isB(S)?'Новое КП':mx(S.c)?'КП по переписке':'КП по звонку')]).map(t=>el('span',t)));
  sm.textContent=[H.length&&B,e?'Эти товары и суммы увидит клиент':k?'':isB(S)?goods()?'Без звонка':'Начните с чаши или скажите, что нужно клиенту':(c?'':'Клиент не назван · ')+(mx(S.c)?'переписка в MAX ':'звонок ')+when(S.c)+(mx(S.c)&&upto()?' (загружена по '+upto()+')':'')+(eld(S.c)&&calls.every(eld)?', свежих разговоров о КП у офиса нет':'')].filter(Boolean).join(' · ');sm.hidden=!sm.textContent})();
 add(wh,e||!S.test||S.d.fix?.bad||nw()?null:el('small','Проба: запишу в КП № '+S.d.fix?.num+' офиса Б','pr0'),h1,sm,!e&&S.d.base&&!nw()?el('div','За основу взято КП № '+S.d.base.num+' от '+S.d.base.day,'osn'):null);add(L,wh,e?null:earnBox());
 if(!e&&!S.test&&!nw()){const c=el('div',null,'cl');add(c,el('span','Клиент'),client());L.append(c)}
 const o=e?null:own();if(o&&!w)L.append(o);if(!e)L.append(sayBox());
 if(!e&&isK(S)&&!S.k1&&AL){S.k1=1;const c=secs().find(s=>s.c&&altN(s.c));if(c&&!S.open.size)S.open.add(c.c)} /* раздел, где есть альтернативы, раскрыт сразу */
 const E=[];for(const s of secs()){const A=s.c?secRows(s.c):[];if(e?A.length:s.c&&(A.length||need(s.c).length||S.rows.some(r=>r.sec===s.c&&(!r.sv||r.sv==='k'))||isB(S)&&(s.c==='Чаша'||EQ.has(s.c)&&s.c!=='Комплектующие'||s.c==='Отделка')))L.append(sect(s));else if(!e)E.push(s);if(!e&&s.c==='Чаша'&&!isK(S))L.append(levels())}
 if(E.length){const x=el('button',null,'oth');x.dataset.f='oth';add(x,document.createTextNode(S.oth?'Свернуть пустые разделы':'Ещё разделы, пока пустые: '+E.length));x.setAttribute('aria-expanded',String(!!S.oth));x.onclick=()=>{S.oth=!S.oth;panel()};L.append(x);if(S.oth)for(const s of E)L.append(sect(s))}
 if(!e)L.append(note());
 if(w){const g=el('div',null,'wd'),sd=el('div',null,'sd');add(sd,S.msg,totals(e),o);add(g,L,sd);m.append(g)}else L.append(totals(e));
 if(!w){const n=el('div',null,'bn'),t=el('span'),g=e?bt('Назад к правке',mback,'go'):nw()?null:bt('Создать КП в 1С',()=>write(),'go');if(!e&&g)g.append(svg('go',16,2.4));add(n,t,g);add(V.ft,S.msg,n);V.sm.push(()=>{const q=warn();t.replaceChildren(!e&&!goods()?el('small','Товаров пока нет'):el('small',e?'Стоимость КП':goods()+' '+pl(goods(),'товар','товара','товаров')+(q?' · '+q:'')),el('b',!e&&!goods()?'0 ₽':rub(total())))})}
 if(!e)altLoad();if(!e)ost(S.rows.filter(r=>own1(r)&&S.open.has(r.sec)).map(r=>r.k)).then(x=>{if(x)S.rows.forEach(r=>r.pt?.())})
}
const warn=()=>{const z=nop(),nb=S.by.length&&!theBowl(),A=S.rows.filter(r=>live(r)&&r.ask).length+S.wish.filter(w=>!w.no).length;return nb?'без чаши':z.length?'без цены: '+z.length:A?'уточнить: '+A:''};
function totals(e){
 const w=el('aside'),nn=el('p','Здесь появится сумма, когда добавите товар','nn'),L=el('div'),t=el('div',null,'tl'),d=el('p','','dc'),rd=el('p','Монтаж посчитан примерно, точная сумма будет в 1С','rd'),am=el('p','','am');add(w,el('h2','Итого'),e?null:nn,L,t,d,e?null:am,e?null:rd);
 V.sm.push(()=>{
  const T=[['Чаша',total(r=>r.sec==='Чаша')],['Оборудование',total(r=>EQ.has(r.sec))],['Монтаж и услуги',total(r=>r.sv&&r.sv!=='b')],['Остальное',total(r=>r.sec!=='Чаша'&&!EQ.has(r.sec)&&!r.sv)]].filter(x=>x[1]||x[0]!=='Остальное');
  L.replaceChildren(...T.map(([a,b])=>add(el('div',null,'l'),el('span',a),el('b',rub(b)))));t.textContent=rub(total());nn.hidden=!!goods();L.hidden=t.hidden=!e&&!goods();
  const D=Math.round(S.rows.filter(r=>live(r)).reduce((q,r)=>q+disc(r)*100,0))/100;d.hidden=!D;d.textContent=(D>0?'Скидка уже учтена: ':'Наценка уже учтена: ')+rub(Math.abs(D));
  rd.hidden=!S.rows.some(r=>live(r)&&auto(r)&&price(r));const q=warn();am.hidden=!q;am.textContent=q==='без чаши'?'Чаша ещё не выбрана':q.startsWith('без')?'Сумма неполная, '+q:'Нужно '+q});
 if(!S.ph)add(w,e?bt('Назад к правке',mback,'go'):nw()?el('span'):bt('Создать КП в 1С',()=>write(),'go'));
 if(!e)add(w,bt('Скидка на товары',()=>{S.sel='';discAll()},'bt','perc'));
 if(!S.ph&&!e)add(w,bt('Глазами клиента',()=>{S.eye=1;S.eo=new Set();S.ex=0;panel()},'bt','eye'),bt('Комментарий',()=>{S.nt=1;panel();root.querySelector('.sec[data-k="#"]')?.scrollIntoView({block:'center'});root.querySelector('.sec[data-k="#"] textarea')?.focus()},'bt','pen'));
 return w
}
function sums(){for(const f of V.sm)f()}
const lk=t=>{const p=el('p',null,'lk');add(p,svg('lock',16,2),document.createTextNode(t||'Клиент этого не увидит'));return p};
function wishes(c){return S.wish.filter(w=>!w.no&&(!c||(w.sec||'Чаша')===c)).map(w=>{const q=el('div',null,'wish'),t=el('span',w.it?'Говорили про '+w.what.toLowerCase()+'. Могу поставить: '+w.it.n.split(/ \(|, /)[0].replace(/"([^"]+)"/g,'«$1»')+(w.it.p?', '+rub(w.it.p):''):'Не нашла в 1С: '+w.what),b=el('span',null,'bs');if(c&&w.say)t.append(el('small','«'+w.say+'»'));if(w.it)add(b,bt('Поставить',()=>{const z=snap(),r=R(w.it);let k=S.rows.findIndex(x=>x.sec===r.sec);if(k<0)k=S.rows.findIndex(x=>x.sv&&x.sv!=='b');S.rows.splice(k<0?S.rows.length:k,0,r);w.no=1;S.open.add(r.sec);touch();service();panel();toast('Поставила: '+w.it.n.split(/ \(|, /)[0],'Вернуть',()=>{w.no=0;z()})}));add(b,bt(w.it?'Другой':'Найти',()=>{S.find={sec:w.sec||'Чаша',q:w.what,wish:w};panel()}),ib('x','Не нужно: '+w.what,()=>{w.no=1;touch();panel();toast('Убрала просьбу: '+w.what,'Вернуть',()=>{w.no=0;touch();panel()})}));add(q,t,b);return q})}
/* ---------- №132: сказать или написать, что нужно клиенту. Разбор тот же, что в прежнем окне (/rectr?mk=plan, только чтение), строки ложатся в разделы ---------- */
let dic=null;const micOff=()=>{const r=dic;dic=null;if(r)try{r.abort()}catch{}};
const secOf=w=>/чаш|бассейн|купел/i.test(w)?'Чаша':(typ(w)?.s||[]).find(c=>secs().some(z=>z.c===c))||'Аксессуары';
function sayBox(){
 const e=!goods(),op=S.tk??(isB(S)&&e),{x,t}=shell('@',img(el('span',null,'ti'),'','mic',22),e?'Что нужно клиенту?':'Добавить голосом или текстом',null,op,()=>{S.tk=!op;micOff();panel()});t.append(el('small',e?'Скажите или впишите, товары найду сама':'Найду товары и положу в разделы'));if(!op)return x;
 const w=el('div',null,'pd say'),f=el('div',null,'sf'),a=el('textarea'),m=ib('mic','Диктовать',()=>voice()),n=el('p',S.tn||''),g=bt('Подобрать товары',()=>go(),'go');
 a.rows=3;a.maxLength=800;a.value=S.tt||'';a.dataset.f='say';a.placeholder='Чаша Корсика бланже, насос Мэджик 6, фильтр Солмар 50, песок 4 мешка';a.setAttribute('aria-label','Что нужно клиенту');n.setAttribute('role','status');n.hidden=!n.textContent;
 a.oninput=()=>{S.tt=a.value};const tell=s=>{S.tn=s;n.textContent=s;n.hidden=!s};
 m.setAttribute('aria-pressed',String(!!dic));
 function voice(){
  if(dic){try{dic.stop()}catch{micOff()}return}
  const E=window.SpeechRecognition||window.webkitSpeechRecognition,no='Голос здесь не работает. Поставьте курсор в поле и нажмите микрофон на клавиатуре телефона.';if(!E){tell(no);a.focus();return}
  try{let h=0,bad='',on=0;const r=dic=new E();r.lang='ru-RU';r.interimResults=false;r.continuous=!/Android/i.test(navigator.userAgent);
   r.onresult=e=>{if(dic!==r)return;let s='';for(let i=e.resultIndex||0;i<e.results.length;i++)if(e.results[i].isFinal!==false)s+=' '+String(e.results[i][0].transcript||'').trim();s=s.trim();if(!s)return;h=1;const v=a.value+(a.value&&!/\s$/.test(a.value)?' ':'')+s;if(v.length>800){tell('Слишком длинно. Подберите эти товары, потом скажите остальные.');return}a.value=S.tt=v;tell('Слушаю…')};
   r.onstart=r.onaudiostart=()=>{on=1};r.onerror=e=>{bad=e?.error||'error'};
   r.onend=()=>{if(dic!==r)return;dic=null;m.setAttribute('aria-pressed','false');tell(h?'Проверьте текст и нажмите «Подобрать товары».':/not-allowed/.test(bad)?'Микрофон закрыт. Разрешите его в настройках браузера или диктуйте с клавиатуры телефона.':bad&&!/no-speech|aborted/.test(bad)?no:!on?'Микрофон не отвечает. Проверьте, что он включён в настройках, или впишите текстом.':'Ничего не услышала. Нажмите микрофон и повторите.')};
   tell('Слушаю…');m.setAttribute('aria-pressed','true');r.start()
  }catch{micOff();tell(no)}
 }
 async function go(){
  if(busy)return;micOff();const text=a.value.trim();if(!text){tell('Сначала скажите или впишите, что нужно клиенту.');a.focus();return}
  busy=1;g.disabled=a.disabled=m.disabled=true;let up=0;const p=S,t0=Date.now(),tm=setInterval(()=>tell((up?navigator.onLine===false?'Нет интернета, жду связь. Текст на месте. ':'Сервер обновляется, подождите полминуты. Текст на месте. ':'Ищу товары и цены в 1С… ')+Math.floor((Date.now()-t0)/1000)+' с'),500);tell('Ищу товары и цены в 1С…');
  const end=s=>{clearInterval(tm);busy=0;g.disabled=a.disabled=m.disabled=false;if(p===S)tell(s);else p.tn=s};
  let r=null;for(;;){const t2=Date.now();r=await api('mk=plan',{text},75000);if(r||p!==S||!root||Date.now()-t0>200000)break;if(Date.now()-t2<60000){up=1;await nap(4000)}}up=0;if(!r?.ok){end(r?.message||'1С не ответила. Нажмите «Подобрать товары» ещё раз.');return}
  const L=r.rows||[],full=new Map();let bowl=null;
  await Promise.all([0,1,2,3].map(async j=>{for(let i=j;i<L.length;i+=4){const y=L[i].alt[0];if(y.sec==='Чаша'||p.rows.some(q=>q.k===y.k))continue;const f=await api('sp=seek',{sec:y.sec,q:y.n.trim().slice(0,120)},45000);const z=(f?.rows||[]).find(q=>q.k===y.k);if(z)full.set(y.k,z)}}));
  if(p!==S){end('');return}
  const z=snap(),w0=[...S.wish],nm=S.name;let n=0;const lost=[...(r.miss||[])];
  for(const y of L){const b=y.alt[0],o=S.rows.find(q=>q.k===b.k);
   if(o){o.x=0;if(o.sv)o.hand=1;else o.q=y.q||o.q;n++;continue}
   if(b.sec==='Чаша'){if(/^\s*(чаша|купель)/i.test(b.n))bowl={k:b.k,s:y.sure,w:y.src};else if(!/доставк/i.test(b.n))lost.push(y.src);continue}
   const d=full.get(b.k);if(!d){lost.push(y.src);continue}
   const N=R({...d,q:y.q||1,p:d.p||b.p||null,ask:y.sure?'':'Проверьте товар. Вы сказали: '+y.src}),l=S.rows.filter(q=>q.sec===N.sec&&!q.sv).pop(),k=l?S.rows.indexOf(l)+1:S.rows.findIndex(q=>q.sv&&q.sv!=='b');S.rows.splice(k<0?S.rows.length:k,0,N);S.open.add(N.sec);n++}
  for(const w of lost)S.wish.push({what:w,sec:secOf(w),say:''});
  if(!S.test&&!S.name.trim()&&r.client){S.name=r.client;S.clients=r.clients||[];S.asked=norm(r.client);match()}
  end('');S.tt='';S.tk=false;S.tn='';touch();service();
  const back=()=>{S.wish=w0;S.name=nm;S.tt=text;S.tk=true;z()};
  if(bowl){await setBowl(bowl.k);if(p!==S)return;const c=theBowl();if(c&&c.k===bowl.k){n++;const cv=norm((c.n.match(/"([^"]+)"/)||[])[1]||'');if(cv&&cv.split(' ').every(q=>norm(text).includes(q.slice(0,5))))c.ask='';else if(!bowl.s)c.ask='Проверьте чашу. Вы сказали: '+bowl.w}else S.wish.push({what:bowl.w,sec:'Чаша',say:''});touch()}
  panel();V.doc.scrollTop=0;toast(n?'Поставила в КП: '+n+' '+pl(n,'строка','строки','строк')+(lost.length?', не нашла: '+lost.length:''):'Не нашла товары. Уточните названия','Отменить',back)
 }
 add(f,a,m);add(w,f,n,g);x.append(w);return x
}
function own(){ /* всё, что видит только менеджер */
 const w=el('div',null,'own'),L=[];
 if(S.test&&S.d.fix?.bad)L.push(el('p',S.d.fix.bad));
 const wa=S.d.was;if(wa){const f=wa.src==='max'?'В переписке':'В звонке',L1=(wa.L||[]).filter(x=>x.now),L2=(wa.L||[]).filter(x=>!x.now),q=el('p',f+' '+wa.day+' в '+wa.at+(L1.length||L2.length?' говорили иначе. Взяла то, что сказано позже':' говорили о том же'));for(const x of L1)q.append(el('small','Было: '+x.was+'. Теперь: '+x.now));if(L2.length)q.append(el('small','Раньше ещё называли: '+L2.map(x=>x.was).join('; ')));L.push(q)}
 const ld=S.d.ld?.say&&!/^Заявк\S* с сайта по этому номеру нет/.test(S.d.ld.say)&&!(mx(S.c)&&/^Номер звонка не определился/.test(S.d.ld.say))?S.d.ld.say+(S.d.ld.ask?'. '+S.d.ld.ask:''):'';if(ld)L.push(el('p',ld));
 if(S.by.length&&!theBowl()){const q=el('div',null,'wish'),t=el('span','Просит чашу: '+S.by[0].what);if(S.by[0].say)t.append(el('small','«'+S.by[0].say+'»'));add(q,t,bt('Выбрать',()=>goto('Чаша',S.by[0].mod?.length?null:{sec:'Чаша',q:''})));L.push(q)}
 L.push(...wishes());const A=S.rows.filter(r=>live(r)&&r.ask);if(A.length){const q=el('div',null,'wish');add(q,el('span','Проверьте '+A.length+' '+pl(A.length,'строку','строки','строк')+', они с пометкой'),bt('Показать',()=>goto(A[0].sec)));L.push(q)}
 const n=A.length+S.wish.filter(w=>!w.no).length,mxs=!isB(S)||S.d.was,h=el('button',null,'o1'),z=[isK(S)?'':mx(S.c)?'Переписка '+when(S.c):isB(S)?'':'Звонок '+when(S.c),n?'проверьте '+n:goods()?'всё подобрано':'товаров нет'].filter(Boolean).join(', ');if(!L.length||isB(S)&&!n)return null;h.dataset.f='own';h.setAttribute('aria-expanded',String(!!S.ow));add(h,svg('lock',16,2),el('span',z),svg(S.ow?'minus':'plus',16,2.2));h.onclick=()=>{S.ow=!S.ow;panel()};if(S.ow&&S.d.low?.length)L.push(el('p','В мелочах уверенности меньше, взгляните: '+S.d.low.map(n=>n.split(',')[0].trim()).join(', ')));if(S.ow&&S.d.base&&!isK(S))L.unshift(el('p','Просьбы из разговора уже внесены. Само КП № '+S.d.base.num+' не меняется, это новое.'));w.className='own'+(S.ow?'':' cl1');return S.ow?add(w,h,el('small','Клиент этого не увидит'),...L,arch()):add(w,h)
}
/* ---------- раздел: плюсик раскрывает на месте ---------- */
/* длинное слово на телефоне переносим, а не прячем под цифру */
const nmw=n=>{const m=/^(.{7})([^\s]{9,})$/.exec(n);return m?[m[1],el('wbr'),m[2]]:[n]};
function shell(k,ti,name,sub,op,tog){
 const x=el('section',null,'sec'+(op?' on':'')),h=el('button',null,'hd'),t=el('span',null,'tt'),b=el('b'),w=el('span','','w'),pm=el('span',null,'pm');x.dataset.k=k;t.append(...nmw(name));h.dataset.f='s'+k;pm.append(svg(op?'minus':'plus',18,2.2));w.hidden=true;add(h,ti,t,w,b,pm);h.setAttribute('aria-expanded',String(op));h.onclick=tog;x.append(h);if(sub)t.append(sub);return {x,t,b,w}
}
function sect(s){
 const k=s.c||s.n,e=S.eye,O=e?S.eo:S.open,op=O.has(k),[i,ic]=SI[s.c]||['','star'],{x,t,b,w}=shell(k,img(el('span',null,'ti'),i,ic,24),s.n,null,op,()=>{op?O.delete(k):O.add(k);S.ex=0;panel()});
 V.sm.push(()=>{
  const A=s.c?secRows(s.c):[],n=A.filter(r=>!r.sv||r.sv==='b').length,v=A.length-n,bw=s.c==='Чаша'?theBowl():0,nd=e||!s.c?0:need(s.c).length,ws=!e&&!A.length&&S.wish.find(z=>!z.no&&z.sec===s.c);
  const tx=bw?nice(bw.n)+(A.length>2?' и ещё '+(A.length-1):''):s.c==='Чаша'&&S.by.length&&!e?'Просит: '+S.by[0].what:ws?(ws.it?'Предлагаю по слову «'+ws.what.toLowerCase()+'»':'Не нашла: '+ws.what):n?n+' '+pl(n,'товар','товара','товаров'):v?v+' '+(s.c==='МонтажОборудования'?pl(v,'работа','работы','работ'):pl(v,'услуга','услуги','услуг')):'Пусто';
  t.replaceChildren(...nmw(s.n),el('small',tx));if(s.c&&!op){const z=altN(s.c);if(z)t.append(el('small','Альтернативы: '+z,'al0'))}if(!e&&A.some(auto))t.append(el('small','Примерно, точная сумма будет в 1С','rd'));
  b.textContent=A.length?rub(Math.round(A.reduce((q,r)=>q+sum(r)*100,0))/100):'';w.hidden=!nd;w.textContent=nd;w.title='Нужно уточнить: '+nd});
 if(op)body(x,s);return x
}
function body(x,s){
 const c=s.c,e=S.eye;if(!c){x.append(add(el('div',null,'pd'),el('p','Этот раздел заполняют в самой 1С, когда КП уже создано.')));return}
 const Q=new Set([...S.wish,...S.by].filter(w=>!w.no).map(w=>w.say)),T=e?[]:(S.d.say?.[c]||[]).filter(t=>!Q.has(t)||c==='Чаша'&&theBowl()),W=e?[]:wishes(c);
 if(T.length||W.length){const o=el('div',null,'own');add(o,lk(),...T.map(t=>el('p','Из разговора: «'+t+'»')),...W);x.append(o)}
 if(!e&&S.d.fill){const A=S.rows.filter(r=>r.sec===c&&live(r)&&!r.sv);if(A.length&&A.every(r=>r.set&&!r.say))x.append(el('p','Клиент об этом не говорил. Так обычно ставят с этой чашей.','st1'))}
 const b=c==='Чаша'&&theBowl();
 if(c==='Чаша'&&!b)for(const y of S.by)if(y.mod?.length){const p=el('div',null,'pd'),g=el('div',null,'gr');add(p,el('p',y.S?'Подходят по размеру. Цена за самое простое покрытие':'Подходящие чаши'),g);for(const m of y.mod)g.append(card({k:m.k,n:m.n,sec:'Чаша',bowl:1,p:m.p,me:[m.b,m.s]},'Поставить',()=>setBowl(m.k)));x.append(p)}
 const u=el('ul');for(const r of S.rows.filter(r=>r.sec===c)){const i=row(r);if(i){u.append(i);const g=altNode(r);if(g)u.append(g)}}if(u.children.length)x.append(u);
 if(e)return;if(b)bowlBox(x,b);
 if(c==='МонтажОборудования'||c==='ДополнительныеУслуги')return;
 const f=el('div',null,'add'),a=c==='Чаша'&&!b?bt('Выбрать чашу',()=>{S.find={sec:c,q:''};panel()},'bt','find'):bt('Добавить товар',()=>{S.find={sec:c,q:'',add:1};panel()},'bt','plus');a.dataset.f='add'+c;x.append(add(f,a))
}
/* свободный остаток Основного склада, тот же, что на Franmer Shop. Не ответили: строки нет */
const own1=r=>!r.sv&&!r.bowl&&!r.opt&&r.sec!=='Чаша';
const stq=(k,sec,u)=>{const n=S.ost?.[k];return S.eye||typeof n!=='number'?null:n>0?el('span','В наличии: '+nq.format(n)+' '+(u||'шт'),'stk'):EQ.has(sec)?el('span','Нет на складе','stn'):null};
async function ost(K){const s=S,o=s.ost||={},L=[...new Set(K)].filter(k=>!(k in o)&&(s.ostn||0)<4);let y=0;for(let i=0;i<L.length;i+=60){const P=L.slice(i,i+60);P.forEach(k=>o[k]=null);const r=await api('sp=ost',{k:P},40000);if(r?.ok&&r.q){Object.assign(o,r.q);y=1}else{s.ostn=(s.ostn||0)+1;P.forEach(k=>delete o[k])}}return y&&S===s}
function hints(r){
 const L=[];if(r.sv==='k'&&!r.q)L.push('впишите километры от склада');if(r.man)L.push('цена вписана вручную');if(r.sv==='b'&&!r.p&&!r.own)L.push('в 1С цены нет');if(r.noq)L.push('количество не назвали');if(r.pk==='k'&&!r.bowl&&S.ex===r.i)L.push('цена из последнего КП');if(r.ns&&S.ex===r.i)L.push('в 1С без раздела');return L
}
/* внизу подсказка с возвратом: убрала или заменила, можно передумать */
let tt=0;function toast(t,b,fn){clearTimeout(tt);V.t?.remove();const e=el('div',null,'ts');e.setAttribute('role','status');add(e,el('span',t),b?bt(b,()=>{V.t?.remove();V.t=null;fn()},'x'):null);V.t=e;V.ft.prepend(e);tt=setTimeout(()=>{if(V.t===e){e.remove();V.t=null}},8000)}
const snap=()=>{const p=S,a=[...S.rows],b=S.bowl,c=S.col,x=new Map(a.map(r=>[r,r.x]));return ()=>{if(S!==p)return;S.rows=a;for(const [r,v] of x)r.x=v;S.bowl=b;S.col=c;touch();service();panel()}};
function remove(r){const z=snap();if(r.bowl){S.rows=S.rows.filter(q=>q!==r);S.bowl=null}else{r.x=1;if(r.sv)r.hand=1}S.ex=0;touch();service();panel();toast('Убрала из КП: '+r.n.trim(),'Вернуть',z)}
function row(r){
 const e=S.eye,li=el('li',null,'it');if(r.x&&r.sv!=='k'){
  if(e)return null;li.className='it off';const t=el('span'),y=bt(r.sv?'Включить':'Вернуть',()=>{r.x=0;if(r.sv)r.hand=1;V.t?.remove();V.t=null;touch();service();panel()}),d=r.sv?el('span'):ib('x','Удалить строку: '+r.n,()=>{const z=snap();S.rows=S.rows.filter(q=>q!==r);touch();service();panel();toast('Удалила строку','Вернуть',z)});t.style.minWidth=0;add(t,el('span',r.n.trim(),'n'),el('small',r.sv?'Не входит в КП':'Убрали из КП, в сумму не входит'));add(li,t,y,d);r.pt=null;return li}
 if(e&&r.sv&&!price(r))return null;
 const U=r.sv==='k'?'км':r.u||'шт',D=S.d.dis?.[r.sec],op=!e&&S.ex===r.i,inn=el('div',null,'in'),nm=el(e?'div':'button',null,'nm'),pr=el('div',null,'pr'),st=el('div'),ht=el('div',null,'ht'),cr=el('div',null,'cr'),su=el('b',null,'su');let qi=null,pi=null,dm=null,mb=null;const bon=!e&&r.an?el('div',null,'bon'):null,ab=!e&&r.an?acBtn('r'+r.i,r.n):null;
 nm.append(el('span',r.n.trim()));if(!e){nm.dataset.f='n'+r.i;nm.setAttribute('aria-expanded',String(op));nm.onclick=()=>{S.ex=op?0:r.i;panel()}}
 const can=!!((r.sv?r.sv!=='b'||!r.p:!r.p)&&!(auto(r)&&!r.man&&!r.sv)),edit=()=>{S.ex=r.i;panel();root.querySelector('.ed input')?.focus()};
 const paint=()=>{
  const p=price(r),v=r.q?Math.round(sum(r)/r.q*100)/100:p;li.className='it'+(op?' op':'')+(!e&&(r.ask||!p&&(!r.sv||r.sv==='b'))?' bad':'')+(V.fl===r.i?' fl1':'');
  pr.replaceChildren();if(p&&r.d>0){const s=el(e?'span':'button','−'+nq.format(r.an&&r.d>=1?Math.round(r.d):r.d)+'%','sdt');if(!e){s.onclick=edit;s.setAttribute('aria-label','Изменить скидку: '+r.n)}add(pr,el('s',rub(p)),s,el('b',rub(v)+(r.q>1?'/'+U+(U==='шт'?'.':''):'')))}else if(p&&(r.q>1||r.d<0))pr.append(el('b',rub(v)+'/'+U+(U==='шт'?'.':'')));
  if(!e&&p&&!r.d&&!r.sv&&!op){const s=el('button','Добавить скидку','ln');s.onclick=edit;s.setAttribute('aria-label','Скидка: '+r.n);pr.append(s)}if(!e&&!p&&can&&!op&&r.sv!=='k'){const s=el('button','Вписать цену','ln');s.onclick=edit;pr.append(s)}
  st.replaceChildren();if(own1(r)){const x=stq(r.k,r.sec,U);if(x&&(!e||x.className==='stk'))st.append(x)}if(bon)bnL(bon,ecoR(r));if(ab){const o=S.ac==='r'+r.i;ab.setAttribute('aria-expanded',String(o));ab.setAttribute('aria-label',(o?'Закрыть расчёт: ':'Расчёт: ')+r.n)}
  ht.replaceChildren();if(!e){const L=hints(r);if(r.ask){const o=S.wy===r.i,b=el('button',/^Проверь/.test(r.ask)?'проверь':r.ask.replace(', цена предварительная',''),'ak'+(r.chk>1?' k2':''));b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label','Почему этот товар: '+r.n);b.onclick=()=>{S.wy=o?0:r.i;panel()};ht.append(b);if(o){const w=el('div',null,'wy');if(r.say)w.append(el('p','Клиент: «'+r.say+'»'));w.append(el('p',r.why||'Подобрала сама, посмотрите, то ли это.'));const y=bt('Верно',()=>{r.ask='';r.noq=0;S.wy=0;touch();panel()});w.append(y);ht.append(w)}}else if(r.why&&(r.opt||op))ht.append(el('span',r.why,'yy'));if(L.length)ht.append(el('span',L.join(', ')))}
  su.textContent=p?rub(sum(r)):r.sv&&r.sv!=='b'?rub(0):'цены нет';const A=root?.getRootNode().activeElement;if(qi&&A!==qi)qi.value=nq.format(r.q||0)+' '+U;if(pi&&A!==pi)pi.value=p?n2.format(p):'';if(mb){const l=!(r.q>1);if(mb.l!==l){mb.l=l;mb.replaceChildren(svg(l?'bin':'minus',16,2));mb.setAttribute('aria-label',(l?'Убрать из КП: ':'Меньше: ')+r.n)}}
  if(dm){dm.textContent=(r.an&&r.lm?'Больше '+nq.format(r.am||0)+' % нельзя: '+r.lt+'. ':'')+(r.d&&!r.an?(r.d>0?'Минус ':'Плюс ')+rub(Math.abs(disc(r)))+'. ':'')+(D&&!r.sv&&!(r.an&&r.d<=(r.sd||0))?r.d>D[1]?'Клиент не увидит: в КП не ставили больше '+nq.format(D[1])+' %':'Клиент не увидит: обычно до '+nq.format(D[0])+' %':'');dm.className=D&&!r.sv&&!(r.an&&r.d<=(r.sd||0))&&r.d>D[0]||r.an&&r.lm?'o':''}
 };
 const ch=()=>{touch();paint();S.rows.forEach(z=>{if(z!==r&&auto(z))z.pt?.()});sums()},set=v=>{r.q=v>=0?v:0;if(r.sv==='k')r.x=v>0?0:r.x;r.noq=0;ch()},inp=(l,v,fn,pl0)=>{const i=el('input');i.type='text';i.inputMode='decimal';i.value=v;i.placeholder=pl0||'';i.setAttribute('aria-label',l+': '+r.n);i.oninput=()=>fn(i);i.onkeydown=x=>{if(x.key==='Enter')i.blur()};return i};
 if(e||r.sv&&r.sv!=='k'&&r.sv!=='b'&&r.sv!=='d')cr.append(el('span',e||r.q>1?nq.format(r.q||0)+' '+U:'','qt1'));
 else{const q=el('span',null,'qty'),p=el('button');mb=el('button');mb.dataset.f='m'+r.i;p.dataset.f='p'+r.i;p.append(svg('plus',16,2));p.setAttribute('aria-label','Больше: '+r.n);const sp=r.sv==='k'?10:1;
  mb.onclick=()=>{if(r.sv==='k'){set(Math.max(0,(r.q||0)-sp));return}if(!(r.q>1)){remove(r);return}set(Math.round((r.q-1)*1000)/1000)};p.onclick=()=>set(Math.round(((r.q||0)+sp)*1000)/1000);
  qi=inp(r.sv==='k'?'Км':'Кол-во','',i=>set(num(i.value)),'0');qi.onfocus=()=>{qi.value=r.q?nq.format(r.q).replace(/\s/g,''):'';qi.select()};qi.onblur=()=>paint();add(q,mb,qi,p);cr.append(q)}
 cr.append(su);add(inn,nm,r.a?el('div','Артикул '+r.a,'ar'):null,pcol(r),pr,st,bon,ht,cr);
 if(op){const E=el('div',null,'ed'),fl=(l,i,sm)=>add(el('div',null,'fl'),el('span',l),i,sm);dm=el('small');add(E,fl('Скидка, %',inp('Скидка, %',r.d?nq.format(r.d):'',i=>{const v=num(i.value);r.d=altCap(r,v>=-500&&v<=100?v:0);r.lm=r.an&&r.p&&v>r.d?1:0;ch()},'0'),dm));
  if(can){pi=inp('Цена',price(r)?n2.format(price(r)):'',i=>{const v=num(i.value);if(r.sv&&'mpwz'.includes(r.sv)){r.man=i.value.trim()?1:0;r.p=v>=0?v:0}else r.own=v>=0?v:0;ch()},'впишите');if(r.an)pi.onblur=()=>{const d0=r.d;r.d=altCap(r,r.d);if(d0!==r.d)ch();if(r.own<r.af){r.own=r.af;pi.value=n2.format(r.own);ch();dm.textContent='Дешевле '+rub(r.af)+' нельзя: '+(r.eq?'это цена сайта':'это минимальная цена')}};E.append(fl('Цена, ₽',pi))}
  const f=el('div',null,'add');f.style.cssText='padding:0;border:0';add(f,bt('Готово',()=>{S.ex=0;panel()}),r.sv==='k'?null:bt('Убрать из КП',()=>remove(r),'bt q','bin'));E.append(f);inn.append(E)}
 add(li,zoomable(ph(r),r),inn);if(ab)li.append(ab);else if(!e&&!r.sv&&!r.opt){const c=el('button',null,'ch'),t=r.bowl?0:typ(r.n);c.append(svg('go',18,2.2));c.dataset.f='c'+r.i;c.setAttribute('aria-label','Заменить: '+r.n);c.title='Заменить';c.onclick=()=>{S.find=r.bowl?{sec:'Чаша',q:'',sw:1}:{sec:r.sec,q:'',t,t0:t,rep:r};S.ex=0;panel()};li.append(c)}
 Object.defineProperty(r,'pt',{enumerable:false,value:paint,writable:true,configurable:true});paint();return li
}
/* ---------- №142: альтернативы из Franmer Shop под товаром. Артём 29.12: «отдельная веточка… под ним со сдвигом вправо», «менеджер это будет видеть всегда… плюсиком нажать и скрыть… с циферкой»,
   «если он ставит альтернативу, то нужно увидеть, какую скидку он дал от заложенной цены, которая у нас в 1С была исходной». Подбор тот же, что в «Аналогах» (classify, compatible) ---------- */
let AL=null,alw=0,SH=false;const ACL=new WeakMap();
async function altLoad(){
 if(alw||AL&&Date.now()-AL.t<(AL.z?6e5:6e4)||typeof classify!=='function'||typeof compatible!=='function')return;alw=1;
 try{
  const rt=await anFetch('../montazh/retail.json',18000,new AbortController().signal);if(!rt||typeof rt!=='object')return;
  const C=new Map();for(const o of Object.values(rt)){if(!o||o.off||!o.name||!Array.isArray(o.ref))continue;const c=classify(o.name);if(c)for(const k of o.ref)if(k)C.set(k,c)}
  const zk=await anZak(Promise.resolve(rt),new AbortController().signal).catch(()=>null),E=new Map();let lim=0;const K=[...C.keys()],L=[];for(let i=0;i<K.length;i+=60){const r=await api('sp=ost',{k:K.slice(i,i+60),alt:1},40000);if(!r?.ok||!Array.isArray(r.alt))return;lim=r.lim===156?1:0;SH=r.sh===1;for(const x of r.alt){if(zk&&!E.has(x.id)){const e=rt[x.id],z=e&&priceOf(x.id,e.r1c>0?e.r1c:null,e.tier||1,null,rt);E.set(x.id,z||e?.lm||e?.pr>0?anRM(e,z||{R:0}):null)}L.push({x,c:C.get(x.k),q:r.q[x.k]||0,e:E.get(x.id)||null})}}
  AL={t:Date.now(),L,z:zk?1:0,lim,K:new Map(L.map(y=>[y.x.k,y]))};S?.rows?.forEach(r=>{const y=r.an&&AL.K.get(r.k);if(y)[r.am,r.lt]=altL(y.x)});altAuto();if(root&&S?.st==='ok'){if(isK(S)&&!S.k1&&!S.find&&!S.eye)panel();else{S.rows.forEach(r=>{r.at?.();r.pt?.()});sums()}}
 }catch{}finally{alw=0}
}
/* скидка от розницы 1С до цены сайта; розницы в 1С нет: сама цена сайта, без зачёркнутой */
const altD=x=>x.p>x.s?Math.floor((1-x.s/x.p)*1e4)/100:0,altB=x=>x.p||x.s,altM=x=>x.p||AL?.lim?Math.max(0,Math.floor((1-x.m/altB(x))*1e4+1e-6)/100):0;
const AN0='sayt'; /* с какой цены аналог начинается: 'sayt' цена сайта, 'baza' без скидки */
const alt0=(x,mx)=>AN0==='sayt'?Math.min(altD(x),mx):0;
/* один предел на экране и на сервере: до цены сайта; ниже неё, только если такую скидку в разделе и так ставят, и никогда ниже минимальной цены */
const altL=x=>{const D=S.d.dis?.[x.sec],s=altD(x),m=altM(x),l=D&&!AL?.lim?Math.min(m,Math.max(s,D[1])):m;return [l,l<=s?'ниже цены сайта':l===m?'ниже минимальной цены':'в этом разделе больше не ставят']};
const altCan=r=>own1(r)&&live(r)&&!r.an&&price(r)>0;
/* ---------- особые строки в КП (HT 1). Артём 29.12: «сразу предлагать в аналогах именно вот это оборудование и обводить его как-то красным, подсвечивать розовым, добавлять скидка была, скидка стала».
   x.hot присылает сервер: w прежняя цена сайта, o зачёркнутая цена сайта, a скидка была, b стала, c 1 — снизили розницу в 1С ---------- */
const hotI=()=>{const t=document.createElement('template');t.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.5 2c.6 3.6-1 5.4-2.7 7.3C8 11.2 6 13 6 16a6.2 6.2 0 0 0 12.4 0c0-2.6-1.2-4.7-2.7-6.500-.2 1.500-.8 2.500-1.900 3.200C14.500 8.800 14.300 5 12.500 2z"/></svg>';return t.content.firstChild};
/* проценты считаем от той же зачёркнутой цены, что стоит в строке: розница 1С, а если её нет, цена сайта до скидки */
const hotW=x=>{const h=x.hot,a=x.p?Math.max(0,Math.round((1-h.w/x.p)*100)):h.a,b=x.p?Math.round(altD(x)):h.b;return h.c||b<1||b<=a?['Цена была '+rub(h.w)+', ','стала '+rub(x.s)]:[a>0?'Скидка была '+a+'%, ':'Скидки не было, ','стала '+b+'%']};
function alts(r){
 if(!AL||!altCan(r))return [];if(!ACL.has(r))ACL.set(r,classify(r.n)||null);const a=ACL.get(r);if(!a)return [];
 /* №154. Артём 30.12: «Нужны все варианты аналогов, как и было, не надо никакие ограничения ставить». Совпадать обязаны вид, клапан, фаза и посадка (compatible) */
 const n=norm(r.n),v=a.v,seen=new Set();
 return AL.L.filter(y=>y.x.k!==r.k&&norm(y.x.n)!==n&&y.q>0&&compatible(a,y.c)).sort((p,q)=>Math.abs(p.c.v-v)-Math.abs(q.c.v-v)||!!q.x.hot-!!p.x.hot||p.x.s-q.x.s).filter(y=>!seen.has(y.x.id)&&seen.add(y.x.id))
}
/* сколько нужно этому КП вместе с другими строками, где тот же товар уже стоит */
const altNeed=(r,k)=>S.rows.reduce((s,z)=>s+(z!==r&&z.k===k&&live(z)?z.q||0:0),r.q||1);
const altRow=(r,y,d)=>{const {id,s,m,eq,hot,...x}=y.x;return {...x,q:r.q||1,d,own:x.p?0:s,x:0}};
/* сколько станет, если поставить: считаем тем же правилом, что и всё КП */
function altTry(r,n){const i=S.rows.indexOf(r),W=()=>Math.round(S.rows.filter(z=>live(z)&&auto(z)).reduce((s,z)=>s+sum(z)*100,0))/100,a=total(),w=W();S.rows[i]=n;const b=total(),v=W();S.rows[i]=r;return {d:Math.round((sum(n)-sum(r))*100)/100,m:Math.round((v-w)*100)/100,t:b,mt:S.rows.some(z=>live(z)&&auto(z))}}
const npc=r=>!(r.pc||[]).some(v=>v>0);
const sg=v=>(v<0?'−':'+')+rub(Math.abs(Math.round(v)));
/* ---------- альтернативы, которые менеджер отметил «Показать клиенту» (№149). Один и тот же вид в «Глазами клиента» и на странице КП.
   L: [{r карточка товара, p цена 1С или сайта, d скидка %, m разница монтажа или null}], q сколько в КП, s0 сумма строки в КП, tot сумма всего КП */
function altKl(L,q,s0,tot){
 const li=el('li',null,'al kl'),h=el('div',null,'ah');h.append(el('span',L.length>1?'Альтернативы: '+L.length:'Альтернатива'));li.append(h);
 for(const {r,p,d,m} of L){
  const all=Math.round((p*q-Math.ceil(Math.round(p*q*d*100)/10000))*100)/100,c=all/q,v=Math.round(all-s0),a=el('div',null,'av op'),t=el('div'),pr=el('div',null,'ap'),df=el('div',null,'ap'),am=el('div',null,'am'),u=r.u||'шт',sg=x=>(x<0?'−':'+')+rub(Math.abs(Math.round(x)));
  pr.append(el('b',rub(c)+(q>1?'/'+u+(u==='шт'?'.':''):'')));if(d>0)pr.append(el('s',rub(p)),el('span','−'+(d<1?nq.format(d):Math.round(d))+'%','sl'));
  df.append(el('span',v?(v<0?'дешевле на ':'дороже на ')+rub(Math.abs(v))+(q>1?' за '+nq.format(q)+' '+u:''):'столько же',v<=0?'dn':'up'));
  add(t,add(el('div',null,'an'),el('span',r.n.trim())),pr,df);
  if(m!=null){if(Math.round(m))am.append(add(el('span','Монтаж '),el('b',sg(m))));am.append(add(el('span','Всё вместе '),el('b',rub(tot+all-s0+m))))}
  add(a,img(el('span',null,'ph'),pic(r)||r.id,icon(r),24),t,am.childNodes.length?am:null);li.append(a)}
 return li
}
/* ---------- №166: «Показать клиенту». Артём 29.12: «менеджер может сам принять решение, показывать клиенту или нет», 31.12: «ты по умолчанию ставишь галочку… а он ее убирает».
   r.sh: что отмечено у строки, {ключ товара: скидка}. Есть r.sh, хотя бы пустой: решение по строке принято, сама больше не отмечаю ---------- */
const altIn=k=>S.rows.some(z=>live(z)&&z.k===k);
const altSh=r=>altCan(r)&&r.sh?alts(r).filter(y=>r.sh[y.x.k]!=null&&!altIn(y.x.k)).map(y=>{const d=Math.min(r.sh[y.x.k],altL(y.x)[0]),T=altTry(r,R(altRow(r,y,d)));return {r:y.x,p:altB(y.x),d,m:T.mt&&npc(y.x)&&!npc(r)?null:T.m}}):[];
/* крупное оборудование: одна альтернатива на строку. Тот же вид (compatible), размер не дальше 25 %, хватает на складе, всё КП с монтажом дешевле; из таких ближайшая по размеру, потом дешевле */
const altBig=new Set(['filter','filtertank','filterunit','cartfilter','pump','pumpH','counter','mshower','hydroaero','heatex','heater','uv']);
function altAuto(){
 if(!AL||!SH||S?.st!=='ok')return;const T0=total(),used=new Map();for(const r of S.rows)if(altCan(r)&&r.sh)for(const k in r.sh)used.set(k,(used.get(k)||0)+(r.q||1));
 for(const r of S.rows){if(r.sh||!altCan(r))continue;const A=alts(r),c=ACL.get(r);if(!c||!altBig.has(c.t)){continue}r.sh={};
  const L=A.filter(y=>Math.abs(y.c.v-c.v)<=c.v*.25+1e-9&&!altIn(y.x.k)&&y.q>=(r.q||1)+(used.get(y.x.k)||0)).map(y=>{const d=alt0(y.x,altL(y.x)[0]);return {y,d,t:altTry(r,R(altRow(r,y,d))).t,z:Math.abs(y.c.v-c.v)}}).filter(z=>z.t<T0-.5).sort((a,b)=>a.z-b.z||a.t-b.t);
  if(L[0]){const {y,d}=L[0];r.sh={[y.x.k]:d};r.sa=y.x.k;used.set(y.x.k,(used.get(y.x.k)||0)+(r.q||1))}}
}
function altNode(r){
 const li=el('li',null,'al');if(S.eye){const L=altSh(r);return L.length?altKl(L,r.q||1,sum(r),total()):null}if(!own1(r))return null;
 if(r.an){const y=anY(r),ky='r'+r.i,ca=el('div',null,'cx');let sg0='';const fl=()=>{const o=S.ac===ky&&live(r),g=o+'|'+!!anY(r);if(g!==sg0){sg0=g;const y=anY(r);ca.replaceChildren();if(o)ca.append(calcBox({x:y?y.x:{...r,s:r.own||r.p},y,n:()=>r,put:d=>{r.d=altCap(r,d);r.lm=0;touch();r.pt?.();S.rows.forEach(z=>{if(z!==r&&auto(z))z.pt?.()});sums()},mx:()=>altCap(r,100),why:()=>r.lt||'ниже минимальной цены',aq:()=>y?anLeft(r,y):r.q}))}
   else if(ca.firstChild){const a=root?.getRootNode().activeElement;ca.firstChild.up(ca.contains(a)?a:0)}};Object.defineProperty(r,'at',{enumerable:false,value:fl,writable:true,configurable:true});V.sm.push(fl);fl();li.append(ca)}
 if(r.an&&r.was){const w=el('div',null,'wz');add(w,el('span','Альтернатива вместо: '+r.was.n.trim()),bt('Вернуть',()=>{const z=snap();S.rows[S.rows.indexOf(r)]=R({...r.was,q:r.q});touch();service();panel();toast('Вернула: '+r.was.n.trim(),'Отменить',z)}));li.append(w);return li}if(r.an)return li;
 if(!altCan(r))return null;let U=[],sig='';
 const fill=()=>{
  const L=live(r)?alts(r):[],s=L.map(y=>y.x.k+(y.x.hot?'!'+y.x.s:'')).join()+'|'+(r.ah||0)+'|'+(L.length&&!r.ah&&(S.ac??=r.i+'_'+L[0].x.k),S.ac)+'|'+L.map(y=>altNeed(r,y.x.k)).join();if(s===sig){U.forEach(f=>f());return}sig=s;U=[];li.replaceChildren();if(!L.length)return;
  if(r.ah){const b=el('button',null,'nb');b.dataset.f='al'+r.i;add(b,el('i',L.length),document.createTextNode(pl(L.length,'альтернатива','альтернативы','альтернатив')));b.setAttribute('aria-expanded','false');b.onclick=()=>{r.ah=0;keep();fill();li.querySelector('.ah')?.focus()};const hn=L.filter(y=>y.x.hot).length;if(!hn){li.append(b);return}
   const hb=el('button',null,'nb hot'),w=el('div',null,'nbs');add(hb,hotI(),document.createTextNode('Срочно в продажу: '+hn));hb.setAttribute('aria-expanded','false');hb.onclick=b.onclick;w.append(hb);if(L.length>hn){b.replaceChildren(el('i',L.length-hn),document.createTextNode('ещё'));b.setAttribute('aria-label','Ещё '+(L.length-hn)+' '+pl(L.length-hn,'альтернатива','альтернативы','альтернатив'));w.append(b)}else hb.dataset.f='al'+r.i;li.append(w);return}
  const h=el('button',null,'ah'),hi=el('i');hi.append(svg('minus',15,2.4));const hs=el('small'),shn=()=>{const n=SH?L.filter(y=>r.sh?.[y.x.k]!=null&&!altIn(y.x.k)).length:0;hs.textContent=n?(n<L.length?'клиент увидит '+n:'клиент увидит'):''};Object.defineProperty(r,'shn',{enumerable:false,value:shn,writable:true,configurable:true});shn();add(h,el('span','Альтернативы: '+L.length),hs,hi);h.dataset.f='al'+r.i;h.setAttribute('aria-expanded','true');h.setAttribute('aria-label','Скрыть альтернативы: '+r.n);h.onclick=()=>{r.ah=1;keep();fill();li.querySelector('.nb')?.focus()};li.append(h);
  L.forEach((y,j)=>li.append(one(y,j,S.ac===r.i+'_'+y.x.k)))
 };
 const one=(y,j,op)=>{
  const x=y.x,[mx,wh]=altL(x),h=x.hot,a=el('div',null,'av'+(h?' hot':'')+(op?' op':'')),p=el('span',null,'ph'),t=el('div'),nm=add(el('button',null,'an'),el('span',x.n.trim())),pr=el('div',null,'ap'),df=el('div',null,'ap'),am=el('div',null,'am'),bo=el('div',null,'bon'),ky=r.i+'_'+x.k;let cb=null;if(SH&&r.sh?.[x.k]!=null)y.d=Math.min(r.sh[x.k],mx);y.d??=alt0(x,mx);
  const src=pic(x)||x.id;img(p,src,icon(x),24);nm.setAttribute('aria-expanded',String(op));nm.onclick=e=>{e.stopPropagation();acSet(ky)};if(!op)a.onclick=()=>nm.click();add(t,nm,op?null:pr,df,op?null:bo,op||y.q<altNeed(r,x.k)?el('div','В наличии: '+nq.format(y.q)+' '+(x.u||'шт')+(y.q<altNeed(r,x.k)?', нужно '+nq.format(altNeed(r,x.k)):''),'stk'):null);if(h)a.append(add(el('span',null,'tag'),hotI(),document.createTextNode('Срочно в продажу')));add(a,p,t,acBtn(ky,x.n));if(h){const w=hotW(x);a.append(add(el('div',null,'ws'),document.createTextNode(w[0]),el('b',w[1])))}
  const up=()=>{if(SH&&r.sh?.[x.k]!=null&&r.sh[x.k]!==y.d){r.sh[x.k]=y.d;touch()}const n=R(altRow(r,y,y.d)),q=n.q,c=Math.round(sum(n)/q*100)/100,T=altTry(r,n);pr.replaceChildren(el('b',rub(c)));if(y.d>0)pr.append(el('s',rub(altB(x))),el('span','−'+(y.d<1?nq.format(y.d):Math.round(y.d))+'%','sl'));else if(h&&!x.p&&h.b>0&&h.o>c)pr.append(el('s',rub(h.o)),el('span','−'+h.b+'%','sl'));
   const v=Math.round(T.d);df.replaceChildren(el('span',v?(v<0?'дешевле на ':'дороже на ')+rub(Math.abs(v))+(q>1?' за '+nq.format(q)+' '+(x.u||'шт'):''):'столько же',v<=0?'dn':'up'));
   am.replaceChildren();if(T.mt)(op?am:df).append(add(el('span','Монтаж '),el('b',sg(T.m))));if(op)am.append(add(el('span','Всё КП '),el('b',rub(T.t))));if(op&&T.mt&&npc(x)&&!npc(r))am.append(el('small','В 1С у этого товара монтаж не задан, проверьте сумму','nm0'));
   bnL(bo,eco(n,y,y.q));cb?.up(cb.contains(root?.getRootNode().activeElement)?root.getRootNode().activeElement:0)};
  if(op){cb=calcBox({x,y,n:()=>R(altRow(r,y,y.d)),put:d=>{y.d=d;S.rows.forEach(z=>z.at?.());sums()},mx:()=>altL(x)[0],why:()=>altL(x)[1],aq:()=>y.q});a.append(cb)}
  if(op)a.append(am);if(SH&&!altIn(x.k)&&(op||r.sh?.[x.k]!=null)){const w=el('label',null,'ck'),c=el('input'),q=el('small'),qs=()=>{q.textContent=c.checked&&r.sa===x.k?'Отметила сама: размер близкий, всё КП дешевле':''};c.type='checkbox';c.checked=r.sh?.[x.k]!=null;c.dataset.f='as'+r.i+'_'+j;w.onclick=e=>e.stopPropagation();c.onchange=()=>{const z={...r.sh};if(c.checked)z[x.k]=y.d;else delete z[x.k];r.sh=z;delete r.sa;touch();qs();r.shn?.()};qs();add(w,c,add(el('span'),document.createTextNode('Показать клиенту'),op?q:null));a.append(w)}if(op){const b=bt('Поставить вместо',()=>set(y));b.setAttribute('aria-label','Поставить вместо товара: '+x.n);a.append(b)}U.push(up);up();return a
 };
 const set=y=>{const z=snap(),was={...r};delete was.was;const n=R({...altRow(r,y,y.d),an:1,am:altL(y.x)[0],lt:altL(y.x)[1],sd:altD(y.x),af:y.x.m,eq:y.x.eq,was,...(r.set?{set:r.set,sw:1}:{})});S.rows[S.rows.indexOf(r)]=n;(S.ost||={})[n.k]=y.q;S.ac='';touch();service();flash(n);panel();root.querySelector('.it.fl1')?.scrollIntoView({block:'nearest'});toast('Поставила: '+n.n.trim(),'Вернуть прежний',z)};
 Object.defineProperty(r,'at',{enumerable:false,value:fill,writable:true,configurable:true});V.sm.push(fill);fill();return li
}
/* ---------- №156: доход менеджера на аналоге. Артём 30.12: «плашка, где расписан доход менеджера», «подбирает скидку для клиента, оставляет себе определенную прибыль, ниже которой он не может опуститься».
   Деньги берём из самой строки КП (sum), бонус считает calcOf, минимальную цену даёт anRM: то же, что в «Аналогах» ---------- */
const anOn=r=>r.an&&live(r),anY=r=>AL?.K.get(r.k);
/* одна штука со склада считается один раз: второй строке с тем же аналогом остаётся то, что не взяла первая */
const anLeft=(r,y)=>{let q=y.q;for(const z of S.rows){if(z===r)break;if(anOn(z)&&z.k===r.k)q-=z.q||0}return Math.max(0,q)};
const eco=(n,y,aq)=>{const q=n.q||0,P=q?sum(n)/q:price(n)*(1-(n.d||0)/100),M=y?.e?y.e.M:null,bo=y?.e?.bo||null,k=calcOf({P,R:altB(y?y.x:n)||P,M,bo,aq,sq:q});return {...k,P,M,bo,profit:k.profit==null?null:Math.round(k.profit)}};
const ecoR=r=>{const y=anY(r);return y?eco(r,y,anLeft(r,y)):{B:null,profit:null,n:r.q||0,P:r.q?sum(r)/r.q:price(r),M:null}};
const bnT=v=>v==null?'—':rub(v);
const bnL=(n,k)=>k.bo&&k.profit==null?n.replaceChildren(document.createTextNode(boT)):n.replaceChildren(document.createTextNode(k.bo?'Обычный бонус ':'Бонус менеджера '),el('b',bnT(k.profit)));
/* наверху КП: пока ничего не поставлено, сколько можно заработать (ofBest, как «Вы можете заработать»); поставили, сколько вышло по поставленным */
function anSum(){
 if(!AL)return null;const on=S.rows.filter(anOn),L=[];let w=0;
 for(const r of S.rows){if(!altCan(r))continue;const A=alts(r);if(!A.length)continue;w++;for(const y of A){const k=eco(R(altRow(r,y,y.d??=alt0(y.x,altL(y.x)[0]))),y,y.q);L.push({u:k.B==null?0:Math.max(0,k.B),k:r.i,s:y.x.id,aq:y.q,sq:r.q||1,no:k.B==null,ob:k.B==null&&!!k.bo})}}
 const K=on.map(ecoR),E=K.map(k=>k.profit);return {on:on.length,all:on.length+w,no:K.filter(k=>k.profit==null&&!k.bo).length,ob:K.filter(k=>k.profit==null&&k.bo).length,oo:L.some(z=>z.ob),sum:E.reduce((s,v)=>s+(v||0),0),max:L.some(z=>!z.no)?Math.round(ofBest(L)):null}
}
function earnBox(){
 const w=el('div',null,'earn'),d=el('div'),t=el('span'),b=el('b'),s=el('small');add(d,t,b);add(w,d,s);
 V.sm.push(()=>{const k=anSum();w.hidden=!k?.all;if(!k?.all)return;w.classList.toggle('on',!!k.on);t.textContent=k.on?'Вы заработаете на аналогах':'Можно заработать на аналогах';b.textContent=k.on?k.no+k.ob===k.on?k.ob?'Обычный бонус':'—':rub(k.sum):k.max==null?k.oo?'Обычный бонус':'—':'до '+rub(k.max);s.textContent=k.on?'Поставлено: '+k.on+'\u00a0из\u00a0'+k.all+(k.no?'. Бонус не известен: '+k.no:'')+(k.ob&&k.ob<k.on?'. И обычный бонус с продажи: '+k.ob:''):'Пока ничего не поставлено'});
 return w
}
/* ---------- №166: расчёт под альтернативой. Артём 31.12: «вот этот блок… реально непонятен никому», «Людям гораздо важнее, сколько стоит в итоге со скидкой и какая величина скидки… в процентах, а не в деньгах», «чтобы менеджер как-то понятным образом быстро для себя регулировал».
   Меняется одна величина, скидка, та же, что в строке КП. Рублей скидки нет, бонус написан один раз, непонятное объясняет «?» ---------- */
function calcBox(o){ /* o: x товар сайта, y запись подбора, n() строка КП, put(d) записать скидку, mx() предел, aq() остаток */
 const w=el('div',null,'sub'),x=o.x,B=altB(x),bo=o.y?.e?.bo||null,M=o.y?.e?o.y.e.M:null,eq=!!(o.y?.e?.lm||x.eq),u=x.u||'шт',Q=[];let lim='';
 const low=()=>{const m=x.m??(o.n().af||null);return m>0?Math.min(m,B):Math.round(B*(1-o.mx()/100))};
 const hint=(l,fn)=>{const b=el('button','?','qm'),t=el('p',null,'qt');t.hidden=true;b.setAttribute('aria-label','Что это: '+l);b.setAttribute('aria-expanded','false');
  const z={b,t,up:()=>{if(!t.hidden)t.textContent=fn()},set:v=>{t.hidden=!v;b.setAttribute('aria-expanded',String(v));z.up()}};b.onclick=e=>{e.stopPropagation();const v=t.hidden;Q.forEach(q=>q.set(q===z&&v))};Q.push(z);return z};
 const D=()=>o.n().d||0,go=d=>{lim='';o.put(Math.max(0,Math.min(Math.round(d*100)/100,o.mx())));up()};
 const P=el('input',null,'p');P.type='text';P.inputMode='decimal';P.dataset.f='p';P.setAttribute('aria-label','Клиент платит: '+x.n);P.onfocus=()=>P.select();P.onkeydown=e=>{if(e.key==='Enter')P.blur()};
 const dOf=v=>(1-v/B)*100;let ed=0;
 P.oninput=()=>{ed=1;lim='';const v=num(P.value);if(v>=low()-.5&&v<=B+.005){o.put(Math.max(0,Math.min(Math.round(dOf(v)*100)/100,o.mx())));up(P)}else ms.textContent=''};
 P.onblur=()=>{if(ed){ed=0;const v=num(P.value),l=low();if(v>=0&&v<l-.5){go(o.mx());lim='Дешевле '+rub(l)+' нельзя, поставила самую низкую цену'}else if(v>B+.005){go(0);lim='Дороже '+rub(B)+' нельзя: это полная цена'}}up()};
 const full=el('s',rub(B)),bM=el('button',null,'sb'),bP=el('button',null,'sb'),pc=el('b',null,'sl'),R=el('input',null,'rg'),ms=el('div',null,'msg'),lo=el('span'),tl=el('span'),tb=el('b'),sm=el('small');
 bM.append(svg('minus',17,2.4));bP.append(svg('plus',17,2.4));bM.dataset.f='dm';bP.dataset.f='dp';bM.setAttribute('aria-label','Скидка меньше на 1 %');bP.setAttribute('aria-label','Скидка больше на 1 %');bM.onclick=()=>go(Math.round(D())-1);bP.onclick=()=>go(Math.round(D())+1);
 R.type='range';R.min=0;R.step=1;R.dataset.f='rg';R.setAttribute('aria-label','Скидка клиенту, %');R.oninput=()=>go(+R.value);
 const h1=hint('Клиент платит',()=>'Столько заплатит клиент'+((o.n().q||1)>1?' за 1 '+u:'')+'. Сначала стоит цена с Franmer Shop, её можно изменить.');
 const h2=hint('Скидка',()=>{const d=x.p>0&&x.s>0?altD(x):null;return d==null||o.y==null?'Разница между полной ценой и ценой для клиента.':d>0?'Сначала стоит '+(d<1?nq.format(d):Math.round(d))+' %: это разница между полной ценой в 1С и ценой на Franmer Shop. Скидку можно изменить.':'Сначала скидки нет: на Franmer Shop товар стоит столько же, сколько в 1С.'});
 const h3=hint('Самая низкая цена',()=>eq?'Это цена товара на Franmer Shop. Дешевле, чем на сайте, не продаём.':'Это минимальная цена компании на этот товар.'+(bo?'':' Всё, что выше, ваш заработок.'));
 const h4=hint('Заработок',()=>{const k=eco(o.n(),o.y,o.aq()),q=o.n().q||1;if(bo)return 'Это обычный процент с продажи, как в 1С.'+(k.profit==null?' Сумму посчитает 1С.':' Чем больше скидка клиенту, тем меньше бонус.');
  if(k.profit==null)return 'Минимальную цену пока не получили, поэтому сумму не видно.';const a=n0.format(Math.round(k.P)),b=n0.format(M);return 'Ваше всё, что выше самой низкой цены: '+(k.n===1?a+' − '+b:'('+a+' − '+b+') × '+nq.format(k.n)+' '+u)+' = '+rub(k.profit)+'.'+(k.n<q?' Считаем только то, что есть на складе.':'')});
 const up=a=>{const n=o.n(),k=eco(n,o.y,o.aq()),mx=o.mx(),d=n.d||0,v=Math.round(k.P*100)/100,cd=mx>0;
  if(P!==a)P.value=Number.isInteger(v)?n0.format(v):n2.format(v);if(P!==a)P.style.width=Math.max(4,P.value.length)*13.5+10+'px';full.hidden=!(B-v>=.5);pc.textContent=(d>0&&d<1?nq.format(d):Math.round(d))+' %';pc.classList.toggle('z',!d);bM.disabled=!(d>0);bP.disabled=d>=mx-.005;
  dz.hidden=!cd;R.max=Math.max(1,Math.ceil(mx));R.value=d>=mx-.005?R.max:Math.round(d);R.style.setProperty('--v',cd?Math.min(100,d/mx*100)+'%':'0%');R.setAttribute('aria-valuetext',pc.textContent);
  lo.textContent='Дешевле '+rub(low())+' нельзя';const fq=k.n>1||(n.q||0)>1?' за '+nq.format(k.n)+' '+u:'';tl.textContent=(bo?k.profit==null?boT:'Обычный бонус'+boP(bo):'Вы заработаете')+(bo&&k.profit==null?'':fq);tb.textContent=bo&&k.profit==null?'':bnT(k.profit);
  sm.textContent=bo?k.profit!=null&&boN(bo,B,k.P)?'Скидка уменьшает бонус':'':k.profit===0&&cd&&d>0?'Поднимите цену, и разница ваша':'';ms.textContent=lim;Q.forEach(q=>q.up())};
 const lb=(t,h)=>add(el('span',null,'lb'),typeof t==='string'?document.createTextNode(t):t,h.b),dz=el('div',null,'dz');ms.setAttribute('role','status');
 add(dz,add(el('div',null,'r'),lb('Скидка',h2),add(el('span',null,'st'),bM,pc,bP)),h2.t,R);
 add(w,lb('Клиент платит',h1),add(el('div',null,'pv'),add(el('span',null,'pi'),P,el('i','₽')),full),h1.t,dz,add(el('div',null,'lo'),lb(lo,h3)),h3.t,ms,add(el('div',null,'tt1'),add(el('span',null,'tx'),lb(tl,h4),sm),tb),h4.t);w.up=up;up();return w
}
/* открыт один расчёт за раз */
const acAll=()=>S.rows.forEach(r=>{r.at?.();r.pt?.()}),acSet=k=>{S.ac=S.ac===k?'':k;acAll()};
const acBtn=(k,n)=>{const b=el('button',null,'ch ac'),t=S.ac===k;b.append(svg('go',18,2.2));b.dataset.f='ac'+k;b.setAttribute('aria-expanded',String(t));b.setAttribute('aria-label',(t?'Закрыть расчёт: ':'Расчёт: ')+n);b.onclick=e=>{e.stopPropagation();acSet(k)};return b};
/* у альтернативы ниже границы не опускаемся ни скидкой, ни ценой */
const altCap=(r,v)=>!r.an?v:r.p?Math.min(v,r.am||0):Math.min(v,AL?.lim&&r.own>0?Math.max(0,Math.floor((1-r.af/r.own)*1e4+1e-6)/100):0);
const altN=c=>AL&&!S.eye?S.rows.filter(r=>r.sec===c&&!r.ah).reduce((q,r)=>q+alts(r).length,0):0;
/* 1С не приняла КП со скидкой на альтернативу: причина, что нажать, набранное на месте */
function altNo(p,r){
 const B=r.big||[],nm=B.map(b=>'«'+b.n.trim()+'»').join(', '),one=B.length===1,to=B.map(b=>nq.format(b.m)+' %').filter((x,i,a)=>a.indexOf(x)===i).join(' и ');
 const go=()=>{const z=p.rows.find(z=>z.an&&live(z)&&B.some(b=>b.k===z.k));if(z){S.ex=z.i;goto(z.sec);root.querySelector('.it.op')?.scrollIntoView({block:'center'})}};
 ask(r.sure?'1С не пропустила скидку на '+nm:'1С не приняла КП',(r.sure?'':'Возможно, из-за скидки на '+nm+'. ')+'КП не '+(p.test?'изменено':'создано')+', всё набранное на месте. Уменьшите скидку до обычной, '+to+', или попросите руководителя поднять предел скидки в 1С.'+(r.sure?'':' Ответ 1С: '+String(r.was||'').slice(0,160)),
  [['Уменьшить до '+to,()=>{for(const z of p.rows)for(const b of B)if(z.an&&z.k===b.k&&z.d>b.m)z.d=b.m;touch();go();S.ex=0;panel();toast('Скидку уменьшила. Проверьте итог и нажмите «Создать КП в 1С»')},1],['Вписать другую скидку',go],['Закрыть']])
}
/* ---------- чаша: покрытие, цвет, похожая, утепление ---------- */
const fw=(l,i)=>add(el('div',null,'fl wi'),el('span',l),i);
function bowlBox(x,b){
 const g=S.bowl,w=el('div',null,'bx'),ms=el('select');ms.setAttribute('aria-label','Модель и покрытие');for(const c of g?.coat||[{k:b.k,n:b.n,p:b.p}]){const n=c.n.trim(),o=el('option',(n.match(/"([^"]+)"/)?.[1]||n)+(c.p?' · '+n0.format(c.p)+' ₽':' · цены нет'));o.value=c.k;ms.append(o)}ms.value=b.k;ms.onchange=()=>setBowl(ms.value);
 const col=el('select');col.setAttribute('aria-label','Цвет');add(col,Object.assign(el('option','Не выбран'),{value:''}));for(const c of g?.col||[]){const o=el('option',c.n);o.value=c.k;col.append(o)}col.value=S.col;if(col.value!==S.col)S.col='';col.disabled=!g?.col?.length;col.onchange=()=>{S.col=col.value;touch()};
 const lc=el('select');lc.setAttribute('aria-label','Место');for(const [v,t] of [['','Не указано'],['Улица','Улица'],['Помещение','Помещение']]){const o=el('option',t);o.value=v;lc.append(o)}lc.value=S.loc;lc.onchange=()=>{S.loc=lc.value;touch()};
 add(w,add(el('p',[g?.b?'Серия '+g.b:'',g?.s||''].filter(Boolean).join(', ')||'Габариты в 1С не заполнены')),fw('Покрытие',ms),fw('Цвет',col),fw('Место',lc),bt('Другая чаша',()=>{S.find={sec:'Чаша',q:'',sw:1};panel()},'bt','find'));
 for(const t of g?.tw||[]){const q=el('div',null,'tw'),s=el('span'),k=b.p||b.own?t.p-price(b):0;add(s,el('small','Похожая по размеру'),el('b',nice(t.n)+', '+t.b),el('br'),document.createTextNode(rub(t.p)+' '),k?el('span',(k<0?'дешевле на ':'дороже на ')+rub(Math.abs(k)),'bd '+(k<0?'dn':'up')):null);add(q,s,bt('Поставить',()=>setBowl(t.k)));w.append(q)}
 const m=el('button',S.more?'Свернуть':'Утепление, power lock, расстояние','ln xt');m.dataset.f='more';m.setAttribute('aria-expanded',String(!!S.more));m.onclick=()=>{S.more=!S.more;panel()};w.append(m);
 if(S.more){const has=k=>S.rows.some(r=>r.opt===k),sg=el('div',null,'sg');add(w,el('p','Утепление THERMOPOOL'));for(const k of ['t15','t3','t5']){const y=el('button',OPN[k]);y.append(el('small',g?.o?.[k]?rub(g.o[k]):'цены нет'));y.setAttribute('aria-pressed',String(has(k)));y.onclick=()=>setOpt(k,!has(k));sg.append(y)}w.append(sg);
  const tk=(t,v,fn)=>{const l=el('label',null,'fl'),c=el('input');c.type='checkbox';c.checked=!!v;c.onchange=()=>fn(c.checked);add(l,el('span',t),c);w.append(l)};tk('Power lock',has('pl'),v=>setOpt('pl',v));tk('Бетонный',S.beton,v=>{S.beton=v?1:0;touch()});tk('Переливной',S.pereliv,v=>{S.pereliv=v?1:0;touch()});
  const di=el('input');di.type='text';di.inputMode='decimal';di.value=S.dist||'';di.placeholder='0';di.setAttribute('aria-label','Расстояние от оборудования, м');di.oninput=()=>{S.dist=Math.max(0,Math.round(num(di.value)||0));touch()};w.append(add(el('div',null,'fl'),el('span','До оборудования, м'),di))}
 x.append(w)
}
function setOpt(k,on){
 const g=S.bowl;S.rows=S.rows.filter(r=>r.opt!==k&&!(on&&k!=='pl'&&r.opt&&r.opt!=='pl'));if(on)S.rows.splice(S.rows.findIndex(r=>r.bowl)+1,0,R({k:S.d.opt[k],n:k==='pl'?'POWER LOCK':'Утепление пенополиуретаном Термопул '+OPN[k],a:'',u:'компл',sec:'Чаша',q:1,p:g?.o?.[k]||null,pc:[0,0,0],z:0,opt:k}));touch();panel()
}
async function setBowl(k){
 if(busy)return;busy=1;root.style.cursor='progress';say('');const p=S,z=snap(),r=await api('sp=bowl',{k},45000);busy=0;if(root)root.style.cursor='';if(p!==S)return;
 if(!r?.ok){say(r?.message||'1С не ответила. Повторите.');return}
 const c=r.coat.find(x=>x.k===k),b=theBowl(),was=b?norm(S.bowl?.coat?.length?S.bowl.coat[0].n:'').split('"')[0]:'';S.bowl=r;const one=norm(c.n).split('"')[0]===was;
 const nr=R({k,n:c.n.trim(),a:'',u:'шт',sec:'Чаша',q:b?.q||1,d:b?.d||0,p:c.p||null,pk:r.b,pc:[0,0,0],z:0,bowl:1,ask:b?'':r.coat.length>1&&!S.find?'Уточните покрытие, цена предварительная':''});
 if(b)S.rows[S.rows.indexOf(b)]=nr;else S.rows.unshift(nr);S.col=r.col.length===1?r.col[0].k:one?S.col:'';if(S.find?.wish)S.find.wish.no=1;S.find=null;S.open.add('Чаша');service();
 if(!b)for(const y of S.rows)if(y.sv&&y.sv!=='s'&&!y.hand)y.x=0;
 touch();flash(nr);panel();toast((b?'Поставила другую чашу: ':'Поставила чашу: ')+nice(nr.n),'Вернуть',z)
}
const flash=r=>{V.fl=r.i;setTimeout(()=>{if(V.fl===r.i){V.fl=0;r.pt?.()}},2600)};
/* ---------- набор: дешёвое, среднее, дорогое ---------- */
const zg=()=>{const l=+(String(S.bowl?.s||'').match(/\d{4,5}/)||[0])[0];return l?[[1,4000],[2,5000],[3,6000],[4,8000],[5,12000]].sort((a,b)=>Math.abs(a[1]-l)-Math.abs(b[1]-l))[0][0]:0};
function levels(){
 const op=S.open.has('*'),z0=S.setz||zg(),{x,t}=shell('*',img(el('span',null,'ti'),'','star',24),'Набор оборудования',null,op,()=>{op?S.open.delete('*'):S.open.add('*');panel()});t.append(el('small',S.lv?LV[S.lv]+(S.setz?', бассейн '+ZN[S.setz]:''):'Дешёвое, среднее или дорогое: поставит всё сразу'));if(!op)return x;
 const w=el('div',null,'pd'),g=el('div',null,'sg'),L=l=>(S.sets[l]||[]).reduce((s,r)=>s+(r.p||0)*r.q,0);
 for(const l of S.sets[4]?[4,1,2,3]:[1,2,3]){const b=el('button',LV[l]);if(l===4)b.className='g4';b.dataset.f='l'+l;if(S.setz&&S.sets[l])b.append(el('small',n0.format(L(l))+' ₽'));b.setAttribute('aria-pressed',String(S.lv===l));b.onclick=()=>setLv(l);g.append(b)}
 const z=el('select');z.setAttribute('aria-label','Размер бассейна для набора');if(!z0)add(z,Object.assign(el('option','выберите'),{value:''}));for(const k in ZN){const o=el('option',ZN[k]);o.value=k;z.append(o)}z.value=z0||'';z.onchange=()=>setZ(+z.value);
 add(w,el('p','Ставит сразу фильтр, насос, подогрев, свет и уборку'),g,add(el('div',null,'fl'),el('span','Размер бассейна'),z));const v=S.d.lev?.[S.lv];if(v?.t){const o=el('div',null,'own');o.style.margin=0;add(o,lk(),el('p','Почему '+LV[S.lv].toLowerCase()+': «'+v.t+'»'));w.append(o)}
 if(S.lv){const b=bt('Убрать набор',()=>setLv(0),'bt q');b.style.justifySelf='start';w.append(b)}x.append(w);return x
}
async function setZ(z,l){
 if(!z||busy)return;busy=1;root.style.cursor='progress';const p=S,r=await api('sp=set',{z},45000);busy=0;if(root)root.style.cursor='';if(p!==S)return;if(!r?.ok){say(r?.message||'1С не ответила. Повторите.');panel();return}
 say('');S.setz=z;S.sets=r.sets;const n=l||S.lv||2;setLv(S.sets[n]?n:2,1)
}
function setLv(l,force){
 if(l&&!S.setz){const z=zg()||+root.querySelector('select[aria-label^="Размер бассейна"]')?.value;if(z){setZ(z,l);return}say('Выберите размер бассейна, потом набор.');return}
 const go=()=>{const z=snap(),o=S.lv;S.rows=S.rows.filter(r=>!r.set);if(l){const N=(S.sets[l]||[]).map(r=>R(r)),i=S.rows.findIndex(r=>r.sv&&r.sv!=='b');S.rows.splice(i<0?S.rows.length:i,0,...N)}S.lv=l;touch();service();panel();toast(l?'Поставила набор: '+LV[l].toLowerCase():'Убрала набор','Вернуть',()=>{S.lv=o;z()})};
 if(S.lv===l&&!force)return;
 if(S.rows.some(r=>r.set&&(r.d||r.x||r.sw)))ask('Заменить набор?','Ваши скидки и замены в прежнем наборе пропадут. Добавленное вами останется.',[['Заменить',go,1],['Оставить',()=>panel()]]);else go()
}
function note(){
 const op=!!S.nt,{x,t}=shell('#',img(el('span',null,'ti'),'','pen',22),'Комментарий',null,op,()=>{S.nt=!op;panel()}),sm=el('small',S.note.trim().replace(/\s+/g,' ').slice(0,90)||'Что важно в этом КП');t.append(sm);if(!op)return x;
 const w=el('div',null,'pd'),a=el('textarea');a.rows=5;a.maxLength=900;a.value=S.note;a.placeholder='Что важно в этом КП';a.setAttribute('aria-label','Комментарий');a.oninput=()=>{S.note=a.value;touch()};add(w,a,el('p','Попадёт в комментарий КП в 1С. Клиент его не увидит.'));x.append(w);return x
}
/* ---------- каталог: заменить или добавить ---------- */
function card(r,t,go,ok,cur){
 const c=el('div',null,'cd'+(r.nop?' np':'')),p=el('div',null,'pb'),k=cur&&r.p?Math.round((r.p-cur)*100)/100:0,b=bt(ok?'Уже в КП':t,go,ok?'bt ok':'bt ice');b.setAttribute('aria-label',(ok?'Уже в КП, добавить ещё: ':t+': ')+r.n);
 add(c,el('div',r.bowl?nice(r.n):r.n.trim(),'cn'));for(const m of (r.me||[r.a?'Артикул '+r.a:'']).filter(Boolean))c.append(el('div',m,'me'));if(r.far)c.append(el('div','Раздел: '+r.far,'me'));if(!r.nop||FT)add(c,zoomable(ph(r,'cp',34),r),pcol(r));
 add(p,el('b',r.p?rub(r.p):'цены нет'),k?el('i',(k<0?'дешевле на ':'дороже на ')+rub(Math.abs(k)),'bd '+(k<0?'dn':'up')):null);const s=el('div');s.pt=()=>{if(!r.bowl){const q=stq(r.k,r.sec,r.u);s.replaceChildren(...(q?[q]:[]))}};s.pt();s.className='sk';add(p,s);add(c,p,b);return c
}
function finder(m){
 const F=S.find,s=secs().find(x=>x.c===F.sec)||secs()[0],bw=F.sec==='Чаша'&&!F.add,rp=F.rep&&S.rows.includes(F.rep)?F.rep:null,b=theBowl(),cur=rp?price(rp):bw&&b?price(b):0;
 add(V.tp,ib('back','Назад',mback),el('span',rp?'Заменить '+(F.t0?.a||'товар'):bw?b?'Другая чаша':'Выбрать чашу':F.wish?'Подобрать: '+F.wish.what:'Добавить товар','t'));
 const i=el('input'),sr=el('label',null,'sr'),cs=el('div',null,'cs'),l=el('div');i.type='search';i.value=F.q||'';i.maxLength=120;i.placeholder=bw?'Название или размер: «корс», «6х3»':'Название, модель или артикул';i.setAttribute('aria-label','Поиск: '+s.n);add(sr,svg('find',20,2),i);add(m,S.msg,sr,cs);
 if(rp||bw&&b){const r=rp||b,n=el('div',null,'now'),t=el('div'),q=own1(r)?S.ost?.[r.k]:null;add(t,el('small','Сейчас в КП'),el('b',r.bowl?nice(r.n):r.n.trim()));const v=el('span',price(r)?rub(price(r)):'цены нет');if(typeof q==='number')v.append(el('em',q>0?' · в наличии '+nq.format(q)+' '+(r.u||'шт'):' · нет на складе'));add(t,v);add(n,ph(r),t);m.append(n)}
 m.append(l);let my=0,tm=0;
 const cp=(t,on,fn,x)=>{const y=el('button',t);if(on&&x)y.append(svg('x',14,2.2));y.setAttribute('aria-pressed',String(!!on));y.dataset.f='z'+t;y.onclick=()=>{fn();F.m='';F.res=null;panel()};cs.append(y)};
 const bar=()=>{cs.replaceChildren();if(bw){cs.style.display='none';cs.after(Object.assign(el('div'),{style:'height:12px'}));return}
  if(F.t)cp(F.t.p,1,()=>{F.t=null;F.br='';F.f=''},1);else if(F.t0)cp(F.t0.p,0,()=>F.t=F.t0);if(!rp&&!F.wish)for(const y of TY)if(y!==F.t&&!F.t&&y.s.includes(F.sec))cp(y.p,0,()=>{F.t=y;F.t0=y;F.q=''});
  if(F.res?.br||F.f||F.br){cp('В наличии',F.f==='st',()=>F.f=F.f==='st'?'':'st');if(rp&&cur)cp('Дешевле',F.f==='lt',()=>F.f=F.f==='lt'?'':'lt');for(const [n] of F.brs||[])if(F.br===n||!F.br)cp(n,F.br===n,()=>F.br=F.br===n?'':n,1)}};
 const put=r=>{
  if(r.bowl){setBowl(r.k);return}
  const z=snap(),w=F.wish;let n;
  if(rp){n=R({...r,q:rp.q||1,d:rp.d||0,...(rp.set?{set:rp.set,sw:1}:{})});S.rows[S.rows.indexOf(rp)]=n;S.find=null}
  else{const sec=r.sec,old=S.rows.find(q=>q.k===r.k&&q.sec===sec&&!q.sv);if(old&&old.x){old.x=0;n=old}else if(old){old.q=(old.q||0)+1;n=old}else{n=R({...r,q:r.q||1});const L=S.rows.filter(q=>q.sec===sec&&!q.sv).pop(),k=L?S.rows.indexOf(L)+1:S.rows.findIndex(q=>q.sv&&q.sv!=='b');S.rows.splice(k<0?S.rows.length:k,0,n)}(F.done||=new Set()).add(r.k);if(w){w.no=1;S.find=null}}
  if(typeof S.ost?.[r.k]!=='number'&&S.ost)delete S.ost[r.k];S.open.add(n.sec);touch();service();if(!S.find)flash(n);panel();if(!S.find)root.querySelector('.it.fl1')?.scrollIntoView({block:'nearest'});toast(rp?'Заменила на: '+n.n.trim():'Добавила: '+n.n.trim()+(n.q>1?', теперь '+nq.format(n.q):''),rp?'Вернуть прежний':'Отменить',()=>{if(w)w.no=0;z()})
 };
 const show=(r,from)=>{
  F.res=from?{...F.res,rows:[...F.res.rows,...r.rows]}:r;const X=F.res,g=el('div',null,'gr');if(r.o){S.ost||={};Object.assign(S.ost,r.o)}if(r.br?.length&&!F.br&&!F.f)F.brs=r.br.slice(0,5);l.replaceChildren();bar();
  if(X.models){if(X.say)g.append(el('p',X.say));const N=F.all||X.models.length<=40?X.models:X.models.slice(0,40);for(const y of N)g.append(card({k:y.k,n:y.n,bowl:1,sec:'Чаша',p:y.p,me:[[y.b,y.s].filter(Boolean).join(', '),y.c+' '+pl(y.c,'покрытие','покрытия','покрытий')],nop:1},y.c>1?'Выбрать':'Поставить',()=>{F.m=y.k;F.res=null;panel()},0,cur));if(N.length<X.models.length)g.append(bt('Показать все '+X.models.length,()=>{F.all=1;show(X)}));l.append(g);return}
  if(!X.rows?.length){l.append(el('p',X.say||(F.f||F.br?'Таких нет. Уберите отбор сверху.':'Ничего не нашла. Напишите иначе.'),'mm'));return}
  if(X.st===0)g.append(el('p','Остаток на складе 1С сейчас не показала'));
  if(X.back){const y=el('p',X.got+'. Выберите покрытие');g.append(y,bt('К списку чаш',()=>{F.m='';F.res=null;panel()}))}
  let h='';const sn=new Set();for(const y of X.rows){if(rp&&y.k===rp.k)continue;if(rp){const nn=norm(y.n)+(y.p||'');if(sn.has(nn)||norm(y.n)===norm(rp.n)&&!(S.ost?.[y.k]>0))continue;sn.add(nn)}const t=y.far?'В других разделах 1С':y.ns?'Без раздела в 1С: лягут в «'+s.n+'»':'';if(t!==h){h=t;if(t)g.append(el('p',t))}const z=S.rows.some(q=>q.k===y.k&&live(q)&&!q.sv)&&!rp&&!y.bowl;g.append(card({...y,nop:y.bowl?1:0,me:y.bowl?[y.pk]:0},rp||y.bowl?'Поставить':'Добавить',()=>put(y),z,cur))}
  if(X.rows.length<X.total)g.append(bt('Показать ещё, всего '+X.total,()=>run(1,X.rows.length)));l.append(g);
  if(!X.o)ost(X.rows.filter(q=>!q.bowl).map(q=>q.k)).then(x=>{if(x)for(const q of g.querySelectorAll('.sk'))q.pt()})
 };
 async function run(now,from){
  clearTimeout(tm);const me=++my;F.q=i.value.trim();if(!from)l.replaceChildren(el('p',bw?'Ищу чаши в 1С…':'Смотрю в 1С, что есть…','mm'));
  const q=[F.t?.q,F.q].filter(Boolean).join(' '),near=!bw&&F.t?{near:cur||0,no:rp?.k||'',f:F.f||'',br:F.br||''}:{};
  const r=await api('sp=seek',{sec:F.sec,q:F.m?'':q,...(F.m?{m:F.m}:{}),...(from?{from}:{}),...near},60000);if(me!==my||!S||S.find!==F||!l.isConnected)return;
  if(!r?.ok){l.replaceChildren(add(el('div',null,'mm'),el('p',r?.message||'1С не ответила.'),bt('Повторить',()=>run(1))));return}show(r,from)
 }
 i.oninput=()=>{F.m='';clearTimeout(tm);tm=setTimeout(()=>run(),450)};i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();run(1);i.blur()}};bar();
 if(F.res)show(F.res);else run(1);
 if(!rp&&!bw&&!F.wish&&S.ph){const n=el('div',null,'bn'),t=el('span');V.sm.push(()=>t.replaceChildren(el('small',goods()+' '+pl(goods(),'товар','товара','товаров')+' в КП'),el('b',rub(total()))));add(n,t,bt('Готово',()=>{S.find=null;panel()},'go'));V.ft.append(n)}
 if(!S.ph&&!F.f0){F.f0=1;setTimeout(()=>{if(S?.find===F&&i.isConnected)i.focus()},0)}
}
function client(){
 const cl=el('div'),i=el('input');cl.style.cssText='display:grid;gap:4px;min-width:0';i.value=S.test?'Тест Claude':S.name;i.maxLength=98;i.placeholder='Имя клиента';i.setAttribute('aria-label','Контрагент');i.readOnly=!!S.test;
 const nt=el('div');nt.style.cssText='display:grid;gap:4px';
 const paint=()=>{ /* кто это в 1С */
  V.who?.();nt.replaceChildren();if(S.test){add(nt,el('p',S.d.fix?.bad||(S.ph?'Проба: запишу в КП № '+S.d.fix?.num+' офиса Б':0)||'Проба: запишу в КП № '+S.d.fix?.num+' офиса Б на «Тест Claude», прежние строки заменятся.'+(isB(S)?'':' Клиент по разговору: '+(S.name||'не назван')),'no'));return}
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
async function find(){
 const p=S,w=p.name.trim();if(p.test||!w||norm(w)===p.asked)return true;
 const r=await api('mk=plan',{who:w},45000);if(p!==S||norm(p.name)!==norm(w))return false;
 if(!r?.ok){say(r?.message||'1С не ответила. Повторите.');return false}
 p.clients=r.clients||[];p.other=r.other||0;p.asked=norm(w);match();return true
}
function discAll(){
 const i=el('input');i.type='text';i.inputMode='decimal';i.placeholder='10';i.style.width='110px';i.setAttribute('aria-label','Скидка, %');
 const go=fn=>()=>{const v=num(i.value);if(!(v>=0&&v<=100)){say('Впишите скидку числом.');return}S.rows.forEach(r=>{if(!r.sv&&fn(r)&&live(r))r.d=altCap(r,v)});touch();panel()};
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
async function write(){
 const p=S;if(!p||busy||p.st!=='ok'||nw())return;say('');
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
 if(Q.length&&!p.sure){ask('Не уточнено: '+Q.map(r=>r.n).join('; '),'Эти строки программа подобрала сама, проверьте их.',[['Проверю',()=>goto(Q[0].sec),1],['Всё верно, создать КП в 1С',()=>{p.sure=1;write()}]]);return}
 const Z=nop();
 if(Z.length&&!p.zero){ask('Без цены: '+Z.map(r=>r.n).join('; '),'В КП эти строки встанут по 0 ₽, итог будет неполный.',[['Впишу цену',()=>goto(Z[0].sec),1],['Создать с нулевой ценой',()=>{p.zero=1;write()}]]);return}
 const miss=W.map(w=>({s:w.sec||'',w:w.what})),note=[p.note.trim(),W.length?'Дописать: '+W.map(w=>w.what+(w.say?' («'+w.say+'»)':'')).join('; '):''].filter(Boolean).join('\n').slice(0,990);
 if(p.rows.some(z=>live(z)&&z.sh&&Object.keys(z.sh).length)&&!SH){busy=1;altLoad();for(let k=0;k<100&&alw;k++)await new Promise(f=>setTimeout(f,300));busy=0;if(p!==S)return}
 altAuto();busy=1;p.sent=1;const v=el('div',null,'ask'),vd=el('div'),t0=Date.now(),vs=el('p','');add(vd,el('b','Записываю в 1С…'),vs);v.append(vd);root.append(v);const tm=setInterval(()=>{vs.textContent=Math.floor((Date.now()-t0)/1000)+' с'},500);
 const r=await api('sp=new',{rid:p.rid,...(SH?{sh:p.rows.map(z=>({k:z.k,a:altSh(z).map(y=>({k:y.r.k,d:y.d,...(y.m==null?{}:{m:y.m})}))})).filter(z=>z.a.length)}:{}),office:window.frOffice||0,zv:isK(p)?BL:p.id,...(isK(p)?{kp:p.id.slice(2)}:{}),note,client:p.test?{k:p.clients[0]?.k}:p.ck?{k:p.ck}:{new:p.name.trim(),make:1},zero:p.zero?1:0,...(p.d.fix?{ver:p.d.fix.ver}:{}),loc:p.loc,dist:p.dist||0,col:p.col,beton:p.beton,pereliv:p.pereliv,miss,
  rows:order(p.rows).filter(z=>z.sv?live(z)||z.p||price(z)||'dk'.includes(z.sv):true).map(z=>({k:z.k,q:z.q||0,p:auto(z)?isK(p)?price(z):0:z.p||z.own||0,d:z.d||0,...(z.an?{an:1}:{}),...(z.kp&&z.p===z.kp?{kp:1}:{}),...(z.x?{x:1}:{}),...(z.man||isK(p)&&auto(z)?{man:1}:{}),...(z.ns||isK(p)?{sec:z.sec}:{})}))},150000);
 clearInterval(tm);busy=0;v.remove();if(p!==S)return;
 if(!r){say('Ответ от 1С не пришёл. Нажмите «Создать КП в 1С» ещё раз, второе КП не появится.');return}
 if(!r.ok){
  if(r.stage==='price')for(const x of r.prices||[])for(const z of p.rows)if(z.k===x.k){z.p=x.p;p.rid=uid()}
  if(r.stage==='disc'){const z=p.rows.find(z=>z.k===r.k);if(z)goto(z.sec)}
  if(r.stage==='changed'){let n=null;if(isB(p)||isK(p)){const w=uid();for(let k=0;k<9&&(!n||n.wait);k++)n=await api('sp=open',{id:BL,w},9000)}else n=await api('zv=one',{id:p.id},75000);if(n?.ok&&p===S){p.d.fix=n.fix||null;p.rid=uid()}}
  if(r.ck&&!p.ck){p.ck=r.ck;p.make=0;if(!p.clients.some(c=>c.k===r.ck))p.clients=[{k:r.ck,n:p.name.trim()},...p.clients];p.asked=norm(p.name);touch();panel()}
  if(r.stage==='an1c'){altNo(p,r);return}
  if(r.stage==='price')panel();say(r.message||'КП не создано.');return}
 drop(p.id);all.delete(p.id);if(isK(p))KPN='';else if(!isB(p)){dead.add(p.id);api('zv=drop',{id:p.id},20000).then(()=>window.frZv?.poll?.())}done(r,p,W)
}
const order=L=>{const o=secs().map(s=>s.c);return [...L].sort((a,b)=>o.indexOf(a.sec)-o.indexOf(b.sec))};
function done(r,p,W){
 place();calls=calls.filter(c=>c.id!==p.id);const w=el('div',null,'ask'),d=el('div'),n=el('b','КП № '+r.num+(r.fixed?' исправлено':' создано')+' в 1С','big'),cp=btn('Скопировать номер',async()=>{try{await navigator.clipboard.writeText(String(r.num));cp.textContent='Скопировано'}catch{cp.textContent='№ '+r.num}});
 add(d,n,el('p',(p.test?'Тест Claude':r.client||p.name)+', '+r.n+' '+pl(r.n,'строка','строки','строк')+', '+n2.format(Number(r.sum)||0)+' ₽'));
 if(p.rows.some(z=>live(z)&&z.sv&&'mpwz'.includes(z.sv)))add(d,Object.assign(el('p','Монтаж посчитан примерно. Откройте КП в 1С и проверьте раздел «Монтаж оборудования».','msg')));
 if(r.sh)add(d,el('p','Клиент увидит '+r.sh+' '+pl(r.sh,'альтернативу','альтернативы','альтернатив')+' в своём КП.'));if(r.shno>0)add(d,el('p','Альтернативы для клиента сохранились не все. Проверьте КП по ссылке перед отправкой.'));
 if(W.length)add(d,el('p','Допишите в этом же КП: '+W.map(x=>x.what+(x.sec?' (раздел «'+(p.d.sec.find(s=>s.c===x.sec)?.n||x.sec)+'»)':'')).join('; ')+'.'));
 if(r.newclient)add(d,el('p','Клиент добавлен в 1С. Телефон и адрес впишите в его карточку.'));if(r.noresp)add(d,el('p','Ответственный не заполнен. Укажите менеджера в 1С.'));if(r.noprice)add(d,el('p','Без цены: '+r.noprice+'. Поставьте цену в 1С.'));
 if(r.head===0)add(d,el('p','Серия, цвет или место чаши записались не полностью. Проверьте их в КП.'));if(!r.checked)add(d,el('p','Проверьте состав и сумму в 1С: прочитать КП обратно не удалось.'));if(r.fixed)add(d,el('p','Если КП открыто в 1С, закройте его и откройте заново.'));
 const b=el('div',null,'tb');add(b,cp,calls.length?btn('Следующий клиент',()=>{w.remove();S=null;load(calls[0].id)},'y'):null,btn('Свернуть',()=>{S=null;close()},calls.length?'':'y'));add(d,b);w.append(d);root.append(w)
}
window.frSpec={open,close,BL,can:()=>!!may,kp:n=>open('kp'+n),state:()=>S,all};
place();
})();
