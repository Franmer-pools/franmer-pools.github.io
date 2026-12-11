# One-off (Artem, Dec 11 «Да, делай»): photos that patch.json takes from other sites are saved into img/<id>.jpg,
# and patch.json then points to our copy, so the nightly photo rule processes them like the rest.
import json,sys,io,urllib.request
from PIL import Image
root=sys.argv[1]; p=json.load(open(f'{root}/patch.json',encoding='utf-8')); n=0
for k,v in p.get('set',{}).items():
    u=str(v.get('img',''))
    if not u.startswith('http'): continue
    try:
        r=urllib.request.urlopen(urllib.request.Request(u.replace(' ','%20'),headers={'User-Agent':'Mozilla/5.0'}),timeout=40).read()
        im=Image.open(io.BytesIO(r)); im=im.convert('RGBA'); bg=Image.new('RGB',im.size,'white'); bg.paste(im,mask=im.split()[3])
        bg.save(f'{root}/img/{k}.jpg',quality=92); v['img']=f'img/{k}.jpg'; n+=1; print('ok',k,im.size)
    except Exception as e: print('нет',k,e)
json.dump(p,open(f'{root}/patch.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('сохранено',n)
