import fs from 'node:fs'
import path from 'node:path'
import {chromium} from 'playwright-core'
import {bundle,dist} from './build.mjs'
import {serve} from './serve.mjs'

const args=process.argv.slice(2)
const mask=args.find(arg=>arg.startsWith('--portal-mask='))
const dims=mask?.slice('--portal-mask='.length).split('x')
if(dims&&(dims.length!==2||dims.some(n=>!/^\d+$/.test(n)||+n<1||+n>256)))throw Error('Expected --portal-mask=WIDTHxDEPTH in model units (1..256)')
const brightness=args.find(arg=>arg.startsWith('--brightness='))?.split('=')[1]??'100'
if(!/^([0-9]{1,2}|100)$/.test(brightness))throw Error('Brightness must be an integer from 0 to 100')
const [id,key,output,size='384']=args.filter(arg=>arg!==mask&&!['--editor','--ortho','--no-glow','--no-particles'].includes(arg)&&arg!=='--header'&&arg!=='--no-floor'&&!arg.startsWith('--brightness='))
if(!output)throw Error('Usage: npm run gif -- MODEL CLIP OUTPUT.gif [256|384|512|768] [--header] [--editor] [--ortho] [--no-glow] [--no-particles] [--no-floor] [--brightness=0..100] [--portal-mask=42x40]')
await bundle()
const catalog=JSON.parse(fs.readFileSync(path.join(dist,'catalog.json')))
const matches=catalog.filter(c=>c.id===id||c.file===id)
if(matches.length!==1)throw Error('Provide a unique model ID or project path')
const {server,url}=await serve()
let browser
try{
 browser=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--enable-unsafe-swiftshader']})
 const page=await browser.newPage()
 page.on('pageerror',e=>console.error(e))
 await page.goto(url+'#'+matches[0].file)
 await page.waitForFunction(file=>window.ready===file,matches[0].file)
 if(args.includes('--ortho'))await page.click('[data-mode=ortho]')
 if(args.includes('--no-particles'))await page.evaluate(()=>document.getElementById('particles').checked=false)
 if(args.includes('--editor')||args.includes('--no-glow')){
  await page.evaluate(args=>{
   if(args.includes('--editor'))document.getElementById('tracks').value='editor'
   if(args.includes('--no-glow'))document.getElementById('glow').checked=false
   document.getElementById('tracks').dispatchEvent(new Event('change'))
  },args)
  await page.waitForFunction(()=>!document.getElementById('save').disabled)
 }
 const name=await page.locator('#clip').evaluate((sel,key)=>[...sel.options].find(o=>o.value.split('.').pop()===key)?.value,key.toLowerCase())
 if(!name)throw Error('Unknown animation '+key)
 await page.selectOption('#clip',name)
 if(!['256','384','512','768'].includes(size))throw Error('Invalid size')
 await page.click('#tab-view')
 if(dims){
  if(!await page.isVisible('#mask')||!['summon','death','all'].includes(name.split('.').pop()))throw Error('Portal mask requires a Void Hollow portal model and summon, death or all')
  await page.check('#mask')
  await page.fill('#maskWidth',dims[0])
  await page.fill('#maskDepth',dims[1])
 }
 await page.fill('#brightness',brightness)
 if(args.includes('--no-floor'))await page.uncheck('#board')
 await page.click('#tab-files')
 await page.selectOption('#size',size)
 if(args.includes('--header'))await page.check('#header')
 const download=page.waitForEvent('download',{timeout:900000})
 await page.click('#save')
 await (await download).saveAs(output)
 if(process.env.VIEWER_SCREEN)await page.screenshot({path:process.env.VIEWER_SCREEN})
 console.log(output)
}finally{
 await browser?.close()
 server.close()
}
