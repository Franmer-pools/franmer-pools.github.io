import json, sys, asyncio
from playwright.async_api import async_playwright
B='http://localhost:8000'
SESSION={"s":1,"o":1,"c":"0000","h":"test","n":"Артём","r":"o"}
HID='a'*24
HIST={"ok":True,"items":[{"id":HID,"bowl":"Орлеан 8,0","kp":"23551","shifr":"ОРЛ-23551","at":"20.12.2026 17:54","photo":"/pp/a/"+HID+"/photo.jpg","pdf":"/pp/a/"+HID+"/out.pdf"}]}
async def route(r):
    u=r.request.url
    if 'localhost:8000' in u: return await r.continue_()
    if 'vds.ru' in u or 'trycloudflare' in u:
        if '/health' in u: return await r.fulfill(json={"ok":True})
        if '/pp/hist' in u: return await r.fulfill(json=HIST)
        if 'photo.jpg' in u: return await r.fulfill(status=404,body='')
        return await r.fulfill(json={"ok":True,"rows":[]})
    if 'script.google.com' in u: return await r.fulfill(json={"ok":True})
    if 'fonts.g' in u: return await r.continue_()
    return await r.abort()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        ctx=await b.new_context(viewport={"width":402,"height":874},device_scale_factor=2,is_mobile=True,has_touch=True)
        await ctx.route('**/*',route)
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        # 1 not logged in
        await pg.goto(B+'/engineer/'); await pg.wait_for_timeout(3500)
        print('1 url',pg.url, 'title', await pg.evaluate("(document.querySelector('#plog .pfr')||{}).textContent"))
        await pg.screenshot(path='s1_login.png')
        # 2 logged in
        await pg.evaluate("s=>localStorage.setItem('franmer-partner',JSON.stringify(s))",SESSION)
        await pg.goto(B+'/engineer/'); await pg.wait_for_timeout(5000)
        print('2 url',pg.url)
        await pg.screenshot(path='s2_eng.png')
        await pg.screenshot(path='s2_eng_full.png',full_page=True)
        info=await pg.evaluate("""()=>({links:[...document.querySelectorAll('a')].map(a=>a.getAttribute('href')),
          buttons:[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim()).slice(0,40),
          text:document.body.innerText.slice(0,600)})""")
        print('2 info',json.dumps(info,ensure_ascii=False))
        # 3 logout
        await pg.click('#enout'); await pg.wait_for_timeout(3000)
        print('3 url',pg.url, await pg.evaluate("localStorage.getItem('franmer-partner')"), await pg.evaluate("(document.querySelector('#plog .pfr')||{}).textContent"))
        # 4 owner cabinet still same (no entry)
        await pg.evaluate("s=>localStorage.setItem('franmer-partner',JSON.stringify(s))",SESSION)
        await pg.goto(B+'/users/'); await pg.wait_for_timeout(4000)
        print('4 url',pg.url)
        await pg.screenshot(path='s4_owner.png')
        # 5 office for comparison
        await pg.goto(B+'/users/mgr.html?office=1&v=13'); await pg.wait_for_timeout(5000)
        print('5 url',pg.url)
        await pg.screenshot(path='s5_office.png')
        print('errors',errs[:10])
        await b.close()
asyncio.run(main())
