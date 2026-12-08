
/* FRANMER 08.12 (v2154): голос на iPhone заканчивается сам после паузы (детектор тишины работает и когда звук приостановлен, порог под шум), страховка 30 с, ■ и ↑ останавливают всегда, распознавание ждём до 45 с, точки живут от голоса.
   FRANMER 08.12 (v2153): поле ввода как в Claude Duet (образец Артёма): справа маленький чёрный кружок со стрелкой вместо кнопки «Спросить»; при записи голоса слева крестик (отмена), посередине бегущие точки, справа квадрат (стоп) и кружок-стрелка (стоп и сразу спросить).
   FRANMER 08.12 (v2152): голос записывается в окне и распознаётся OpenAI через Google (на iPhone встроенное распознавание Safari включало микрофон и не давало текста); поле ввода сразу на 3 строки.
   FRANMER 08.12: окно «Спросить 1С». ChatGPT (ключ OpenAI владельца, хранится только в Google Apps Script) читает 1С через сервер сайта
   (/oq, только чтение). Видят владелец, генеральный директор, операторы и менеджеры (Артём 08.12 «Да, во все»); прибыль, себестоимость,
   закупки и маржу сервер отдаёт только владельцу и генеральному. Плашка 1А (Figma 463-2) под приветствием, в mgr.html над строкой состояния. */
(function(){
if(window.__frAi)return;window.__frAi=1;
const M=window.__PM;if(!M||!M.GAS||!window.__FRF)return;
const $=id=>document.getElementById(id),GAS=M.GAS,MAXR=10;
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=t=>esc(t).replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/^#{1,4} +(.+)$/gm,'<b>$1</b>').replace(/\n/g,'<br>');
const db=()=>{try{return localStorage.getItem('fr_db')==='t'}catch(e){return false}};
const ai=b=>fetch(GAS,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({kind:'ai',k:(M.PU&&M.PU.c)||''},b))}).then(r=>r.json()).catch(()=>({ok:false,message:'Нет связи. Проверьте интернет.'}));
const stt=b=>fetch(GAS,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({kind:'stt',k:(M.PU&&M.PU.c)||''},b))}).then(r=>r.json()).catch(()=>({ok:false,message:'Нет связи. Проверьте интернет.'}));
const oq=p=>{const c=new AbortController();setTimeout(()=>c.abort(),90000);
  return window.__FRF('/oq?'+new URLSearchParams(db()?{p,db:'t'}:{p}),{headers:{'X-Code':(M.PU&&M.PU.c)||''},cache:'no-store',signal:c.signal})
  .then(r=>r.json().catch(()=>({ok:false,message:'Сервер ответил ошибкой '+r.status}))).catch(()=>({ok:false,message:'Нет связи с сервером 1С.'}))};
