/* FRANMER 29.12: «Кому написать сегодня» внутри «Сообщений помощника». Только имитация офиса Румянцево (/officeR).
   Артём 29.12: «Может быть, ты будешь им подсказывать и предлагать сконтактировать с тем или иным клиентом через кнопку сообщения от помощника».
   Клиентов отдаёт сервер (/rectr?pk=list) по коду владельца, в этом файле их нет: сайт открытый.
   Отметки «Связался», «Позже», «Неактуально» лежат только в этом браузере. Сеть нужна один раз, на чтение; клиентам, в 1С и в «Сводку» отсюда ничего не уходит. */
(function(){
'use strict';
if(window.frIsoOffice!==1||window.frOffice!==1||window.frOv||document.getElementById('pkS'))return;
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;if(t==='button')e.type='button';return e};
const KEY='fr-podsk-proba',DAY=864e5;
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(marks))}catch{}};
let marks=load(),data=null,who='',open='',busy=false,err='',tip='';
const fmt=(t,o)=>new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',...o}).format(new Date(t));
const day=t=>fmt(t,{day:'numeric',month:'long'}),clock=t=>fmt(t,{hour:'2-digit',minute:'2-digit'});
const st=el('style');st.id='pkS';st.textContent=`
.pk{display:none;margin-top:14px;gap:12px;grid-template-columns:minmax(0,1fr);font:400 14.5px/1.42 Manrope,"Exo 2",Arial,sans-serif;color:#1d2b3c}#pmasw.opn .pk{display:grid}.pk *{box-sizing:border-box}.pk [hidden]{display:none!important}
.pk p,.pk h3{margin:0}.pk button{border:0;font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.pk button:focus-visible{outline:2px solid #6aa5e8;outline-offset:2px}
.pk .kT{display:flex;gap:4px;padding:4px;border-radius:14px;background:#eaf1f9}.pk .kT button{flex:1;min-height:36px;border-radius:11px;background:none;font-weight:500;color:#51647a}.pk .kT button[aria-pressed=true]{background:#fff;color:#163a68;font-weight:700;box-shadow:0 0 5px #173a6812}
.pk .kH{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:2px 2px 0}.pk .kH h3{font-size:17px;line-height:22px;font-weight:700}.pk .kH span{font-size:13px;color:#66778a;white-space:nowrap}
.pk .kC{background:#fff;border-radius:16px;box-shadow:0 0 7px #1c3f6b14;overflow:hidden}
.pk .kC>button{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1px 10px;width:100%;padding:12px 14px;background:none;text-align:left;align-items:center}
.pk .kN{font-size:16px;line-height:21px;font-weight:600}.pk .kS{font-size:15px;font-weight:700;white-space:nowrap}.pk .kW{grid-column:1/3;font-size:13px;line-height:18px;color:#66778a}.pk .kW b{font-weight:600;color:#a4541a}.pk .kW b.g{color:#1c7a4c}.pk .kW b.b{color:#2c5f9e}
.pk .kB{display:grid;gap:11px;padding:0 14px 14px}.pk .kL{display:block;font-size:12.5px;line-height:17px;color:#77879a;margin-bottom:2px}
.pk .kF{background:#fff3de;border-radius:12px;padding:9px 12px;color:#5f4413}.pk .kF b{font-weight:700}
.pk .kM{background:#eef5fd;border-radius:14px;padding:11px 12px}.pk .kM p{white-space:pre-wrap;color:#16283d}
.pk .kM button{display:inline-block;margin-top:9px;line-height:34px;padding:0 14px;border-radius:17px;background:#fff;color:#1d4f8c;font-weight:600;font-size:14px;box-shadow:0 0 5px #173a6812}.pk .kM button.ok{background:#dff3e7;color:#17683f}
.pk .kQ{font-weight:600;font-size:14px}.pk .kA{display:flex;flex-wrap:wrap;gap:8px;margin-top:-4px}.pk .kA button{min-height:40px;padding:0 15px;border-radius:20px;background:#eef2f7;font-weight:600;font-size:14.5px}.pk .kA button.m{background:#26935b;color:#fff}
.pk .kA button[aria-expanded=true]{background:#d9e9fb;color:#1d4f8c}
.pk .kD{display:flex;align-items:center;gap:10px;background:#f7f9fb;border-radius:16px;padding:10px 14px;box-shadow:0 0 6px #1c3f6b0d}.pk .kD i{flex:none;width:24px;height:24px;border-radius:50%;font:700 13px/24px Arial,sans-serif;text-align:center;background:#d7f0e1;color:#17683f}.pk .kD.l i{background:#dceafb;color:#24598f}.pk .kD.n i{background:#e6eaef;color:#5b6b7c}
.pk .kD div{flex:1;min-width:0}.pk .kD b{display:block;font-weight:600}.pk .kD small{display:block;font-size:13px;line-height:17px;color:#66778a}.pk .kD button{min-height:34px;padding:0 12px;border-radius:17px;background:#fff;color:#1d4f8c;font-weight:600;font-size:13.5px;box-shadow:0 0 5px #173a6812}
.pk .kG{background:#e4f5eb;border-radius:16px;padding:12px 14px;color:#17583a}.pk .kG b{display:block;font-size:16px;font-weight:700}
.pk details{background:#ffffffb8;border-radius:16px;box-shadow:0 0 6px #1c3f6b0d}.pk summary{display:flex;align-items:center;gap:8px;min-height:46px;padding:9px 14px;cursor:pointer;list-style:none;font-weight:600}.pk summary::-webkit-details-marker{display:none}.pk summary span{margin-left:auto;font-weight:400;font-size:13px;color:#66778a}.pk summary::after{content:"";flex:none;width:8px;height:8px;border-right:1.5px solid #9aa5b1;border-bottom:1.5px solid #9aa5b1;transform:rotate(45deg) translateY(-2px)}.pk details[open] summary::after{transform:rotate(-135deg) translateY(-2px)}
.pk .kI{padding:0 14px 13px;display:grid;gap:7px}.pk .kI h4{margin:5px 0 0;font-size:13px;font-weight:500;color:#77879a}.pk .kI div{display:flex;gap:10px;justify-content:space-between}.pk .kI div span{color:#66778a;font-size:13.5px;white-space:nowrap}
.pk .kE{font-weight:600}.pk .kE small{font-weight:400;font-size:13px;color:#77879a}
.pk .kI .kP{gap:6px}.pk .kP>span{flex:1 1 0;min-width:0;padding:9px 0;border-radius:12px;background:#f3f7fc;font-size:11.5px!important;white-space:normal!important;text-align:center;line-height:16px}.pk .kP b{display:block;font-size:20px;line-height:25px;font-weight:700;color:#1d2b3c}
.pk .kZ{font-size:13px;line-height:18px;color:#66778a;padding:0 2px}.pk :is(.kB,.kI) .kZ{padding:0}.pk .kZ button{padding:4px 0;text-align:left;background:none;color:#1d4f8c;font-weight:600;display:block}
.pk .kO{font-size:13px;color:#77879a;padding:4px 2px 0}
/* общий стиль кабинета при наведении красит любую кнопку белым: возвращаем свои цвета */
@media(hover:hover){#pkBox button:not(:disabled):hover{background:#fff;box-shadow:0 0 5px #173a6812}#pkBox :is(.kC>button,.kZ button,.kT button:not([aria-pressed=true])):not(:disabled):hover{background:none;box-shadow:none}#pkBox .kA button:not(:disabled):hover{background:#e1e8f1;box-shadow:none}#pkBox .kA button.m:not(:disabled):hover{background:#1f814f}#pkBox .kA button[aria-expanded=true]:not(:disabled):hover{background:#d0e3f8}#pkBox .kM button.ok:not(:disabled):hover{background:#dff3e7}}
`;document.head.append(st);
const box=el('section',null,'pk');box.id='pkBox';box.setAttribute('aria-label','Кому написать сегодня');
const people=()=>data?.mgr||[],cur=()=>people().find(m=>m.id===who)||people()[0];
/* «Позже»: до выбранного дня клиент свёрнут, с этого дня снова стоит в списке */
const mark=c=>{const m=marks[c.id];return !m||m.k==='l'&&Date.now()>=m.till?null:m};
/* На день не больше пяти: сначала отмеченные сегодня, потом те, чей день уже пришёл. Отмеченные вчера уходят, на их место встают следующие */
const dk=t=>new Date(t+3*36e5).toISOString().slice(0,10),now=()=>dk(Date.now());
const todayOf=m=>{const d=now(),fresh=c=>{const k=mark(c);return k&&dk(k.at)===d},due=c=>c.from<=d||marks[c.id]?.k==='l';let n=5-m.list.filter(fresh).length;return m.list.filter(c=>fresh(c)||due(c)&&!mark(c)&&n-->0)};
const left=m=>todayOf(m).filter(c=>!mark(c));
const midnight=n=>{const t=Date.now()+3*36e5;return Math.floor(t/DAY)*DAY+n*DAY-3*36e5};
function set(c,k,till){marks=load();marks[c.id]={k,at:Date.now(),...(till?{till}:{})};save();const n=left(cur())[0];open=n?n.id:'';tip='';paint()}
function undo(c){marks=load();delete marks[c.id];save();open=c.id;tip='';paint()}
async function copy(t,b){let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch{const a=el('textarea',t);a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove()}
 b.textContent=ok?'Текст скопирован ✓':'Не скопировалось, выделите текст рукой';b.classList.toggle('ok',ok)}
