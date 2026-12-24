import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import test,{after,before} from 'node:test'
import {fileURLToPath} from 'node:url'
import {createState} from './entity-state.mjs'
import {bucket,createActor,reference,resolveMaterial} from './renderdragon.mjs'

const faces=['north','south','east','west','up','down']
const cube=(origin,size)=>({origin,size,uv:Object.fromEntries(faces.map(name=>[name,{uv:[0,0],uv_size:[1,1]}]))})
const box=cube([-1,-2,-1],[2,4,2])
const source={resolution:{width:1,height:1},elements:[],
 outliner:[{uuid:'body',name:'body',origin:[0,0,0],children:[]}],
 animations:['idle','summon','death'].map(name=>({name,length:.2,animators:{}}))}
const geometry=(id,bones)=>({description:{identifier:id,texture_width:1,texture_height:1},bones})
const layer=(material,texture,extra={})=>({geometry:'Geometry.default',materials:[{'*':'Material.'+material}],textures:['Texture.'+texture],...extra})
const pack=(layers,materials={},extra={})=>({
 controllers:Object.fromEntries(layers.map((l,i)=>['c'+i,l])),materials,animationControllers:{},
 geometries:[geometry('g',[{name:'body',pivot:[0,0,0],cubes:[box]}])],
 description:{geometry:{default:'g'},render_controllers:layers.map((_,i)=>'c'+i),
  materials:{solid:'entity',cutout:'entity_alphatest',...Object.fromEntries(Object.keys(materials).map(k=>[k.split(':')[0],k.split(':')[0]]))},...extra}})

test('materials inherit states, defines and depth function',()=>{
 const mask=resolveMaterial('mask',{'mask:entity_dissolve_layer0':{'+states':['DisableCulling']}})
 assert.deepEqual([...mask.states].sort(),['DisableColorWrite','DisableCulling'])
 const body=resolveMaterial('body',{'body:entity_emissive_alpha':{depthFunc:'Equal','-states':['DisableCulling']}})
 assert.deepEqual([body.depthFunc,body.states.size,body.defines.has('USE_EMISSIVE')],['Equal',0,true])
})
test('unknown parents and undrawable defines are rejected',()=>{
 assert.throws(()=>resolveMaterial('a',{'a:gone':{}}),/Unknown material a < gone/)
 assert.throws(()=>resolveMaterial('a',{'a:entity':{'+defines':['GLINT']}}),/needs GLINT/)
})
test('buckets ignore color writes and separate blended alpha tests',()=>{
 const of=(name,states=[])=>bucket(resolveMaterial('m',{['m:'+name]:{'+states':states}}))
 assert.deepEqual([of('entity',['DisableColorWrite']),of('entity_dissolve_layer0'),of('entity_alphatest'),of('entity_alphatest',['Blending'])],
  ['opaque','alphatest','alphatest','blend'])
})
test('resource expressions select plain and array entries',()=>{
 const pick=reference('v.fade > 0 ? Texture.Gone : Array.glow[v.level]',{'Array.glow':['Texture.a','Texture.b']})
 const at=(fade,level)=>pick({variables:{'variable.fade':fade,'variable.level':level}})
 assert.deepEqual([at(1,0),at(0,0),at(0,1.9),at(0,2),at(0,-3)],['gone','a','b','a','a'])
 assert.throws(()=>reference('Array.none[0]'),/Unknown array/)
})
test('scripts replay clocks, controller events and timelines per clip',()=>{
 const state=createState({animations:{s:'summon',d:'death',i:'idle'},scripts:{initialize:['v.wake=0;v.fade=0;v.light=0;'],
  pre_animation:['v.wake=math.min(3,v.wake+q.delta_time);v.fade=q.is_alive?0:math.min(0.1,v.fade+q.delta_time);']}},
  {c:{initial_state:'summon',states:{summon:{animations:['s'],on_exit:['v.wake=3;']},idle:{animations:['i']},death:{animations:['d']}}}},
  {idle:{timeline:{'0.1':'v.light=4;'}}})
 const read=(name,time,key)=>+(state.at(name,time).variables['variable.'+key]).toFixed(3)
 assert.deepEqual([read('summon',.13,'wake'),read('idle',0,'wake'),read('death',.05,'fade'),read('death',2,'fade'),read('idle',2,'fade')],[.13,3,.05,.1,0])
 assert.deepEqual([read('idle',.05,'light'),read('idle',.1,'light'),read('idle',0,'light')],[0,4,0])
})
test('a clip stops with the script clock that drives it',()=>{
 const p=pack([layer('solid','a')],{},{scripts:{initialize:['v.fade=0;'],pre_animation:['v.fade=q.is_alive?0:math.min(0.1,v.fade+q.delta_time);']}})
 const actor=createActor(source,p,{a:{dispose(){}}},{tracks:{idle:{},summon:{},death:{anim_time_update:'v.fade'}}})
 assert.deepEqual([actor.clock('death',.2,{}),actor.clock('idle',.2,{})],[.1,.2])
})