const SK='fr_ai';let MSG=[],SHOW=[],busy=false,ST=null;
try{const s=JSON.parse(sessionStorage.getItem(SK)||'null');if(s){MSG=s.m||[];SHOW=s.s||[]}}catch(e){}
const keep=()=>{try{sessionStorage.setItem(SK,JSON.stringify({m:MSG,s:SHOW}))}catch(e){}};
document.head.insertAdjacentHTML('beforeend','<style>'+
'#aidlg{border:0;padding:0;width:min(720px,100vw);height:min(92vh,900px);max-height:none;border-radius:14px;background:#eef3f8;color:#0f1e2e;font:400 15px/1.45 "Exo 2",Arial,sans-serif;box-shadow:0 8px 40px rgba(15,31,46,.18)}'+
'#aidlg::backdrop{background:rgba(15,31,46,.35)}#aidlg[open]{display:flex;flex-direction:column}'+
'#aidlg .ah{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 10px 6px 14px}'+
'#aidlg .ah b{display:block;font-weight:600;font-size:17px;line-height:1.25;color:#0f1e2e}#aidlg .ah small{display:block;font-size:11px;color:#5b6b7c;font-weight:400}'+
'#aidlg .ah button{border:0;background:none;color:#8a96a3;padding:6px;cursor:pointer;font:inherit}#aidlg .ah .nw{font-size:13px;color:#5b6b7c}'+
'#aidlg .ab{flex:1;overflow:auto;padding:4px 10px 12px;display:flex;flex-direction:column;gap:8px}'+
'#aidlg .p{background:#fff;border-radius:14px;padding:10px 12px;box-shadow:0 0 3px rgba(0,0,0,.03),0 2px 10px rgba(15,31,46,.06);max-width:92%;font-size:14px}'+
'#aidlg .p.q{align-self:flex-end;background:#0f1e2e;color:#fff;font-weight:500}#aidlg .p.a{align-self:flex-start;color:#0f1e2e}#aidlg .p.a b{font-weight:600}'+
'#aidlg .p.e{align-self:flex-start;color:#b42318}#aidlg .p.w{align-self:flex-start;color:#5b6b7c;font-size:13px}'+
'#aidlg .p.h{align-self:stretch;max-width:none;display:flex;flex-direction:column;align-items:center;gap:8px;padding:18px 12px 12px;text-align:center}'+
'#aidlg .ic{width:48px;height:48px;border-radius:50%;background:#fdeee4;display:flex;align-items:center;justify-content:center}'+
'#aidlg .h1{font-size:16px;font-weight:600;color:#0f1e2e}#aidlg .h2{font-size:12px;line-height:17px;color:#5b6b7c}#aidlg .h3{font-size:11px;line-height:15px;color:#8a96a3}'+
'#aidlg .af{padding:0 10px calc(10px + env(safe-area-inset-bottom,0px))}'+
'#aidlg .ls{display:none;align-items:center;gap:6px;padding:0 4px 6px;font-size:12px;font-weight:500;color:#5b6b7c}#aidlg .ls i{width:8px;height:8px;border-radius:50%;background:#e5484d}#aidlg .af.on .ls{display:flex}'+
'#aidlg .ar{display:flex;gap:6px;align-items:flex-end;background:#fff;border-radius:14px;padding:6px 6px 6px 12px;box-shadow:0 0 3px rgba(0,0,0,.03),0 2px 10px rgba(15,31,46,.06)}'+
'#aidlg textarea{flex:1;min-height:66px;max-height:200px;resize:none;border:0;background:none;padding:5px 0;font:400 16px/20px "Exo 2",Arial,sans-serif;color:#0f1e2e;caret-color:#f5873e}'+
'#aidlg textarea::placeholder{color:#8a96a3}#aidlg textarea:focus,#aidlg textarea:focus-visible{outline:0!important;box-shadow:none!important}#aidlg .rb:focus-visible{outline:0}'+
'#aidlg .rb{position:relative;flex:none;width:30px;height:30px;border:0;border-radius:50%;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center}'+
'#aidlg .mc{background:#eef3f8;color:#5b6b7c}#aidlg .af.on .mc{background:#f5873e;color:#fff}'+
'#aidlg .af.on .mc::before{content:"";position:absolute;inset:-35%;border-radius:50%;background:rgba(245,135,62,.25);animation:aipl 1.2s ease-out infinite;z-index:-1}'+
'@keyframes aipl{0%{transform:scale(.6);opacity:1}100%{transform:scale(1.1);opacity:0}}#aidlg .mc{z-index:0}'+
'#aidlg .go{background:#f5873e;color:#fff}#aidlg .go:disabled{opacity:.45}'+
'#aidlg .gk{min-height:40px;padding:0 16px;border:0;border-radius:12px;background:#f5873e;color:#fff;font:600 15px "Exo 2",Arial,sans-serif;cursor:pointer}#aidlg .gk:disabled{opacity:.5}'+
'#aidlg .ak{display:flex;gap:8px;margin-top:8px}#aidlg .ak input{flex:1;min-width:0;border:0;border-radius:12px;background:#fff;box-shadow:0 0 3px rgba(0,0,0,.03),0 2px 10px rgba(15,31,46,.06);padding:10px 12px;font:inherit}'+
'#aidlg .am{font-size:11px;color:#8a96a3;margin:6px 4px 0;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}#aidlg .am button{border:0;background:none;color:#8a96a3;text-decoration:underline;font:inherit;padding:0;cursor:pointer}'+
'#aidlg .mm{font-size:12px;color:#b42318;margin:6px 4px 0}#aidlg .mm:empty{display:none}'+
'#aidlg .tb{color:#b42318;font-weight:600}'+
'</style>');
document.head.insertAdjacentHTML('beforeend','<style>'+
'.aicb{display:flex;flex-direction:column;gap:6px;background:#fff;border-radius:16px;padding:10px 8px 8px 12px;box-shadow:0 0 3px rgba(0,0,0,.03),0 2px 10px rgba(15,31,46,.06)}'+
'#pmaiw .aicb{background:#eef3f8;box-shadow:none}'+
'.aicb textarea{display:block;width:100%;box-sizing:border-box;height:66px;min-height:66px;max-height:200px;resize:none;border:0;background:none;padding:2px 4px 0 0;margin:0;font:400 16px/20px "Exo 2",Arial,sans-serif;color:#0f1e2e;caret-color:#f5873e;box-shadow:none}'+
'.aicb textarea::placeholder{color:#8a96a3}.aicb textarea:focus,.aicb textarea:focus-visible{outline:0!important;box-shadow:none!important}'+
'.aicr{display:flex;align-items:center;gap:8px;min-height:36px}.aicr .sp{flex:1}'+
'.aicr button{flex:none;width:36px;height:36px;border:0;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer;background:#eef3f8;color:#0f1e2e}'+
'#pmaiw .aicr button{background:#fff}.aicr button:focus-visible{outline:0}'+
'.aicr .g,#pmaiw .aicr .g{background:#0f1e2e;color:#fff}.aicr .g:disabled{opacity:.35}'+
'.aicr .x,.aicr .s,.aicr .d{display:none}.aicb.on .x,.aicb.on .s,.aicb.wt .x{display:flex}.aicb.on .d,.aicb.wt .d{display:block}.aicb.on .m,.aicb.wt .m,.aicb.on .sp,.aicb.wt .sp{display:none}'+
'.aicr .d{flex:1;height:4px;background:radial-gradient(circle,#8a96a3 1.4px,transparent 1.6px) 0 0/8px 4px repeat-x;animation:aidt 1s linear infinite}'+
'.aicb.wt .d{opacity:.45}@keyframes aidt{to{background-position:-8px 0}}'+
'</style>');
const BOX=(id,ph)=>'<div class="aicb" id="'+id.b+'"><textarea id="'+id.q+'" rows="3" enterkeyhint="send" autocomplete="off" placeholder="'+ph+'"></textarea><div class="aicr">'+
  '<button class="x" id="'+id.x+'" type="button" aria-label="Отменить запись"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>'+
  '<i class="d"></i><span class="sp"></span>'+
  '<button class="m" id="'+id.m+'" type="button" aria-label="Сказать голосом"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></button>'+
  '<button class="s" id="'+id.s+'" type="button" aria-label="Закончить запись"><svg width="12" height="12" viewBox="0 0 12 12"><rect width="12" height="12" rx="2" fill="currentColor"/></svg></button>'+
  '<button class="g" id="'+id.g+'" type="button" aria-label="Спросить"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></div></div>';
