/* FRANMER 25.12: закрытая папка «Ликвид» (Артём 25.12: «закрытую часть… в Ксенином кабинете и в моём… внутри были группы товаров,
   чтобы я мог нажать и посмотреть, какие наименования, в каком количестве и на какую сумму, и назначить на них скидку»; «На каждую группу своя»).
   Видят владелец и генеральный директор (решает сервер, /stock?lk=1). Пока сервер не обновлён или кабинет чужой, плашки нет.
   Рейтинг, граница и скидки живут на сервере, цену на сайте меняет workflow likvid.yml. */
(function(){
'use strict';
if(window.__frLk)return;window.__frLk=1;
const M=window.__PM;if(!M||!window.__FRF)return;
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,'\u00a0'),rub=n=>num(n)+'\u00a0₽';
const pl=(n,a,b,c)=>{const d=n%10,h=n%100;return n+'\u00a0'+(d===1&&h!==11?a:d>1&&d<5&&(h<12||h>14)?b:c)};
const mln=n=>n>=1e6?(n/1e6).toFixed(1).replace('.',',').replace(',0','')+'\u00a0млн\u00a0₽':n>=1e4?num(n/1e3)+'\u00a0тыс.\u00a0₽':rub(n);
const sum=L=>L.reduce((s,x)=>s+x.q*x.p,0),qty=L=>L.reduce((s,x)=>s+x.q,0);
const me=()=>{const u=M.PU;return u&&u.s&&u.c&&((u.o&&!u.vw)||u.g==='d')?u:null};
const CH='<svg class="lkc" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m1.5 1.5 6 6-6 6"/></svg>';
let D=null,open='',pick=null,busy=false,note='',bad='',box=null,asked='',back=null;

const css=document.createElement('style');css.textContent=`
#lkCard{display:none}
body.pm-cab:not(.pm-lock).pm-home:not(.pm-cc) #lkCard{display:block;padding-block:10px}
#lkCard button,#lkBox button{font-family:"Exo 2",Arial,sans-serif;border:0;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent}
#lkCard button{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;padding:11px 16px;border-radius:16px;background:#fff;box-shadow:0 0 8px rgba(15,31,46,.05);color:#17283c}
#lkCard span{flex:1;min-width:0;font-size:17px;font-weight:600;line-height:1.3}
#lkCard small{display:block;margin-top:2px;font-size:13px;font-weight:400;color:#5b6b7c}
.lkc{flex:none;color:#9fb0c0;transition:transform .2s}
#lkBox{position:fixed;inset:0;z-index:99990;overflow-y:auto;overscroll-behavior:contain;background:linear-gradient(180deg,#f5fafe,#e6f2fc) fixed;color:#17283c;font:400 15px/1.4 "Exo 2",Arial,sans-serif}
#lkBox *{box-sizing:border-box}
#lkBox .in{max-width:640px;margin:0 auto;padding:0 14px 48px}
#lkBox header{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:6px;margin:0 -14px;padding:calc(8px + env(safe-area-inset-top)) 14px 8px;background:#f5fafeee}
#lkBox .bk{display:flex;align-items:center;justify-content:center;width:40px;height:40px;margin-left:-10px;background:none;color:#1d4a80}
#lkBox h2{margin:0;font-size:20px;font-weight:700;color:#173e73}
#lkBox .t{margin:6px 2px 14px;color:#4d6074;font-size:14px}
#lkBox .t b{display:block;margin-bottom:3px;color:#17283c;font-size:17px;font-weight:600}
#lkBox .g{margin:0 0 10px;border-radius:16px;background:#fff;box-shadow:0 0 8px rgba(15,31,46,.05);overflow:hidden}
#lkBox .gh{display:flex;align-items:center;gap:11px;width:100%;min-height:62px;padding:10px 14px;background:none;color:inherit}
#lkBox .gh .n{flex:1;min-width:0;font-size:16px;font-weight:600;line-height:1.25}
#lkBox .gh small{display:block;margin-top:3px;font-size:13px;font-weight:400;color:#5b6b7c}
#lkBox .pc{flex:none;font-size:16px;font-weight:700;color:#173e73}
#lkBox .g.on .lkc{transform:rotate(90deg)}
#lkBox .ph{flex:none;width:42px;height:42px;object-fit:contain;border-radius:8px;background:#fff;box-shadow:none}
#lkBox .sk{margin:0 14px 8px;padding:12px;border-radius:12px;background:#f1f7fc}
#lkBox .sk p{margin:0 0 8px;font-size:14px;color:#3c5064}
#lkBox .pp{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
#lkBox .pp button{min-height:44px;padding:5px 2px;border-radius:10px;background:#fff;box-shadow:0 0 5px rgba(15,31,46,.05);color:#17283c;font-size:16px;font-weight:600;line-height:1.1;text-align:center}
#lkBox .pp small{display:block;margin-top:2px;font-size:11px;font-weight:400;color:#5b6b7c}
#lkBox .pp button[aria-pressed=true]{background:#1f5fa8;color:#fff}#lkBox .pp button[aria-pressed=true] small{color:#dbe9f8}
#lkBox .go{display:block;width:100%;min-height:44px;margin-top:9px;padding:9px 14px;border-radius:10px;background:#e77c3a;color:#fff;font-size:15px;font-weight:600;text-align:center!important}
#lkBox button:disabled{opacity:.55;cursor:default}
#lkBox .ms{margin:9px 0 0!important;color:#25663a!important}#lkBox .ms.no{color:#b42318!important}
#lkBox ul{list-style:none;margin:0;padding:0 14px 6px}
#lkBox li{display:flex;align-items:center;gap:11px;padding:10px 0}#lkBox li+li{border-top:1px solid #edf2f6}
#lkBox li .n{flex:1;min-width:0;font-size:14px;line-height:1.3}
#lkBox li small{display:block;margin-top:3px;font-size:13px;color:#5b6b7c}
#lkBox li small i{font-style:normal;color:#25663a}
#lkBox li>b{flex:none;font-size:15px;font-weight:600;white-space:nowrap}
#lkBox button:focus-visible,#lkCard button:focus-visible{outline:2px solid #1f5fa8;outline-offset:-2px}
`;document.head.append(css);

const srv=b=>{const ac=new AbortController(),t=setTimeout(()=>ac.abort(),30000);
  return window.__FRF('/stock?lk=1',{method:b?'POST':'GET',cache:'no-store',signal:ac.signal,headers:Object.assign({'X-Code':(me()||{}).c||''},b?{'Content-Type':'application/json'}:{}),body:b?JSON.stringify(b):undefined})
    .then(r=>r.json()).catch(()=>({ok:false,message:'Нет связи с сервером. Проверь интернет и попробуй ещё раз.'})).finally(()=>clearTimeout(t))};
const all=()=>D.groups.flatMap(g=>g.items);

function card(){
  const u=me(),c=document.getElementById('lkCard');
  if(!u){if(c)c.remove();asked='';D=null;return}
  if(asked===u.c)return;asked=u.c;if(c)c.remove();
  srv().then(r=>{if(!r||!r.ok||!Array.isArray(r.groups)||!me()||me().c!==u.c)return;D=r;put()});
}
function put(){
  const at=document.getElementById('cats');if(!at||!D.ready)return;
  let c=document.getElementById('lkCard');if(!c){c=document.createElement('div');c.id='lkCard';c.className='wrap';at.before(c)}
  c.innerHTML='<button type="button"><span>Ликвид<small>'+pl(all().length,'ходовой товар','ходовых товара','ходовых товаров')+' на '+mln(sum(all()))+', скидка по группам</small></span>'+CH+'</button>';
  c.firstChild.onclick=show;
}
function show(){
  if(box)return;open='';pick=null;note=bad='';back=document.activeElement;
  box=document.createElement('div');box.id='lkBox';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Ликвид');
  document.body.append(box);document.documentElement.style.overflow='hidden';
  box.addEventListener('click',tap);draw();box.querySelector('.bk').focus();
  try{history.pushState({lk:1},'')}catch(e){}
  srv().then(r=>{if(r&&r.ok&&box&&!busy){D=r;draw()}});
}
function hide(){if(!box)return;box.remove();box=null;document.documentElement.style.overflow='';if(D)put();const b=document.querySelector('#lkCard button');if(b)b.focus();back=null}
window.addEventListener('popstate',hide);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box){e.stopPropagation();close()}},true);
function close(){if(history.state&&history.state.lk)history.back();else hide()}

