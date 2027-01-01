/* FRANMER: клиент смотрит КП. Сверху плашка со звуком «Мария Иванова смотрит КП № 24070», нажатие открывает это КП.
   Настоящий кабинет менеджера (строка в users/mgr.html): только КП этого менеджера, проверяет сервер по коду входа. Имитации /officeR и /officeSh: все КП офиса, по коду владельца */
(function(){'use strict';
if(window.frKpv||window.frOv||window.top!==window)return;window.frKpv=1;
const iso=window.frIsoOffice?String(window.frIsoOffice):/\/officeR/i.test(location.pathname)?'1':/\/officeSh/i.test(location.pathname)?'2':'';
const D=document,el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(t==='button')e.type='button';return e},add=(p,...k)=>{p.append(...k.filter(Boolean));return p};
const ic=(p,s)=>{const w=el('span','ic');w.innerHTML='<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';return w};
const EY='<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',X='<path d="M7 7l10 10M17 7L7 17"/>',GO='<path d="M9.500 6l6 6-6 6"/>';
const z=x=>String(x).padStart(2,'0'),hm=t=>{const d=new Date(t*1000);return z(d.getHours())+':'+z(d.getMinutes())},day=t=>new Date(t*1000).toDateString()===new Date().toDateString()?'':'вчера ';
const code=()=>{if(window.anActor&&anActor.c)return anActor.c;try{return(JSON.parse(localStorage.getItem('franmer-partner')||'null')||{}).c||''}catch(e){return ''}};
async function api(){const c=code();if(!c)return{ok:false};const s=new AbortController(),t=setTimeout(()=>s.abort(),20000),p='/rectr?kp=smotr'+(iso?'&of='+iso:''),o={headers:{'X-Code':c},cache:'no-store',signal:s.signal};try{return await(await(window.__FRF?window.__FRF(p,o):fetch('https://vm2612045462.vds.ru'+p,o))).json()}catch(e){return{ok:false}}finally{clearTimeout(t)}}
/* звук: браузер даёт его только после первого нажатия на страницу. Не дал сразу: прозвучит с первым нажатием, пока плашка висит */
let AC=null,WAIT=0;const dzin=()=>{if(!AC||AC.state!=='running'){WAIT=1;return}WAIT=0;window.__frDzinV=(window.__frDzinV||0)+1;const n=AC.currentTime;for(const [f,d,v] of [[659,0,.18],[988,.15,.2]]){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,n+d);g.gain.linearRampToValueAtTime(v,n+d+.015);g.gain.exponentialRampToValueAtTime(.0001,n+d+.6);o.connect(g).connect(AC.destination);o.start(n+d);o.stop(n+d+.65)}};
const wake=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const f=()=>{if(WAIT&&!box.hidden)dzin()};if(AC.state==='running')f();else AC.resume().then(f).catch(()=>{})}catch(e){}};for(const t of ['pointerdown','touchend','keydown','click'])addEventListener(t,wake,{capture:true,passive:true});
const CSS=`*{box-sizing:border-box}[hidden]{display:none!important}button,a{font:inherit;color:inherit;margin:0;border:0;background:none;padding:0;text-decoration:none;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}button:focus-visible,a:focus-visible{outline:0;box-shadow:0 0 0 3px #1a52b055}.ic{display:grid;place-items:center;flex:none}
.v{position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);width:min(440px,calc(100vw - 20px));font:500 14px/19px Manrope,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;color:#14284b;border-radius:20px;background:#e9f2ff;box-shadow:0 0 22px #1852aa26;animation:v .5s cubic-bezier(.2,.9,.3,1.15)}@keyframes v{from{opacity:.3;margin-top:-90px}to{opacity:1;margin-top:0}}@media(prefers-reduced-motion:reduce){.v{animation:none}}
.r{display:flex;align-items:center;gap:12px;width:100%;padding:13px 46px 13px 13px;border-radius:20px}.r>.i{width:42px;height:42px;border-radius:14px;background:#cfe2fd;color:#1852aa}.r>.t{min-width:0;flex:1}.r b{display:block;font-size:15.5px;line-height:20px;font-weight:700;color:#173f80;overflow-wrap:anywhere}.r small{display:block;font-size:13px;line-height:18px;color:#4c668f}.on{color:#1f8a46;font-weight:700}
.h{padding:13px 50px 4px 16px;font-size:15.5px;line-height:20px;font-weight:700;color:#173f80}.l{max-height:min(300px,50vh);overflow:auto;padding:0 6px 8px;scrollbar-width:thin}.l .r{padding:8px 10px;border-radius:14px;gap:8px}.l .r b{font-size:14.5px}.l .r>.ic{color:#1852aa}@media(hover:hover){.l .r:hover{background:#d9e8fe}}
.x{position:absolute;right:8px;top:8px;width:34px;height:34px;border-radius:50%;color:#1852aa;display:grid;place-items:center}`;
const H=el('div'),sh=H.attachShadow({mode:'open'}),box=el('div','v');H.id='frKpv';H.setAttribute('popover','manual');H.style.cssText='all:initial;position:fixed;inset:0 auto auto 0;width:0;height:0;margin:0;border:0;padding:0;background:none;overflow:visible;z-index:2147483500';
box.hidden=true;box.setAttribute('role','status');sh.append(el('style',null,CSS),box);
/* поверх окон кабинета: пока открыто окно, плашка живёт внутри него */
function up(){const m=[...D.querySelectorAll('dialog')].filter(d=>{try{return d.matches(':modal')}catch(e){return false}}).pop()||D.body;if(!m)return;const mv=H.parentNode!==m;if(mv)m.append(H);if(H.showPopover){const op=H.matches(':popover-open');if(mv||!op){if(op)H.hidePopover();H.showPopover()}}}
D.addEventListener('close',()=>setTimeout(()=>{if(!box.hidden)up()}),true);
/* что уже видел: по номеру КП время начала просмотра. Хранится сутки в этом браузере, отдельно для каждого входа */
let R=[],TM=0,KEY='',S={},RUNG={},SIG='';
const load=()=>{const c=code();let h=0;for(const x of c)h=(h*31+x.charCodeAt(0))|0;const k='fr-kpv-'+iso+(h>>>0).toString(36);if(k===KEY)return;KEY=k;R=[];RUNG={};try{S=JSON.parse(localStorage.getItem(k)||'{}')}catch(e){S={}}};
const mark=L=>{for(const r of L)S[r.n]=Math.max(S[r.n]||0,r.s);const o=Date.now()/1000-172800;for(const k in S)if(S[k]<o)delete S[k];try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}draw()};
const nm=r=>r.cl||'Клиент',when=r=>r.on?'с '+hm(r.s):day(r.s)+(r.e-r.s<60?'в '+hm(r.s):'с '+hm(r.s)+' до '+hm(r.e));
const go=(r,many)=>{const a=el('a','r'),t=el('span','t'),s=el('small');a.href='/users/kp/?n='+encodeURIComponent(r.n);a.target='_blank';a.rel='noopener';a.dataset.n=r.n;
 add(t,el('b',null,r.on?nm(r)+' смотрит КП № '+r.n:nm(r)+': КП № '+r.n),add(s,r.on?el('span','on','Сейчас на странице, '):'Смотрели ',when(r)));add(a,many?null:add(el('span','ic i'),ic(EY,22)),t,many?ic(GO,18):null);a.onclick=()=>setTimeout(()=>mark([r]));return a};