const ST8=b=>v=>{b.classList.toggle('on',v===true);b.classList.toggle('wt',v==='wt')};
const WAND='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f5873e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20 15 9"/><path d="m13.5 7.5 3 3"/><path d="M17 2.5v3M15.5 4h3M20.5 8v2.4M19.3 9.2h2.4M9.5 3v2M8.5 4h2"/></svg>';
const MIC='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>';
const UP='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
document.body.insertAdjacentHTML('beforeend','<dialog id="aidlg"><div class="ah"><div><b>Спросить 1С</b><small id="aisub"></small></div><div><button class="nw" id="ainew">Новый разговор</button><button id="aix" aria-label="Закрыть"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div></div><div class="ab" id="aib"></div><div class="af" id="aif"></div></dialog>');
const own=()=>{const P=M.PU;return !!(P&&P.o&&!P.cl)},may=()=>own();   /* 08.12 17:20Z, слово Артёма «Выключи»: окно только у владельца, пока нет проверки страны */   /* 08.12: владелец, генеральный, операторы, менеджеры; прибыль режет сервер */
function add(cls,html){const d=document.createElement('div');d.className='p '+cls;d.innerHTML=html;$('aib').appendChild(d);$('aib').scrollTop=1e9;return d}
function draw(){const b=$('aib');b.innerHTML='';
  if(!SHOW.length)add('h','<div class="ic">'+WAND+'</div><div class="h1">Что спросить у 1С?</div><div class="h2">Пиши или скажи простыми словами. Например: «Сколько продали в ноябре?», «Сколько должен Попов?», «Сколько свободно Taifun Duo?»</div><div class="h3">1С только читаю, ничего в ней не меняю.'+(db()?'<br><span class="tb">Сейчас включена тестовая 1С.</span>':'')+'</div>');
  SHOW.forEach(x=>add(x.c,x.c==='q'?esc(x.t):x.c==='a'?fmt(x.t):esc(x.t)))}