let browser,page
const errors=[]
before(async()=>{
 browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 page=await browser.newPage()
 page.on('console',m=>{if(['error','warning'].includes(m.type())&&/THREE|shader/i.test(m.text()))errors.push(m.text())})
 page.on('pageerror',e=>errors.push(e.message))
 const bundle=await build({bundle:true,write:false,stdin:{resolveDir:fileURLToPath(new URL('.',import.meta.url)),contents:`
  import * as T from 'three'
  import {createActor} from './renderdragon.mjs'
  import {createRig} from './rig.mjs'
  import {particles,vanilla} from './particles.mjs'
  const renderer=new T.WebGLRenderer({antialias:true,stencil:true,preserveDrawingBuffer:true})
  renderer.setSize(64,64)
  const colors={red:[255,0,0,255],green:[0,255,0,255],blue:[0,0,255,255],faint:[255,255,255,100],half:[0,0,0,0,255,255,255,190]}
  const names={'255,0,0':'red','0,255,0':'green','0,0,255':'blue','0,0,0':'none'}
  window.draw=async({source,pack,views=[0],clip='idle',time=0,offscreen,sprite,points=[1,-1]})=>{
   const textures=Object.fromEntries(Object.entries(colors).map(([key,rgba])=>{
    const map=new T.DataTexture(new Uint8Array(rgba),1,rgba.length/4);map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true;return [key,map]}))
   const scene=new T.Scene(),actor=createActor(source,pack,textures)
   scene.add(actor.root,...actor.rigs.map(r=>r.root),new T.AmbientLight(0xffffff,Math.PI))
   if(sprite){
    const cue={channel:'particle',time:0,data_points:[{effect:'puff',locator:'',script:''}]}
    const rig=createRig({...source,animations:[{name:'idle',length:1,animators:{a:{type:'effect',keyframes:[cue]}}}]})
    const file=vanilla('minecraft:dust_plume'),canvas=document.createElement('canvas')
    canvas.width=canvas.height=1
    const context=canvas.getContext('2d');context.fillStyle='#f00';context.fillRect(0,0,1,1)
    Object.assign(file.particle_effect.description.basic_render_parameters,{material:sprite,texture:canvas.toDataURL()})
    const system=await particles(rig,{puff:file},t=>rig.pose('idle',t))
    system.display('idle',.1)
    for(const s of system.group.children){s.position.set(0,0,-5);s.scale.set(20,20,1);s.material.color.set(0xff0000);s.material.opacity=1}
    scene.add(system.group)
   }
   const target=offscreen?new T.WebGLRenderTarget(64,64,{colorSpace:T.SRGBColorSpace,stencilBuffer:true,samples:4}):null
   const result=views.map(height=>{
    const camera=new T.OrthographicCamera(-4,4,4,-4,.01,40)
    camera.position.set(0,height,10);camera.lookAt(0,0,0);camera.updateMatrixWorld()
    actor.update(clip,time,{});for(const rig of actor.rigs)rig.pose(clip,time)
    renderer.setRenderTarget(target);renderer.render(scene,camera)
    const image=new Uint8Array(64*64*4),gl=renderer.getContext()
    if(target)renderer.readRenderTargetPixels(target,0,0,64,64,image)
    else gl.readPixels(0,0,64,64,gl.RGBA,gl.UNSIGNED_BYTE,image)
    return points.map(y=>{const p=new T.Vector3(0,y,1).project(camera),i=4*(Math.floor((p.y+1)*32)*64+32)
     return names[[...image.slice(i,i+3)].map(v=>v>127?255:0).join()]??[...image.slice(i,i+3)].join()})
   })
   actor.dispose();renderer.setRenderTarget(null)
   return result
  }`}})
 await page.addScriptTag({content:bundle.outputFiles[0].text})
})
after(()=>browser?.close())
const draw=options=>page.evaluate(o=>window.draw(o),{source,...options})
const stencil=(ref,extra={})=>({'+states':['EnableStencilTest'],stencilRef:ref,...extra})
const write={stencilFunc:'Always',stencilPassOp:'Replace'}
const hidden={'+states':['EnableStencilTest','DisableColorWrite','DisableDepthWrite']}
const reads=ref=>({'read:entity':stencil(ref,{depthFunc:'Always',backFace:{stencilFunc:'Equal'}})})

