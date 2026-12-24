import {createDepthMask,setPortalMask} from './occlusion.mjs'
import {createFloor,fitFloor} from './floor.mjs'
import {playlist,sampleReel} from '../_motion/playlist.mjs'
import {header,headerHeight,remaining} from '../_motion/header.mjs'
import {particles} from './particles.mjs'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {frameView} from './camera.mjs'
import {createRig} from './rig.mjs'
import {encodeGif} from './gif.mjs'

const $=id=>document.getElementById(id)
const title=id=>id.replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase())
const canvas=$('screen'), scene=new T.Scene()
let camera=new T.PerspectiveCamera(60,1,.01,10000)
const renderer=new T.WebGLRenderer({canvas,antialias:true,stencil:true,preserveDrawingBuffer:true})
let controls=new OrbitControls(camera,canvas)
for(const button of $('cameras').children)button.onclick=()=>{
 if(button.getAttribute('aria-pressed')==='true')return
 for(const b of $('cameras').children)b.setAttribute('aria-pressed',b===button)
 const old=camera,target=controls.target.clone()
 const direction=old.position.clone().sub(target)
 const tangent=Math.tan(Math.PI/6)
 const extent=old.isPerspectiveCamera?direction.length()*2*tangent:span/old.zoom
 controls.dispose()
 camera=old.isPerspectiveCamera?new T.OrthographicCamera(-1,1,1,-1,.01,10000):new T.PerspectiveCamera(60,1,.01,10000)
 if(camera.isOrthographicCamera)camera.zoom=span/extent
 else direction.setLength(extent/(2*tangent))
 camera.position.copy(target).add(direction)
 controls=new OrbitControls(camera,canvas)
 controls.target.copy(target)
 controls.update()
 resize()
}
const sun=new T.DirectionalLight(0xfff6e3,2)
sun.position.set(-5,10,-6)
const riders=new T.Group()
const ambient=new T.AmbientLight()
const board=createFloor()
const portalMask=createDepthMask()
scene.add(ambient,sun,riders,board,portalMask)
$('mask').onchange=()=>$('maskSize').hidden=!$('mask').checked
function updateLighting(){
 const value=+$('brightness').value
 const intensity=(value/100)**2
 ambient.intensity=1.8*intensity
 sun.intensity=2*intensity
 board.material.color.setScalar(.08+.92*intensity)
 range($('brightness'))
 $('level').textContent=value+'%'
}
$('brightness').oninput=updateLighting
$('board').onchange=()=>{board.visible=$('board').checked}
updateLighting()
const catalog=await (await fetch('catalog.json')).json()
let rig, lightMaps=[], lightMaterial, particleSystem, item, serial=0, playing=true, busy=false, time=0, span=32, seats=[]
const isAll=()=>$('clip').value==='all'
let reel, sources, passCounts, activeClip
const duration=()=>isAll()?reel.frames/20:rig?.clips.get($('clip').value)?.clip.length||1
function updateSchedule(){
 reel=playlist(sources,passCounts)
 localStorage.setItem('passes:'+item.file,JSON.stringify(passCounts))
 $('time').max=duration()
 time=Math.min(time,duration())
}
function repeatControls(){
 $('counts').replaceChildren(...reel.entries.map(({key,repeats})=>{
  const label=document.createElement('label'),select=document.createElement('select')
  for(let i=1;i<=5;i++)select.add(new Option(i+'×',i))
  select.value=repeats
  select.onchange=()=>{passCounts[key]=+select.value;updateSchedule()}
  label.append(title(key),select)
  return label
 }))
}
$('defaults').onclick=()=>{passCounts={};updateSchedule();repeatControls()}
function sample(t){
 if(!isAll())return {name:$('clip').value,time:t}
 const frame=sampleReel(reel,t*20)
 return {...frame,name:sources[frame.entry.key].name}
}
const status=message=>$('status').textContent=message
const visible=new IntersectionObserver(changes=>{
 for(const {isIntersecting,target} of changes){
  if(!isIntersecting)continue
  visible.unobserve(target)
  const loop=new Image()
  loop.fetchPriority='low'
  loop.onload=()=>{if(target.isConnected)target.replaceWith(loop)}
  loop.alt=''
  loop.src=target.dataset.idle
 }
})
const sheet=$('sheet')
const themes=new Map()
for(const c of catalog){
 if(!themes.has(c.theme))themes.set(c.theme,[])
 themes.get(c.theme).push(c)
}
const plain=s=>s.toLowerCase().replaceAll('_',' ')
let theme='', results=catalog
for(const [key,members] of [['',catalog],...themes]){
 const chip=document.createElement('button'),count=document.createElement('span')
 count.textContent=members.length
 chip.append(plain(key)||'all',count)
 chip.dataset.key=key
 chip.onclick=()=>{
  theme=key
  library()
  chip.scrollIntoView({block:'nearest',inline:'nearest'})
 }
 $('groups').append(chip)
}
function tags(c){
 return [c.idle?'idle':plain(c.theme),c.fx&&'particles',c.energy&&'glow'].filter(Boolean)
}
function card(c){
 const b=document.createElement('button'),img=new Image()
 b.className='tile'
 img.loading='lazy'
 img.alt=''
 if(c.idle){
  img.dataset.idle=c.idle
  img.onload=img.onerror=()=>{if(img.isConnected)visible.observe(img)}
 }
 img.src=c.preview
 const label=document.createElement('span'),meta=document.createElement('small')
 label.textContent=title(c.id)
 meta.textContent=tags(c).join(' · ')
 b.append(img,label,meta)
 b.onclick=()=>{history.pushState({gallery:true},'','#'+c.file);route()}
 return b
}
function library(){
 visible.disconnect()
 for(const b of $('groups').children)b.setAttribute('aria-pressed',b.dataset.key===theme)
 const words=plain($('search').value).trim().split(/\s+/)
 results=[]
 $('library').replaceChildren()
 for(const [key,members] of themes){
  if(theme&&key!==theme)continue
  const matches=members.filter(c=>words.every(w=>plain([c.id,key,...tags(c)].join(' ')).includes(w)))
  if(!matches.length)continue
  results.push(...matches)
  const section=document.createElement('section'),heading=document.createElement('h2'),grid=document.createElement('div')
  heading.textContent=plain(key)
  grid.className='grid'
  grid.append(...matches.map(card))
  section.append(heading,grid)
  $('library').append(section)
 }
 $('none').hidden=!!results.length
 window.scrollTo(0,0)
}
$('search').oninput=library
if(!selected())library()