function foot(){const f=$('aif');
  if(!ST){f.innerHTML='<p class="am">Проверяю ключ…</p>';return}
  if(!ST.ok){f.innerHTML='<p class="am">'+esc(ST.message||'Не получилось.')+'</p>';return}
  if(!ST.has){f.innerHTML=own()?'<div class="p h" style="margin:0 0 8px"><b>Нужен ключ OpenAI.</b> Он хранится только в твоём Google и обратно не показывается, видны только 4 последних знака.</div><div class="ak"><input id="aikey" type="password" autocomplete="off" placeholder="sk-…"><button class="gk" id="aiks">Сохранить</button></div><p class="am" id="aikm"></p>':'<p class="am">Ключ OpenAI ещё не введён владельцем.</p>';
    const s=$('aiks');if(s)s.onclick=saveKey;return}
  f.className='af';f.innerHTML=BOX({b:'aicbx',q:'aiq',x:'aicx',m:'aimic',s:'aics',g:'aigo'},'Вопрос по 1С')+'<p class="mm" id="aimm"></p><p class="am"><span id="aiu">'+use()+'</span>'+(own()?'<button id="aich">Сменить ключ</button>':'')+'</p>';
  const q=$('aiq');q.oninput=()=>{q.style.height='auto';q.style.height=Math.min(200,Math.max(66,q.scrollHeight))+'px'};
  q.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!('ontouchstart' in window)){e.preventDefault();ask()}};
  $('aigo').onclick=()=>{if(rec&&rec.send){rec.send();return}ask()};$('aimic').onclick=mic;$('aics').onclick=()=>{if(rec)rec.stop()};$('aicx').onclick=()=>{if(rec)rec.abort()};const ch=$('aich');if(ch)ch.onclick=()=>{ST.has=false;foot()};$('aigo').disabled=busy}
let rec=null;
function hear(q,on,say,fire){say('');
  if(rec){try{rec.stop()}catch(e){}return}
  if(window.MediaRecorder&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){rec0(q,on,say,fire);return}
  const S=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!S){say('Здесь голосовой ввод не работает. Нажми микрофон на клавиатуре.');return}
  const base=q.value.trim()?q.value.trim()+' ':'';
  try{rec=new S()}catch(e){rec=null;say('Голосовой ввод не запустился. Нажми микрофон на клавиатуре.');return}
  rec.lang='ru-RU';rec.interimResults=true;rec.continuous=false;rec.maxAlternatives=1;
  rec.onresult=e=>{let t='';for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;q.value=base+t;if(q.oninput)q.oninput()};
  rec.onerror=e=>{const c=e&&e.error;
    say(c==='not-allowed'||c==='service-not-allowed'?'Нет доступа к микрофону. Разреши микрофон для Safari и включи Диктовку в настройках iPhone.':c==='no-speech'?'Ничего не услышала. Нажми микрофон и скажи ещё раз.':c==='aborted'?'':'Голосовой ввод не сработал. Нажми микрофон на клавиатуре.')};
  let snd=0;rec.send=()=>{snd=1;try{rec.stop()}catch(e){}};
  rec.onend=()=>{rec=null;on(false);if(snd&&fire)fire();else q.focus()};
  try{rec.start();on(true)}catch(e){rec=null;on(false);say('Голосовой ввод не запустился. Нажми микрофон на клавиатуре.')}}