test('the default depth function keeps the first of two equal layers',async()=>{
 assert.deepEqual(await draw({pack:pack([layer('solid','red'),layer('solid','green')])}),[['red','red']])
})
test('a later layer covers an earlier one with depthFunc Always',async()=>{
 const m={'top:entity':{depthFunc:'Always'}}
 assert.deepEqual(await draw({pack:pack([layer('solid','red'),layer('top','green')],m)}),[['green','green']])
})
test('opaque layers draw before alpha-tested layers of a lower index',async()=>{
 assert.deepEqual(await draw({pack:pack([layer('cutout','red'),layer('solid','green')])}),[['green','green']])
})
test('emissive alpha tests keep faint texels that a plain alpha test drops',async()=>{
 const at=material=>draw({pack:pack([layer(material,'faint')],{'glow:entity_emissive_alpha':{}}),points:[0]})
 assert.deepEqual(await at('cutout'),[['none']])
 assert.notDeepEqual(await at('glow'),[['none']])
})
test('culling follows the camera-facing side',async()=>{
 const m={'inside:entity':{'+states':['InvertCulling']}}
 const p=pack([layer('inside','red'),layer('solid','green')],m)
 assert.deepEqual(await draw({pack:p}),[['green','green']])
 assert.deepEqual(await draw({pack:pack([layer('inside','red')],m)}),[['red','red']])
})
test('stencil writes from the camera-facing side use backFace',async()=>{
 const p=side=>pack([layer('mark','red'),layer('read','green')],{'mark:entity':{...hidden,stencilRef:2,[side]:write},...reads(2)})
 assert.deepEqual(await draw({pack:p('backFace')}),[['green','green']])
 assert.deepEqual(await draw({pack:p('frontFace')}),[['none','none']])
})
test('stencil writes replace the whole byte despite stencilWriteMask',async()=>{
 const m={'mark:entity':{...hidden,stencilRef:2,backFace:write},'over:entity':{...hidden,stencilRef:128,stencilWriteMask:128,backFace:write},
  'read:entity':stencil(2,{stencilReadMask:2,backFace:{stencilFunc:'Equal'}})}
 assert.deepEqual(await draw({pack:pack([layer('mark','red'),layer('read','green')],m)}),[['green','green']])
 assert.deepEqual(await draw({pack:pack([layer('mark','red'),layer('over','red'),layer('read','green')],m)}),[['none','none']])
})
test('unsupported blend pairs draw without blending',async()=>{
 const p=(src,dst)=>pack([layer('solid','red'),layer('mix','green')],{'mix:entity':{'+states':['Blending'],depthFunc:'LessEqual',blendSrc:src,blendDst:dst}})
 assert.deepEqual(await draw({pack:p('One','One'),points:[0]}),[['255,255,0']])
 assert.deepEqual(await draw({pack:p('Zero','One'),points:[0]}),[['green']])
})
test('a depth-only box hides blended particles but not alpha-tested ones',async()=>{
 const p=pack([layer('mask','red')],{'mask:entity':{'+states':['DisableColorWrite']}})
 const at=sprite=>draw({pack:p,sprite,points:[0]})
 assert.deepEqual([await at('particles_alpha'),await at('particles_blend')],[[['red']],[['none']]])
})
test('part visibility hides bones of one layer',async()=>{
 const p=pack([layer('solid','red',{part_visibility:[{'*':true},{'bo*':'v.none > 0'}]}),layer('solid','green')])
 assert.deepEqual(await draw({pack:p}),[['green','green']])
})
for(const offscreen of [false,true])test('a dissolve mask and an equal-depth body cut the entity from every camera'+(offscreen?' in exports':''),async()=>{
 const m={'mask:entity_dissolve_layer0':{'+states':['DisableCulling']},'body:entity_emissive_alpha':{depthFunc:'Equal'}}
 const p=pack([layer('mask','half',{overlay_color:{r:0,g:0,b:0,a:'0.5 / (v.fade > 0.08 ? 0.9 : 0.6)'}}),layer('body','green')],m,
  {scripts:{initialize:['v.fade=0;'],pre_animation:['v.fade=q.is_alive?0:v.fade+q.delta_time;']}})
 const views=[0,6,-2,-6]
 assert.deepEqual((await draw({pack:p,views,clip:'death',time:.05,offscreen,points:[1]})).flat(),views.map(()=>'green'))
 assert.deepEqual((await draw({pack:p,views,clip:'death',time:.05,offscreen,points:[-1]}))[0],['none'])
 assert.deepEqual((await draw({pack:p,views,clip:'death',time:.1,offscreen})).flat(),views.flatMap(()=>['none','none']))
})
test('shaders compile without warnings',()=>assert.deepEqual(errors,[]))