function done(c,m){
 const d=el('div',null,'kD '+m.k),t=el('div'),u=el('button','Вернуть');
 t.append(el('b',c.name),el('small',m.k==='c'?'Связался в '+clock(m.at):m.k==='l'?'Позже: снова покажу '+day(m.till):'Неактуально, больше не предложу'));
 u.setAttribute('aria-label','Вернуть: '+c.name);u.onclick=()=>undo(c);d.append(el('i',m.k==='c'?'✓':m.k==='l'?'→':'–'),t,u);return d}
function card(c){
 const m=mark(c);if(m)return done(c,m);
 const d=el('article',null,'kC'),h=el('button'),on=open===c.id,w=el('span',null,'kW');
 w.append(el('b',c.tag,c.kind==='deal'?'g':c.kind==='quiet'?'b':''),' · № '+c.num);
 h.append(el('span',c.name,'kN'),el('span',c.sum||'','kS'),w);h.setAttribute('aria-expanded',on);h.onclick=()=>{open=on?'':c.id;tip='';paint()};d.append(h);
 if(!on)return d;
 const b=el('div',null,'kB'),s=el('p');s.append(el('span','На чём остановились','kL'),c.where);b.append(s);
 if(c.first){const f=el('p',null,'kF');f.append(el('b','Сначала '),c.first);b.append(f)}
 if(c.note)b.append(el('p',c.note,'kZ'));
 const t=el('div',null,'kM'),p=el('p'),k=el('button','Скопировать текст');p.append(el('span','Готовый текст, можно поправить под себя','kL'),c.txt);k.onclick=()=>copy(c.txt,k);t.append(p,k);b.append(t);
 b.append(el('p','Написали или позвонили? Отметьте:','kQ'));
 const a=el('div',null,'kA'),x=el('button','Связался','m'),l=el('button','Позже'),n=el('button','Неактуально');
 x.onclick=()=>set(c,'c');n.onclick=()=>set(c,'n');l.setAttribute('aria-expanded',tip===c.id);l.onclick=()=>{tip=tip===c.id?'':c.id;paint()};a.append(x,l,n);b.append(a);
 if(tip===c.id){const q=el('div',null,'kA');for(const [s,z] of [['Завтра',1],['Через неделю',7],['Через месяц',30]]){const y=el('button',s);y.onclick=()=>set(c,'l',midnight(z));q.append(y)}b.append(el('p','Когда показать снова?','kQ'),q)}
 d.append(b);return d}