/* запись голоса: сам заканчивается после паузы ~2 с (или кнопкой микрофона), не дольше минуты; текст дописывается в поле */
function rec0(q,on,say,fire){const base=q.value.trim()?q.value.trim()+' ':'',ph=q.placeholder,MR=window.MediaRecorder,box=q.closest('.aicb'),dl=box&&box.querySelector('.d');
  let st=null,mr=null,ch=[],ac=null,tm=0,iv=0,wd=0,dead=false,snd=false,fin=false,ty='';
  const end=()=>{clearTimeout(tm);clearTimeout(wd);clearInterval(iv);try{ac&&ac.close()}catch(e){}ac=null;if(st)st.getTracks().forEach(t=>t.stop());st=null;if(dl)dl.style.opacity=''};
  const back=()=>{q.placeholder=ph};
  const quit=m=>{end();rec=null;on(false);back();if(m)say(m)};
  /* 08.12 v2154: на iPhone запись не заканчивалась сама (детектор тишины включался, только если звук уже «запущен», иначе ждал минуту).
     Теперь: детектор запускается и после разрешения микрофона, порог подстраивается под шум, страховка 30 с, ■ и ↑ останавливают всегда (если iPhone не прислал конец записи — дособираем сами через 2 с), распознавание ждём не дольше 45 с. */
  const done=async()=>{if(fin)return;fin=true;end();rec=null;on(false);if(dead){back();return}
    const bl=new Blob(ch,{type:((mr&&mr.mimeType)||ty||'audio/mp4').split(';')[0]});
    if(bl.size<2000){back();say('Ничего не услышала. Нажми микрофон и скажи ещё раз.');return}
    q.placeholder='Распознаю голос…';on('wt');
    rec={stop(){},abort(){dead=true;rec=null;on(false);back()},send(){snd=true}};   // пока распознаётся: стрелка — спросить сразу после, крестик — отменить сразу
    const au=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(String(f.result).split(',')[1]||'');f.onerror=()=>r('');f.readAsDataURL(bl)});
    const r=!au?{ok:false,message:'Запись не получилась. Скажи ещё раз.'}:await Promise.race([stt({au,mt:bl.type}),new Promise(z=>setTimeout(()=>z({ok:false,message:'Распознавание не ответило за 45 секунд. Скажи ещё раз.'}),45000))]);
    if(dead)return;rec=null;back();on(false);
    if(!r.ok){say(r.message||'Голос не распознался. Скажи ещё раз.');return}
    const t=String(r.text||'').trim();if(!t){say('Ничего не услышала. Нажми микрофон и скажи ещё раз.');return}
    q.value=base+t;if(q.oninput)q.oninput();if(snd&&fire)fire();else q.focus()};
  const stop=()=>{if(fin)return;if(!mr){dead=true;return}try{if(mr.state!=='inactive'){try{mr.requestData()}catch(e){}mr.stop()}}catch(e){}clearTimeout(wd);wd=setTimeout(done,2000)};
  rec={stop,abort(){dead=true;if(!mr){quit('');return}stop()},send(){snd=true;stop()}};
  const AC=window.AudioContext||window.webkitAudioContext;
  try{if(AC){ac=new AC();if(ac.resume)ac.resume().catch(()=>{})}}catch(e){ac=null}   // создаётся в самом нажатии, иначе iPhone его не запустит
  q.placeholder='Говорите… Закончили — нажмите ↑';on(true);
  navigator.mediaDevices.getUserMedia({audio:true}).then(async s=>{st=s;if(dead){quit('');return}
    ty=['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus'].find(t=>MR.isTypeSupported&&MR.isTypeSupported(t))||'';
    try{mr=ty?new MR(s,{mimeType:ty}):new MR(s)}catch(e){mr=new MR(s)}
    mr.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
    mr.onstop=()=>{clearTimeout(wd);done()};
    mr.start(250);tm=setTimeout(()=>{if(rec&&rec.stop)rec.stop()},30000);
    try{ // детектор тишины: звук могли «приостановить», будим его и после разрешения микрофона
      if(ac&&ac.state!=='running'){try{await Promise.race([ac.resume(),new Promise(z=>setTimeout(z,600))])}catch(e){}}
      if(AC&&(!ac||ac.state!=='running')){try{ac&&ac.close()}catch(e){}try{ac=new AC();await Promise.race([ac.resume(),new Promise(z=>setTimeout(z,600))])}catch(e){}}
      if(fin||!st||!ac)return;
      const an=ac.createAnalyser();an.fftSize=1024;ac.createMediaStreamSource(s).connect(an);const d=new Float32Array(an.fftSize),db=new Uint8Array(an.fftSize);
      let fl=.008,heard=0,quiet=0,n=0;
      iv=setInterval(()=>{if(fin)return;if(ac.state!=='running'){try{ac.resume()}catch(e){}return}
        let x=0;if(an.getFloatTimeDomainData){an.getFloatTimeDomainData(d);for(let i=0;i<d.length;i++)x+=d[i]*d[i];x=Math.sqrt(x/d.length)}
        else{an.getByteTimeDomainData(db);for(let i=0;i<db.length;i++){const v=(db[i]-128)/128;x+=v*v}x=Math.sqrt(x/db.length)}
        n++;fl=x<fl?x:Math.min(.05,fl+(x-fl)*.002);   // уровень шума: быстро вниз, очень медленно вверх (речь его не поднимает)
        const talk=x>Math.max(fl*2.5,.015);if(talk){heard=1;quiet=0}else quiet+=100;
        if(dl)dl.style.opacity=String(Math.min(1,.35+x*12));   // точки живут от голоса
        if(heard&&quiet>=1800&&rec&&rec.stop)rec.stop()},100)}catch(e){}
  }).catch(e=>{const n=e&&e.name;
    quit(n==='NotAllowedError'||n==='SecurityError'?'Нет доступа к микрофону. Разреши микрофон для этого сайта: Настройки iPhone → Safari → Микрофон.':'Микрофон не включился. Нажми микрофон на клавиатуре.')})}
