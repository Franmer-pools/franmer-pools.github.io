'use strict'
const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright')
const [base,target,out]=process.argv.slice(2).map(p=>path.resolve(p))
const proof=out;fs.mkdirSync(proof,{recursive:true})
const failures=[],log=[]
function check(ok,id){(ok?log:failures).push(id);console.log(ok?'PASS':'BLOCK',id)}
const read=(dir,f)=>fs.readFileSync(path.join(dir,f),'utf8')
function verify(dir){
 const rules={'CNAME':['franmer-shop.ru'],'index.html':['store-menu','href="#contacts"','id="grid"','id="catalog"','id="cats"','id="more"','storefront-home.js'],'users/index.html':['partner.js','ai.js'],'users/mgr.html':['id="frSpec"','id="frQuote"','id="frStock"','id="frMail"','id="frInbox"','id="go"','id="frRefresh"','mgr-only-ai.js','mgr-only-quote.js','manager-quote.js'],'montazh/index.html':['/users/'],'users/mgr-only-ai.js':["kind:'ai'","a:'state'","a:'ask'"],'users/mgr-only-quote.js':['/oq?p=','X-Code'],'app.js':['catalog.json','patch.json','montazh/retail.json']}
 for(let [f,keys] of Object.entries(rules)){
  let s=read(dir,f)
  for(let k of keys)check(s.includes(k),f+' '+k)
 }
 for(let f of ['catalog.json','patch.json','montazh/retail.json']){
  let a=JSON.parse(read(base,f)),b=JSON.parse(read(dir,f))
  check(Object.keys(b).length>0,f+' nonempty')
  if(f==='catalog.json')for(let k of ['items','groups']){
   let ids=new Set(b[k].map(x=>x.id))
   check(ids.size===b[k].length&&a[k].every(x=>ids.has(x.id)),k+' preserve IDs '+a[k].length)
  }
 }
}
async function render(browser,dir,tag,width){
 const page=await browser.newPage({viewport:{width,height:width<600?844:920},reducedMotion:'reduce',serviceWorkers:'block'})
 page.setDefaultTimeout(4500)
 const errs=[];page.on('pageerror',e=>errs.push(e.name))
 await page.route('**/*',async r=>{
  const u=new URL(r.request().url()),f=path.resolve(dir,'.'+(u.pathname==='/'?'/index.html':decodeURIComponent(u.pathname)))
  if(r.request().resourceType==='image'&&!['/franmer-shop-header.svg','/img-hero/equipment-v2.webp','/hero.jpg'].includes(u.pathname))return r.fulfill({contentType:'image/gif',body:Buffer.from('R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==','base64')})
  if(u.origin!=='http://shop.test'||!f.startsWith(dir+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()||!fs.realpathSync(f).startsWith(dir+path.sep))return r.abort()
  if(!/\.(html|js|css|json|svg|woff2?|ttf|webp|jpg)$/.test(f))return r.abort()
  await r.fulfill({path:f})
 })
 try{
  await page.goto('http://shop.test/')
  await page.addStyleTag({content:'*{animation:none!important;transition:none!important;scroll-behavior:auto!important}#grid img{visibility:hidden!important}'})
  await page.locator('#grid > :not(.plist)').first().waitFor({state:'attached'})
  const prefix=tag+' '+width
  check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),prefix+' viewport')
  await page.evaluate(async()=>{await document.fonts.ready;await document.querySelector('.equipment img').decode();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))})
  const pic=async name=>page.screenshot({path:path.join(proof,tag+'-'+width+'-'+name+'.png'),animations:'disabled'})
  await pic('home')
  await page.locator('.store-menu summary').click()
  await page.locator('.store-menu a[href="#contacts"]').click()
  await page.locator('#shop-help[open]').waitFor()
  await pic('contacts')
  await page.getByRole('button',{name:'Закрыть',exact:true}).click()
  check(!await page.locator('#shop-help').isVisible(),prefix+' contacts open and close')
  const imageSafe=await page.evaluate(()=>{
    const original=document.querySelector('#grid img[onerror]')
    if(!original)return 'no test image'
    const removed=original.cloneNode(false)
    try{removed.onerror.call(removed,new Event('error'));return 'safe'}catch(e){return e.name}
  })
  if(tag==='reference')console.log('Reference detached image',imageSafe)
  else check(imageSafe==='safe',prefix+' detached image '+imageSafe)
  if(tag==='reference'){console.log('Reference errors',errs.length)}else check(!errs.length,prefix+' no script errors '+errs.join(','))
 }finally{await page.close()}
}
;(async()=>{
 let browser
 try{
  verify(target)
  if(!failures.length){
   browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined})
   for(let width of [390,1440]){
    for(let [dir,tag] of [[base,'reference'],[target,'candidate']])await render(browser,dir,tag,width)
    for(let name of ['home','contacts']){
     const snap=t=>fs.readFileSync(path.join(proof,t+'-'+width+'-'+name+'.png'))
     check(snap('reference').equals(snap('candidate')),width+' '+name+' visual match')
    }
   }
  }
 }catch(e){failures.push(e.message.slice(0,200));console.error(e.message.slice(0,300))}
 finally{
  if(browser)await browser.close()
  fs.writeFileSync(path.join(proof,'checks.json'),JSON.stringify({passed:log,failed:failures},null,2))
  if(failures.length)process.exitCode=1
 }
})()
