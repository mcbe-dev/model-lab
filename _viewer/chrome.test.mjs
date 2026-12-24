import {chromium} from 'playwright-core'
import {serve} from './serve.mjs'
import {PNG} from 'pngjs'
import {GifReader} from 'omggif'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {server,url}=process.argv[2]?{url:process.argv[2]}:await serve()
let browser
try{
 browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
const p=await browser.newPage()
p.on('pageerror',e=>console.error(e.message))
p.on('response',r=>{if(r.url().includes('codecs/')||r.status()>=400)console.log(r.status(),r.url())})
await p.goto(url+'#meridian_vault/orrery_hound/orrery_hound.bbmodel',{waitUntil:'domcontentloaded'})
await p.waitForFunction(()=>window.ready)
console.log(browser.version(),await p.locator('#library button').count())
await p.selectOption('#clip',{label:'Howl'})
await p.locator('#time').evaluate(e=>{e.value=.2;e.dispatchEvent(new Event('input'))})
await p.check('#header')
for(const ext of ['png','gif']){
 const files=[]
 for(const opt of [false,true]){
  await p.locator('#optimize').setChecked(opt)
  const done=p.waitForEvent('download',{timeout:100000})
  await p.click(ext==='png'?'#png':'#save')
  const d=await done
  const f=fs.readFileSync(await d.path())
  console.log(d.suggestedFilename(),f.length,await p.textContent('#result'))
  files.push(f)
 }
 const [a,b]=files
 assert(b.length<a.length)
 if(ext==='png')assert(PNG.sync.read(a).data.equals(PNG.sync.read(b).data))
 else{
 const [x,y]=files.map(f=>new GifReader(f))
 assert.equal(x.loopCount(),y.loopCount())
 function* frames(r){
 const data=Buffer.alloc(r.width*r.height*4)
 for(let i=0;i<r.numFrames();i++){r.decodeAndBlitFrameRGBA(i,data);for(let j=0;j<r.frameInfo(i).delay;j++)yield data}
 }
 const it=frames(y)
 for(const data of frames(x))assert(data.equals(it.next().value))
 assert(it.next().done)
 console.log('identical GIF timeline',x.numFrames(),y.numFrames())
 }
}
}finally{await browser?.close();server?.close()}