function mic(){hear($('aiq'),ST8($('aicbx')),s=>{const m=$('aimm');if(m)m.textContent=s},()=>ask())}
function use(){const u=ST&&ST.today||{};return (own()?'Ключ …'+esc(ST.tail||'')+' · ':'')+'сегодня шагов '+(u.calls||0)+' из '+(ST.max||'')}
async function saveKey(){const i=$('aikey'),m=$('aikm'),v=i.value.trim();if(!v){m.textContent='Вставь ключ.';return}
  this.disabled=true;m.textContent='Проверяю ключ в OpenAI…';const r=await ai({a:'key',v});i.value='';
  if(!r.ok){m.textContent=r.message||'Не получилось.';this.disabled=false;return}
  ST=await ai({a:'state'});foot()}
async function ask(){if(rec){try{rec.abort()}catch(e){}}{const m=$('aimm');if(m)m.textContent=''}const q=$('aiq'),t=(q.value||'').trim();if(!t||busy)return;busy=true;q.value='';q.style.height='';$('aigo').disabled=true;
  if(!SHOW.length)$('aib').innerHTML='';
  SHOW.push({c:'q',t});add('q',esc(t));MSG.push({role:'user',content:t});keep();
  const w=add('w','Думаю…');let done=false;
  for(let i=0;i<MAXR&&!done;i++){
    const r=await ai({a:'ask',m:MSG,db:db()?'t':'',fin:i===MAXR-1?1:0});
    if(!r.ok){w.remove();SHOW.push({c:'e',t:r.message||'Не получилось.'});add('e',esc(r.message||'Не получилось.'));if(r.nokey){ST.has=false}break}
    if(r.today&&ST)ST.today=r.today;MSG.push(r.msg);
    const tc=r.msg.tool_calls||[];
    if(!tc.length){w.remove();const a=r.msg.content||'Модель не ответила. Спроси ещё раз.';SHOW.push({c:'a',t:a});add('a',fmt(a));done=true;break}
    w.textContent='Читаю 1С… '+(i+1);
    const res=await Promise.all(tc.map(c=>{let p='';try{p=JSON.parse(c.function.arguments||'{}').path||''}catch(e){}return p?oq(p):Promise.resolve({ok:false,message:'Пустой путь.'})}));
    tc.forEach((c,j)=>MSG.push({role:'tool',tool_call_id:c.id,content:JSON.stringify(res[j]).slice(0,60000)}));
  }
  if(!done&&w.isConnected){w.remove()}
  while(MSG.length>60)MSG.shift();while(MSG.length&&MSG[0].role!=='user')MSG.shift();
  keep();busy=false;foot();const q2=$('aiq');if(q2)q2.focus()}
async function open(q){if(!may())return;if(rec){try{rec.abort()}catch(e){}}draw();if(!$('aidlg').open)$('aidlg').showModal();
  $('aisub').textContent=(db()?'Тестовая 1С':'Рабочая 1С')+' · только чтение';foot();ST=await ai({a:'state'});foot();const iq=$('aiq');if(q&&iq&&!busy){iq.value=q;ask()}else if(q&&iq){iq.value=q;iq.oninput()}}
