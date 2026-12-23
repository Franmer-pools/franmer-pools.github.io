/* FRANMER 23.12, пакеты 115 и 117: готовые наборы оборудования в «Создать КП» по звонку.
   Артём 23.12: «он что, в это маленькое поле впишет весь список из 20 наименований?», «бюджетная, среднее, дорогое… чтобы он выбрал, и чтобы она посчитала»,
   «цитаты из разговора… добавлять в виде тегов… он выберет вот эту фразу».
   Наборы и цены даёт сервер (/rectr?zv=nabor), только чтение. Позиции ложатся обычными строками cur.rows с пометкой nb, поэтому «Итого», проверки и запись прежние. */
(function(){
'use strict';
if(window.frNabor)return;
const SIZE=[[1,'4 × 2,5 м','до 12 м³'],[2,'5 × 3 м','12–20 м³'],[3,'6 × 3 м','20–30 м³'],[4,'8 × 3,5 м','30–50 м³'],[5,'12 × 4 м','от 50 м³']];
const LV={1:['Дешёвое','Китай: насос, фильтр, скиммер и свет Solmar'],2:['Среднее','Насос немецкий, фильтр испанский, скиммер и свет китайские'],3:['Дорогое','Насос, скиммер и свет немецкие, фильтр испанский']};
const GR=[['Рециркуляция','Насос и фильтр'],['ПодогревВоды','Подогрев воды'],['Обеззараживание','Чистота воды'],['Электрооборудование','Свет и электрика'],['УборкаЧаши','Уборка'],['Аксессуары','Аксессуары'],['Комплектующие','Трубы'],['Противоток','Противоток']];
const zone=v=>v<12?1:v<20?2:v<30?3:v<50?4:5,num=s=>+String(s).replace(',','.');
const css=`
.zv .nb{--c:#f2f6fb;--d:#fff;display:grid;grid-template-columns:minmax(0,1fr);gap:10px}.zv .zR.q .nb{--c:#fff;--d:#f3f6fa}.zv .nb p{overflow-wrap:anywhere}
.zv .nbC{font-size:14px;line-height:19px;font-weight:600;color:#41536b;margin:6px 0 -2px 2px}.zv .nbC.w{color:#8a5200}
.zv .nbQ{display:block;width:100%;text-align:left;border-radius:14px;padding:11px 14px;min-height:44px;font-size:15px;line-height:20px;font-weight:500;color:#33445c;box-shadow:0 1px 6px #123b700d;overflow-wrap:anywhere}
.frDesk #frQuote .zv .nbQ,.frDesk #frQuote .zv .nbQ:hover{background:var(--c)}.zv .nbQ small{font-size:13px;color:#6a788c}
.frDesk #frQuote .zv .nbQ[aria-pressed=true],.frDesk #frQuote .zv .nbQ[aria-pressed=true]:hover{background:#bfe8d1;color:#0f5230;font-weight:700}.zv .nbQ[aria-pressed=true] small{color:#2f6b4c}
.zv .nbY{display:block;margin-top:5px;font-size:14.5px;line-height:19px;font-weight:600;color:#14603a}
.zv .nbX{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;align-items:center;background:#fff5e2;border-radius:14px;padding:12px 14px;box-shadow:0 1px 6px #123b700d}.zv .nbX p{font-size:15px;line-height:20px;font-weight:700;color:#6b4200}.zv .nbX small{grid-column:1;color:#8a5200}.zv .nbX .zB{grid-column:2;grid-row:1/span 2}.frDesk #frQuote .zv .nbX .zB,.frDesk #frQuote .zv .nbX .zB:hover{background:#ffe1ab;color:#6b4200}
.zv .nbX>div{min-width:0;overflow-wrap:anywhere}.zv .nbX>div small{margin-top:3px}.zv .nbX>div+.zB{grid-row:auto}.zv .nbX.g{background:#e3f6ec}.zv .nbX.g p{color:#14603a}.zv .nbX.g small{color:#2f6b4c}.frDesk #frQuote .zv .nbX.g .zB,.frDesk #frQuote .zv .nbX.g .zB:hover{background:#fff;color:#14603a}
.zv .nbV{display:grid;gap:7px}.zv .nbV p{font-size:13.5px;color:#56667f}.frDesk #frQuote .zv .nbV .nbQ,.frDesk #frQuote .zv .nbV .nbQ:hover{background:var(--c)}
.zv .nbA{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:2px 0 -4px 2px}.zv .nbA p{font-size:14.5px;line-height:19px;font-weight:600;color:#14603a}.zv .nbA .nbB{margin:0;flex:none}
.zv .nbZ{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}.zv .nbZ button{grid-column:span 2;border-radius:14px;min-height:54px;padding:6px 4px;font-size:15px;line-height:19px;font-weight:700;color:#23436d;box-shadow:0 1px 6px #123b700d}.zv .nbZ button:nth-child(n+4){grid-column:span 3}.zv .nbZ small{font-size:12.5px;line-height:16px}
.frDesk #frQuote .zv .nbZ button,.frDesk #frQuote .zv .nbZ button:hover{background:var(--c)}
.frDesk #frQuote .zv .nbZ button[aria-pressed=true],.frDesk #frQuote .zv .nbZ button[aria-pressed=true]:hover{background:#bfe8d1;color:#0f5230}.zv .nbZ button[aria-pressed=true] small{color:#2f6b4c}
.zv .nbL{display:grid;grid-template-columns:26px minmax(0,1fr);gap:2px 11px;align-items:center;width:100%;text-align:left;border-radius:16px;padding:13px 14px;box-shadow:0 1px 8px #123b7012}
.zv .nbL b{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 10px;font-size:18px;line-height:24px;font-weight:700}.zv .nbL b span{white-space:nowrap}.zv .nbL small{grid-column:2;font-size:13.5px;line-height:18px}
.zv .nbL i{width:26px;height:26px;border-radius:50%;background:#dfe7f0;display:grid;place-items:center;color:transparent;box-shadow:inset 0 1px 3px #123b7014}.zv .nbL i svg{width:16px;height:16px}
.frDesk #frQuote .zv .nbL,.frDesk #frQuote .zv .nbL:hover{background:var(--c)}.frDesk #frQuote .zv .nbL[aria-pressed=true],.frDesk #frQuote .zv .nbL[aria-pressed=true]:hover{background:#bfe8d1;color:#0f5230}
.zv .nbL[aria-pressed=true] i{background:#22a861;color:#fff}.zv .nbL[aria-pressed=true] small{color:#2f6b4c}.zv .nbR{grid-column:1/-1;display:grid;gap:3px;margin-top:8px;border-radius:12px;padding:9px 12px;background:#e3f6ec;font-size:14.5px;line-height:19px;font-weight:500;color:#14603a;overflow-wrap:anywhere}.zv .nbL .nbR b,.zv .nbR b{display:block;font-size:14.5px;line-height:19px;font-weight:800}.zv .nbL[aria-pressed=true] .nbR{background:#ffffff8c}.zv .nbH{padding:12px 14px 0;font-size:17px;font-weight:700}.zv .nbG>.nbR{margin:8px 10px 10px}.zv .nbN{font-size:14.5px;line-height:19px;color:#56667f;margin:0 0 0 2px}
.zv .nbG{background:var(--c);border-radius:14px;box-shadow:0 1px 6px #123b700d;overflow:hidden}
.zv .nbG>button{display:grid;grid-template-columns:minmax(0,1fr) auto 18px;gap:0 10px;align-items:center;width:100%;text-align:left;padding:11px 14px;min-height:54px;border-radius:14px}
.zv .nbG>button b{font-size:15.5px;line-height:20px;font-weight:700}.zv .nbG>button span{font-size:15px;font-weight:600;white-space:nowrap}.zv .nbG>button svg{width:18px;height:18px;color:#7b8aa0;transition:transform .15s}.zv .nbG button[aria-expanded=true]>svg{transform:rotate(180deg)}
.frDesk #frQuote .zv :is(.nbG>button,.nbI>button),.frDesk #frQuote .zv :is(.nbG>button,.nbI>button):hover{background:none;box-shadow:none}
.zv .nbI{margin:0 8px;border-radius:12px}.zv .nbI.o{background:var(--d)}.zv .nbI:last-of-type{margin-bottom:8px}
.zv .nbI>button{display:block;width:100%;text-align:left;padding:8px;min-height:44px;font-size:14.5px;line-height:19px;font-weight:500;overflow-wrap:anywhere}.zv .nbI>button small{font-size:13.5px}
.zv .nbE{display:grid;gap:9px;padding:2px 8px 10px}.zv .nbE input{background:var(--c)}.zv .nbE label{display:grid;gap:4px;font-size:13.5px;color:#56667f}
.frDesk #frQuote .zv .nbE .zB,.frDesk #frQuote .zv .nbE .zB:hover{background:#e3eaf3;color:#23436d}
.zv .nbB{justify-self:start;margin:0 8px 8px;min-height:44px;padding:0 8px;font-size:14.5px;font-weight:600;color:#3a5a86}.frDesk #frQuote .zv .nbB,.frDesk #frQuote .zv .nbB:hover{background:none;box-shadow:none}`;
const OKI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
if(!document.getElementById('nbS')){const s=document.createElement('style');s.id='nbS';s.textContent=css;document.head.append(s)}
const low=t=>String(t||'').toLowerCase().replace(/ё/g,'е');
/* ---------- что взять из разговора ---------- */
let bowls=null; /* модель чаши -> объём, приходит с первым ответом сервера */
const WN={2:'дв[аеу]',3:'тр[иеё]',4:'четыр',5:'пят',6:'шест',7:'сем',8:'вос[её]?м|восьм',9:'девят',10:'десят',12:'двенадц',15:'пятнадц'};
const told=(t,n)=>new RegExp('(?:^|[^0-9,.])'+String(n).replace('.','[.,]')+'(?![0-9])'+(WN[n]?'|(?:^|[^а-я])(?:'+WN[n]+')':'')).test(low(t)); /* число и правда прозвучало, цифрой или словом */
function guess(cur){ /* размер бассейна: только если назван сам бассейн. Размер павильона или террасы сюда не идёт */
 for(const r of cur.rows){
  if(r.nb)continue;const n=r.alt?.length&&r.ok?r.alt[r.i].n:'',w=low(r.what);
  if(!/бассейн|чаш|купел/.test(w+' '+low(n).slice(0,12))||/^(?:павильон|навес|террас|покрыт|тент|экран|борт)/.test(w))continue;
  if(bowls){const t=low(n||r.what),h=Object.keys(bowls).filter(b=>new RegExp('(?:^|[^а-яa-z])'+low(b).replace(/[+]/g,'\\+')+'(?![а-яa-z+])').test(t)).sort((a,b)=>b.length-a.length)[0];if(h)return {z:zone(bowls[h]),sure:1,say:h+', '+String(bowls[h]).replace('.',',')+' м³'}}
  const m=/(\d+(?:[.,]\d+)?)\s*(?:м|метр[а-я]*)?\s*(?:[xх×*]|на)\s*(\d+(?:[.,]\d+)?)/.exec(low(r.what)+' '+low(r.say));
  if(m){const a=num(m[1]),b=num(m[2]);if(a>=2&&a<=30&&b>=1.5&&b<=12)return {z:zone(a*b*1.3),sure:told(r.say,a)&&told(r.say,b),say:m[1]+' × '+m[2]+' м, примерно '+Math.round(a*b*1.3)+' м³'}}
 }
 return null
}
function phrases(r,cur){ /* только дословные слова. С сервером №116 приходит список фраз, без него берём цитаты строк */
 const P=Array.isArray(cur.phr)&&cur.phr.length?cur.phr.map(p=>({t:p.t,who:p.who||'',yes:p.yes||'',eq:(p.tema||[]).includes('оборудование'),main:p.main&&(p.tema||[]).includes('оборудование')})):cur.rows.filter(z=>z.say&&!z.nb).map(z=>({t:z.say,who:'',yes:'',eq:z===r||z.cov===r||part(z),main:0}));
 const seen=new Set(),L=P.filter(p=>p.t&&!seen.has(low(p.t))&&seen.add(low(p.t))),E=L.filter(p=>p.eq);
 const m=E.filter(p=>p.main);return {eq:E,rest:L.filter(p=>!p.eq),main:m.length===1?m[0].t:E.length===1?E[0].t:''}
}
/* строки разговора без товара, которые уже лежат в любом наборе: подогрев, подсветка, автоматика. Вторым разом их не спрашиваем */
const IN=/^(?:подогрев|нагрев|обогрев|теплообмен|подсветк|освещен|свет|прожектор|автоматик|автоматическ\S* (?:дозац|химвод|станц)|дозац|дозир|станци\S* (?:дозир|дозац)|химвод|водоподготов|обеззараж|фильтр|рециркуляц|скиммер|форсунк|обвязк|теплов\S* узел)/,CO=/^противоток/;
const part=z=>!z.nb&&!z.set&&!z.alt.length&&(IN.test(low(z.what))||CO.test(low(z.what)));
/* названо в разговоре, но в наборах нет и отдельной строкой не пришло: предлагаем найти в 1С */
const MISS=[[/гидромассаж/,'Гидромассаж'],[/аэромассаж|гейзер/,'Аэромассаж'],[/водопад/,'Водопад'],[/теплов\S+ насос/,'Тепловой насос'],[/робот|пылесос-робот/,'Робот-пылесос']];
/* №117: просят без этого, а в наборе оно есть. Канистры идут к дозаторам, таблетки и порошок для ручной химии остаются */
const BEZ={'автоматика':['автоматики',z=>/^авт\S*\s+установка|^установка для водоподготовки|^ячейка отбора|хранения электродов|канистр|жидк[а-я]+,? 2\d кг/.test(low(z.alt[z.i].n))],'подогрев':['подогрева',z=>z.sec==='ПодогревВоды'],'подсветка':['подсветки',z=>z.sec==='Электрооборудование'&&/^прожектор|^фонарь|^светильник|^распределительная коробка|^трансформатор|лампа/.test(low(z.alt[z.i].n))]};
function ensure(cur){ /* слова «оборудование» в разговоре не было, но подогрев или подсветку назвали: карточка с наборами всё равно нужна */
 if(cur.nbOff||cur.rows.some(r=>r.solo||is(r)))return;
 const i=cur.rows.findIndex(part);if(i<0&&!cur.phr?.some(p=>(p.tema||[]).includes('оборудование')))return;
 cur.rows.splice(i<0?cur.rows.length:i,0,{what:'Оборудование',say:'',ask:'',q:1,noq:1,sure:0,alt:[],i:0,own:0,open:0,ok:0})
}
const is=r=>!r.solo&&!r.nb&&!r.alt.length&&/^(?:все\s+|полн\S+\s+|комплект\S*\s+)?оборудовани/.test(low(r.what));
/* ---------- вид ---------- */
function row(r,x){
 const {el,rub,nf,plural,short,CH,cur}=x,S=r.nab=r.nab||{z:0,lv:0,on:null,all:0,ex:0,have:{},data:{},gr:{},auto:null};
 if(!r.seen){r.seen=1;r.open=1} /* три варианта видны сразу, искать их не надо */
 const w=el('div',null,'zR'),b=el('button'),p=el('p'),e=el('div',null,'zE');b.append(p);b.insertAdjacentHTML('beforeend',CH);
 const rec=()=>[1,2,3].filter(l=>cur.lev?.[l]);
 const mine=()=>cur.rows.filter(z=>z.nb===r),sum=L=>L.reduce((s,z)=>s+Math.round(x.price(z)*(z.q>0?z.q:0)*100),0)/100;
 const head=()=>{const L=mine();r.set=S.lv&&L.length?1:0;w.classList.toggle('q',!r.set);p.replaceChildren(document.createTextNode(r.set?'Оборудование: '+LV[S.lv][0].toLowerCase():'Оборудование'),el('small',r.set?L.length+' '+plural(L.length,'позиция','позиции','позиций')+', '+rub(sum(L)):rec().length?'Рекомендую '+rec().map(l=>LV[l][0].toLowerCase()).join(' или ')+'. Выбираете вы':'Выберите: дешёвое, среднее или дорогое'));b.setAttribute('aria-expanded',String(!!r.open));e.hidden=!r.open;x.paintSum()};
 const again=()=>{head();body()};
 const cover=()=>{let ch=0;for(const z of cur.rows){if(z===r||z.nb)continue;const c=S.lv&&!z.alt.length&&(IN.test(low(z.what))||exOn()&&CO.test(low(z.what)))?r:null;if((z.cov||null)!==c&&(!z.cov||z.cov===r)){z.cov=c;ch=1}}return ch}; /* вошло в набор: отдельной пустой строкой не висит */
 const redo=()=>{x.touch();if(cover())x.draw();else again()};
 const put=L=>{cur.rows=cur.rows.filter(z=>z.nb!==r);if(L){const i=cur.rows.indexOf(r);cur.rows.splice(i+1,0,...L)}};
 async function load(){
  if(!S.z||S.data[S.z]||S.wait)return;const z=S.z;S.wait=1;S.err='';body();
  const a=await x.api('zv=nabor',{z},45000);S.wait=0;
  if(a?.ok&&a.lv){S.data[z]=a;bowls=a.bowls||bowls}else S.err=a?.message||'1С не ответила. Повторите.';
  if(S.z!==z)return load();r.again?.()
 }
 const size=z=>{if(S.z===z)return;S.z=z;S.err='';if(S.lv)pick(S.lv,1);redo();load()};
 const make=t=>({what:t.alt[0].n,say:'',ask:'',q:t.q,noq:0,sure:1,mark:'',alt:t.alt.map(a=>({...a})),i:0,own:t.own||0,med:t.own?1:0,open:0,ok:1,sec:t.sec,nb:r,off:0});
 const exk=()=>'ex-'+S.lv,exd=()=>S.data[S.z]?.ex?.['противоток']?.[S.lv];
 const list=k=>{const L=S.have[k]||[];if(!S.ex||k!==S.z+'-'+S.lv||!exd())return L;if(!S.have[exk()])S.have[exk()]=exd().rows.map(make);return [...L,...S.have[exk()]]};
 const got=(k,t)=>S.have[k]?sum(S.have[k].filter(z=>!z.off)):t?.sum||0,sumLv=lv=>{const d=S.data[S.z];return got(S.z+'-'+lv,d.lv[lv])+(S.ex?got('ex-'+lv,d.ex?.['противоток']?.[lv]):0)},exOn=()=>S.ex&&list(S.z+'-'+S.lv).some(z=>z.sec==='Противоток'&&!z.off);
 function pick(lv,keep){
  S.lv=lv;if(!lv){put(null);return}const d=S.data[S.z];if(!d){put(null);S.lv=keep?lv:0;return}
  const k=S.z+'-'+lv;if(!S.have[k])S.have[k]=d.lv[lv].rows.map(make);
  put(list(k).filter(z=>!z.off))
 }
 const sync=()=>{put(list(S.z+'-'+S.lv).filter(z=>!z.off));redo()};
 function body(){
  if(!r.open)return;e.replaceChildren();const n=el('div',null,'nb');e.append(n);
  sets(n);
  const bar=el('div',null,'zL'),own=el('button','Найти товар самому','zB'),off=el('button','Убрать','zB');bar.style.flexWrap='wrap';
  own.onclick=()=>{put(null);S.lv=0;cover();r.set=0;r.solo=1;x.touch();x.draw()};off.onclick=()=>{put(null);S.lv=0;cover();cur.nbOff=1;cur.rows=cur.rows.filter(z=>z!==r);x.touch();x.draw()};bar.append(own,off);n.append(bar)
 }
 function said(n){ /* каталог фраз: только дословно, можно отметить несколько */
  const P=phrases(r,cur);if(!S.on)S.on=new Set(P.main?[P.main]:[]);if(!P.eq.length&&!P.rest.length)return '';
  const chip=f=>{const c=el('button','«'+f.t+'»','nbQ');if(f.who)c.append(el('small','Сказал '+f.who));if(f.yes)c.append(el('span','Клиент ответил: «'+f.yes+'»','nbY'));c.setAttribute('aria-pressed',String(S.on.has(f.t)));c.onclick=()=>{S.on.has(f.t)?S.on.delete(f.t):S.on.add(f.t);body()};return c};
  const restOn=S.all||!P.eq.length||P.rest.some(f=>S.on.has(f.t));
  n.append(el('p','Фразы из разговора. Отметьте важные','nbC'));for(const f of [...P.eq,...(restOn?P.rest:[])])n.append(chip(f));
  if(!restOn&&P.rest.length){const m=el('button','Другие фразы: '+P.rest.length,'zTx');m.style.justifySelf='start';m.onclick=()=>{S.all=1;body()};n.append(m)}
  return low([...P.eq,...P.rest].filter(f=>S.on.has(f.t)).map(f=>f.t+' '+f.yes).join(' '))
 }
 function why(lv){ /* подпись под рекомендованным вариантом */
  const v=cur.lev?.[lv];if(!v)return null;const w=el('span',null,'nbR');w.append(el('b','Рекомендую'));
  w.append(document.createTextNode((v.who==='клиент'?'Клиент сказал: ':v.who==='менеджер'?'Менеджер сказал: ':'В разговоре: ')+'«'+v.t+'»'));
  if(v.yes)w.append(el('span','Клиент ответил: «'+v.yes+'»'));if(v.why==='противоток')w.append(el('span','С противотоком в КП этого года чаще ставили среднее'));return w
 }
 function sets(n){
  if(!S.z&&!S.no){const g=guess(cur);if(g){S.z=g.z;S.auto=g;queueMicrotask(load)}}
  if(S.auto){ /* размер назвали в разговоре: спрашивать нечего, но поправить можно */
   const l=el('div',null,'nbA'),c=el('button','Изменить','nbB');l.append(el('p','Бассейн '+S.auto.say+(S.auto.sure?'. Из разговора':'. Проверьте размер')),c);c.onclick=()=>{S.auto=null;body()};n.append(l)
  }else{
   n.append(el('p',S.z?'Размер бассейна':'Какой бассейн? Выберите похожий размер',S.z?'nbC':'nbC w'));
   const g=el('div',null,'nbZ');g.setAttribute('role','group');g.setAttribute('aria-label','Размер бассейна');
   for(const [z,t,v] of SIZE){const c=el('button',t);c.append(el('small',v));c.setAttribute('aria-pressed',String(S.z===z));c.onclick=()=>size(z);g.append(c)}n.append(g)
  }
  if(!S.z){for(const lv of rec()){const c=el('div',null,'nbG');c.append(el('p',LV[lv][0],'nbH'),why(lv));n.append(c)}said(n);return}
  if(S.err){const m=el('p',S.err,'zM bad'),c=el('button','Повторить','zB');c.style.justifySelf='start';c.onclick=()=>{S.err='';load()};n.append(m,c);said(n);return}
  const d=S.data[S.z];if(!d){const l=el('div',null,'zRun');l.append(el('i'));n.append(el('p','Считаю наборы по ценам 1С','nbC'),l);if(!S.wait)queueMicrotask(load);said(n);return}
  if(S.lv&&!S.have[S.z+'-'+S.lv]){pick(S.lv);queueMicrotask(head)}
  n.append(el('p',S.lv?'Набор':'Выберите набор','nbC'));if(cur.lev&&!rec().length)n.append(el('p','Из разговора не видно, какое оборудование нужно. Решаете вы','nbN'));
  for(const lv of [1,2,3]){
   const c=el('button',null,'nbL'),i=el('i'),t=el('b',LV[lv][0]),v=sumLv(lv);i.innerHTML=OKI;t.append(el('span',rub(v)));
   c.append(i,t);const s=el('small',LV[lv][1]);if(S.ex)s.append('. С противотоком');c.append(s);const y=why(lv);if(y)c.append(y);c.setAttribute('aria-pressed',String(S.lv===lv));c.onclick=()=>{pick(S.lv===lv?0:lv);redo()};n.append(c)
  }
  const T=said(n);if(!S.lv)return;
  const cv=cur.rows.filter(z=>z.cov===r).map(z=>low(z.what));if(cv.length)n.append(el('p','Уже внутри набора: '+cv.join(', '),'nbC'));
  const dbl=cur.rows.filter(z=>!z.nb&&z!==r&&z.alt.length&&(IN.test(low(z.what))||/^насос(?! .*противоток)/.test(low(z.what))));if(dbl.length)n.append(el('p','Есть и отдельной строкой: '+dbl.map(z=>low(z.what)).join(', ')+'. Лишнее уберите, чтобы не посчитать дважды','nbC w'));
  if(exd()&&!S.ex&&(/противоток/.test(T)||cur.rows.some(z=>!z.nb&&!z.alt.length&&CO.test(low(z.what))))&&d.ex['противоток']){const m=el('div',null,'nbX'),c=el('button','Добавить','zB');m.append(el('p','Просят противоток, в наборе его нет'),el('small','Самый частый в КП этого года, вариант «'+LV[S.lv][0].toLowerCase()+'»: '+rub(exd().sum)),c);c.onclick=()=>{S.ex=1;S.gr['Противоток']=1;sync()};n.append(m)}
  for(const [re,name] of MISS)if(re.test(T)&&!cur.rows.some(z=>!z.nb&&re.test(low(z.what)))){const m=el('div',null,'nbX'),c=el('button','Найти в 1С','zB');m.append(el('p',name+': в наборе этого нет'),c);c.onclick=async()=>{c.disabled=true;c.textContent='Ищу в 1С…';const a=await x.api('zv=seek',{q:name},75000),g=a?.ok&&(a.rows||[]).find(z=>z.alt?.length);if(!g){c.replaceWith(el('small',a?.ok?'В 1С не нашла. Добавьте сами кнопкой «Добавить товар»':a?.message||'1С не ответила. Повторите.'));return}cur.rows.push({what:name,say:'',ask:'',q:1,noq:0,sure:0,alt:g.alt,i:0,own:0,open:1,ok:0});x.touch();x.draw()};n.append(m)}
  const A=list(S.z+'-'+S.lv);
  for(const f of cur.bez||[]){
   const [name,hit]=BEZ[f.w]||[],L=hit?A.filter(hit):[];if(!L.length)continue;
   const on=L.filter(z=>!z.off),m=el('div',null,'nbX'+(on.length?'':' g')),c=el('button',on.length?'Убрать':'Вернуть','zB'),d=el('div');
   d.append(el('p',on.length?'Говорили без '+name+', а в наборе есть':'Без '+name+': убрано'),el('small',(f.who?'Сказал '+f.who:'В разговоре')+': «'+f.t+'»'),el('small',on.length?on.length+' '+plural(on.length,'позиция','позиции','позиций')+', '+rub(sum(on)):L.length+' '+plural(L.length,'позиция','позиции','позиций')));
   m.append(d,c);c.onclick=()=>{L.forEach(z=>{z.off=on.length?1:0;z.open=0});sync()};n.append(m)
  }
  const no=[...(d.lv[S.lv].gone||[]),...(S.ex?exd()?.gone||[]:[])];if(no.length)n.append(el('p','Не вошло в набор, среди товаров для КП в 1С этого нет: '+no.map(t=>t.replace(/\s*#\s*$/,'')).join('; '),'nbC w'));
  n.append(el('p','Что внутри. Нажмите, чтобы изменить','nbC'));
  for(const [sec,name] of GR){const L=A.filter(z=>z.sec===sec);if(L.length)n.append(group(sec,name,L))}
 }
 function group(sec,name,L){
  const g=el('div',null,'nbG'),h=el('button'),on=L.filter(z=>!z.off),t=el('b',name);t.append(el('small',on.length?on.length+' '+plural(on.length,'позиция','позиции','позиций'):'убрано'));h.append(t,el('span',on.length?rub(sum(on)):'0 ₽'));h.insertAdjacentHTML('beforeend',CH);
  h.setAttribute('aria-expanded',String(!!S.gr[sec]));h.onclick=()=>{S.gr[sec]=!S.gr[sec];body()};g.append(h);if(!S.gr[sec])return g;
  on.forEach(z=>g.append(item(z)));
  const off=L.length-on.length,ctr=sec==='Противоток',all=el('button',off?'Вернуть убранное: '+off:ctr?'Убрать противоток':'Убрать всё: '+name.toLowerCase(),'nbB');all.onclick=()=>{if(ctr&&!off){S.ex=0;for(const k in S.have)if(k.startsWith('ex-'))delete S.have[k]}else L.forEach(z=>z.off=off?0:1);sync()};g.append(all);return g
 }
 function item(z){
  const w=el('div',null,'nbI'+(z.open?' o':'')),b=el('button'),v=()=>x.price(z),say=()=>nf.format(z.q||0)+' '+(/^труба|^шланг/i.test(z.alt[z.i].n)?'м':'шт')+(v()?z.q===1?', '+rub(v()):' × '+rub(v())+' = '+rub(v()*(z.q||0)):', цены в 1С нет')+(z.own&&z.med?', цена по похожим КП':'');
  const s=el('small',say());b.append(document.createTextNode(short(z.alt[z.i].n)),s);b.setAttribute('aria-expanded',String(!!z.open));b.onclick=()=>{z.open=z.open?0:1;body()};w.append(b);if(!z.open)return w;
  const e=el('div',null,'nbE');
  if(z.alt.length>1){ /* не список телефона: там длинное название обрезано и цен не видно */
   const g=el('div',null,'nbV');g.setAttribute('role','group');g.setAttribute('aria-label','Заменить: '+z.what);g.append(el('p','Заменить на'));
   z.alt.forEach((a,i)=>{if(i===z.i)return;const c=el('button',short(a.n),'nbQ');c.append(el('small',a.p?rub(a.p):'цены в 1С нет'));c.onclick=()=>{z.i=i;z.own=0;sync()};g.append(c)});e.append(g)
  }
  const l=el('div',null,'zL'),q=el('input',null,'n'),off=el('button','Убрать','zB');q.type='text';q.inputMode='decimal';q.value=String(z.q).replace('.',',');q.setAttribute('aria-label','Количество: '+z.what);
  q.oninput=()=>{const t=q.value.trim().replace(',','.');z.q=/^\d+(\.\d+)?$/.test(t)?+t:0;x.touch();s.textContent=say();head()};q.onchange=()=>body();l.append(q);
  if(!z.alt[z.i].p){const c=el('input');c.type='text';c.inputMode='decimal';c.placeholder='Цена, ₽';c.setAttribute('aria-label','Цена, ₽: '+z.what);if(z.own)c.value=String(z.own).replace('.',',');c.oninput=()=>{const t=c.value.replace(/\s/g,'').replace(',','.');z.own=/^\d+(\.\d+)?$/.test(t)?+t:0;z.med=0;x.touch();s.textContent=say();head()};c.onchange=()=>body();l.append(c)}
  off.onclick=()=>{z.off=1;z.open=0;sync()};l.append(off);e.append(l);w.append(e);return w
 }
 b.onclick=()=>{r.open=r.open?0:1;again()};r.again=again;w.append(b,e);again();return w
}
window.frNabor={is,ensure,row,guess,phrases};
})();
