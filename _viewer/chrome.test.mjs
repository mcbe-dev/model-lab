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
console.log(browser.version())
assert.equal(await p.inputValue('#clip'),'all')
assert.equal(await p.locator('#maskRow').count(),0)
await p.selectOption('#clip',{label:'Howl'})
await p.locator('#time').evaluate(e=>{e.value=.2;e.dispatchEvent(new Event('input'))})
await p.click('#tab-files')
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
await p.keyboard.press('Escape')
await p.waitForSelector('.tile')
const total=await p.locator('.tile').count()
assert.equal(total,Number(await p.textContent('#groups span')))
await p.click('[data-key="aurora_caravan"]')
await p.fill('#search','aurora')
const matches=await p.locator('.tile').count()
assert(matches>1&&matches<total)
await p.locator('.tile').first().click()
await p.waitForFunction(()=>window.ready)
assert.equal(await p.textContent('#place'),'1/'+matches)
const file=await p.evaluate(()=>window.ready)
await p.keyboard.press('ArrowRight')
await p.waitForFunction(first=>window.ready&&window.ready!==first,file)
assert.equal(await p.textContent('#place'),'2/'+matches)
await p.click('[data-mode=ortho]')
assert.equal(await p.getAttribute('[data-mode=ortho]','aria-pressed'),'true')
for(const [width,height] of [[1280,800],[768,768],[390,844],[320,620],[667,375]]){
 await p.setViewportSize({width,height})
 const canvas=await p.locator('#screen').boundingBox()
 const footer=await p.locator('footer').boundingBox()
 const actions=await p.locator('#actions').boundingBox()
 assert(canvas.height>100&&canvas.y+canvas.height<=footer.y+1)
 assert(actions.y+actions.height<=height+1&&actions.x+actions.width<=width+1)
 assert(await p.evaluate(()=>document.querySelector('#sheet').scrollWidth<=innerWidth))
}
await p.click('#close')
await p.waitForSelector('#sheet',{state:'hidden'})
assert.equal(await p.inputValue('#search'),'aurora')
assert.equal(await p.locator('.tile').count(),matches)
console.log('Gallery, camera, keyboard, responsive layout and history passed',total)
await p.setViewportSize({width:1100,height:720})
const toad='void_hollow/gloom_toad/gloom_toad.bbmodel'
await p.goto(url+'#'+toad,{waitUntil:'domcontentloaded'})
await p.waitForFunction(file=>window.ready===file,toad)
await p.selectOption('#clip',{label:'Summon'})
await p.uncheck('#particles')
await p.locator('#time').evaluate(e=>{e.value=.6;e.dispatchEvent(new Event('input'))})
await p.click('#tab-view')
await p.uncheck('#board')

async function exportStill(){
 await p.click('#tab-files')
 const pending=p.waitForEvent('download')
 await p.click('#png')
 const frame=PNG.sync.read(fs.readFileSync(await (await pending).path()))
 await p.click('#tab-view')
 return frame.data
}
const midway=await exportStill()
const seek=async t=>{
 await p.locator('#time').evaluate((e,t)=>{e.value=t;e.dispatchEvent(new Event('input'))},t)
 return exportStill()
}
const start=await seek(0)
assert(!start.equals(midway))
assert(midway.equals(await seek(.6)))
await p.click('#tab-motion')
await p.selectOption('#clip',{label:'Death'})
await p.click('#tab-view')
const sinking=await seek(1.5)
const closed=await seek(2.4)
assert(!closed.equals(sinking))
assert(closed.equals(await seek(2.4)))
await p.click('#tab-files')
await p.uncheck('#header')
const download=p.waitForEvent('download',{timeout:100000})
await p.click('#save')
const gif=new GifReader(fs.readFileSync(await (await download).path()))
const pixels=Buffer.alloc(gif.width*gif.height*4)
const coverage=[]
for(let i=0;i<gif.numFrames();i++){
 gif.decodeAndBlitFrameRGBA(i,pixels)
 let count=0
 for(let j=4;j<pixels.length;j+=4)if(pixels.readUInt32LE(j)!==pixels.readUInt32LE(0))count++
 coverage.push(count)
}
assert(coverage[0]>100&&coverage[Math.floor(coverage.length/2)]>100)
assert.equal(coverage.at(-1),0)
console.log('Portal playback, seek, PNG and GIF export passed')
}finally{await browser?.close();server?.close()}