$('aix').onclick=()=>{if(rec){try{rec.abort()}catch(e){}}$('aidlg').close()};
$('ainew').onclick=()=>{if(busy)return;MSG=[];SHOW=[];keep();draw()};
/* плашка 1А: карточка «Спросить 1С» с полем, микрофоном и кнопкой */
document.head.insertAdjacentHTML('beforeend','<style>'+
'#pmaiw{display:none}#pmaiw.ok.mg,.pm-cab:not(.pm-lock).pm-home #pmaiw.ok{display:block}#pmaiw .wrap{padding-block:14px 2px}#pmaiw.mg{margin:0 0 12px}'+
'#pmaiw .aipl{background:#fff;border-radius:16px;padding:14px;box-shadow:0 0 3px rgba(0,0,0,.03),0 2px 10px rgba(15,31,46,.06);font-family:"Exo 2",Arial,sans-serif}'+
'#pmaiw .ait{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 12px;padding:0;border:0;background:none;text-align:left;cursor:pointer;font:inherit}'+
'#pmaiw .aic{flex:0 0 44px;width:44px;height:44px;border-radius:50%;background:#fdeee4;display:flex;align-items:center;justify-content:center}'+
'#pmaiw .ait b{display:block;font:600 17px/1.25 "Exo 2",Arial,sans-serif;color:#0f1e2e}#pmaiw .ait small{display:block;margin-top:2px;font:400 12px/1.3 "Exo 2",Arial,sans-serif;color:#5b6b7c}'+
'#pmaiw .air{display:flex;gap:8px;align-items:flex-end}'+
'#pmaiw .aii{flex:1;min-width:0;height:74px;max-height:160px;resize:none;display:block;border:0;border-radius:12px;background:#eef3f8;padding:10px 12px;font:400 16px/20px "Exo 2",Arial,sans-serif;color:#0f1e2e;caret-color:#f5873e;box-shadow:none}'+
'#pmaiw .aii::placeholder{color:#8a96a3}#pmaiw .aii:focus,#pmaiw .aii:focus-visible{outline:0!important;box-shadow:none!important}'+
'#pmaiw .aim{position:relative;z-index:0;flex:0 0 44px;width:44px;height:44px;border:0;border-radius:50%;background:#eef3f8;color:#5b6b7c;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer}'+
'#pmaiw.on .aim{background:#f5873e;color:#fff}#pmaiw.on .aim::before{content:"";position:absolute;inset:-35%;border-radius:50%;background:rgba(245,135,62,.25);animation:aipl 1.2s ease-out infinite;z-index:-1}'+
'#pmaiw .aig{flex:0 0 auto;height:44px;padding:0 18px;border:0;border-radius:12px;background:#f5873e;color:#fff;font:600 15px "Exo 2",Arial,sans-serif;cursor:pointer}'+
'#pmaiw .aie{margin:8px 2px 0;font:400 12px/1.3 "Exo 2",Arial,sans-serif;color:#b42318}#pmaiw .aie:empty{display:none}'+
'</style>');
function plate(){
  if(!$('pmaiw')){const h=$('pmhi'),s=$('status');if(!h&&!s)return;
    const MIC2=MIC.replace(/width="16" height="16"/,'width="20" height="20"');
    const x='<div id="pmaiw"'+(h?'':' class="mg"')+'><div class="wrap"><div class="aipl"><button class="ait" id="pmaio" type="button"><span class="aic">'+WAND.replace(/width="28" height="28"/,'width="24" height="24"')+'</span><span><b>Спросить 1С</b><small>Спроси что угодно по 1С простыми словами</small></span></button>'+
      BOX({b:'pmaicb',q:'pmaiq',x:'pmaix',m:'pmaim',s:'pmais',g:'pmaig'},'Вопрос по 1С')+'<p class="aie" id="pmaie"></p></div></div></div>';
    if(h)h.insertAdjacentHTML('afterend',x);else{s.insertAdjacentHTML('beforebegin',x);$('pmaiw').firstChild.className=''}
    const q=$('pmaiq'),say=t=>{$('pmaie').textContent=t},go=()=>{const v=q.value.trim();if(rec){try{rec.abort()}catch(e){}}say('');q.value='';q.style.height='';q.blur();open(v)};
    $('pmaio').onclick=()=>open('');$('pmaig').onclick=()=>{if(rec&&rec.send){rec.send();return}go()};$('pmais').onclick=()=>{if(rec)rec.stop()};$('pmaix').onclick=()=>{if(rec)rec.abort()};q.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!('ontouchstart' in window)){e.preventDefault();go()}};q.oninput=()=>{q.style.height='auto';q.style.height=Math.min(200,Math.max(66,q.scrollHeight))+'px'};
    $('pmaim').onclick=()=>hear(q,ST8($('pmaicb')),say,go)}
  $('pmaiw').classList.toggle('ok',may())}
const R=window.__PMroles;window.__PMroles=function(){const x=R&&R.apply(this,arguments);plate();return x};
plate();
})();
