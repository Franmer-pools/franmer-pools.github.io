import re,sys
R='/home/user/repo/users/'
s=open(R+'partner.js',encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(a[:60],c)
    s=s.replace(a,b)
# 3: discount badge next to qty
rep("""+'">+</button></div>'+(c.r==null?'':'<b class="vqp" data-vqp="'+id+'">'""",
    """+'">+</button></div>'+'<i class="vqd" data-vqd="'+id+'">'+(c.dp>0?'−'+vPc(c.dp)+' %':'')+'</i>'+(c.r==null?'':'<b class="vqp" data-vqp="'+id+'">'""")
# 2: stop price row first in calculator
rep("""'<div class="vac vlc"><p class="vcr"><span>Цена со скидкой</span>""",
    """'<div class="vac vlc">'+vStp(x,n)+'<p class="vcr"><span>Цена со скидкой</span>""")
rep("var VLO=new Set();function vLe(",
    "var VLO=new Set();/* копия fxd: строка «Стоп-цена» = минимальная цена компании × количество */function vStp(x,n){const r=retail(x);if(r==null)return '';const p=anM(x.id,Math.round(r));if(p==null)return '';return '<p class=\"vcr vstp\"><span>Стоп-цена</span><span class=\"vcv\"><b>'+vR(p*n)+'</b><i class=\"vrb\">₽</i></span></p>'}function vLe(")
rep("""document.querySelectorAll('[data-vqp]').forEach(q=>{if(q.dataset.vqp===id)q.innerHTML=vP(c.f)});""",
    """document.querySelectorAll('[data-vqp]').forEach(q=>{if(q.dataset.vqp===id)q.innerHTML=vP(c.f)});document.querySelectorAll('[data-vqd]').forEach(q=>{if(q.dataset.vqd===id)q.textContent=c.dp>0?'−'+vPc(c.dp)+' %':''});""")
# 8: admin plates
rep("""+'<button class="adr" id="adcd" type="button"><span>Коды<small>Коды для входа сотрудников</small></span>'+CH+'</button>';""",
    """+'<button class="adr" id="adcd" type="button"><span>Коды<small>Коды для входа сотрудников</small></span>'+CH+'</button>'+($('pmclm')&&!$('pmclm').hidden?'<button class="adr" id="admg" type="button"><span>Экран менеджера<small>Как видит менеджер</small></span>'+CH+'</button>':'')+($('pmsite')?'<button class="adr" id="adsi" type="button"><span>Сайт для клиента<small>Открыть магазин</small></span>'+CH+'</button>':'');""")
rep("""  $('adcd').onclick=()=>open();""",
    """  if($('admg'))$('admg').onclick=()=>$('pmclm').click();if($('adsi'))$('adsi').onclick=()=>$('pmsite').click();$('adcd').onclick=()=>open();""")
css=open('/home/user/fx/fix.css',encoding='utf-8').read().replace('\n','').replace("'","\\'")
s+="\n/* копия fxd: правки дизайна на проверку, Артём 09.12 */document.head.insertAdjacentHTML('beforeend','<style id=\"pmfix\">"+css+"</style>');(function(){const k=()=>{const e=document.getElementById('pmfix');if(e&&e!==document.head.lastElementChild)document.head.appendChild(e)};new MutationObserver(k).observe(document.head,{childList:true})})();\n"
open(R+'pd.js','w',encoding='utf-8').write(s)
h=open(R+'index.html',encoding='utf-8').read()
h2=re.sub(r'partner\.js\?v=\d+','pd.js?v='+sys.argv[1],h)
assert h2!=h
h2=h2.replace('<head>','<head><meta name="robots" content="noindex,nofollow">',1)
open(R+'fxd.html','w',encoding='utf-8').write(h2)
print('ok',len(s))