const fold=(t,s,id)=>{const d=el('details');d.dataset.k=id;const m=el('summary',t);m.append(el('span',s));d.append(m);const i=el('div',null,'kI');d.append(i);return [d,i]};
function paint(){
 const was=new Set([...box.querySelectorAll('details[open]')].map(d=>d.dataset.k));box.replaceChildren();
 if(!data){const p=el('p',busy?'Загружаю, кому написать сегодня…':err||'','kZ');if(err&&!busy){const r=el('button','Повторить');r.onclick=()=>{err='';get()};p.append(r)}box.append(p);return}
 const m=cur();if(!m){box.append(el('p','На сегодня подсказок нет.','kZ'));return}who=m.id;
 const T=el('div',null,'kT');for(const x of people()){const b=el('button',x.name);b.setAttribute('aria-pressed',x===m);b.onclick=()=>{who=x.id;open=left(x)[0]?.id||'';tip='';paint()};T.append(b)}box.append(T);
 const L=left(m),A=todayOf(m),N=A.length,h=el('div',null,'kH');h.append(el('h3','Кому написать сегодня'),el('span',L.length?'осталось '+L.length+' из '+N:N?'все '+N+' отмечены':''));box.append(h);
 if(!L.length){const g=el('div',null,'kG');g.append(el('b','На сегодня всё'),m.list.some(c=>c.from<=dk(Date.now()+DAY)&&!mark(c))?'Завтра появятся следующие клиенты.':'Следующие появятся в свой день.');box.append(g)}
 A.forEach(c=>box.append(card(c)));
 const F=m.list.filter(c=>c.later&&c.from>now()&&!marks[c.id]);
 if(F.length){const [d,i]=fold('Вернутся в свой срок',String(F.length),'later');i.append(el('p','Просили написать позже. Каждый появится в списке в свой день.','kZ'));let g='';
  for(const c of F){const t=Date.parse(c.from+'T12:00:00+03:00'),q=fmt(t,{month:'long'});if(q!==g){g=q;i.append(el('h4',q[0].toUpperCase()+q.slice(1)))}const r=el('div'),z=el('b',c.name,'kE');z.append(el('small',' № '+c.num));r.append(z,el('span',day(t)));i.append(r)}box.append(d)}
 const [d,i]=fold('Что увидит Артём','проба','owner');
 for(const x of people()){const n={c:0,l:0,n:0},w=left(x);todayOf(x).forEach(c=>{const k=mark(c);if(k)n[k.k]++});i.append(el('h4',x.name));
  const p=el('div',null,'kP');for(const [v,s] of [[n.c,'связался'],[n.l,'позже'],[n.n,'неактуально'],[w.length,'без отметки']]){const y=el('span');y.append(el('b',v),s);p.append(y)}i.append(p);
  if(w.length)i.append(el('p','Без отметки: '+w.map(c=>c.name).join(', '),'kZ'))}
 box.append(d);
 const z=el('p','Это проба. Отметки хранятся только в этом браузере: в 1С и в «Сводку» не попадают, клиентам ничего не уходит. Сверено с 1С '+data.checked+'.','kZ');
 if(Object.keys(marks).length){const c=el('button','Стереть мои отметки');c.onclick=()=>{marks={};save();open=left(cur())[0]?.id||'';paint()};z.append(c)}box.append(z,el('p','Остальные сообщения помощника','kO'));
 box.querySelectorAll('details').forEach(d=>{if(was.has(d.dataset.k))d.open=true});
}
async function get(){
 if(busy||data)return;if(typeof anFetch!=='function'||typeof anSession!=='function'||!anSession()){err='Войдите заново, чтобы увидеть подсказки.';paint();return}
 busy=true;err='';paint();let r=null;try{r=await anFetch('/rectr?pk=list',20000,new AbortController().signal,{headers:{'X-Code':anActor.c}})}catch{}
 busy=false;if(r?.ok&&Array.isArray(r.mgr)){data=r;who=r.mgr[0]?.id||'';open=r.mgr[0]?left(r.mgr[0])[0]?.id||'':''}else err=r?.message||'Подсказки не загрузились: нет связи.';paint()}
/* Плашку рисует ai.js, позже нас и не один раз. Встаём перед списком сообщений и своего места держимся */
function place(){const b=document.getElementById('pmasb');if(!b)return;if(b.previousElementSibling!==box){b.before(box);paint()}if(document.getElementById('pmasw').classList.contains('opn')&&!err)get()}
new MutationObserver(place).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});place();
})();