function draw(){
  if(!box)return;const y=box.scrollTop,A=all();
  box.innerHTML='<div class="in"><header><button type="button" class="bk" data-x="1" aria-label="Назад"><svg width="11" height="19" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 1.5-6 6 6 6"/></svg></button><h2>Ликвид</h2></header>'
    +'<p class="t"><b>'+pl(A.length,'товар','товара','товаров')+' на '+rub(sum(A))+'</b>Эти товары часто берут: с 1 января каждый был не меньше чем в '+D.min+' расчётах. Скидка у каждой группы своя. Пока её не поставили, действует 20%, как у всех.</p>'
    +D.groups.map(grp).join('')+(A.length?'':'<p class="t">Сейчас таких товаров на складе нет.</p>')+'</div>';
  box.scrollTop=y;
}
function grp(g){
  const on=open===g.g,cur=g.pct||20,sel=on&&pick!=null?pick:cur;
  let h='<section class="g'+(on?' on':'')+'"><button type="button" class="gh" data-g="'+esc(g.g)+'" aria-expanded="'+on+'">'+pic(g.items[0])+'<span class="n">'+esc(g.n)+'<small>'+pl(g.items.length,'товар','товара','товаров')+', '+num(qty(g.items))+'\u00a0шт. на '+rub(sum(g.items))+'</small></span><span class="pc" aria-label="Скидка '+cur+'%">−'+cur+'%</span>'+CH+'</button>';
  if(!on)return h+'</section>';
  h+='<div class="sk"><p>Скидка на всю группу</p><div class="pp">'+[5,10,15,20].map(p=>'<button type="button" data-p="'+p+'" aria-pressed="'+(p===sel)+'"'+(busy||D.ro?' disabled':'')+'>'+p+'%'+(p===20?'<small>как у всех</small>':'')+'</button>').join('')+'</div>'
    +(sel!==cur?'<button type="button" class="go" data-go="1"'+(busy?' disabled':'')+'>'+(busy?'Ставлю…':'Поставить '+sel+'%')+'</button>':'')
    +(bad?'<p class="ms no" role="alert">'+esc(bad)+'</p>':note?'<p class="ms" role="status">'+esc(note)+'</p>':g.wait?'<p class="ms">Цены на сайте скоро поменяются на новые.</p>':'')+'</div>';
  return h+'<ul>'+g.items.map(x=>'<li>'+pic(x)+'<span class="n">'+esc(x.n)+'<small>'+num(x.q)+'\u00a0шт. по '+rub(x.p)+(x.np&&x.np!==x.p?' <i>станет\u00a0'+rub(x.np)+'</i>':'')+'</small><small>был в '+pl(x.c,'расчёте','расчётах','расчётах')+'</small></span><b>'+rub(x.q*x.p)+'</b></li>').join('')+'</ul></section>';
}
const pic=x=>x&&x.img?'<img class="ph" loading="lazy" alt="" src="/'+esc(x.img)+'">':'<span class="ph"></span>';
function tap(e){
  const b=e.target.closest('button');if(!b||busy)return;
  if(b.dataset.x){close();return}
  if(b.dataset.g){open=open===b.dataset.g?'':b.dataset.g;pick=null;note=bad='';draw();const h=box.querySelector('.gh[data-g="'+(open||b.dataset.g)+'"]');if(h)h.focus({preventScroll:true});return}
  if(b.dataset.p){pick=+b.dataset.p;note=bad='';draw();const p=box.querySelector('[data-p="'+pick+'"]');if(p)p.focus({preventScroll:true});return}
  if(b.dataset.go){const p=pick,g=open;busy=true;bad='';draw();
    srv({g:g,pct:p===20?0:p,v:(M.PU||{}).vw?1:0}).then(r=>{busy=false;
      if(r&&r.ok&&Array.isArray(r.groups)){D=r;pick=null;const G=D.groups.find(x=>x.g===g);note='Готово, скидка '+p+'%.'+(G&&G.wait?' Цены на сайте поменяются в течение часа.':'')}
      else bad=(r&&r.message)||'Не получилось. Попробуй ещё раз.';
      draw()})}
}
new MutationObserver(card).observe(document.body,{attributes:true,attributeFilter:['class']});
card();
})();
