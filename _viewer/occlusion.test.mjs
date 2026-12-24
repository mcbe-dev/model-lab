import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {serve} from './serve.mjs'
import fs from 'node:fs'
import path from 'node:path'

const {server,url}=await serve()
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage()
 await page.goto(url+'catalog.json')
 const bundle=await build({bundle:true,write:false,stdin:{
  resolveDir:fileURLToPath(new URL('.',import.meta.url)),
  contents:`
   import * as T from 'three'
   import {orderParticle} from './particles.mjs'
   import {createActor} from './renderdragon.mjs'
   import {fieldCamera} from './camera.mjs'
   const renderer=new T.WebGLRenderer({antialias:true,stencil:true,preserveDrawingBuffer:true})
   const width=640,height=352
   renderer.setSize(width,height)
   const target=new T.WebGLRenderTarget(width,height,{samples:4,stencilBuffer:true,colorSpace:T.SRGBColorSpace})
   // A colorless foreground depth writer must leave only the earlier cutout visible.
   const probe=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,.1,10)
   eye.position.z=3
   const writer=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({colorWrite:false}))
   writer.position.z=1
   const sprite=new T.Sprite(new T.SpriteMaterial())
   probe.add(writer,sprite)
   for(const material of ['particles_blend','particles_alpha','particles_add']){
    orderParticle(sprite,material)
    renderer.setRenderTarget(target)
    renderer.render(probe,eye)
    const pixel=new Uint8Array(4)
    renderer.readRenderTargetPixels(target,width/2,height/2,1,1,pixel)
    if((pixel[0]>0)!==(material==='particles_alpha'))throw Error('Depth ordering for '+material)
   }
   renderer.setRenderTarget(null)
   const read=async url=>(await fetch(url)).json()
   const catalog=read('catalog.json')
   window.check=async ({id,reference})=>{
    const item=(await catalog).find(c=>c.id===id)
    const scene=new T.Scene()
    const pack=await read(item.render)
    const textures=Object.fromEntries(await Promise.all(Object.entries(pack.textures).map(async ([key,url])=>{
     const map=await new T.TextureLoader().loadAsync(url)
     map.magFilter=map.minFilter=T.NearestFilter
     map.colorSpace=T.SRGBColorSpace
     return [key,map]
    })))
    const clips=(await read(item.pack.motion)).animations
    const actor=createActor(await read(item.file),pack,textures,{tracks:clips,clips})
    scene.add(actor.root,...actor.rigs.map(r=>r.root),new T.AmbientLight(0xffffff,3))
    const plane=[new T.Plane(new T.Vector3(0,1,0),0)]
    const frames={}
    const scale=['eclipse_seed','rift_wyrmling'].includes(id)?1/3:1
    function draw(name,t,az,el,offscreen,enabled=true){
     const rad=Math.PI/180,d=el===-99?2.2:['eclipse_engine','rift_wyrm'].includes(id)?9.75:5
     const pos=el===-99?[0,-.71,2.19]:[d*Math.sin(az*rad)*Math.cos(el*rad),d*Math.sin(el*rad),d*Math.cos(az*rad)*Math.cos(el*rad)]
     const camera=fieldCamera({eye:pos,target:[0,0,0],origin:[0,-.01,0],yaw:0,scale,width,height,fx:height*.8660254,fy:height*.8660254})
     const clip=Object.keys(clips).find(n=>n.endsWith('.'+name))
     const clock=actor.clock(clip,t,{})
     for(const rig of actor.rigs)rig.pose(clip,clock,{},camera)
     actor.update(clip,t,{})
     const restore=new Set()
     if(!enabled)for(const mesh of actor.root.children){
      if(!mesh.visible)continue
      const material=[mesh.material].flat()[0]
      if(!material.colorWrite)mesh.visible=false
      if(material.depthFunc===T.EqualDepth)restore.add(material)
     }
     for(const m of restore){
      m.depthFunc=T.LessDepth
      m.clippingPlanes=renderer.localClippingEnabled?plane:null
     }
     renderer.setRenderTarget(offscreen?target:null)
     renderer.render(scene,camera)
     const pixels=new Uint8Array(width*height*4)
     if(offscreen)renderer.readRenderTargetPixels(target,0,0,width,height,pixels)
     else {
      const gl=renderer.getContext()
      gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
     }
     for(const m of restore){m.depthFunc=T.EqualDepth;m.clippingPlanes=null}
     return pixels
    }
    const area=p=>{let n=0;for(let i=0;i<p.length;i+=4)if(p[i]||p[i+1]||p[i+2])n++;return n}
    const result=[]
    for(const [key,az,el] of [['front',0,0],['side',90,0],['back',180,0],['up30',25,30],['up60',25,60],['dn30',25,-30],['dn60',25,-60],['inside',0,-99]]){
     for(const clip of ['summon','death']){
      const length=Object.entries(clips).find(([n])=>n.endsWith('.'+clip))[1].animation_length
      const t=id==='gloom_toad'?(clip==='summon'?.625:1.525):length*(clip==='summon'?.5:.6)
      const live=draw(clip,t,az,el,false)
      frames[(clip==='summon'?'s1':'d1')+'-'+key]=renderer.domElement.toDataURL().split(',')[1]
      const exported=draw(clip,t,az,el,true)
      const ref=draw(clip,t,az,el,true,false)
      let mismatch=0
      for(let i=0;i<live.length;i+=4)if(!!(live[i]||live[i+1]||live[i+2])!==!!(exported[i]||exported[i+1]||exported[i+2]))mismatch++
      if(reference){
       // An independent test oracle only. The live renderer always samples the pack.
       renderer.localClippingEnabled=true
       draw(clip,t,az,el,false,false)
       frames[(clip==='summon'?'s1':'d1')+'-'+key+'-ideal']=renderer.domElement.toDataURL().split(',')[1]
       renderer.localClippingEnabled=false
      }
      result.push([clip,key,area(live),area(exported),area(ref),mismatch])
     }
    }
    for(const [name,t] of [['summon',0],['death',Object.entries(clips).find(([n])=>n.endsWith('.death'))[1].animation_length]]){
     result.push([name,'closed',area(draw(name,t,0,0,false)),area(draw(name,t,0,0,true))])
    }
    actor.dispose()
    return {result,frames}
   }
  `
 }})
 await page.addScriptTag({content:bundle.outputFiles[0].text})
 const out=process.env.PORTAL_CAPTURE
 if(out)fs.mkdirSync(out,{recursive:true})
 for(const id of process.argv.length>2?process.argv.slice(2):['gloom_toad']){
  const {result,frames}=await page.evaluate(input=>window.check(input),{id,reference:!!process.env.PORTAL_REFERENCE})
  if(out)for(const [key,data] of Object.entries(frames))fs.writeFileSync(path.join(out,id+'-'+key+'.png'),Buffer.from(data,'base64'))
  console.log(id,JSON.stringify(result))
  for(const [clip,view,live,exported,ref,diff] of result){
   if(view==='closed'){assert.equal(live,0,id+' '+clip);assert.equal(exported,0);continue}
   assert(live>0&&exported>0,id+' '+view)
   assert(diff<=Math.max(16,.01*live),id+' '+view+' export silhouette')
   if(id==='gloom_toad'&&view==='front')assert(live<ref*.9)
  }
 }
}finally{await browser.close();server.close()}