const tabs=[...$('tabs').children]
function selectTab(tab){
 for(const b of tabs){
  b.setAttribute('aria-selected',b===tab)
  b.tabIndex=b===tab?0:-1
  $(b.getAttribute('aria-controls')).hidden=b!==tab
 }
 $('panel').scrollTop=0
}
for(const tab of tabs)tab.onclick=()=>selectTab(tab)
selectTab(tabs[0])
const browseList=c=>results.includes(c)?results:catalog
function browse(step){
 const list=browseList(item)
 if(!window.ready||busy||list.length<2)return
 const index=(list.indexOf(item)+step+list.length)%list.length
 history.replaceState(history.state,'','#'+list[index].file)
 route()
}
$('previous').onclick=()=>browse(-1)
$('forward').onclick=()=>browse(1)
$('shuffle').onclick=()=>browse(1+Math.floor(Math.random()*(browseList(item).length-1)))
$('close').onclick=()=>{
 if(busy)return
 if(history.state?.gallery){history.back();return}
 history.replaceState(null,'',location.pathname+location.search)
 route()
}
sheet.oncancel=e=>{e.preventDefault();$('close').click()}
sheet.onkeydown=e=>{
 if(busy||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,select'))return
 const step=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
 if(step){
  e.preventDefault()
  if(tabs.includes(e.target)){
   const tab=tabs[(tabs.indexOf(e.target)+step+tabs.length)%tabs.length]
   selectTab(tab)
   tab.focus()
  }else browse(step)
 }else if(e.code==='Space'&&!e.target.matches('button,summary,a')){
  e.preventDefault()
  $('play').click()
 }
}
function range(input){
 input.style.setProperty('--at',100*input.value/input.max+'%')
}
function updateMaskSize(){
 for(const id of ['maskWidth','maskDepth'])range($(id))
 const width=$('maskWidth').value
 $('maskSpan').textContent=width+' × '+width
 $('maskDrop').textContent=$('maskDepth').value
}
$('maskWidth').oninput=$('maskDepth').oninput=updateMaskSize
updateMaskSize()

function dispose(group){
 const mats=new Set()
 group.traverse(o=>{
  o.geometry?.dispose()
  if(o.material)for(const m of [o.material].flat())mats.add(m)
 })
 for(const m of mats){m.map?.dispose();m.dispose()}
 group.removeFromParent()
}
function positions(){
 $('seats').replaceChildren()
 for(const child of riders.children.slice())dispose(child)
 seats.forEach((xyz,i)=>{
  const rider=new T.Group(), row=document.createElement('div')
  row.className='seat'
  const mat=new T.MeshLambertMaterial({color:0x70e0ce,transparent:true,opacity:.8})
  for(const [x,y,z,w,h,d] of [[0,16,0,8,8,8],[0,6,0,8,12,4],[-6,5,0,4,12,4],[6,5,0,4,12,4],[-2,-1,-5,4,4,12],[2,-1,-5,4,4,12]]){
   const cube=new T.Mesh(new T.BoxGeometry(w,h,d),mat)
   cube.position.set(x,y,z)
   rider.add(cube)
  }
  rider.position.set(-xyz[0]*16,xyz[1]*16,xyz[2]*16)
  riders.add(rider)
  xyz.forEach((n,k)=>{
   const input=document.createElement('input')
   input.type='number';input.step=.05;input.value=n
   input.setAttribute('aria-label','Seat '+(i+1)+' '+'XYZ'[k])
   input.onchange=()=>{xyz[k]=+input.value;storeSeats()}
   row.append(input)
  })
  const remove=document.createElement('button')
  remove.textContent='×'
  remove.onclick=()=>{seats.splice(i,1);storeSeats()}
  row.append(remove)
  $('seats').append(row)
 })
}
function storeSeats(){
 localStorage.setItem(item.file,JSON.stringify(seats))
 positions()
}
$('add').onclick=()=>{seats.push([0,1,0]);storeSeats()}
riders.visible=false
$('seats').parentNode.ontoggle=e=>riders.visible=e.target.open
function pose(t){
 rig.pose(activeClip,t,{'query.ground_speed':+$('ground').value,'query.head_y_rotation':+$('yaw').value,'query.is_on_ground':+$('floor').checked,'query.is_riding':+$('ride').checked,'query.has_rider':+(riders.visible&&seats.length>0)},camera)
}
function resize(size){
 const w=size||canvas.clientWidth,h=size||canvas.clientHeight
 if(!w||!h)return
 renderer.setSize(w,h,false)
 frameView(camera,w,h,span)
}
function reset(){
 if(!rig)return
 const bounds=new T.Box3()
 const names=isAll()?[...rig.clips.keys()]:[$('clip').value]
 for(const name of names){
  activeClip=name
  for(let i=0;i<=8;i++){
   pose((rig.clips.get(name)?.clip.length||1)*i/8)
   bounds.expandByObject(rig.root,true)
  }
 }
 const target=bounds.getCenter(new T.Vector3())
 span=Math.max(4,bounds.getSize(new T.Vector3()).length()*1.12)
 fitFloor(board,span)
 camera.zoom=1
 camera.position.copy(target).add(new T.Vector3(-.6,.32,-1).setLength(camera.isPerspectiveCamera?span/(2*Math.tan(Math.PI/6)):span*2))
 controls.target.copy(target)
 controls.update()
 resize()
}
$('reset').onclick=reset
new ResizeObserver(()=>{if(!busy)resize()}).observe(canvas)
function play(flag){
 playing=flag
 $('play').textContent=playing?'pause':'play'
}
$('clip').onchange=()=>{
 time=0
 $('time').max=duration()
 $('schedule').hidden=$('now').hidden=!isAll()
 $('header').disabled=!rig.clips.size
 if(!rig.clips.size)$('header').checked=false
 play(!!rig.clips.size)
 reset()
}
$('play').onclick=()=>{if(time>=duration())time=0;play(!playing)}
$('time').oninput=()=>{play(false);time=+$('time').value}
function draw(seconds,view=camera){
 const {name,time:t,previous,blend,entry,next}=sample(seconds)
 activeClip=name
 if(entry&&!busy){
  const count=remaining(entry,seconds*20)
  $('current').textContent=title(entry.key)
  $('passes').textContent=count?'×'+count:''
  $('next').textContent='Next · '+title(next.key)
 }
 // Interpolate local transforms without shortening either clip.
 let prior
 if(previous){
  activeClip=sources[previous.key].name
  pose(previous.ticks/20)
  prior=[...rig.parts.values()].map(({group:g})=>[g,g.position.clone(),g.quaternion.clone(),g.scale.clone()])
  activeClip=name
 }
 if(lightMaps.length){
  const key=name.split('.').pop()
  const level=item.energy.levels[key]?.findLast(([at])=>t+1e-6>=at)?.[1]??0
  lightMaterial.map=lightMaps[level]
 }
 if(particleSystem){
  particleSystem.group.visible=$('particles').checked
  if(particleSystem.group.visible){
   const count=particleSystem.display(name,t)
   if(!busy)$('fxcount').textContent=count+' live'
  }else{
   pose(t)
   $('fxcount').textContent='Off'
  }
 }else pose(t)
 if(prior)for(const [g,pos,rot,scale] of prior){
  g.position.lerp(pos,1-blend)
  g.quaternion.slerp(rot,1-blend)
  g.scale.lerp(scale,1-blend)
 }
 setPortalMask(portalMask,!$('maskRow').hidden&&$('mask').checked,name,
  +$('maskWidth').value,+$('maskDepth').value)
 renderer.setClearColor($('color').value)
 renderer.render(scene,view)
}
let last=0
function animate(now){
 requestAnimationFrame(animate)
 const dt=Math.min(.1,(now-last)/1000)
 last=now
 if(!sheet.open||!window.ready||busy)return
 if(playing)time=(time+dt*Number($('speed').value))%duration()
 $('clock').textContent=time.toFixed(2)+' / '+duration().toFixed(2)+' s'
 $('time').value=time
 range($('time'))
 draw(time)
}
async function reloadTracks(){
 const name=$('clip').value,t=time,wasPlaying=playing
 await open({name,t,wasPlaying})
}
$('tracks').onchange=$('glow').onchange=()=>reloadTracks().catch(e=>status(e.message))
async function open(resume){
 if(busy)return
 const c=selected()
 if(!c)return
 window.ready=null
 $('settings').disabled=true
 $('play').disabled=$('time').disabled=true
 $('name').textContent=title(c.id)
 $('name').title=title(c.id)
 $('now').hidden=true
 canvas.style.opacity='0'
 const list=browseList(c)
 $('place').textContent=(list.indexOf(c)+1)+'/'+list.length
 for(const id of ['previous','forward','shuffle'])$(id).disabled=list.length===1
 $('source').href=c.file
 if(!sheet.open){
  selectTab(tabs[0])
  sheet.showModal()
  canvas.focus({preventScroll:true})
 }
 const token=++serial
 $('result').textContent=''
 $('png').disabled=$('save').disabled=true
 status('Loading '+title(c.id))
 const model=await (await fetch(c.file)).json()
 const pack=c.pack&&model.animations?.length&&$('tracks').value==='game'
 const animations=pack?(await (await fetch(c.pack.motion)).json()).animations:null
 const glow=c.energy&&$('glow').checked
 if(c.pack&&(pack||c.energy)&&!glow)model.textures[0].source=c.pack.skin
 const definitions=c.fx?await (await fetch(c.fx)).json():null
 const materials=await Promise.all(model.textures.map(async t=>{
  const map=await new T.TextureLoader().loadAsync(t.source)
  map.colorSpace=T.SRGBColorSpace
  map.magFilter=map.minFilter=T.NearestFilter
  return new T.MeshLambertMaterial({map,alphaTest:.5,side:T.DoubleSide})
 }))
 if(token!==serial){materials.forEach(m=>{m.map.dispose();m.dispose()});return}
 const energyMaps=glow?await Promise.all(c.energy.maps.map(async file=>{
  const map=await new T.TextureLoader().loadAsync(file)
  map.colorSpace=T.SRGBColorSpace
  map.magFilter=map.minFilter=T.NearestFilter
  return map
 })):[]
 if(glow){
  const material=materials[0]
  material.map.dispose()
  material.map=energyMaps[0]
  // Bedrock stores emission as inverse alpha. Zero still denotes a cutout.
  material.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader
    .replace('#include <alphatest_fragment>', 'if (diffuseColor.a == 0.0) discard; float glow = 1.0 - diffuseColor.a; diffuseColor.a = 1.0;')
    .replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, diffuseColor.rgb, glow);\n#include <opaque_fragment>')
  }
 }
 const replacement=createRig(model,materials,animations)
 const system=definitions?await particles(replacement,definitions,pose):null
 if(token!==serial){energyMaps.forEach(m=>m.dispose());system?.dispose();dispose(replacement.root);return}
 lightMaps.forEach(m=>m.dispose())
 lightMaps=energyMaps
 lightMaterial=materials[0]
 particleSystem?.dispose()
 if(rig)dispose(rig.root)
 rig=replacement
 particleSystem=system
 $('particles').disabled=!system
 $('fxcount').textContent=system?'0 live':'None'
 if(system)scene.add(system.group)
 item=c
 scene.add(rig.root)
 seats=JSON.parse(localStorage.getItem(c.file)??'null')??structuredClone(c.seats)
 positions()
 $('collection').textContent=title(c.theme)
 $('clip').replaceChildren(...[...rig.clips.keys()].map(k=>new Option(title(k.split('.').pop()),k)))
 if(rig.clips.size){
  sources=Object.fromEntries([...rig.clips].map(([name,{clip}])=>[name.split('.').pop(),{name,animation_length:clip.length,loop:clip.loop==='loop'}]))
  passCounts=JSON.parse(localStorage.getItem('passes:'+c.file)||'{}')
  reel=playlist(sources,passCounts)
  repeatControls()
  $('clip').add(new Option('ALL','all'),0)
  $('clip').value='all'
 }else $('clip').add(new Option('Static pose',''))
 $('trackRow').hidden=!c.pack||!rig.clips.size
 $('glowRow').hidden=!c.energy
 $('maskRow').hidden=c.theme!=='void_hollow'||![...rig.parts.values()].some(p=>p.group.name==='portal')
 if(resume&&resume.name!==undefined){
  $('clip').value=resume.name
  time=resume.t
  play(resume.wasPlaying)
  $('time').max=duration()
 }else $('clip').onchange()
 $('stats').textContent=rig.parts.size+' bones · '+rig.clips.size+' clips · 20 fps'
 $('png').disabled=$('save').disabled=false
 $('settings').disabled=false
 $('play').disabled=$('time').disabled=!rig.clips.size
 status('')
 $('now').hidden=!isAll()
 draw(time)
 canvas.style.opacity=''
 window.ready=c.file
}
function optimize(original){
 return new Promise(resolve=>{
  let worker,timer
  function finish(blob,failed=false){
   clearTimeout(timer)
   worker?.terminate()
   resolve({blob:blob??original,failed})
  }
  try{
   worker=new Worker('codecs/optimizer.js')
   worker.onmessage=({data})=>finish(data?.blob,data?.failed)
   worker.onerror=worker.onmessageerror=()=>finish(null,true)
   timer=setTimeout(()=>finish(null,true),180000)
   worker.postMessage(original)
  }catch{finish(null,true)}
 })
}
async function renderExport(format){
 const size=+$('size').value,speed=+$('speed').value
 const withHeader=$('header').checked&&rig.clips.size
 const ticks=Math.max(1,Math.round(duration()*20/speed))
 const key=$('clip').value.split('.').pop()
 const entries=isAll()?reel.entries:[{key,start:0,lead:0,ticks:duration()*20,repeats:1}]
 const labels=entries.map(e=>({...e,start:Math.round(e.start/speed),lead:e.lead/speed,ticks:e.ticks/speed}))
 // The live canvas is never resized or drawn into during export.
 const view=frameView(camera.clone(),size,size,span)
 // Match the multisampled silhouette on the preview canvas, including thin fins and spokes.
 const target=new T.WebGLRenderTarget(size,size,{colorSpace:T.SRGBColorSpace,stencilBuffer:true,samples:Math.min(4,renderer.capabilities.maxSamples)})
 const pixels=new Uint8Array(size*size*4),upright=new Uint8Array(pixels.length)
 busy=true
 $('settings').disabled=true
 $('stage').inert=true
 for(const id of ['tabs','actions','time'])$(id).inert=true
 controls.enabled=false
 $('encoding').hidden=false
 $('bar').max=ticks
 $('bar').value=0
 $('result').textContent=''
 $('percent').textContent='Encoding '+format.toUpperCase()+' · 0%'
 try{
  renderer.setRenderTarget(target)
  await new Promise(r=>setTimeout(r,20))
  function readFrame(seconds){
   draw(seconds,view)
   renderer.readRenderTargetPixels(target,0,0,size,size,pixels)
   const stride=size*4
   for(let y=0;y<size;y++)upright.set(pixels.subarray(y*stride,(y+1)*stride),(size-1-y)*stride)
   return upright
  }
  async function finish(original){
   if(!$('optimize').checked)return original
   const tool=format==='png'?'OxiPNG':'gifsicle'
   $('percent').textContent=tool+' · Optimizing and verifying…'
   $('bar').removeAttribute('value')
   const {blob,failed}=await optimize(original)
   const kb=b=>(b.size/1024).toFixed(1)+' KB'
   $('result').textContent=failed?'Optimization unavailable · Original saved':
    blob===original?'Original retained · '+kb(blob):tool+' · '+kb(original)+' → '+kb(blob)
   return blob
  }
  if(format==='png'){
   const image=new OffscreenCanvas(size,size)
   image.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(readFrame(time).buffer),size,size),0,0)
   return await finish(await image.convertToBlob({type:'image/png'}))
  }
  const bytes=await encodeGif({size,height:size+(withHeader?headerHeight(size):0),duration:ticks/20,repeat:$('loop').checked?0:-1,draw(t){
   const upright=readFrame(t*speed)
   return withHeader?header({width:size,height:size,data:upright},labels,Math.round(t*20),ticks).data:upright
  },async progress(i,n){
   $('bar').value=i
   $('percent').textContent='Encoding GIF · '+Math.floor(100*i/n)+'%'
   if(i===n||i%3===0)await new Promise(r=>setTimeout(r,i===n?100:0))
  }})
  return await finish(new Blob([bytes],{type:'image/gif'}))
 }finally{
  renderer.setRenderTarget(null)
  target.dispose()
  $('encoding').hidden=true
  controls.enabled=true
  busy=false
  $('settings').disabled=false
  $('stage').inert=false
  for(const id of ['tabs','actions','time'])$(id).inert=false
  resize()
  draw(time)
  status('')
  if(selected()!==item)route()
 }
}
async function download(format){
 try{
  const blob=await renderExport(format)
  const a=document.createElement('a')
  a.download=item.id+'-'+($('clip').value.split('.').pop()||'still')+'.'+format
  a.href=URL.createObjectURL(blob)
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }catch(e){status(e.message)}
}
$('save').onclick=()=>download('gif')
$('png').onclick=()=>download('png')
function selected(){
 try{
  const path=decodeURIComponent(location.hash.slice(1))
  return catalog.find(c=>c.file===path)
 }catch{return null}
}
function route(){
 if(busy)return
 if(!selected()){
  serial++
  window.ready=null
  if(!$('library').childElementCount)library()
  sheet.close()
  return
 }
 open().catch(e=>status(e.message))
}
window.addEventListener('hashchange',route)
requestAnimationFrame(animate)
route()