function draw(){const L=R.filter(r=>r.s>(S[r.n]||0)),sig=JSON.stringify(L.map(r=>[r.n,r.s,r.on,r.on?0:r.e]));const g=D.getElementById('frKpMsg')?.shadowRoot?.querySelector('.top'),dy=g?g.getBoundingClientRect().height:0;box.style.top=dy>8?'calc('+Math.round(dy+18)+'px + env(safe-area-inset-top))':'';
 if(sig===SIG)return;SIG=sig;if(!L.length){box.hidden=true;box.replaceChildren();WAIT=0;return}
 const was=!box.hidden,sc=box.querySelector('.l')?.scrollTop||0,x=el('button','x');x.append(ic(X,18));x.setAttribute('aria-label','Убрать плашку');x.onclick=()=>mark(L);
 if(L.length===1)box.replaceChildren(go(L[0]),x);else{const on=L.filter(r=>r.on).length,l=el('div','l');for(const r of L)l.append(go(r,1));box.replaceChildren(el('div','h',on?'Клиенты смотрят КП: '+on+(on<L.length?', раньше: '+(L.length-on):''):'Клиенты смотрели КП: '+L.length),l,x);l.scrollTop=sc}
 box.style.animation=was?'none':'';box.hidden=false;up()}
/* один звук на всё новое разом, а не по звуку на каждое КП */
async function poll(){clearTimeout(TM);load();const j=await api();load();if(j.ok&&Array.isArray(j.rows)){const m={};for(const r of j.rows)if(!m[r.n]||m[r.n].s<r.s)m[r.n]=r;R=Object.values(m).sort((a,b)=>b.on-a.on||b.s-a.s);let nw=0;for(const r of R){if(r.s>(S[r.n]||0)&&RUNG[r.n]!==r.s)nw=1;RUNG[r.n]=r.s}draw();if(nw)dzin()}else if(!code()){R=[];draw()}TM=setTimeout(poll,j.ok?10000:30000)}
addEventListener('storage',e=>{if(e.key&&e.key===KEY){try{S=JSON.parse(e.newValue||'{}')}catch(x){}draw()}});
const st=()=>{if(!D.body||D.readyState==='loading')return setTimeout(st,200);poll()};st();D.addEventListener('visibilitychange',()=>{if(!D.hidden)poll()});
})();
